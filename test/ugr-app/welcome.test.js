import { describe, it, expect, vi } from "vitest";

import { WELCOME_STORAGE_KEY, createWelcome } from "../../public/ugr/src/ui/welcome.js";

// La bienvenida de la primera visita: se enseña una vez por navegador, explica
// qué hay en cada vista y deja elegir entre el recorrido guiado y seguir por
// libre. Sin almacén no se enseña, porque no habría forma de recordarla.

function makeElement(id, { focusable = true } = {}) {
  const listeners = {};
  return {
    id,
    hidden: false,
    dataset: {},
    textContent: "",
    focusable,
    focused: false,
    addEventListener(tipo, fn) {
      (listeners[tipo] = listeners[tipo] || []).push(fn);
    },
    click(target = this) {
      (listeners.click || []).forEach((fn) => fn({ target }));
    },
    focus() {
      this.focused = true;
    },
    getClientRects: () => [{ width: 1, height: 1 }],
    getBoundingClientRect: () => ({ width: 100, height: 30 }),
  };
}

function makeDoc() {
  const modal = makeElement("welcome-modal");
  modal.hidden = true; // en el marcado nace oculta
  const close = makeElement("welcome-close");
  const explore = makeElement("welcome-explore");
  const tour = makeElement("welcome-tour");
  const status = makeElement("world-status");
  const body = makeElement("body");
  modal.querySelectorAll = () => [close, explore, tour];
  modal.querySelector = () => close;

  const mapa = {
    "welcome-modal": modal,
    "welcome-close": close,
    "welcome-explore": explore,
    "welcome-tour": tour,
    "world-status": status,
    body,
  };
  const doc = {
    mapa,
    activeElement: body,
    getElementById: (id) => mapa[id] || null,
    contains: (el) => Object.values(mapa).includes(el),
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
  };
  // `modal.js` usa el documento del propio elemento para la trampa de foco.
  modal.ownerDocument = doc;
  body.ownerDocument = doc;
  return doc;
}

function makeStorage(inicial = {}) {
  const datos = { ...inicial };
  return {
    datos,
    getItem: (k) => (k in datos ? datos[k] : null),
    setItem: (k, v) => {
      datos[k] = String(v);
    },
  };
}

describe("bienvenida: primera visita", () => {
  it("sin marca previa se abre y enfoca el primer control", () => {
    const doc = makeDoc();
    const storage = makeStorage();
    const welcome = createWelcome({ document: doc, storage });

    expect(welcome.hasSeen()).toBe(false);
    expect(welcome.showIfNew()).toBe(true);
    expect(doc.mapa["welcome-modal"].hidden).toBe(false);
    expect(doc.mapa["welcome-close"].focused).toBe(true);
  });

  it("con la marca puesta no se abre", () => {
    const doc = makeDoc();
    const storage = makeStorage({ [WELCOME_STORAGE_KEY]: "1" });
    const welcome = createWelcome({ document: doc, storage });

    expect(welcome.hasSeen()).toBe(true);
    expect(welcome.showIfNew()).toBe(false);
    expect(doc.mapa["welcome-modal"].hidden).toBe(true);
  });

  it("cerrarla deja la marca para la próxima visita", () => {
    const doc = makeDoc();
    const storage = makeStorage();
    const welcome = createWelcome({ document: doc, storage });
    welcome.bind();
    welcome.showIfNew();

    doc.mapa["welcome-explore"].click();

    expect(doc.mapa["welcome-modal"].hidden).toBe(true);
    expect(storage.datos[WELCOME_STORAGE_KEY]).toBe("1");
    expect(welcome.showIfNew()).toBe(false);
  });

  it("un clic en el velo cierra; uno dentro de la ventana no", () => {
    const doc = makeDoc();
    const storage = makeStorage();
    const welcome = createWelcome({ document: doc, storage });
    welcome.bind();
    welcome.showIfNew();

    doc.mapa["welcome-modal"].click(doc.mapa["welcome-explore"]);
    expect(doc.mapa["welcome-modal"].hidden).toBe(false);

    doc.mapa["welcome-modal"].click(doc.mapa["welcome-modal"]);
    expect(doc.mapa["welcome-modal"].hidden).toBe(true);
  });

  it("sin almacén no se enseña, para no repetirla en cada carga", () => {
    const doc = makeDoc();
    const welcome = createWelcome({
      document: doc,
      storage: {
        getItem: () => {
          throw new Error("bloqueado");
        },
        setItem: () => {},
      },
    });

    expect(welcome.hasSeen()).toBe(true);
    expect(welcome.showIfNew()).toBe(false);
  });
});

describe("bienvenida: recorrido", () => {
  it("el botón del recorrido cierra, marca y arranca el tutorial", () => {
    const doc = makeDoc();
    const storage = makeStorage();
    const tutorial = { start: vi.fn(() => ({ ok: true })) };
    const welcome = createWelcome({ document: doc, storage, tutorial });
    welcome.bind();
    welcome.showIfNew();

    doc.mapa["welcome-tour"].click();

    expect(tutorial.start).toHaveBeenCalledTimes(1);
    expect(doc.mapa["welcome-modal"].hidden).toBe(true);
    expect(storage.datos[WELCOME_STORAGE_KEY]).toBe("1");
  });

  it("si el recorrido no está disponible lo dice y no rompe", () => {
    const doc = makeDoc();
    const tutorial = { start: vi.fn(() => ({ ok: false, reason: "driver_missing" })) };
    const welcome = createWelcome({ document: doc, storage: makeStorage(), tutorial });
    welcome.bind();
    welcome.showIfNew();

    doc.mapa["welcome-tour"].click();

    expect(doc.mapa["welcome-modal"].hidden).toBe(true);
    expect(doc.mapa["world-status"].textContent).toContain("no está disponible");
  });

  it("sin tutorial no lanza y deja la bienvenida cerrada", () => {
    const doc = makeDoc();
    const welcome = createWelcome({ document: doc, storage: makeStorage() });
    welcome.bind();
    welcome.showIfNew();

    doc.mapa["welcome-tour"].click();

    expect(doc.mapa["welcome-modal"].hidden).toBe(true);
  });

});
