/**
 * El conmutador de tema de /ugr: claro ⇄ oscuro.
 *
 * El tema **no** se decide aquí en el primer pintado: el script del `<head>`
 * fija `data-theme` en `<html>` antes de cargar la hoja de estilos, y así no
 * hay parpadeo al entrar. Este módulo solo pinta el botón de la cabecera y
 * cambia el atributo cuando se pulsa.
 *
 * La preferencia vive en `localStorage['ugr-theme']`, con clave propia: el
 * portfolio se sirve en el mismo origen y guarda la suya en `theme`, y las dos
 * no tienen por qué ir juntas (aquí se puede querer oscuro y allí claro).
 *
 * Por defecto, oscuro: es el tema del rediseño, y el claro es la alternativa.
 */

export const THEME_STORAGE_KEY = "ugr-theme";

/** Textos del botón: lo que muestra y lo que anuncia a quien no ve el icono. */
const TEXTS = {
  dark: { label: "Oscuro", icon: "☾", title: "Cambiar a tema claro" },
  light: { label: "Claro", icon: "☀", title: "Cambiar a tema oscuro" },
};

/** Color de la barra del navegador para cada tema (el fondo real, no el acento). */
const THEME_COLORS = { dark: "#0e1015", light: "#f6f6f1" };

/**
 * Tema activo, leído de un almacén tipo `localStorage`. Cualquier cosa que no
 * sea `"light"` cae en oscuro, que es el de por defecto.
 *
 * @param {Storage|null} storage
 * @returns {"dark"|"light"}
 */
export function readTheme(storage) {
  try {
    return storage && storage.getItem(THEME_STORAGE_KEY) === "light" ? "light" : "dark";
  } catch {
    return "dark";
  }
}

/**
 * Guarda el tema. Si el navegador bloquea el almacén (modo privado, cuota),
 * no es un error: el tema se aplica igual y solo se pierde la preferencia.
 *
 * @param {Storage|null} storage
 * @param {"dark"|"light"} theme
 */
export function saveTheme(storage, theme) {
  try {
    if (storage) storage.setItem(THEME_STORAGE_KEY, theme);
  } catch {
    /* sin persistencia: se queda el tema de esta sesión */
  }
}

/**
 * @param {Object} deps
 * @param {Document} deps.document raíz DOM.
 * @param {Storage|null} [deps.storage] almacén de la preferencia.
 * @returns {{getTheme: () => string, apply: (theme: string) => void, toggle: () => string, bind: () => void}}
 */
export function createThemeToggle({ document, storage } = {}) {
  const root = document && document.documentElement;

  function elements() {
    const button = document && document.getElementById("btn-theme");
    if (!button) return null;
    return {
      button,
      label: button.querySelector(".theme-lbl"),
      icon: button.querySelector(".theme-ico"),
    };
  }

  function getTheme() {
    const actual = root && root.dataset ? root.dataset.theme : "";
    if (actual === "light" || actual === "dark") return actual;
    // Sin atributo (nadie pintó el documento todavía) manda la preferencia
    // guardada, no el tema por defecto.
    return readTheme(storage);
  }

  function apply(theme) {
    const next = theme === "light" ? "light" : "dark";
    const texts = TEXTS[next];
    if (root && root.dataset) root.dataset.theme = next;
    if (document && typeof document.querySelector === "function") {
      const meta = document.querySelector('meta[name="theme-color"]');
      if (meta && typeof meta.setAttribute === "function") meta.setAttribute("content", THEME_COLORS[next]);
    }

    const parts = elements();
    if (parts) {
      if (parts.label) parts.label.textContent = texts.label;
      if (parts.icon) parts.icon.textContent = texts.icon;
      parts.button.title = texts.title;
      parts.button.setAttribute(
        "aria-label",
        next === "dark" ? "Tema oscuro activo, cambiar a tema claro" : "Tema claro activo, cambiar a tema oscuro",
      );
    }
    return next;
  }

  function bind() {
    apply(getTheme());
    const parts = elements();
    if (parts) {
      parts.button.addEventListener("click", () => {
        const next = toggle();
        saveTheme(storage, next);
      });
    }
  }

  function toggle() {
    return apply(getTheme() === "dark" ? "light" : "dark");
  }

  return { getTheme, apply, toggle, bind };
}
