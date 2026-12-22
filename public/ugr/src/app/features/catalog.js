/**
 * Vista del **catálogo activo** y del **paquete cifrado** del autor.
 *
 * Es la extracción del bloque que vivía en el monolito: el desplegable de
 * catálogos, la exportación del activo y el flujo de desbloqueo con contraseña
 * (aviso de lo que trae, oferta de copia previa, confirmación e importación como
 * catálogo propio).
 *
 * No conoce el almacén: todo lo que toca el catálogo se lo pide a la frontera
 * (`getCatalogApi`) y el módulo del paquete llega inyectado, porque quien sabe
 * resolver el `import()` y el atajo de pruebas es el llamante. Lo que sí decide
 * aquí es **el flujo y su texto**, que es lo que el usuario lee.
 */
import { requireViewDeps } from "./deps.js";


/**
 * @param {Object} deps dependencias del monolito.
 * @param {Document} deps.document raíz DOM.
 * @param {() => Object} deps.getCatalogApi frontera del catálogo
 *   (`listCatalogs`, `getActiveCatalogKey`, `setActiveCatalogKey`, …).
 * @param {(texto: string) => string} deps.escape escapador de HTML.
 * @param {(mensaje: string, tipo: string) => void} deps.notify aviso al usuario.
 * @param {(mensaje: string) => boolean} deps.confirmFn confirmación.
 * @param {(data: Object, filename: string) => void} deps.download descarga JSON.
 * @param {() => void} deps.onCatalogChanged refresco total tras cambiar de
 *   catálogo (repinta vistas, solver, configuraciones y claustro).
 * @param {() => void} deps.exportAll exportación completa de los datos del
 *   usuario, para la **copia previa** antes de importar el paquete.
 * @param {() => Promise<Object>} deps.getPackageModule módulo del paquete
 *   cifrado (`unlockPackage` + `PACKAGE_ERRORS`).
 * @returns {{renderSelector: () => Promise<void>, setup: () => void}}
 */
export function createCatalogView({
  document,
  getCatalogApi,
  escape,
  notify,
  confirmFn,
  download,
  onCatalogChanged,
  exportAll,
  getPackageModule,
}) {
  requireViewDeps("createCatalogView", { document, getCatalogApi, escape, notify, confirmFn, download, onCatalogChanged, exportAll, getPackageModule });

  let bound = false;

  /**
   * Pinta el desplegable de catálogos. La marca distingue la **muestra** del
   * **archivo con contraseña**: los dos traen las mismas asignaturas, así que sin
   * ella el desplegable los enseñaría iguales.
   */
  async function renderSelector() {
    const select = document.getElementById("catalog-select");
    if (!select) return;
    const api = getCatalogApi();
    if (!api || typeof api.listCatalogs !== "function") {
      select.disabled = true;
      return;
    }
    let list = [];
    try {
      list = await api.listCatalogs();
    } catch {
      list = [];
    }
    if (!list.length) {
      // Sin catálogos guardados la app usa el de `data.js` en memoria (primer
      // arranque sin red). No es «sin tienda»: el catálogo existe, solo que no
      // hay ninguno guardado que elegir.
      select.innerHTML = '<option value="">Catálogo local de fábrica</option>';
      select.disabled = true;
      return;
    }
    select.innerHTML = list
      .map((c) => {
        const marca = (c.sources || []).includes("volcado") ? "archivo con contraseña" : "muestra";
        const label =
          [c.university, c.degree, c.version, `${c.subjectCount} asignaturas`, marca]
            .filter(Boolean)
            .join(" · ") || c.id;
        return `<option value="${escape(c.id)}">${escape(label)}</option>`;
      })
      .join("");
    select.disabled = false;
    select.value = api.getActiveCatalogKey();
  }

  /** Descarga el catálogo activo en JSON. */
  async function exportActive() {
    const api = getCatalogApi();
    if (!api || typeof api.exportCatalog !== "function") {
      notify("Exportación de catálogo no disponible", "error");
      return;
    }
    const id = api.getActiveCatalogKey();
    try {
      const data = await api.exportCatalog(id);
      if (!data) {
        notify("Catálogo no disponible", "error");
        return;
      }
      download(data, `catalogo-${String(id).replace(/\//g, "_")}.json`);
      notify("Catálogo exportado", "success");
    } catch {
      notify("Error al exportar el catálogo", "error");
    }
  }

  /** Desplegable de catálogos: cambiar de catálogo lo activa y refresca todo. */
  function setupSelector() {
    if (!bound) {
      // El puente del kernel avisa por evento cuando el catálogo cambia solo.
      document.addEventListener("ugr:catalogUpdated", onCatalogChanged);
      bound = true;
    }
    const select = document.getElementById("catalog-select");
    if (select && !select.dataset.catalogBound) {
      select.dataset.catalogBound = "1";
      select.addEventListener("change", async (e) => {
        const id = e.target.value;
        const api = getCatalogApi();
        if (!api || !id || typeof api.setActiveCatalogKey !== "function") return;
        const res = await api.setActiveCatalogKey(id);
        if (!res || !res.ok) {
          notify(
            res && res.error === "scope_conflict"
              ? "Ese catálogo es de «Mis datos»: cambia de mundo para usarlo."
              : "No se pudo activar ese catálogo",
            "error",
          );
          renderSelector();
          return;
        }
        onCatalogChanged();
      });
    }
    const exportBtn = document.getElementById("btn-catalog-export");
    if (exportBtn && !exportBtn.dataset.catalogBound) {
      exportBtn.dataset.catalogBound = "1";
      exportBtn.addEventListener("click", exportActive);
    }
    renderSelector();
  }

  /** Estado del paquete cifrado, con su clase de error. */
  function setStatus(texto, tipo) {
    const status = document.getElementById("package-status");
    if (!status) return;
    status.textContent = texto || "";
    status.className = tipo ? `package-status ${tipo}` : "package-status";
  }

  /** Foco al abrir el modal del paquete, para devolverlo al cerrar. */
  let returnFocus = null;

  /** Abre el modal del paquete (la contraseña se pide cada vez). */
  function openPackageModal() {
    const modal = document.getElementById("package-modal");
    if (!modal || !modal.hidden) return;
    // Al pulsar la opción, su menú ya se ha cerrado y el foco puede haberse
    // quedado en el body: en ese caso vuelve al botón «Importar» al cerrar.
    const active = document.activeElement;
    returnFocus =
      active && active !== document.body && !active.closest("[hidden]")
        ? active
        : document.getElementById("btn-import-menu");
    modal.hidden = false;
    setStatus("");
    document.getElementById("package-password")?.focus();
  }

  /** Cierra el modal y devuelve el foco; la contraseña no se queda escrita. */
  function closePackageModal() {
    const modal = document.getElementById("package-modal");
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    const input = document.getElementById("package-password");
    if (input) input.value = "";
    // La opción que abrió el modal vive en un menú que ya se cerró: si no se
    // puede enfocar, el foco vuelve al botón «Importar».
    let target = returnFocus;
    returnFocus = null;
    if (target && (!document.contains(target) || target.closest("[hidden]"))) {
      target = document.getElementById("btn-import-menu");
    }
    if (target && typeof target.focus === "function" && document.contains(target)) target.focus();
  }

  /**
   * Abre el paquete con la contraseña y lo importa como catálogo **propio**:
   * identificador distinto al de la muestra (así se puede volver a ella desde
   * «Catálogo activo»), con aviso de lo que trae y oferta de copia previa,
   * porque pasa a ser el catálogo con el que se resuelven los horarios.
   *
   * La contraseña **no se guarda**: se pide cada vez y el campo se vacía.
   */
  async function importar() {
    const input = document.getElementById("package-password");
    const button = document.getElementById("btn-package-unlock");
    if (!input || !button) return;
    const password = input.value;
    if (!password) {
      setStatus("Escribe la contraseña del paquete.", "error");
      input.focus();
      return;
    }
    const api = getCatalogApi();
    if (!api || typeof api.saveCatalog !== "function") {
      setStatus("Sin almacenamiento no se puede importar el catálogo.", "error");
      return;
    }

    button.disabled = true;
    setStatus("Abriendo el paquete…");
    try {
      const mod = await getPackageModule();
      const res = await mod.unlockPackage(password);
      if (!res || !res.ok) {
        const mensaje = (mod.PACKAGE_ERRORS && mod.PACKAGE_ERRORS[res && res.reason]) || "No se pudo abrir el paquete.";
        setStatus(mensaje, "error");
        return;
      }

      const asignaciones = Array.isArray(res.catalog.docents) ? res.catalog.docents.length : 0;
      const perfiles = Array.isArray(res.catalog.profesores) ? res.catalog.profesores.length : 0;
      if (confirmFn(`El paquete trae ${asignaciones} asignaciones y ${perfiles} perfiles de profesor.\n\n¿Descargar antes una copia de tus datos actuales?`)) {
        exportAll();
      }
      if (!confirmFn("El catálogo del volcado pasará a ser el activo. El que usas ahora seguirá guardado y podrás volver a él desde «Catálogo activo».\n\n¿Importar?")) {
        setStatus("Importación cancelada.");
        return;
      }

      setStatus("Guardando el catálogo…");
      const guardado = await api.saveCatalog(res.catalog, { id: res.id });
      if (!guardado || !guardado.ok) {
        const detalle = guardado && guardado.error ? ` (${guardado.error})` : "";
        setStatus(`No se pudo guardar el catálogo importado${detalle}.`, "error");
        return;
      }
      const activado = await api.setActiveCatalogKey(guardado.id);
      if (!activado || !activado.ok) {
        if (activado && activado.error === "scope_conflict") {
          input.value = "";
          setStatus(
            "El catálogo se guardó para «Mis datos», pero no se puede activar en la muestra. Cambia a «Usar mis datos» para usarlo.",
            "error",
          );
          notify("Catálogo guardado para Mis datos", "success");
          return;
        }
        setStatus("El catálogo se guardó, pero no se pudo activar.", "error");
        return;
      }
      input.value = "";
      setStatus(`Catálogo del volcado activo: ${asignaciones} asignaciones y ${perfiles} perfiles.`);
      notify("Catálogo del volcado importado", "success");
      // El modal ya cumplió: se cierra y el aviso queda en el toast.
      closePackageModal();
    } catch {
      setStatus("No se pudo abrir el paquete.", "error");
    } finally {
      button.disabled = false;
    }
  }

  /** Monta la vista: desplegable, exportación y flujo de la contraseña. */
  /**
   * Los menús de «Exportar» e «Importar»: abrir/cerrar con el botón, cerrar al
   * elegir una opción, con un clic fuera o con Escape. La opción del paquete
   * enseña su fila de contraseña.
   */
  function setupMenus() {
    document.querySelectorAll(".action-menu").forEach((menu) => {
      const toggle = menu.querySelector("button[aria-haspopup]");
      const list = menu.querySelector(".action-menu-list");
      if (!toggle || !list || toggle.dataset.menuBound) return;
      toggle.dataset.menuBound = "1";
      const cerrar = () => {
        list.hidden = true;
        toggle.setAttribute("aria-expanded", "false");
      };
      toggle.addEventListener("click", (e) => {
        e.stopPropagation();
        if (list.hidden) {
          list.hidden = false;
          toggle.setAttribute("aria-expanded", "true");
        } else {
          cerrar();
        }
      });
      list.querySelectorAll("button").forEach((item) => item.addEventListener("click", cerrar));
      document.addEventListener("click", (e) => {
        if (!menu.contains(e.target)) cerrar();
      });
      document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") cerrar();
      });
    });

    const packageOption = document.getElementById("btn-package-option");
    if (packageOption && !packageOption.dataset.packageOptionBound) {
      packageOption.dataset.packageOptionBound = "1";
      packageOption.addEventListener("click", openPackageModal);
    }
  }

  function setup() {
    setupSelector();
    setupMenus();
    const input = document.getElementById("package-password");
    const button = document.getElementById("btn-package-unlock");
    if (!input || !button || button.dataset.packageBound) return;
    button.dataset.packageBound = "1";
    button.addEventListener("click", importar);
    input.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        importar();
      }
    });

    // El modal se cierra con la X, «Cancelar», un clic en el velo y Escape.
    const modal = document.getElementById("package-modal");
    if (modal && !modal.dataset.packageModalBound) {
      modal.dataset.packageModalBound = "1";
      document.getElementById("package-modal-close")?.addEventListener("click", closePackageModal);
      document.getElementById("package-cancel")?.addEventListener("click", closePackageModal);
      modal.addEventListener("click", (e) => {
        if (e.target === modal) closePackageModal();
      });
      document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && !modal.hidden) closePackageModal();
      });
    }
  }

  return { renderSelector, setup };
}
