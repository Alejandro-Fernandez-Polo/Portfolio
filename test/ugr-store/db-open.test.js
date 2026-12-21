import { describe, it, expect, vi, afterEach } from "vitest";

// `db.open()` contra IndexedDB: si la apertura se queda colgada (otra pestaña
// bloqueando una migración), el plazo la corta y la app sigue en memoria.

const DEXIE_PATH = "../../public/ugr/src/vendor/dexie.mjs";
const DB_PATH = "../../public/ugr/src/store/db.js";

function fakeDexie(openImpl, closeSpy) {
  return class {
    version() {
      return this;
    }
    stores() {
      return this;
    }
    upgrade() {
      return this;
    }
    open() {
      return openImpl();
    }
    close() {
      closeSpy();
    }
  };
}

afterEach(() => {
  vi.useRealTimers();
  vi.doUnmock(DEXIE_PATH);
  vi.resetModules();
});

describe("db.open con fecha límite", () => {
  it("si IndexedDB no abre a tiempo, suelta la conexión y sigue en memoria", async () => {
    vi.resetModules();
    const close = vi.fn();
    vi.doMock(DEXIE_PATH, () => ({
      default: fakeDexie(() => new Promise(() => {}), close),
    }));
    vi.useFakeTimers();

    const db = await import(DB_PATH);
    expect(db.OPEN_TIMEOUT_MS).toBe(5000);

    const promesa = db.open({ timeoutMs: 100 });
    await vi.advanceTimersByTimeAsync(100);
    const res = await promesa;

    expect(res).toEqual({ ok: false, reason: "IDB_UNSUPPORTED", timedOut: true });
    expect(close).toHaveBeenCalledTimes(1);
    expect(db.isAvailable()).toBe(false);
    // Un segundo intento no vuelve a esperar: ya está marcado como no disponible.
    expect(await db.open()).toEqual({ ok: false, reason: "IDB_UNSUPPORTED" });
  });

  it("abre normal cuando IndexedDB responde", async () => {
    vi.resetModules();
    vi.doMock(DEXIE_PATH, () => ({
      default: fakeDexie(() => Promise.resolve(), vi.fn()),
    }));

    const db = await import(DB_PATH);
    expect(await db.open()).toEqual({ ok: true });
    expect(db.isAvailable()).toBe(true);
  });

  it("si IndexedDB falla al abrir, lo trata como no disponible sin marcar plazo", async () => {
    vi.resetModules();
    vi.doMock(DEXIE_PATH, () => ({
      default: fakeDexie(() => Promise.reject(new Error("sin indexedDB")), vi.fn()),
    }));

    const db = await import(DB_PATH);
    expect(await db.open()).toEqual({ ok: false, reason: "IDB_UNSUPPORTED" });
    expect(db.isAvailable()).toBe(false);
  });
});
