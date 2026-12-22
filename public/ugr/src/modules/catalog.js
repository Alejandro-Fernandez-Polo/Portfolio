import { registerModule } from "../kernel/registry.js";
import { bus } from "../kernel/bus.js";
import { open, get, put, del, getAll, isAvailable } from "../store/db.js";
import { getActiveScope } from "../store/commands.js";
import { SCOPE_PERSONAL, SCOPE_SAMPLE, normalizeScope } from "../store/scope.js";
import { createCatalogRemote } from "./catalog-remote.js";
import { count } from "../monitoring/index.js";
import {
  fromLegacySubjects,
  getSubject,
  getGroup,
  getSubgroups,
  validateCatalog,
  catalogVersion,
  attachDocents,
  attachPlan,
  getDocent as getDocentByKey,
  getProfesor as getProfesorByTriple,
  difficultyScore,
} from "../solver/catalog.js";

export const LEGACY_CATALOG_ID = "UGR/GI/legacy-1";
export const ACTIVE_CATALOG_META_KEY = "activeCatalog";

/**
 * Clave de `meta` con el catálogo activo de **cada mundo**. Cambiar de mundo
 * cambia el catálogo (la muestra o el volcado), así que cada uno recuerda el
 * suyo y volver no obliga a elegirlo otra vez.
 */
export const SCOPE_CATALOG_META_KEY = "activeCatalogByScope";

/**
 * Bloques del plan de estudios que trae el volcado y que hay que arrastrar por el
 * almacén: si se guardara solo `subjects` y `docents`, un catálogo importado
 * perdería los perfiles de profesor, las menciones, el personal y las
 * asignaturas del plan sin horario. Se copian **solo si existen**, para no
 * inventar listas vacías en un catálogo antiguo.
 */
const PLAN_KEYS = ["profesores", "menciones", "tutoresTfg", "masteres", "extraSubjects"];

function planBlocksOf(source) {
  const out = {};
  for (const key of PLAN_KEYS) {
    if (source && Array.isArray(source[key])) out[key] = source[key];
  }
  return out;
}

/**
 * Registro del store `catalogs`.
 *
 * @typedef {Object} CatalogRecord
 * @property {string} key Identificador único `"${university}/${degree}/${version}"`
 * @property {object} meta Copia de `catalog.meta` (university, degree, plan, version, hash, sources?)
 * @property {Array} subjects Asignaturas del catálogo (forma `UgrCatalog.subjects`)
 * @property {Array} docents Docentes del catálogo (forma `UgrCatalog.docents`)
 * @property {string} createdAt Marca ISO de creación
 * @property {string} updatedAt Marca ISO de la última escritura (índice de ordenación)
 */

let catalog = null;
let activeKey = "";
let storeReady = false;

const remote = createCatalogRemote({
  getActiveKey: () => activeKey,
  getCatalog: () => catalog,
  isStoreReady: () => storeReady,
  saveCatalog,
  setActiveCatalogKey,
  pruneCatalogs,
});

function getSubjects() {
  return catalog ? catalog.subjects : [];
}

function getGroupByCode(code, letra) {
  return getGroup(getSubject(catalog, code), letra);
}

function getVersion() {
  return catalog ? catalogVersion(catalog) : "";
}

function validate() {
  return catalog ? validateCatalog(catalog) : { ok: false, errors: ["catálogo no cargado"] };
}

function getCatalog() {
  return catalog;
}

function getDocent(key) {
  return getDocentByKey(catalog, key);
}

function getDocents() {
  return catalog && Array.isArray(catalog.docents) ? catalog.docents : [];
}

function getProfesores() {
  return catalog && Array.isArray(catalog.profesores) ? catalog.profesores : [];
}

function getProfesor(code, modalidad, name) {
  return getProfesorByTriple(catalog, code, modalidad, name);
}

function getDocentScores(codes) {
  const scores = {};
  if (!catalog || !Array.isArray(codes)) return scores;
  for (const code of codes) {
    const subject = getSubject(catalog, code);
    if (!subject) continue;
    for (const group of subject.grupos || []) {
      const asignacion = getDocentByKey(catalog, `${code}-${group.letra}`);
      // La dificultad es del perfil (asignatura + modalidad + nombre), no de la
      // asignación: si el volcado no trae perfil para esa terna, no hay
      // puntuación.
      const profesor = asignacion
        ? getProfesorByTriple(catalog, asignacion.subjectCode, asignacion.modalidad, asignacion.name)
        : null;
      const dificultad = profesor?.dificultad;
      if (!dificultad) continue;
      // «Desconocido» no puntúa: `difficultyScore` devuelve `null` y la
      // clave se omite en vez de guardar un `null` que el motor leería igual
      // pero que ensuciaría el mapa.
      const score = difficultyScore(dificultad);
      if (score != null) scores[`${code}-${group.letra}`] = score;
    }
  }
  return scores;
}

function nowIso() {
  return new Date().toISOString();
}

function buildLegacyCatalog(legacy, docentes, profesores) {
  // El catálogo en memoria sale de `data.js` + `docentes.js`, que es la muestra:
  // los nombres de profesor son reales (los publica la ETSIIT) y las opiniones y
  // la valoración de cada uno son inventadas. Se marca para que la interfaz lo
  // avise donde se leen.
  const built = fromLegacySubjects(legacy, {
    sampleDocents: true,
    sampleOpinions: true,
    sampleDifficulties: true,
  });
  attachDocents(built, docentes);
  attachPlan(built, { profesores });
  return built;
}

/** Catálogo de fábrica en memoria (`data.js` + `docentes.js`), marcado como muestra. */
function buildFactoryCatalog() {
  const legacy = typeof SUBJECTS !== "undefined" ? SUBJECTS : null;
  const docentes = typeof DOCENTES !== "undefined" ? DOCENTES : [];
  const profesores = typeof PROFESORES !== "undefined" ? PROFESORES : [];
  return Array.isArray(legacy) ? buildLegacyCatalog(legacy, docentes, profesores) : null;
}

function catalogRecordId(meta) {
  if (!meta || typeof meta !== "object") return "";
  const { university, degree, version } = meta;
  if (!university || !degree || !version) return "";
  return `${university}/${degree}/${version}`;
}

function recordToCatalog(record) {
  return {
    meta: { ...record.meta },
    subjects: record.subjects,
    docents: Array.isArray(record.docents) ? record.docents : [],
    ...planBlocksOf(record),
  };
}

function storeFailure(err) {
  return { ok: false, error: err?.code || "store_error" };
}

async function loadFromStore() {
  const rows = await getAll("catalogs");
  // Sin catálogos guardados se usa el de `data.js` **en memoria**: guardar una
  // copia de fábrica duplicaba la muestra y dejaba una entrada de más en el
  // selector. La copia persistida solo hace falta si el dataset no llega.
  if (rows.length === 0) return false;
  let stored = null;
  try {
    stored = await get("meta", ACTIVE_CATALOG_META_KEY);
  } catch {
    stored = null;
  }
  const storedKey = typeof stored?.value === "string" ? stored.value : "";
  const byKey = new Map(rows.map((row) => [row.key, row]));
  const scope = normalizeScope(getActiveScope());

  let record = null;
  if (scope === SCOPE_SAMPLE) {
    // El mundo de muestra nunca puede cargar el volcado privado, ni aunque una
    // importación anterior lo hubiera dejado recordado como activo aquí.
    const candidato = storedKey && storedKey !== LEGACY_CATALOG_ID ? byKey.get(storedKey) : null;
    if (candidato && !isVolcadoRecord(candidato)) record = candidato;
    if (!record) {
      const recordados = await readScopeCatalogs();
      const recordado = recordados[SCOPE_SAMPLE] ? byKey.get(recordados[SCOPE_SAMPLE]) : null;
      if (recordado && !isVolcadoRecord(recordado)) record = recordado;
    }
    if (!record) record = rows.find((row) => !isVolcadoRecord(row)) || null;
    if (!record) {
      // Solo hay volcado guardado: la muestra cae al catálogo de fábrica en
      // memoria y se recuerda para no volver a intentar cargar el volcado.
      catalog = null;
      activeKey = LEGACY_CATALOG_ID;
      if (storedKey !== LEGACY_CATALOG_ID) {
        await put("meta", { key: ACTIVE_CATALOG_META_KEY, value: LEGACY_CATALOG_ID, updatedAt: nowIso() });
      }
      return false;
    }
  } else {
    record =
      byKey.get(storedKey) ||
      rows.find((row) => isVolcadoRecord(row)) ||
      rows.find((row) => row.key === LEGACY_CATALOG_ID) ||
      rows[0] ||
      null;
  }
  if (!record) return false;
  catalog = recordToCatalog(record);
  activeKey = record.key;
  if (storedKey !== activeKey) {
    await put("meta", { key: ACTIVE_CATALOG_META_KEY, value: activeKey, updatedAt: nowIso() });
  }
  return true;
}

async function start() {
  await open().catch(() => ({ ok: false }));
  storeReady = isAvailable();

  let loaded = false;
  if (storeReady) {
    try {
      loaded = await loadFromStore();
    } catch {
      storeReady = false;
    }
  }

  if (!loaded) {
    const built = buildFactoryCatalog();
    if (built) {
      catalog = built;
      activeKey = LEGACY_CATALOG_ID;
    }
  }

  if (!catalog) {
    bus.emit("catalog:loaded", { ok: false }, "catalog");
    return;
  }

  bus.emit(
    "catalog:loaded",
    { ok: true, id: activeKey, version: getVersion(), count: catalog.subjects.length },
    "catalog",
  );

  if (typeof window !== "undefined") {
    remote.checkForUpdates().catch(() => {});
  }
}

function getActiveCatalogKey() {
  return activeKey;
}

/**
 * ¿Las opiniones del catálogo activo son **inventadas**? La muestra las lleva de
 * ejemplo —el texto real de la hoja viaja cifrado—, así que la ficha del
 * profesor avisa de ello. El catálogo del paquete no trae la marca y sus
 * opiniones son las de verdad.
 *
 * @returns {boolean}
 */
function isSampleOpinions() {
  return catalog && catalog.meta ? catalog.meta.sampleOpinions === true : false;
}

/**
 * ¿La **valoración** de los perfiles del catálogo activo es inventada? Igual que
 * las opiniones, la muestra no publica la dificultad real de una persona con
 * nombre: la marca es lo que hace que la ficha avise. El catálogo del paquete
 * no la trae.
 *
 * @returns {boolean}
 */
function isSampleDifficulties() {
  return catalog && catalog.meta ? catalog.meta.sampleDifficulties === true : false;
}

async function listCatalogs() {
  if (!storeReady) return [];
  try {
    const rows = await getAll("catalogs");
    return rows
      .map((row) => ({
        id: row.key,
        university: row.meta?.university || "",
        degree: row.meta?.degree || "",
        plan: row.meta?.plan || "",
        version: row.meta?.version || "",
        subjectCount: Array.isArray(row.subjects) ? row.subjects.length : 0,
        // Las fuentes distinguen el catálogo de la muestra del importado del
        // paquete: los dos tienen la misma versión y el mismo número de
        // asignaturas, así que sin esto el desplegable los mostraría iguales.
        sources: Array.isArray(row.meta?.sources) ? row.meta.sources : [],
        updatedAt: row.updatedAt || "",
      }))
      .sort((a, b) => (a.updatedAt < b.updatedAt ? 1 : a.updatedAt > b.updatedAt ? -1 : 0));
  } catch {
    return [];
  }
}

async function getCatalogById(id) {
  if (!storeReady || !id) return null;
  try {
    const record = await get("catalogs", id);
    return record || null;
  } catch {
    return null;
  }
}

async function exportCatalog(id) {
  const record = await getCatalogById(id);
  if (!record) {
    // El catálogo de fábrica vive solo en memoria hasta que llega el dataset:
    // exportarlo igual evita que el botón falle en el primer arranque sin red.
    if (!id || id !== activeKey || !catalog) return null;
    return {
      meta: { ...catalog.meta },
      subjects: catalog.subjects,
      docents: Array.isArray(catalog.docents) ? catalog.docents : [],
      ...planBlocksOf(catalog),
    };
  }
  return {
    meta: { ...record.meta },
    subjects: record.subjects,
    docents: Array.isArray(record.docents) ? record.docents : [],
    ...planBlocksOf(record),
  };
}

async function saveCatalog(catalogInput, options = {}) {
  if (!storeReady) return { ok: false, error: "store_unavailable" };
  const check = validateCatalog(catalogInput);
  if (!check.ok) return { ok: false, error: "invalid_catalog", errors: check.errors };
  const id = options.id || catalogRecordId(catalogInput.meta);
  if (!id) return { ok: false, error: "missing_meta" };
  try {
    const existing = await get("catalogs", id).catch(() => null);
    const timestamp = nowIso();
    const record = {
      key: id,
      meta: { ...catalogInput.meta },
      subjects: catalogInput.subjects,
      docents: Array.isArray(catalogInput.docents) ? catalogInput.docents : [],
      ...planBlocksOf(catalogInput),
      createdAt: existing?.createdAt || timestamp,
      updatedAt: timestamp,
    };
    await put("catalogs", record);
    return { ok: true, id };
  } catch (err) {
    return storeFailure(err);
  }
}

async function deleteCatalog(id) {
  if (!storeReady) return { ok: false, error: "store_unavailable" };
  if (!id) return { ok: false, error: "not_found" };
  if (id === activeKey) return { ok: false, error: "active_catalog" };
  try {
    const rows = await getAll("catalogs");
    if (!rows.some((row) => row.key === id)) return { ok: false, error: "not_found" };
    if (rows.length <= 1) return { ok: false, error: "last_catalog" };
    await del("catalogs", id);
    return { ok: true, id };
  } catch (err) {
    return storeFailure(err);
  }
}

/** Catálogos recordados por mundo (`{ sample, personal }`). */
async function readScopeCatalogs() {
  try {
    const row = await get("meta", SCOPE_CATALOG_META_KEY);
    const value = row && row.value;
    return value && typeof value === "object" && !Array.isArray(value) ? { ...value } : {};
  } catch {
    return {};
  }
}

/**
 * Recuerda qué catálogo estaba activo en un mundo. Es una comodidad, no un
 * requisito: si la escritura falla, cambiar de mundo sigue funcionando.
 */
async function rememberScopeCatalog(scope, id) {
  if (!storeReady || !id) return;
  try {
    const mapa = await readScopeCatalogs();
    mapa[normalizeScope(scope)] = id;
    await put("meta", { key: SCOPE_CATALOG_META_KEY, value: mapa, updatedAt: nowIso() });
  } catch {
    /* sin memoria por mundo se elige el catálogo como siempre */
  }
}

/**
 * ¿Este catálogo guardado viene del paquete cifrado? El público lo dice por sus
 * fuentes; el importado lleva `volcado`, que es la marca que distingue los dos
 * en el desplegable.
 */
function isVolcadoRecord(record) {
  const sources = record && record.meta && record.meta.sources;
  return Array.isArray(sources) && sources.includes("volcado");
}

/**
 * ¿Es una versión de la muestra pública (la que se descarga del manifest)?
 * Lleva la fuente `muestra` y no es el volcado cifrado.
 */
function isSampleRecord(record) {
  const sources = record && record.meta && record.meta.sources;
  return Array.isArray(sources) && sources.includes("muestra") && !sources.includes("volcado");
}

/**
 * Poda las versiones antiguas de la muestra pública del mismo catálogo: deja
 * la activa y la recién descargada (`newId`) y borra las demás. No toca el
 * volcado cifrado ni los catálogos importados por el usuario.
 *
 * @param {string} newId id del catálogo recién descargado.
 * @returns {Promise<{ok: boolean, removed?: string[], error?: string}>}
 */
async function pruneCatalogs(newId) {
  if (!storeReady) return { ok: false, error: "store_unavailable" };
  if (!newId) return { ok: false, error: "not_found" };
  try {
    const rows = await getAll("catalogs");
    const nuevo = rows.find((row) => row.key === newId);
    if (!nuevo || !isSampleRecord(nuevo)) return { ok: true, removed: [] };
    const meta = nuevo.meta || {};
    const removed = [];
    for (const row of rows) {
      if (row.key === newId || row.key === activeKey) continue;
      if (!isSampleRecord(row)) continue;
      const otra = row.meta || {};
      if (otra.university !== meta.university || otra.degree !== meta.degree || otra.plan !== meta.plan) {
        continue;
      }
      await del("catalogs", row.key);
      removed.push(row.key);
    }
    return { ok: true, removed };
  } catch (err) {
    return storeFailure(err);
  }
}

/**
 * Activa el catálogo del mundo pedido: el que ese mundo tenía la última vez o,
 * si nunca hubo, el que le corresponde por naturaleza (el del volcado para los
 * datos personales, cualquiera de la muestra para el ejemplo).
 *
 * @param {string} scope
 * @returns {Promise<{ok: boolean, id?: string, changed?: boolean, error?: string}>}
 */
async function activateCatalogForScope(scope) {
  if (!storeReady) return { ok: false, error: "store_unavailable" };
  const objetivo = normalizeScope(scope);
  let rows = [];
  try {
    rows = await getAll("catalogs");
  } catch {
    rows = [];
  }
  // Un navegador recién estrenado monta el catálogo en memoria desde `data.js`
  // y no tiene filas guardadas: no hay nada que activar y tampoco es un fallo.
  if (!Array.isArray(rows) || rows.length === 0) {
    return { ok: true, id: activeKey, changed: false };
  }

  const admite = (row) => objetivo !== SCOPE_SAMPLE || !isVolcadoRecord(row);
  const recordados = await readScopeCatalogs();
  let destino = rows.find((row) => row.key === recordados[objetivo] && admite(row)) || null;
  if (!destino && objetivo === SCOPE_SAMPLE) {
    destino = rows.find((row) => !isVolcadoRecord(row)) || null;
  }
  if (!destino && objetivo === SCOPE_PERSONAL) {
    destino = rows.find((row) => isVolcadoRecord(row)) || null;
  }

  if (!destino && objetivo === SCOPE_SAMPLE) {
    // No hay muestra guardada (solo el volcado de «Mis datos»): se activa la
    // de fábrica en memoria, que lleva las valoraciones inventadas.
    const factory = buildFactoryCatalog();
    if (!factory) return { ok: false, error: "catalog_unavailable" };
    const changed = activeKey !== LEGACY_CATALOG_ID;
    catalog = factory;
    activeKey = LEGACY_CATALOG_ID;
    try {
      await put("meta", { key: ACTIVE_CATALOG_META_KEY, value: LEGACY_CATALOG_ID, updatedAt: nowIso() });
      await rememberScopeCatalog(objetivo, LEGACY_CATALOG_ID);
    } catch {
      /* sin meta, la sesión ya tiene la muestra de fábrica */
    }
    if (changed) {
      bus.emit("catalog:updated", { id: activeKey, version: getVersion(), count: getSubjects().length }, "catalog");
    }
    return { ok: true, id: activeKey, changed };
  }
  if (!destino) return { ok: true, id: activeKey, changed: false };
  if (destino.key === activeKey) {
    await rememberScopeCatalog(objetivo, activeKey);
    return { ok: true, id: activeKey, changed: false };
  }

  try {
    await activateRecord(destino, objetivo);
    return { ok: true, id: activeKey, changed: true };
  } catch (err) {
    return storeFailure(err);
  }
}

/** Activa un registro guardado y lo recuerda como el catálogo de `scope`. */
async function activateRecord(record, scope) {
  await put("meta", { key: ACTIVE_CATALOG_META_KEY, value: record.key, updatedAt: nowIso() });
  await rememberScopeCatalog(scope || getActiveScope(), record.key);
  catalog = recordToCatalog(record);
  activeKey = record.key;
  bus.emit(
    "catalog:updated",
    { id: activeKey, version: getVersion(), count: getSubjects().length },
    "catalog",
  );
  return { ok: true, id: activeKey };
}

async function setActiveCatalogKey(id) {
  if (!storeReady) return { ok: false, error: "store_unavailable" };
  if (!id) return { ok: false, error: "not_found" };
  try {
    const record = await get("catalogs", id);
    if (!record) return { ok: false, error: "not_found" };
    // El volcado privado es de «Mis datos»: en la muestra no se puede activar.
    if (normalizeScope(getActiveScope()) === SCOPE_SAMPLE && isVolcadoRecord(record)) {
      return { ok: false, error: "scope_conflict" };
    }
    return await activateRecord(record, getActiveScope());
  } catch (err) {
    return storeFailure(err);
  }
}

export function registerCatalog() {
  return registerModule({
    id: "catalog",
    version: "1.0.0",
    api: {
      getSubjects,
      getGroup: getGroupByCode,
      getSubgroups,
      getVersion,
      validate,
      getCatalog,
      getDocent,
      getDocents,
      getProfesor,
      getProfesores,
      getDocentScores,
      difficultyScore,
      listCatalogs,
      getActiveCatalogKey,
      setActiveCatalogKey,
      activateCatalogForScope,
      isSampleOpinions,
      isSampleDifficulties,
      saveCatalog,
      deleteCatalog,
      pruneCatalogs,
      getCatalogById,
      exportCatalog,
      checkForUpdates: () =>
        remote.checkForUpdates().then((res) => {
          // Correlación en Sentry: cada fallo de comprobación remota queda con
          // su motivo tipado (network, http, parse, invalid, store…).
          if (!res || res.ok === false) {
            count("ugr.catalog_check_failed", { reason: (res && res.reason) || "unknown" });
          }
          return res;
        }),
      getCatalogStatus: remote.getCatalogStatus,
    },
    requires: [],
    publishes: ["catalog:loaded", "catalog:updated"],
    subscribes: [],
    start,
  });
}
