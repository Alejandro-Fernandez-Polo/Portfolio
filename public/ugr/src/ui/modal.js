/**
 * Piezas comunes de los **modales** de `/ugr`: foco inicial, trampa de Tab,
 * Escape y vuelta del foco a quien abrió.
 *
 * No decide cuándo se abre ni cómo se oculta cada ventana —cada vista conserva
 * su `style.display`, su `hidden` o su clase—, solo la mecánica de teclado y
 * foco que comparten todas. El `Escape` se delega en el llamante para que cada
 * modal haga además su limpieza (vaciar campos, cortar un enlace, etc.).
 */

/** Handlers de teclado vivos por modal (para poder retirarlos al cerrar). */
const trampas = new WeakMap();

/** Selector de lo enfocable dentro de un modal. */
const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

/**
 * Enfoca el primer control del modal (o el que se pida).
 *
 * @param {HTMLElement} modal
 * @param {HTMLElement} [preferido]
 */
export function focusFirst(modal, preferido) {
  if (!modal) return;
  const target = preferido || modal.querySelector(FOCUSABLE);
  if (target && typeof target.focus === "function") target.focus();
}

/**
 * Atrapa el foco dentro del modal y atiende Escape. Idempotente: si ya estaba
 * atrapado, no añade otro listener.
 *
 * @param {HTMLElement} modal
 * @param {() => void} [onEscape]
 */
export function trapFocus(modal, onEscape) {
  if (!modal || trampas.has(modal)) return;
  // El documento del propio modal, no el global: así la mecánica se puede
  // probar con un DOM falso y sigue siendo el mismo en el navegador.
  const doc = modal.ownerDocument || document;
  const handler = (event) => {
    if (event.key === "Escape") {
      event.preventDefault();
      if (typeof onEscape === "function") onEscape();
      return;
    }
    if (event.key !== "Tab") return;
    const lista = [...modal.querySelectorAll(FOCUSABLE)].filter(
      (el) => el.getClientRects().length > 0 || el === doc.activeElement,
    );
    if (!lista.length) return;
    const primero = lista[0];
    const ultimo = lista[lista.length - 1];
    if (event.shiftKey && doc.activeElement === primero) {
      event.preventDefault();
      ultimo.focus();
    } else if (!event.shiftKey && doc.activeElement === ultimo) {
      event.preventDefault();
      primero.focus();
    }
  };
  doc.addEventListener("keydown", handler);
  trampas.set(modal, handler);
}

/**
 * Suelta la trampa de un modal. Seguro de llamar varias veces.
 *
 * @param {HTMLElement} modal
 */
export function releaseFocus(modal) {
  const handler = trampas.get(modal);
  if (!handler) return;
  const doc = modal.ownerDocument || document;
  doc.removeEventListener("keydown", handler);
  trampas.delete(modal);
}

/**
 * Devuelve el foco a quien abrió, si sigue en el documento (los paneles se
 * repintan y el botón original puede haber muerto).
 *
 * @param {HTMLElement|null} opener
 */
export function returnFocus(opener) {
  if (!opener || typeof opener.focus !== "function") return;
  const doc = opener.ownerDocument;
  if (doc && typeof doc.contains === "function" && !doc.contains(opener)) return;
  opener.focus();
}
