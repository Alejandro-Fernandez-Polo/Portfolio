/**
 * La bienvenida de la primera visita: una sola pantalla que cuenta qué se
 * puede hacer en la app y ofrece el recorrido guiado o seguir por libre.
 *
 * Se enseña **una vez por navegador** (`ugr-welcome-seen`). Repetirla en cada
 * carga sería un estorbo para quien ya la ha leído, y el recorrido sigue
 * disponible en el botón de Ayuda. Si el almacén está bloqueado no se enseña:
 * sin forma de recordar que ya se vio, saldría en cada visita.
 */

import { focusFirst, releaseFocus, returnFocus, trapFocus } from "./modal.js";

/** Clave de `localStorage` donde queda la marca de «ya la vio». */
export const WELCOME_STORAGE_KEY = "ugr-welcome-seen";

const IDS = {
  modal: "welcome-modal",
  close: "welcome-close",
  explore: "welcome-explore",
  tour: "welcome-tour",
  status: "world-status",
};

/**
 * @param {Object} deps
 * @param {Document} deps.document raíz DOM.
 * @param {Storage} [deps.storage] almacén de la marca (por defecto `localStorage`).
 * @param {{start: () => Object}} [deps.tutorial] recorrido guiado de Driver.js.
 * @param {string} [deps.key] clave de la marca (inyectable en tests).
 * @returns {Object} API de la bienvenida.
 */
export function createWelcome({ document, storage, tutorial, key = WELCOME_STORAGE_KEY } = {}) {
  let opener = null;
  let abierta = false;

  function element(id) {
    return document && typeof document.getElementById === "function"
      ? document.getElementById(id)
      : null;
  }

  function store() {
    if (storage) return storage;
    try {
      return globalThis.localStorage || null;
    } catch {
      return null;
    }
  }

  /** ¿Ya la vio este navegador? Sin almacén se da por vista para no repetirla. */
  function hasSeen() {
    const almacen = store();
    if (!almacen) return true;
    try {
      return almacen.getItem(key) === "1";
    } catch {
      return true;
    }
  }

  function markSeen() {
    const almacen = store();
    if (!almacen) return;
    try {
      almacen.setItem(key, "1");
    } catch {
      // Almacén lleno o bloqueado: la bienvenida se verá otra vez, nada más.
    }
  }

  /** Oculta la ventana y devuelve el foco a quien lo tenía. */
  function hide() {
    const modal = element(IDS.modal);
    if (!modal || !abierta) return;
    releaseFocus(modal);
    modal.hidden = true;
    abierta = false;
    returnFocus(opener);
    opener = null;
  }

  /** Cierra por cualquier vía (botones, Escape o clic en el velo) y la marca. */
  function close() {
    markSeen();
    hide();
  }

  /**
   * Abre la ventana si no está ya abierta.
   *
   * @returns {boolean} si se ha abierto.
   */
  function show() {
    const modal = element(IDS.modal);
    if (!modal || abierta) return false;
    opener = document && document.activeElement ? document.activeElement : null;
    modal.hidden = false;
    abierta = true;
    trapFocus(modal, close);
    focusFirst(modal);
    return true;
  }

  /** La abre solo la primera vez. */
  function showIfNew() {
    if (hasSeen()) return false;
    return show();
  }

  /**
   * Cierra la bienvenida y arranca el recorrido. Si Driver.js no está, el
   * aviso va al mismo sitio que el del botón de Ayuda.
   */
  function startTour() {
    close();
    if (!tutorial || typeof tutorial.start !== "function") {
      return { ok: false, reason: "no_tutorial" };
    }
    const resultado = tutorial.start();
    if (resultado && resultado.ok === false) {
      const status = element(IDS.status);
      if (status) status.textContent = "El recorrido guiado no está disponible en este navegador.";
    }
    return resultado;
  }

  /** Engancha botones y velo (idempotente: se marcan al enlazarse). */
  function bind() {
    const botones = [
      [IDS.close, close],
      [IDS.explore, close],
      [IDS.tour, startTour],
    ];
    for (const [id, accion] of botones) {
      const boton = element(id);
      if (!boton || boton.dataset?.welcomeBound) continue;
      if (boton.dataset) boton.dataset.welcomeBound = "1";
      boton.addEventListener("click", accion);
    }
    const modal = element(IDS.modal);
    if (modal && !modal.dataset?.welcomeBound) {
      if (modal.dataset) modal.dataset.welcomeBound = "1";
      // El velo ocupa toda la pantalla: un clic fuera de la ventana cierra.
      modal.addEventListener("click", (event) => {
        if (event.target === modal) close();
      });
    }
    return true;
  }

  return { bind, show, hide, close, showIfNew, hasSeen, markSeen, startTour };
}
