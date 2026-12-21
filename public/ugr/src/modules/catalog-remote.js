import { get, put } from "../store/db.js";
import { validateCatalogJSON } from "../ingest/schema.js";
import { validateCatalog } from "../solver/catalog.js";
import { TIMEOUTS, withDeadline } from "./http.js";

export const MANIFEST_URL = "/ugr/datasets/manifest.json";
const DATASET_URL_PREFIX = "/ugr/datasets/";

const META_KEYS = {
  etag: "manifest.etag",
  updatedAt: "manifest.updatedAt",
  lastHash: "manifest.lastHash",
  lastCheckAt: "manifest.lastCheckAt",
  datasetEtag: "manifest.datasetEtag",
  datasetUrl: "manifest.datasetUrl",
};

function nowIso() {
  return new Date().toISOString();
}

function readHeader(res, name) {
  const headers = res && res.headers;
  if (!headers || typeof headers.get !== "function") return "";
  try {
    return headers.get(name) || "";
  } catch {
    return "";
  }
}

function canonicalize(value) {
  if (Array.isArray(value)) return value.map(canonicalize);
  if (value && typeof value === "object") {
    const out = {};
    for (const key of Object.keys(value).sort()) out[key] = canonicalize(value[key]);
    return out;
  }
  return value;
}

async function contentHash(subjects, docents, profesores, menciones, extraSubjects) {
  const subtle = globalThis.crypto && globalThis.crypto.subtle;
  if (!subtle) return "";
  try {
    const bytes = new TextEncoder().encode(
      JSON.stringify(canonicalize({ subjects, docents, profesores, menciones, extraSubjects })),
    );
    const digest = await subtle.digest("SHA-256", bytes);
    return Array.from(new Uint8Array(digest), (b) => b.toString(16).padStart(2, "0")).join("");
  } catch {
    return "";
  }
}

/**
 * Una petición con su fecha límite. El plazo cubre la respuesta **y** la lectura
 * del cuerpo (un dataset de 407 KB a medio llegar engancha igual), y un plazo
 * agotado se trata como un fallo de red: ni el motivo ni lo que ve el usuario
 * cambian por ponerle tope a la espera.
 *
 * @param {string} url qué se pide.
 * @param {number} timeoutMs plazo en milisegundos.
 * @param {Object} headers cabeceras condicionales, si toca.
 * @returns {Promise<{res?: Object, data?: any, parseFailed?: boolean, network?: true}>}
 */
async function pedir(url, timeoutMs, headers) {
  try {
    return await withDeadline(url, timeoutMs, async (signal) => {
      const res = await fetch(url, { cache: "no-store", headers, signal });
      if (!res || res.status === 304 || res.ok === false) return { res };
      try {
        return { res, data: await res.json() };
      } catch {
        return { res, parseFailed: true };
      }
    });
  } catch {
    return { network: true };
  }
}

export function createCatalogRemote(ctx) {
  const memory = {
    etag: "",
    updatedAt: "",
    lastHash: "",
    lastCheckAt: "",
    datasetEtag: "",
    datasetUrl: "",
  };
  let inFlight = null;

  async function loadState() {
    if (ctx.isStoreReady()) {
      for (const name of Object.keys(META_KEYS)) {
        try {
          const row = await get("meta", META_KEYS[name]);
          memory[name] = typeof row?.value === "string" ? row.value : "";
        } catch {}
      }
    }
    return { ...memory };
  }

  async function writeState(patch) {
    Object.assign(memory, patch);
    if (!ctx.isStoreReady()) return;
    for (const [name, value] of Object.entries(patch)) {
      try {
        await put("meta", { key: META_KEYS[name], value: value || "", updatedAt: nowIso() });
      } catch {}
    }
  }

  async function runCheck() {
    const state = await loadState();
    const now = nowIso();
    const activeMeta = (ctx.getCatalog() && ctx.getCatalog().meta) || {};
    const from = ctx.getActiveKey();

    // Un catálogo importado del paquete no sale del manifest público: si la
    // comprobación lo pisara, al arrancar se perdería el volcado y volvería la
    // muestra. Se reconoce por su fuente.
    if (Array.isArray(activeMeta.sources) && activeMeta.sources.includes("volcado")) {
      return { ok: true, reason: "private", id: from, from };
    }

    const consulta = await pedir(
      MANIFEST_URL,
      TIMEOUTS.manifest,
      state.etag ? { "If-None-Match": state.etag } : {},
    );
    if (consulta.network) return { ok: false, reason: "network" };
    const res = consulta.res;
    if (!res) return { ok: false, reason: "network" };
    if (res.status === 304) {
      await writeState({ lastCheckAt: now });
      return { ok: true, reason: "not_modified", upToDate: true, from, lastCheckAt: now };
    }
    if (res.ok === false) {
      return { ok: false, reason: res.status ? "http" : "network", status: res.status || 0 };
    }
    if (consulta.parseFailed) return { ok: false, reason: "parse" };

    const manifest = consulta.data;

    const entry = manifest && Array.isArray(manifest.catalogs) ? manifest.catalogs[0] : null;
    if (!entry || typeof entry !== "object") return { ok: false, reason: "parse" };
    const { university, degree, version, url, hash } = entry;
    if (!university || !degree || !version || !hash || typeof url !== "string" || !url) {
      return { ok: false, reason: "parse" };
    }
    if (url.indexOf(DATASET_URL_PREFIX) !== 0) return { ok: false, reason: "url" };

    const etag = readHeader(res, "ETag");
    const updatedAt = typeof entry.updatedAt === "string" ? entry.updatedAt : "";

    if (hash === activeMeta.hash && version === activeMeta.version) {
      await writeState({ etag, updatedAt, lastHash: hash, lastCheckAt: now });
      return { ok: true, reason: "up_to_date", id: from, from, hash, version, lastCheckAt: now };
    }

    if (!ctx.isStoreReady()) return { ok: false, reason: "store" };

    const descarga = await pedir(
      url,
      TIMEOUTS.dataset,
      state.datasetEtag && state.datasetUrl === url ? { "If-None-Match": state.datasetEtag } : {},
    );
    if (descarga.network) return { ok: false, reason: "network" };
    const dres = descarga.res;
    if (!dres) return { ok: false, reason: "network" };
    if (dres.status === 304) return { ok: false, reason: "not_modified", status: 304 };
    if (dres.ok === false) {
      return { ok: false, reason: dres.status ? "http" : "network", status: dres.status || 0 };
    }
    if (descarga.parseFailed) return { ok: false, reason: "parse" };

    const dataset = descarga.data;

    const schemaCheck = validateCatalogJSON(dataset);
    if (!schemaCheck.ok) return { ok: false, reason: "invalid", errors: schemaCheck.errors };

    const semanticCheck = validateCatalog(dataset);
    if (!semanticCheck.ok) return { ok: false, reason: "invalid", errors: semanticCheck.errors };

    const metaHash = dataset.meta && dataset.meta.hash;
    if (metaHash !== hash) {
      return {
        ok: false,
        reason: "invalid",
        errors: [{ path: "meta.hash", message: `hash distinto al del manifest: ${hash}` }],
      };
    }

    const digest = await contentHash(
      dataset.subjects,
      dataset.docents,
      dataset.profesores,
      dataset.menciones,
      dataset.extraSubjects,
    );
    if (digest && hash !== `sha256-${digest}`) {
      return {
        ok: false,
        reason: "invalid",
        errors: [{ path: "meta.hash", message: "el contenido no coincide con su hash" }],
      };
    }

    const id = `${university}/${degree}/${version}`;
    const saved = await ctx.saveCatalog(dataset, { id });
    if (!saved || !saved.ok) {
      return { ok: false, reason: "save", error: (saved && saved.error) || "unknown", errors: saved && saved.errors };
    }
    const activated = await ctx.setActiveCatalogKey(saved.id);
    if (!activated || !activated.ok) {
      return { ok: false, reason: "activate", error: (activated && activated.error) || "unknown" };
    }
    // La descarga nueva deja obsoletas las versiones anteriores de la muestra
    // pública; la poda no puede tumbar la actualización, así que se ignora su
    // resultado (y un fallo suyo).
    if (typeof ctx.pruneCatalogs === "function") {
      try {
        await ctx.pruneCatalogs(saved.id);
      } catch {
        /* la poda es limpieza: la descarga ya está guardada y activa */
      }
    }

    const datasetEtag = readHeader(dres, "ETag");
    await writeState({ etag, updatedAt, lastHash: hash, lastCheckAt: now, datasetEtag, datasetUrl: url });

    return {
      ok: true,
      reason: "updated",
      id: saved.id,
      from,
      to: saved.id,
      hash,
      version,
      lastCheckAt: now,
    };
  }

  function checkForUpdates() {
    if (!inFlight) {
      inFlight = runCheck()
        .catch((err) => ({ ok: false, reason: "error", error: String((err && err.message) || err) }))
        .finally(() => {
          inFlight = null;
        });
    }
    return inFlight;
  }

  async function getCatalogStatus() {
    const state = await loadState();
    const activeMeta = (ctx.getCatalog() && ctx.getCatalog().meta) || {};
    return {
      activeCatalogKey: ctx.getActiveKey(),
      lastCheckAt: state.lastCheckAt,
      lastHash: state.lastHash,
      upToDate: Boolean(state.lastHash) && state.lastHash === (activeMeta.hash || ""),
    };
  }

  return { checkForUpdates, getCatalogStatus };
}
