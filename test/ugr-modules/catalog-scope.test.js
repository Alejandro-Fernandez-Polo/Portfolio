import { describe, it, expect, beforeAll, vi } from "vitest";
import { registerCatalog } from "../../public/ugr/src/modules/catalog.js";
import { startAll } from "../../public/ugr/src/kernel/registry.js";
import { bus } from "../../public/ugr/src/kernel/bus.js";
import { initStore, setActiveScope } from "../../public/ugr/src/store/commands.js";
import { EC_SUBJECTS } from "../ugr-solver/fixtures.js";
import * as dbFacade from "../../public/ugr/src/store/db.js";

vi.mock("../../public/ugr/src/store/db.js", () => {
  const tables = new Map();
  let available = true;
  const tableOf = (store) => {
    if (!tables.has(store)) tables.set(store, new Map());
    return tables.get(store);
  };
  const assertAvailable = () => {
    if (!available) {
      const err = new Error("IDB_UNSUPPORTED");
      err.name = "InvalidStateError";
      throw err;
    }
  };
  return {
    __reset() { tables.clear(); available = true; },
    __setAvailable(value) { available = value; },
    async open() { return available ? { ok: true } : { ok: false, reason: "IDB_UNSUPPORTED" }; },
    isAvailable() { return available; },
    getStoreMode() { return available ? "ready" : "unavailable"; },
    async get(store, key) {
      assertAvailable();
      const row = tableOf(store).get(key);
      return row === undefined ? undefined : structuredClone(row);
    },
    async put(store, value) {
      assertAvailable();
      if (value.key === undefined) throw new Error(`missing key for store ${store}`);
      tableOf(store).set(value.key, structuredClone(value));
      return value.key;
    },
    async del(store, key) { assertAvailable(); tableOf(store).delete(key); },
    async getAll(store) { assertAvailable(); return [...tableOf(store).values()].map((row) => structuredClone(row)); },
    async byIndex(store, index, key) {
      assertAvailable();
      return [...tableOf(store).values()].filter((row) => row[index] === key).map((row) => structuredClone(row));
    },
    async transact(stores, fn) { assertAvailable(); return fn(); },
    close() {},
    async stats() { return null; },
  };
});

const SAMPLE_ID = "UGR/GI/2026-1";
const VOLCADO_ID = "UGR/GI/2026-1+volcado";
const LEGACY_ID = "UGR/GI/legacy-1";

function record(key, sources, subjects, extraMeta = {}) {
  return {
    key,
    meta: { university: "UGR", degree: "GI", plan: "2022", version: "2026-1", hash: "", sources, ...extraMeta },
    subjects,
    docents: [],
    profesores: [],
    createdAt: "2026-01-01T00:00:00.000Z",
    updatedAt: "2026-01-01T00:00:00.000Z",
  };
}

const sampleRow = record(SAMPLE_ID, ["legacy", "muestra"], EC_SUBJECTS.slice(0, 2), {
  sampleDocents: true,
  sampleOpinions: true,
  sampleDifficulties: true,
});
const volcadoRow = record(VOLCADO_ID, ["volcado", "guías"], EC_SUBJECTS.slice(0, 1));

let api;

async function boot({ scope = "sample", activeCatalog = "", scopes = {}, rows = [] } = {}) {
  dbFacade.__reset();
  dbFacade.__setAvailable(true);
  for (const row of rows) await dbFacade.put("catalogs", row);
  await dbFacade.put("meta", { key: "activeScope", value: scope, updatedAt: "2026-01-01T00:00:00.000Z" });
  if (activeCatalog) {
    await dbFacade.put("meta", { key: "activeCatalog", value: activeCatalog, updatedAt: "2026-01-01T00:00:00.000Z" });
  }
  if (Object.keys(scopes).length) {
    await dbFacade.put("meta", { key: "activeCatalogByScope", value: scopes, updatedAt: "2026-01-01T00:00:00.000Z" });
  }
  await initStore({ hasLegacyData: false });
  await startAll(bus);
}

describe("catálogos separados por mundo (muestra vs Mis datos)", () => {
  beforeAll(() => {
    globalThis.SUBJECTS = EC_SUBJECTS;
    globalThis.DOCENTES = [];
    globalThis.PROFESORES = [];
    api = registerCatalog();
  });

  it("la muestra ignora un volcado recordado como activo y carga la muestra guardada", async () => {
    await boot({
      scope: "sample",
      activeCatalog: VOLCADO_ID,
      scopes: { sample: VOLCADO_ID, personal: VOLCADO_ID },
      rows: [sampleRow, volcadoRow],
    });
    expect(api.getActiveCatalogKey()).toBe(SAMPLE_ID);
    expect(api.isSampleOpinions()).toBe(true);
    expect(api.isSampleDifficulties()).toBe(true);
    expect(api.getSubjects()).toHaveLength(2);
    expect((await dbFacade.get("meta", "activeCatalog")).value).toBe(SAMPLE_ID);
  });

  it("si la muestra solo tiene el volcado guardado, usa el catálogo de fábrica en memoria", async () => {
    await boot({ scope: "sample", activeCatalog: VOLCADO_ID, rows: [volcadoRow] });
    expect(api.getActiveCatalogKey()).toBe(LEGACY_ID);
    expect(api.isSampleOpinions()).toBe(true);
    expect(api.isSampleDifficulties()).toBe(true);
    expect(api.getSubjects()).toHaveLength(EC_SUBJECTS.length);
  });

  it("en la muestra no se puede activar el volcado; en Mis datos sí", async () => {
    await boot({ scope: "sample", activeCatalog: SAMPLE_ID, rows: [sampleRow, volcadoRow] });
    expect(await api.setActiveCatalogKey(VOLCADO_ID)).toEqual({ ok: false, error: "scope_conflict" });
    expect(api.getActiveCatalogKey()).toBe(SAMPLE_ID);
    expect(api.isSampleOpinions()).toBe(true);

    expect(await setActiveScope("personal")).toEqual({ ok: true, scope: "personal" });
    expect(await api.setActiveCatalogKey(VOLCADO_ID)).toEqual({ ok: true, id: VOLCADO_ID });
    expect(api.getActiveCatalogKey()).toBe(VOLCADO_ID);
    expect(api.isSampleOpinions()).toBe(false);
  });

  it("al cambiar a muestra desde Mis datos, activa la muestra guardada y no el volcado", async () => {
    await boot({ scope: "personal", activeCatalog: VOLCADO_ID, rows: [sampleRow, volcadoRow] });
    expect(api.getActiveCatalogKey()).toBe(VOLCADO_ID);

    const res = await api.activateCatalogForScope("sample");
    expect(res).toMatchObject({ ok: true, id: SAMPLE_ID, changed: true });
    expect(api.getActiveCatalogKey()).toBe(SAMPLE_ID);
    expect(api.isSampleOpinions()).toBe(true);
  });

  it("al cambiar a muestra con solo el volcado guardado, cae a la muestra de fábrica", async () => {
    await boot({ scope: "personal", activeCatalog: VOLCADO_ID, rows: [volcadoRow] });
    expect(api.getActiveCatalogKey()).toBe(VOLCADO_ID);

    const res = await api.activateCatalogForScope("sample");
    expect(res).toMatchObject({ ok: true, id: LEGACY_ID, changed: true });
    expect(api.getActiveCatalogKey()).toBe(LEGACY_ID);
    expect(api.isSampleOpinions()).toBe(true);
    expect(api.isSampleDifficulties()).toBe(true);
  });

  it("al cambiar a Mis datos se activa el volcado si está guardado", async () => {
    await boot({ scope: "sample", activeCatalog: SAMPLE_ID, rows: [sampleRow, volcadoRow] });
    expect(api.getActiveCatalogKey()).toBe(SAMPLE_ID);

    const res = await api.activateCatalogForScope("personal");
    expect(res).toMatchObject({ ok: true, id: VOLCADO_ID, changed: true });
    expect(api.getActiveCatalogKey()).toBe(VOLCADO_ID);
    expect(api.isSampleOpinions()).toBe(false);
  });
});
