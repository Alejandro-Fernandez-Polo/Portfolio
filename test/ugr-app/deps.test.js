import { describe, it, expect } from "vitest";
import { requireViewDeps } from "../../public/ugr/src/app/features/deps.js";

// Guarda de contrato en el borde de las vistas: si falta una dependencia, se
// dice cuál en vez de reventar con un TypeError opaco en mitad de un render.

describe("requireViewDeps", () => {
  it("no lanza cuando están todas las dependencias", () => {
    expect(() =>
      requireViewDeps("createXView", { document: {}, getState: () => ({}), notify: () => {} }),
    ).not.toThrow();
  });

  it("nombra las que faltan (undefined o null)", () => {
    expect(() =>
      requireViewDeps("createXView", { document: {}, getState: undefined, notify: null }),
    ).toThrow("createXView: faltan dependencias: getState, notify");
  });
});
