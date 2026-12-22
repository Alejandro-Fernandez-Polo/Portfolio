import { describe, it, expect, vi } from "vitest";

import { THEME_STORAGE_KEY, readTheme, saveTheme, createThemeToggle } from "../../public/ugr/src/ui/theme.js";

// El conmutador de tema: el atributo `data-theme` de <html> decide la paleta, el
// botón de la cabecera lo cambia y la preferencia se guarda con clave propia
// (`ugr-theme`), separada de la del portfolio.

function makeElement(id) {
  const listeners = {};
  const children = {};
  return {
    id,
    textContent: "",
    title: "",
    attrs: {},
    dataset: {},
    setAttribute(nombre, valor) {
      this.attrs[nombre] = valor;
    },
    getAttribute(nombre) {
      return this.attrs[nombre];
    },
    querySelector(selector) {
      return children[selector] || null;
    },
    _children: children,
    addEventListener(tipo, fn) {
      (listeners[tipo] = listeners[tipo] || []).push(fn);
    },
    click() {
      (listeners.click || []).forEach((fn) => fn());
    },
  };
}

function makeDoc() {
  const html = { dataset: {} };
  const boton = makeElement("btn-theme");
  boton._children[".theme-lbl"] = makeElement("lbl");
  boton._children[".theme-ico"] = makeElement("ico");
  const meta = makeElement("meta-theme");
  const mapa = { "btn-theme": boton };
  return {
    documentElement: html,
    mapa,
    meta,
    getElementById: (id) => mapa[id] || null,
    querySelector: (selector) => (selector === 'meta[name="theme-color"]' ? meta : null),
  };
}

function makeStorage(inicial) {
  const datos = { ...(inicial || {}) };
  return {
    datos,
    getItem: (k) => (k in datos ? datos[k] : null),
    setItem: (k, v) => {
      datos[k] = String(v);
    },
  };
}

describe("theme: preferencia", () => {
  it("sin nada guardado arranca en oscuro", () => {
    expect(readTheme(makeStorage())).toBe("dark");
  });

  it("guardado en claro lo devuelve en claro", () => {
    expect(readTheme(makeStorage({ [THEME_STORAGE_KEY]: "light" }))).toBe("light");
  });

  it("un almacén bloqueado no rompe el arranque", () => {
    const roto = {
      getItem: () => {
        throw new Error("bloqueado");
      },
      setItem: () => {
        throw new Error("bloqueado");
      },
    };
    expect(readTheme(roto)).toBe("dark");
    expect(() => saveTheme(roto, "light")).not.toThrow();
  });
});

describe("theme: pintado", () => {
  it("aplica el tema en <html> y escribe la etiqueta del botón", () => {
    const doc = makeDoc();
    const toggle = createThemeToggle({ document: doc, storage: makeStorage() });
    toggle.apply("light");

    expect(doc.documentElement.dataset.theme).toBe("light");
    expect(doc.mapa["btn-theme"]._children[".theme-lbl"].textContent).toBe("Claro");
    expect(doc.mapa["btn-theme"].getAttribute("aria-label")).toMatch(/Tema claro activo/);
  });

  it("en oscuro anuncia el cambio a claro (no repite el estado)", () => {
    const doc = makeDoc();
    createThemeToggle({ document: doc, storage: makeStorage() }).apply("dark");
    expect(doc.mapa["btn-theme"].getAttribute("aria-label")).toMatch(/Tema oscuro activo/);
    expect(doc.mapa["btn-theme"]._children[".theme-ico"].textContent).toBe("☾");
  });

  it("sincroniza el color de la barra del navegador con el tema aplicado", () => {
    const doc = makeDoc();
    const toggle = createThemeToggle({ document: doc, storage: makeStorage() });
    toggle.apply("light");
    expect(doc.meta.getAttribute("content")).toBe("#f6f6f1");
    toggle.apply("dark");
    expect(doc.meta.getAttribute("content")).toBe("#0e1015");
  });
});

describe("theme: conmutador", () => {
  it("sin botón no falla: el atributo se aplica igual", () => {
    const doc = makeDoc();
    doc.mapa = {};
    const toggle = createThemeToggle({ document: doc, storage: makeStorage() });
    expect(() => toggle.bind()).not.toThrow();
    expect(doc.documentElement.dataset.theme).toBe("dark");
  });

  it("un clic cambia de tema y recuerda la elección", () => {
    const doc = makeDoc();
    const storage = makeStorage();
    const toggle = createThemeToggle({ document: doc, storage });
    toggle.bind();

    doc.mapa["btn-theme"].click();
    expect(doc.documentElement.dataset.theme).toBe("light");
    expect(storage.datos[THEME_STORAGE_KEY]).toBe("light");

    doc.mapa["btn-theme"].click();
    expect(doc.documentElement.dataset.theme).toBe("dark");
    expect(storage.datos[THEME_STORAGE_KEY]).toBe("dark");
  });

  it("respeta la preferencia guardada al montar", () => {
    const doc = makeDoc();
    createThemeToggle({ document: doc, storage: makeStorage({ [THEME_STORAGE_KEY]: "light" }) }).bind();
    expect(doc.documentElement.dataset.theme).toBe("light");
    expect(doc.mapa["btn-theme"]._children[".theme-lbl"].textContent).toBe("Claro");
  });

  it("si el guardado falla, el tema de la sesión cambia igual", () => {
    const doc = makeDoc();
    const storage = {
      getItem: () => null,
      setItem: vi.fn(() => {
        throw new Error("cuota");
      }),
    };
    const toggle = createThemeToggle({ document: doc, storage });
    toggle.bind();
    expect(() => doc.mapa["btn-theme"].click()).not.toThrow();
    expect(doc.documentElement.dataset.theme).toBe("light");
  });
});
