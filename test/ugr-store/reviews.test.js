import { describe, it, expect, vi, beforeEach } from "vitest";

vi.mock("../../public/ugr/src/store/db.js", () => {
  const tablas = new Map();
  let disponible = true;

  function tabla(store) {
    if (!tablas.has(store)) tablas.set(store, new Map());
    return tablas.get(store);
  }

  function exigir() {
    if (!disponible) {
      const err = new Error("IDB_UNSUPPORTED");
      err.code = "IDB_UNSUPPORTED";
      throw err;
    }
  }

  return {
    __reset() {
      tablas.clear();
      disponible = true;
    },
    __setAvailable(valor) {
      disponible = valor;
    },
    isAvailable() {
      return disponible;
    },
    async getAll(store) {
      exigir();
      return [...tabla(store).values()].map((fila) => structuredClone(fila));
    },
    async put(store, valor) {
      exigir();
      if (!valor.id) throw new Error("missing id");
      tabla(store).set(valor.id, structuredClone(valor));
      return valor.id;
    },
    async del(store, key) {
      exigir();
      tabla(store).delete(key);
    },
    async transact(stores, fn) {
      exigir();
      return fn();
    },
  };
});

vi.mock("../../public/ugr/src/store/commands.js", () => ({
  getActiveScope: () => "personal",
}));

import * as dbFacade from "../../public/ugr/src/store/db.js";
import { listReviews, saveReviews, deleteReview } from "../../public/ugr/src/store/reviews.js";

// Las valoraciones propias viven en `ownReviews` con clave `scope|docentKey`:
// los dos mundos no se pisan y el alta es un upsert. Aquí se prueba la capa de
// store contra una tabla falsa con la misma forma que `db.js`.

const REVIEW = { docentKey: "FFT|Teoría|Ana Ruiz", subjectCode: "FFT", dificultad: "verde" };

beforeEach(() => {
  dbFacade.__reset();
});

describe("store de valoraciones propias", () => {
  it("guarda con el mundo delante y lista solo el suyo", async () => {
    const res = await saveReviews([REVIEW], "personal");
    expect(res).toEqual({ ok: true, count: 1 });

    const filas = await dbFacade.getAll("ownReviews");
    expect(filas).toHaveLength(1);
    expect(filas[0]).toMatchObject({
      id: "personal|FFT|Teoría|Ana Ruiz",
      scope: "personal",
      docentKey: REVIEW.docentKey,
    });
    expect(filas[0].updatedAt).toBeTruthy();

    expect(await listReviews("personal")).toHaveLength(1);
    expect(await listReviews("sample")).toEqual([]);
  });

  it("el mismo profesor en dos mundos son dos filas", async () => {
    await saveReviews([REVIEW], "personal");
    await saveReviews([REVIEW], "sample");
    expect(await listReviews("personal")).toHaveLength(1);
    expect(await listReviews("sample")).toHaveLength(1);
  });

  it("editar reemplaza la fila (upsert por scope|docentKey)", async () => {
    await saveReviews([REVIEW], "personal");
    const res = await saveReviews([{ ...REVIEW, dificultad: "rojo" }], "personal");
    expect(res).toEqual({ ok: true, count: 1 });
    const filas = await listReviews("personal");
    expect(filas).toHaveLength(1);
    expect(filas[0].dificultad).toBe("rojo");
  });

  it("descarta filas sin docentKey y rechaza un lote vacío", async () => {
    expect(await saveReviews([{ dificultad: "verde" }], "personal")).toEqual({ ok: false, error: "empty" });
    expect(await saveReviews(null, "personal")).toEqual({ ok: false, error: "empty" });
    expect(await listReviews("personal")).toEqual([]);
  });

  it("usa el mundo activo cuando no se pasa scope", async () => {
    await saveReviews([REVIEW]);
    expect(await listReviews()).toHaveLength(1);
    const filas = await dbFacade.getAll("ownReviews");
    expect(filas[0].scope).toBe("personal");
  });

  it("borrar elimina la valoración de ese mundo y es idempotente", async () => {
    await saveReviews([REVIEW], "personal");
    await saveReviews([REVIEW], "sample");

    expect(await deleteReview(REVIEW.docentKey, "personal")).toEqual({ ok: true });
    expect(await listReviews("personal")).toEqual([]);
    expect(await listReviews("sample")).toHaveLength(1);

    expect(await deleteReview(REVIEW.docentKey, "personal")).toEqual({ ok: true });
    expect(await deleteReview("", "personal")).toEqual({ ok: false, error: "missing_key" });
  });

  it("sin almacén devuelve vacío o error claro y no lanza", async () => {
    dbFacade.__setAvailable(false);
    expect(await listReviews("personal")).toEqual([]);
    expect(await saveReviews([REVIEW], "personal")).toEqual({ ok: false, error: "store_unavailable" });
    expect(await deleteReview(REVIEW.docentKey, "personal")).toEqual({ ok: false, error: "store_unavailable" });
  });
});
