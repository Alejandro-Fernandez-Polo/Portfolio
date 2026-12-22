/**
 * Vista del **panel del generador** de `/ugr`.
 *
 * Reúne lo que se toca antes y durante la generación: los filtros y su
 * persistencia, la estrategia, el bloqueo de profesores, el problema que se le
 * pasa al motor, la comprobación de viabilidad (con su caché por firma), el
 * progreso, la cancelación y la tabla de resultados.
 *
 * Es la vista, no el motor: el motor (`src/solver/`) y la construcción del
 * problema (`app/domain/problem.js`) se consumen tal cual, y el puente con el
 * hilo aparte sigue siendo `window.__ugrSolver`. Lo que sí posee es el estado de
 * la pantalla —filtros, estrategia, resultados, viabilidad—, que el monolito lee
 * por `getFilters`/`getStrategy`/`getResults` y el resto de la app refleja por
 * los intents que se le inyectan.
 *
 * `document` y `window` son inyectables (los del IIFE; simulados en tests).
 */

import { blockedEmptySubjects, buildProblem, feasibilitySignature } from "../domain/problem.js";
import { SUBSET_CAP, buildSubsets, mergeResults } from "../domain/subconjuntos.js";
import { escapeHtml } from "../domain/text.js";
import { requireViewDeps } from "./deps.js";

/** Estrategias del generador: etiqueta y pesos que recibe el motor. */
const STRATEGIES = {
  balanced: { label: "Equilibrado", weights: { deadHours: 1, days: 0.8, afternoons: 0.6, mornings: 0, earlyStart: 0.4, loadVariance: 0.5, filters: 1, professor: 0.5 } },
  professors: { label: "Mejores profesores", weights: { professor: 1000, deadHours: 1, days: 0.3, afternoons: 0, mornings: 0, earlyStart: 0.2, loadVariance: 0.2, filters: 1 } },
  compact: { label: "Menos horas muertas", weights: { deadHours: 1000, professor: 1, days: 0.3, afternoons: 0, mornings: 0, earlyStart: 0.2, loadVariance: 0.2, filters: 1 } },
  shortWeek: { label: "Menos días", weights: { days: 1000, deadHours: 1, professor: 0.5, afternoons: 0, mornings: 0, earlyStart: 0.2, loadVariance: 0.2, filters: 1 } },
};

/**
 * Opciones del desplegable de turno, de mañana a tarde. Las dos «solo» son duras
 * (recortan los grupos del otro turno) y las dos «preferente» blandas (solo
 * puntúan). «Indiferente» no escribe filtro.
 */
const TURNO_OPTIONS = [
  ["solo-mañana", "Solo por la mañana"],
  ["mañana", "Preferente por la mañana"],
  ["indiferente", "Indiferente"],
  ["tarde", "Preferente por la tarde"],
  ["solo-tarde", "Solo por la tarde"],
];

/** Nombre legible de cada filtro para los avisos de «no hay horario». */
const FILTER_LABELS = {
  freeDays: "Días libres",
  maxDays: "Máx. días con clase",
  maxMorningDays: "Máx. días de mañana",
  maxAfternoonDays: "Máx. días de tarde",
  earliestStart: "No empezar antes de",
  latestEnd: "No acabar después de",
  blockGroups: "Bloquear profesores",
  fullGroups: "Grupos llenos",
  preferTurno: "Turno",
  maxGaps: "Máx. huecos",
  sameTheoryPerCourse: "Mismo grupo de teoría por curso",
  samePracticePerCourse: "Mismo grupo de teoría y prácticas",
};

/** Clave de `localStorage` de los filtros. */
const FILTERS_KEY = "ugr-solver-filters";
/** Clave de `localStorage` de la estrategia. */
const STRATEGY_KEY = "ugr-solver-strategy";
/** Clave de `localStorage` del máximo de asignaturas por horario (0 = sin tope). */
const MAX_SUBJECTS_KEY = "ugr-solver-max-subjects";

/**
 * @param {Object} deps dependencias del monolito.
 * @param {Document} deps.document raíz DOM.
 * @param {Window} deps.window ventana (`localStorage` y el puente `__ugrSolver`).
 * @param {() => Object} deps.getState estado corriente (selección y perfil).
 * @param {() => Array} deps.getSubjects catálogo activo.
 * @param {() => Array<string>} deps.getPassedCodes asignaturas superadas.
 * @param {Array<string>} deps.filterTypes tipos de filtro admitidos.
 * @param {() => boolean} deps.isIgnoringDocents lee el modo «ignorar profesores».
 * @param {Array<string>} deps.weekdays días laborables.
 * @param {Object} deps.dayLabels nombre de cada día.
 * @param {(clave: string) => Object|null} deps.getDocentInfo asignación de un grupo.
 * @param {(codigo: string, letra: string) => Object|null} deps.getProfesorInfo perfil de un grupo.
 * @param {(codigo: string, letra: string) => ?} deps.getDificultad dificultad del grupo (o `null`).
 * @param {(d: ?) => string} deps.difficultyToken token CSS del color de la dificultad.
 * @param {(d: ?) => number|null} deps.difficultyScore peso de la dificultad.
 * @param {() => boolean} deps.hasSelectedInTerm ¿hay selección en el cuatrimestre?
 * @param {() => void} deps.onResultsCleared los resultados se han vaciado (reiniciar la página de la tabla).
 * @param {() => void} deps.onResultsReady los resultados están listos (repintar la tabla de configuraciones).
 * @param {(resultado: Object) => void} deps.onSaveResult guardar un resultado como configuración.
 * @param {(mensaje: string, tipo: string) => void} deps.notify aviso al usuario.
 * @returns {Object} la vista montada.
 */
export function createSolverView({
  document,
  window,
  getState,
  getSubjects,
  getPassedCodes,
  filterTypes,
  isIgnoringDocents,
  weekdays,
  dayLabels,
  getDocentInfo,
  getProfesorInfo,
  getDificultad,
  difficultyToken,
  difficultyScore,
  hasSelectedInTerm,
  onResultsCleared,
  onResultsReady,
  onSaveResult,
  onFilterChange = () => {},
  notify,
}) {
  requireViewDeps("createSolverView", { document, window, getState, getSubjects, getPassedCodes, filterTypes, isIgnoringDocents, weekdays, dayLabels, getDocentInfo, getProfesorInfo, getDificultad, difficultyToken, difficultyScore, hasSelectedInTerm, onResultsCleared, onResultsReady, onSaveResult, notify });

  // Filtros y estrategia: se leen al montar (el IIFE ya no los lee antes).
  let filters = leerFiltros();
  let strategy = leerEstrategia();
  /** Resultados de la última generación (los pinta la tabla de configuraciones). */
  let results = [];
  /** Asignatura elegida en el desplegable de «Grupos llenos». Sobrevive al repintado. */
  let grupoLlenoAsignatura = "";
  /** ¿El bloque «Grupos llenos» está desplegado? Se conserva al añadir o quitar. */
  let gruposLlenosAbiertos = false;
  /** Selección con la que se pintó el panel: evita repintarlo sin cambios. */
  let seleccionPintada = "";
  let busy = false;
  let runSeq = 0;
  let idSeq = 1000000000;

  // Viabilidad: si el motor dice que no hay ninguna combinación, el botón queda
  // bloqueado; la marca evita repetir la consulta sin cambios.
  let infeasible = false;
  let feasibilityTimer = null;
  let feasibilitySeq = 0;
  let feasibilityKey = "";

  function leerFiltros() {
    try {
      const parsed = JSON.parse(window.localStorage.getItem(FILTERS_KEY) || "[]");
      if (!Array.isArray(parsed)) return [];
      return parsed.filter((f) => f && filterTypes.includes(f.type));
    } catch {
      return [];
    }
  }

  function leerEstrategia() {
    const guardada = window.localStorage.getItem(STRATEGY_KEY) || "balanced";
    return STRATEGIES[guardada] ? guardada : "balanced";
  }

  const el = (id) => document.getElementById(id);
  const find = (type) => filters.find((f) => f.type === type);
  const guardarFiltros = () => {
    window.localStorage.setItem(FILTERS_KEY, JSON.stringify(filters));
  };
  const guardarEstrategia = () => {
    window.localStorage.setItem(STRATEGY_KEY, strategy);
  };

  /**
   * Máximo de asignaturas por horario: 0 = sin tope (entran todas las
   * seleccionadas). Se guarda con las preferencias del panel porque es eso, una
   * preferencia de la generación, y sobrevive al reload como los filtros.
   */
  function leerMaxSubjects() {
    try {
      const n = parseInt(window.localStorage.getItem(MAX_SUBJECTS_KEY) || "0", 10);
      return Number.isFinite(n) && n > 0 ? Math.min(30, n) : 0;
    } catch {
      return 0;
    }
  }

  function guardarMaxSubjects(valor) {
    const n = Math.max(0, Math.min(30, parseInt(valor, 10) || 0));
    try {
      window.localStorage.setItem(MAX_SUBJECTS_KEY, String(n));
    } catch {
      /* modo degradado: sin almacenamiento se queda en memoria */
    }
    return n;
  }

  function setFilter(type, value) {
    filters = filters.filter((f) => f.type !== type);
    if (value !== null && value !== undefined && value !== "") {
      filters.push({ type, value, weight: 1 });
    }
    guardarFiltros();
    // Cualquier cambio de filtro puede dejar el problema sin solución: se
    // comprueba (con debounce) para avisar y bloquear el botón si no hay nada.
    scheduleFeasibility();
    if (typeof onFilterChange === "function") onFilterChange();
  }

  /** Aplica filtros y estrategia de golpe (los trae la restauración de un enlace). */
  function applyFilters(nuevosFiltros, nuevaEstrategia) {
    filters = nuevosFiltros;
    guardarFiltros();
    // Un enlace viejo puede traer una estrategia retirada («Priorizar
    // mañana/tarde»): se cae a «Equilibrado» en vez de quedarse sin preset.
    strategy = STRATEGIES[nuevaEstrategia] ? nuevaEstrategia : "balanced";
    guardarEstrategia();
    if (typeof onFilterChange === "function") onFilterChange();
  }

  /** La estrategia de profesores depende de datos que el modo apagado retira. */
  function onIgnoreDocentsChanged() {
    if (isIgnoringDocents() && strategy === "professors") {
      strategy = "balanced";
      guardarEstrategia();
    }
  }

  // ─── El problema que se le pasa al motor ─────────────────────

  function buildProblemActual() {
    return buildProblem({
      selectedSubjects: getState().selectedSubjects,
      catalog: getSubjects(),
      cuatrimestre: getState().cuatrimestreActivo,
      passedCodes: getPassedCodes(),
      filters,
      ignoreDocents: isIgnoringDocents(),
      dificultad: getDificultad,
      difficultyScore,
    });
  }

  function sinGrupos(problem) {
    return blockedEmptySubjects(problem, {
      subjects: getSubjects(),
      blocked: find("blockGroups")?.value || [],
      fullGroups: find("fullGroups")?.value || [],
      ignoreDocents: isIgnoringDocents(),
    });
  }

  // ─── Comprobación de viabilidad ──────────────────────────────

  /**
   * Nombra las asignaturas que se quedan sin ningún grupo al aplicar los
   * filtros duros (p. ej. una optativa sin clases de tarde): así el aviso dice
   * cuál sobra en vez de culpar a toda la selección.
   */
  function detalleSinOpciones(problem) {
    const bridge = window.__ugrSolver;
    if (!bridge || typeof bridge.diagnose !== "function") return "";
    try {
      const r = bridge.diagnose(problem, { apellido: getState().apellido });
      const codes = Array.isArray(r && r.withoutOptions) ? r.withoutOptions : [];
      if (!codes.length) return "";
      return `${codes.join(", ")} ${codes.length === 1 ? "no tiene" : "no tienen"} ningún grupo que cumpla esos filtros.`;
    } catch {
      return "";
    }
  }

  /** Filtros activos con su nombre, para que el aviso diga cuál sobra. */
  function filtrosActivosTexto() {
    return filters
      .map((f) => {
        const nombre = FILTER_LABELS[f.type] || f.type;
        if (f.type === "preferTurno") return `${nombre}: ${f.value}`;
        if (f.type === "maxDays" || f.type === "maxMorningDays" || f.type === "maxAfternoonDays") {
          return `${nombre}: ${f.value}`;
        }
        return nombre;
      })
      .join(", ");
  }

  function mensajeSinHorario(problem) {
    const detalle = detalleSinOpciones(problem);
    if (detalle) return `Ningún horario cumple esos filtros: ${detalle}`;
    const activos = filtrosActivosTexto();
    if (activos) {
      return `Ningún horario cumple esos filtros. Activos: ${activos}. Prueba a quitar alguno o a cambiar la selección.`;
    }
    return "Ningún horario cumple esos filtros. Prueba a quitar algún filtro o cambiar la selección.";
  }

  function setFeasibilityMessage(text, active) {
    const bloque = el("solver-feasibility");
    if (bloque) {
      bloque.textContent = text;
      bloque.classList.toggle("is-blocking", active === true);
    }
    infeasible = active === true;
    refreshGenerateButton();
  }

  /** La comprobación con debounce: tocar varios filtros seguidos deja una consulta. */
  function scheduleFeasibility() {
    if (feasibilityTimer) window.clearTimeout(feasibilityTimer);
    feasibilityTimer = window.setTimeout(runFeasibilityCheck, 300);
  }

  async function runFeasibilityCheck() {
    feasibilityTimer = null;
    const bridge = window.__ugrSolver;
    let problem;
    try {
      problem = buildProblemActual();
    } catch {
      return; // dominio aún sin montar: no hay nada que comprobar
    }
    // Solo con un tope que recorte la selección (tope < nº de asignaturas) se
    // busca un subconjunto: ahí no se puede decir «no hay» mirando el conjunto
    // completo porque bloquearía casos con solución. Si el tope no recorta
    // nada, la comprobación sigue valiendo y evita el «0 horarios» mudo.
    const tope = leerMaxSubjects();
    if (tope > 0 && tope < problem.subjects.length) {
      setFeasibilityMessage("", false);
      feasibilityKey = "";
      return;
    }
    if (!bridge || typeof bridge.checkFeasible !== "function" || problem.subjects.length === 0) {
      // Sin asignaturas no hay nada que generar, así que no se bloquea nada.
      setFeasibilityMessage("", false);
      feasibilityKey = feasibilitySignature(problem);
      return;
    }
    const key = feasibilitySignature(problem);
    if (key === feasibilityKey) return;
    feasibilityKey = key;

    const seq = ++feasibilitySeq;
    let result;
    try {
      result = await bridge.checkFeasible(problem, { apellido: getState().apellido });
    } catch {
      result = { feasible: null };
    }
    if (seq !== feasibilitySeq) return; // llegó tarde: hay otra consulta en curso
    if (result && result.feasible === false) {
      const detalle = detalleSinOpciones(problem);
      const activos = filtrosActivosTexto();
      setFeasibilityMessage(
        detalle
          ? `Ningún horario cumple esos filtros: ${detalle}`
          : activos
            ? `Ningún horario cumple esos filtros. Activos: ${activos}. Prueba a quitar alguno.`
            : "Ningún horario cumple esos filtros.",
        true,
      );
    } else if (result && result.feasible === null) {
      setFeasibilityMessage("No se pudo comprobar si hay alguna combinación: hay demasiadas posibilidades.", false);
    } else {
      setFeasibilityMessage("", false);
    }
  }

  // ─── El botón de generar y el estado de la generación ────────

  /**
   * El botón está libre solo si hay selección, no hay trabajo en curso y la
   * comprobación de viabilidad no ha dicho que no hay ninguna combinación.
   */
  function refreshGenerateButton() {
    const gen = el("btn-solver-generate");
    if (gen) gen.disabled = busy || !hasSelectedInTerm() || infeasible;
  }

  function setStatus(text) {
    const estado = el("solver-status");
    if (estado) estado.textContent = text || "";
  }

  function setBusy(busy_) {
    busy = busy_;
    const cancelar = el("btn-solver-cancel");
    const progreso = el("solver-progress");
    refreshGenerateButton();
    if (cancelar) cancelar.style.display = busy ? "" : "none";
    if (progreso) progreso.style.display = busy ? "" : "none";
  }

  function setProgress(stats) {
    const fill = el("solver-progress-fill");
    if (!fill || !stats) return;
    const pct = Math.min(95, ((stats.nodes || 0) / 20000) * 100);
    fill.style.width = pct + "%";
    // Con tope de asignaturas hay una pasada por subconjunto: el contador dice
    // por cuál va, que si no parece que se ha quedado parado.
    const prefijo = stats.total ? `(${stats.subset}/${stats.total}) ` : "";
    setStatus(`${prefijo}${stats.found || 0} soluciones · ${stats.nodes || 0} nodos`);
  }

  /**
   * Resultado del motor como configuración de la tabla. Con tope de asignaturas
   * se apunta también **qué se quedó fuera**: es lo que distingue dos horarios
   * de 5 asignaturas entre sí, y sin eso la fila no se explica.
   *
   * @param {Object} item resultado del motor.
   * @param {number} index posición en la tanda.
   * @param {string[]|null} [codes] selección completa cuando hay tope.
   * @returns {Object} configuración para la tabla.
   */
  function toConfig(item, index, codes = null) {
    const elegida = STRATEGIES[strategy] ? strategy : "balanced";
    const config = {
      id: idSeq++,
      name: `Generado ${index + 1} · ${STRATEGIES[elegida].label}`,
      selectedSubjects: { ...item.selectedSubjects },
      groupChoices: JSON.parse(JSON.stringify(item.groupChoices)),
      apellido: getState().apellido,
      turnoPreferente: getState().turnoPreferente,
      solver: true,
      strategy: elegida,
      cost: item.cost,
      deadHours: item.costBreakdown ? item.costBreakdown.deadHours : null,
    };
    if (Array.isArray(codes)) {
      const fuera = codes.filter((code) => !item.selectedSubjects[code]);
      if (fuera.length) config.excluded = fuera;
    }
    return config;
  }

  async function run() {
    if (busy) return;
    const bridge = window.__ugrSolver;
    if (!bridge) {
      setStatus("El motor no está disponible.");
      return;
    }
    const problem = buildProblemActual();
    if (problem.subjects.length === 0) {
      setStatus(problem.excludedPassed.length
        ? "Todas las asignaturas seleccionadas de este cuatrimestre están superadas."
        : "No hay asignaturas seleccionadas en este cuatrimestre.");
      return;
    }
    const empty = sinGrupos(problem);
    if (empty.length) {
      setStatus(`El bloqueo de profesores o los grupos llenos dejan sin grupos: ${empty.join(", ")}.`);
      return;
    }
    const kInput = el("solver-topk");
    const k = Math.max(1, Math.min(500, parseInt(kInput?.value || "200", 10) || 200));

    // Tope de asignaturas: el motor asigna todas las del problema, así que «de
    // estas 7 quiero 5» se resuelve pidiéndole una pasada por cada subconjunto y
    // juntando los resultados. Con el tope igual o mayor que la selección no hay
    // nada que elegir y se genera como siempre.
    const maxSubjects = leerMaxSubjects();
    const plan = maxSubjects > 0
      ? buildSubsets(problem.subjects, maxSubjects)
      : { reason: "sin-tope", subsets: [], total: 0, cap: SUBSET_CAP };
    if (plan.reason === "demasiadas") {
      setStatus(
        `Con ${maxSubjects} asignaturas salen ${plan.total} combinaciones y el tope es ${plan.cap}. ` +
        "Quita alguna asignatura de la selección o sube el máximo.",
      );
      return;
    }

    const weights = (STRATEGIES[strategy] || STRATEGIES.balanced).weights;
    const runId = ++runSeq;
    results = [];
    onResultsCleared();
    setBusy(true);
    setStatus("Generando…");
    try {
      let items = [];
      let approximate = false;
      let fromCache = false;
      if (plan.subsets.length) {
        fromCache = true;
        for (let i = 0; i < plan.subsets.length; i++) {
          if (runId !== runSeq) return; // cancelado entre subconjunto y subconjunto
          setStatus(`Generando… (${i + 1}/${plan.subsets.length} combinaciones de ${maxSubjects})`);
          const subProblem = { ...problem, subjects: plan.subsets[i] };
          const result = await bridge.solveTopK(subProblem, {
            k,
            weights,
            apellido: getState().apellido,
            onProgress: (stats) => {
              if (runId === runSeq) setProgress({ ...stats, subset: i + 1, total: plan.subsets.length });
            },
          });
          if (runId !== runSeq) return;
          items.push(...(result.items || []));
          approximate = approximate || !!result.stats.approximate;
          fromCache = fromCache && !!result.fromCache;
        }
        items = mergeResults(items, k);
      } else {
        const result = await bridge.solveTopK(problem, {
          k,
          weights,
          apellido: getState().apellido,
          onProgress: (stats) => {
            if (runId === runSeq) setProgress(stats);
          },
        });
        if (runId !== runSeq) return;
        items = result.items || [];
        approximate = !!result.stats.approximate;
        fromCache = !!result.fromCache;
      }

      results = items.map((item, index) => toConfig(item, index, plan.subsets.length ? problem.subjects : null));
      onResultsReady();
      const approx = approximate ? " (aprox.)" : "";
      // El número solo no dice nada: quien está en el mundo de muestra no sabe
      // de dónde sale esa «superada», así que se nombran las asignaturas y se
      // puede mirar en Progreso si la marca o la convalidación es suya.
      const superadas = problem.excludedPassed;
      const omitted = superadas.length
        ? ` · ${superadas.length} ${superadas.length === 1 ? "superada omitida" : "superadas omitidas"} (${superadas.join(", ")})`
        : "";
      const tanda = plan.subsets.length
        ? ` · ${plan.subsets.length} combinaciones de ${maxSubjects} asignaturas`
        : "";
      if (!results.length && plan.subsets.length) {
        setStatus(
          `Ninguna de las ${plan.subsets.length} combinaciones de ${maxSubjects} asignaturas tiene horario ` +
          "con estos filtros. Prueba con menos asignaturas o quita filtros.",
        );
      } else if (!results.length) {
        setStatus(mensajeSinHorario(problem));
      } else {
        setStatus(`${results.length} horarios generados${approx}${tanda}${fromCache ? " · caché" : ""}${omitted}`);
      }
    } catch (err) {
      if (runId === runSeq) setStatus("Error: " + (err && err.message ? err.message : err));
    } finally {
      if (runId === runSeq) setBusy(false);
    }
  }

  function cancel() {
    runSeq++;
    if (window.__ugrSolver) window.__ugrSolver.cancel();
    setBusy(false);
    setStatus("Generación cancelada.");
  }

  /** Guardar un resultado del solver como configuración propia. */
  function saveResult(id) {
    const cfg = results.find((c) => c.id === id);
    if (!cfg) return;
    onSaveResult(cfg);
    notify("Horario guardado", "success");
    onResultsReady();
  }

  /** El catálogo ha cambiado: fuera resultados y estado del panel. */
  function clear() {
    if (busy) cancel();
    results = [];
    setStatus("");
  }

  // ─── El panel de filtros ─────────────────────────────────────

  function professorOptions() {
    const byName = new Map();
    const add = (name, key, code, dificultad) => {
      if (!name) return;
      if (!byName.has(name)) {
        byName.set(name, { name, dificultad: dificultad || null, keys: [], subjects: new Set() });
      }
      const entry = byName.get(name);
      entry.keys.push(key);
      entry.subjects.add(code);
      // La insignia del panel es la primera valoración que se conozca: da igual
      // si viene de una teoría o de unas prácticas.
      if (!entry.dificultad && dificultad) entry.dificultad = dificultad;
    };
    getSubjects().forEach((s) => {
      (s.grupos || []).forEach((g) => {
        const key = `${s.codigo}-${g.letra}`;
        const info = getDocentInfo(key);
        if (!info || !info.name) return;
        add(info.name, key, s.codigo, (getProfesorInfo(s.codigo, g.letra) || {}).dificultad);
        // Los subgrupos de prácticas también son asignaciones: un profesor que
        // solo da prácticas tiene que poder bloquearse y contar en el coste.
        const subgrupos = (g.practicas && Array.isArray(g.practicas.subgrupos)) ? g.practicas.subgrupos : [];
        subgrupos.forEach((subgrupo) => {
          const clave = `${s.codigo}-${subgrupo}`;
          const infoSub = getDocentInfo(clave);
          if (!infoSub || !infoSub.name) return;
          add(infoSub.name, clave, s.codigo, (getProfesorInfo(s.codigo, subgrupo) || {}).dificultad);
        });
      });
    });
    return [...byName.values()].sort((a, b) => a.name.localeCompare(b.name));
  }

  function toggleProfessorBlock(name, blocked, options) {
    const option = options.find((o) => o.name === name);
    if (!option) return;
    const set = new Set(find("blockGroups")?.value || []);
    option.keys.forEach((k) => {
      if (blocked) set.add(k);
      else set.delete(k);
    });
    setFilter("blockGroups", set.size ? [...set] : null);
  }

  // ─── Grupos llenos ─────────────────────────────────────────
  // Plazas agotadas al matricularse. Se guardan como filtro duro (`fullGroups`)
  // con la misma clave que el bloqueo de profesores —`SO-A` es el grupo de
  // teoría y sus prácticas—, pero van en un filtro aparte: «Ignorar profesores»
  // retira el del panel de profesores, no este. Solo se marcan letras de
  // teoría: los subgrupos de prácticas van asociados a su grupo. Y solo las de
  // asignaturas **seleccionadas**: marcar plazas de una que no se cursa no
  // tiene sentido y llenaría la lista de ruido.

  /** Códigos seleccionados (el mapa `codigo → true` del estado). */
  function selectedCodes() {
    const sel = getState().selectedSubjects || {};
    return new Set(Object.keys(sel).filter((codigo) => sel[codigo]));
  }

  /** Firma barata de la selección, para no repintar el panel sin motivo. */
  function seleccionFirma() {
    return [...selectedCodes()].sort().join("|");
  }

  /** Materias seleccionadas que tienen grupos: el universo de «Grupos llenos». */
  function subjectsWithGroups() {
    const seleccion = selectedCodes();
    return getSubjects().filter(
      (s) => seleccion.has(s.codigo) && Array.isArray(s.grupos) && s.grupos.length > 0,
    );
  }

  /** Opciones del desplegable: solo letras de teoría (las prácticas van con su grupo). */
  function fullGroupOptions(codigo) {
    const subject = subjectsWithGroups().find((s) => s.codigo === codigo);
    if (!subject) return '<option value="">Grupo…</option>';
    const letras = [...new Set(subject.grupos.map((g) => g.letra))];
    return '<option value="">Grupo…</option>' +
      letras
        .map((letra) => {
          const grupo = subject.grupos.find((g) => g.letra === letra);
          const turno = grupo && grupo.turno ? ` (${grupo.turno})` : "";
          return `<option value="${escapeHtml(letra)}">${escapeHtml(letra)}${escapeHtml(turno)}</option>`;
        })
        .join("");
  }

  /** Etiqueta legible de una clave `CODIGO-LETRA`. */
  function fullGroupLabel(key) {
    const corte = key.lastIndexOf("-");
    return `${key.slice(0, corte)} × Grupo ${key.slice(corte + 1)}`;
  }

  /** Añade una clave al filtro sin duplicados; `null` si no queda ninguna. */
  function updateFullGroups(mutar) {
    const set = new Set(find("fullGroups")?.value || []);
    mutar(set);
    setFilter("fullGroups", set.size ? [...set] : null);
  }

  /**
   * Quita los grupos llenos de asignaturas que ya no están seleccionadas.
   * Devuelve `true` si la lista cambió (hay que repintar y guardar).
   */
  function podarGruposLlenos() {
    const seleccion = selectedCodes();
    const llenos = find("fullGroups")?.value || [];
    const vigentes = llenos.filter((key) => seleccion.has(key.slice(0, key.lastIndexOf("-"))));
    if (vigentes.length === llenos.length) return false;
    setFilter("fullGroups", vigentes.length ? vigentes : null);
    return true;
  }

  /**
   * La selección ha cambiado: se podan las claves huérfanas y se refresca el
   * desplegable, que solo ofrece asignaturas seleccionadas. Si nada cambió no
   * se repinta: `updateAll` llama aquí en cada interacción.
   */
  function onSelectionChanged() {
    const podado = podarGruposLlenos();
    if (!podado && seleccionFirma() === seleccionPintada) return;
    if (grupoLlenoAsignatura && !selectedCodes().has(grupoLlenoAsignatura)) {
      grupoLlenoAsignatura = "";
    }
    renderPanel();
  }

  /** Datos que comparten los dos paneles de filtros (generador y configuraciones). */
  function blockContext() {
    const ignoring = isIgnoringDocents();
    const profOptions = ignoring ? [] : professorOptions();
    const blocked = new Set(find("blockGroups")?.value || []);
    const blockedCount = profOptions.filter((o) => o.keys.every((k) => blocked.has(k))).length;
    return {
      ignoring,
      profOptions,
      blocked,
      blockedCount,
      llenos: find("fullGroups")?.value || [],
      candidatas: subjectsWithGroups(),
    };
  }

  const blockId = (base, prefix) => (prefix ? `${base}-${prefix}` : base);

  function fullGroupsBlockHtml(prefix, ctx) {
    const id = (name) => blockId(name, prefix);
    let html = '<div class="solver-prof-block">';
    html += `<button type="button" class="btn btn-sm btn-secondary" id="${id("btn-toggle-full-groups")}" aria-expanded="${gruposLlenosAbiertos ? "true" : "false"}" title="Apunta grupos sin plazas: el generador no los usará">Grupos llenos${ctx.llenos.length ? ` (${ctx.llenos.length})` : ""}</button>`;
    html += `<div class="solver-prof-body" id="${id("solver-full-groups-body")}" style="display:${gruposLlenosAbiertos ? "block" : "none"}">`;
    if (ctx.candidatas.length === 0) {
      html += '<p class="empty-state">Selecciona asignaturas para poder marcar sus grupos como llenos.</p>';
    } else {
      html += '<div class="solver-filter-row">';
      html += `<select id="${id("full-group-subject")}" aria-label="Asignatura con grupos llenos">`;
      html += '<option value="">Asignatura…</option>';
      ctx.candidatas.forEach((s) => {
        html += `<option value="${escapeHtml(s.codigo)}">${escapeHtml(s.nombre)} (${escapeHtml(s.curso)}º)</option>`;
      });
      html += "</select>";
      html += `<select id="${id("full-group-value")}" aria-label="Grupo de teoría lleno">${fullGroupOptions(grupoLlenoAsignatura)}</select>`;
      html += `<button type="button" class="btn btn-sm btn-secondary" id="${id("btn-add-full-group")}">+ Añadir</button>`;
      html += "</div>";
      if (ctx.llenos.length) {
        html += '<div class="block-filters-active">';
        ctx.llenos.forEach((key) => {
          const label = escapeHtml(fullGroupLabel(key));
          html += `<span class="block-chip">${label}<button type="button" class="block-chip-remove" data-full-group-remove="${escapeHtml(key)}" aria-label="Quitar ${label}" title="Quitar ${label}">\u00D7</button></span>`;
        });
        html += "</div>";
      }
    }
    html += "</div></div>";
    return html;
  }

  function profBlockHtml(prefix, ctx) {
    const id = (name) => blockId(name, prefix);
    let html = '<div class="solver-prof-block">';
    html += `<button type="button" class="btn btn-sm btn-secondary" id="${id("btn-toggle-solver-profs")}" data-prof-toggle aria-expanded="false" title="Quita del horario los grupos de los profesores que marques">Bloquear profesores${ctx.blockedCount ? ` (${ctx.blockedCount})` : ""}</button>`;
    html += `<div class="solver-prof-body" id="${id("solver-profs-body")}" style="display:none">`;
    html += `<input type="search" class="solver-prof-search" id="${id("solver-prof-search")}" placeholder="Buscar profesor o asignatura…" aria-label="Buscar profesor o asignatura" autocomplete="off" spellcheck="false">`;
    html += `<div class="solver-prof-list" id="${id("solver-prof-list")}">`;
    if (ctx.profOptions.length === 0) {
      html += '<p class="empty-state">No hay datos de profesores.</p>';
    } else {
      ctx.profOptions.forEach((o) => {
        const isBlocked = o.keys.every((k) => ctx.blocked.has(k));
        const subjects = [...o.subjects].sort().join(", ");
        const diff = o.dificultad ? difficultyToken(o.dificultad) : "";
        const nombreSeguro = escapeHtml(o.name);
        const subjectsSeguro = escapeHtml(subjects);
        html += `<label class="solver-prof-item" data-search="${escapeHtml(o.name.toLowerCase())} ${escapeHtml(subjects.toLowerCase())}">`;
        html += `<input type="checkbox" data-prof-name="${nombreSeguro}" ${isBlocked ? "checked" : ""}>`;
        html += `<span class="solver-prof-diff" style="background:${escapeHtml(diff)}"></span>`;
        html += `<span class="solver-prof-name">${nombreSeguro}</span>`;
        html += `<span class="solver-prof-meta">${subjectsSeguro}</span>`;
        html += "</label>";
      });
    }
    html += "</div></div></div>";
    return html;
  }

  /** Actualiza las etiquetas y las casillas de los dos paneles tras bloquear. */
  function syncProfessorBlocks() {
    const ctx = blockContext();
    for (const panel of [el("solver-filters-panel"), el("block-filters-panel")]) {
      if (!panel) continue;
      const toggle = panel.querySelector("[data-prof-toggle]");
      if (toggle) {
        toggle.textContent = `Bloquear profesores${ctx.blockedCount ? ` (${ctx.blockedCount})` : ""}`;
      }
      panel.querySelectorAll("[data-prof-name]").forEach((cb) => {
        const option = ctx.profOptions.find((o) => o.name === cb.dataset.profName);
        if (option) cb.checked = option.keys.every((k) => ctx.blocked.has(k));
      });
    }
  }

  /** Los mismos dos bloques de filtros, también en la sección de configuraciones. */
  function renderFilterBlocksTarget() {
    const target = el("block-filters-panel");
    if (!target) return;
    const activo = document.activeElement;
    const foco =
      activo && target.contains(activo)
        ? { id: activo.id || "", prof: activo.dataset.profName || "" }
        : null;
    const ctx = blockContext();
    target.innerHTML =
      '<div class="config-filter-blocks">' +
      fullGroupsBlockHtml("cfg", ctx) +
      (ctx.ignoring ? "" : profBlockHtml("cfg", ctx)) +
      "</div>";
    bindBlockPanel(target, "cfg", ctx);
    if (foco) {
      const destino = foco.prof
        ? [...target.querySelectorAll("[data-prof-name]")].find((node) => node.dataset.profName === foco.prof)
        : foco.id
          ? target.querySelector(`#${foco.id}`)
          : null;
      if (destino && typeof destino.focus === "function") destino.focus();
    }
  }

  function bindBlockPanel(panel, prefix, ctx) {
    const id = (name) => blockId(name, prefix);
    const q = (name) => panel.querySelector(`#${id(name)}`);

    const fullToggle = q("btn-toggle-full-groups");
    const fullBody = q("solver-full-groups-body");
    if (fullToggle && fullBody) {
      fullToggle.addEventListener("click", () => {
        gruposLlenosAbiertos = fullBody.style.display === "none";
        fullBody.style.display = gruposLlenosAbiertos ? "block" : "none";
        fullToggle.setAttribute("aria-expanded", String(gruposLlenosAbiertos));
      });
    }
    const fullSubject = q("full-group-subject");
    const fullValue = q("full-group-value");
    if (fullSubject) {
      fullSubject.value = grupoLlenoAsignatura;
      fullSubject.addEventListener("change", () => {
        grupoLlenoAsignatura = fullSubject.value;
        if (fullValue) fullValue.innerHTML = fullGroupOptions(grupoLlenoAsignatura);
      });
    }
    const fullAdd = q("btn-add-full-group");
    if (fullAdd) {
      fullAdd.addEventListener("click", () => {
        const codigo = fullSubject ? fullSubject.value : "";
        const grupo = fullValue ? fullValue.value : "";
        if (!codigo || !grupo) return; // sin los dos lados no hay nada que añadir
        grupoLlenoAsignatura = codigo;
        gruposLlenosAbiertos = true;
        updateFullGroups((set) => set.add(`${codigo}-${grupo}`));
        renderPanel();
      });
    }
    panel.querySelectorAll("[data-full-group-remove]").forEach((btn) => {
      btn.addEventListener("click", () => {
        gruposLlenosAbiertos = true;
        updateFullGroups((set) => set.delete(btn.dataset.fullGroupRemove));
        renderPanel();
      });
    });

    const profToggle = q("btn-toggle-solver-profs");
    const profBody = q("solver-profs-body");
    if (profToggle && profBody) {
      profToggle.addEventListener("click", () => {
        const abierto = profBody.style.display === "none";
        profBody.style.display = abierto ? "block" : "none";
        profToggle.setAttribute("aria-expanded", String(abierto));
      });
    }
    const profSearch = q("solver-prof-search");
    if (profSearch) {
      profSearch.addEventListener("input", () => {
        const qtext = profSearch.value.trim().toLowerCase();
        panel.querySelectorAll(".solver-prof-item").forEach((item) => {
          item.style.display = !qtext || item.dataset.search.includes(qtext) ? "" : "none";
        });
      });
    }
    panel.querySelectorAll("[data-prof-name]").forEach((cb) => {
      cb.addEventListener("change", () => {
        toggleProfessorBlock(cb.dataset.profName, cb.checked, ctx.profOptions);
        syncProfessorBlocks();
      });
    });
  }

  function renderPanel() {
    const panel = el("solver-filters-panel");
    if (!panel) return;
    // El panel se reescribe entero al cambiar un filtro: se guarda qué control
    // tenía el foco para devolvérselo después del repintado.
    const activo = document.activeElement;
    const foco =
      activo && panel.contains(activo)
        ? { id: activo.id || "", dia: activo.dataset.solverDay || "", prof: activo.dataset.profName || "" }
        : null;

    const maxDays = find("maxDays")?.value;
    const maxMorning = find("maxMorningDays")?.value;
    const maxAfternoon = find("maxAfternoonDays")?.value;
    const turno = find("preferTurno")?.value || "indiferente";
    const earliestStart = find("earliestStart")?.value || "";
    const latestEnd = find("latestEnd")?.value || "";
    const sameTheory = find("sameTheoryPerCourse")?.value === true;
    const samePractice = find("samePracticePerCourse")?.value === true;
    // Con «Ignorar profesores» no se construyen las opciones: ni se pinta el
    // bloque ni se ofrece el preset «Mejores profesores».
    const ctx = blockContext();
    const ignoring = ctx.ignoring;

    let html = "";
    html += '<div class="solver-filter-row">';
    html += '<label>Preferencia <select id="solver-strategy" title="Cómo ordena el generador los horarios">';
    Object.entries(STRATEGIES).forEach(([key, s]) => {
      if (ignoring && key === "professors") return;
      html += `<option value="${key}" ${strategy === key ? "selected" : ""}>${s.label}</option>`;
    });
    html += "</select></label>";
    // «Ignorar profesores» vive en la sección «Profesores» (donde está el
    // dato); aquí solo se refleja: sin profesores no hay preset ni bloqueo.
    html += "</div>";
    html += '<div class="solver-filter-row">';
    html += '<span class="solver-filter-label">Días libres:</span>';
    weekdays.forEach((d) => {
      const active = (find("freeDays")?.value || []).includes(d);
      const nombre = dayLabels[d];
      // Visible en corto (cabe en una línea); el nombre entero va en el
      // `aria-label` del control y en el `title`.
      html += `<label class="solver-day-check" title="${nombre}"><input type="checkbox" data-solver-day="${d}" aria-label="${nombre}" ${active ? "checked" : ""}> <span>${nombre.slice(0, 3)}</span></label>`;
    });
    html += "</div>";

    html += '<div class="solver-filter-row">';
    html += `<label>Máx. días con clase <input type="number" id="solver-max-days" min="0" max="5" value="${escapeHtml(maxDays ?? "")}"></label>`;
    html += `<label>Máx. días de mañana <input type="number" id="solver-max-morning" min="0" max="5" value="${escapeHtml(maxMorning ?? "")}"></label>`;
    html += `<label>Máx. días de tarde <input type="number" id="solver-max-afternoon" min="0" max="5" value="${escapeHtml(maxAfternoon ?? "")}"></label>`;
    html += "</div>";

    html += '<div class="solver-filter-row">';
    html += '<label>Turno <select id="solver-prefer-turno">';
    TURNO_OPTIONS.forEach(([value, label]) => {
      html += `<option value="${value}" ${turno === value ? "selected" : ""}>${label}</option>`;
    });
    html += "</select></label>";
    html += `<label>No empezar antes de <input type="time" id="solver-earliest-start" value="${escapeHtml(earliestStart)}"></label>`;
    html += `<label>No acabar después de <input type="time" id="solver-latest-end" value="${escapeHtml(latestEnd)}"></label>`;
    html += "</div>";

    // Mismo grupo por curso. El segundo check exige el primero, así que se queda
    // deshabilitado (y desmarcado) mientras no esté activo.
    html += '<div class="solver-filter-row">';
    html += `<label class="solver-same-group"><input type="checkbox" id="solver-same-theory"${sameTheory ? " checked" : ""}> Mismo grupo de teoría por curso</label>`;
    html += `<label class="solver-same-group"><input type="checkbox" id="solver-same-practice"${samePractice ? " checked" : ""}${sameTheory ? "" : " disabled"}> Mismo grupo de teoría y de prácticas por curso</label>`;
    html += "</div>";

    // Los dos plegables de filtros (Grupos llenos y Bloquear profesores) se
    // pintan también en la sección de configuraciones desde el mismo estado.
    html += fullGroupsBlockHtml("", ctx);
    if (!ctx.ignoring) html += profBlockHtml("", ctx);

    panel.innerHTML = html;

    const strategySelect = panel.querySelector("#solver-strategy");
    if (strategySelect) {
      strategySelect.addEventListener("change", () => {
        strategy = STRATEGIES[strategySelect.value] ? strategySelect.value : "balanced";
        guardarEstrategia();
      });
    }

    panel.querySelectorAll("[data-solver-day]").forEach((cb) => {
      cb.addEventListener("change", () => {
        const days = new Set(find("freeDays")?.value || []);
        if (cb.checked) days.add(cb.dataset.solverDay);
        else days.delete(cb.dataset.solverDay);
        setFilter("freeDays", days.size ? [...days] : null);
      });
    });

    const bindNumber = (id, type) => {
      const input = panel.querySelector(id);
      if (!input) return;
      input.addEventListener("change", () => {
        setFilter(type, input.value === "" ? null : Number(input.value));
      });
    };
    bindNumber("#solver-max-days", "maxDays");
    bindNumber("#solver-max-morning", "maxMorningDays");
    bindNumber("#solver-max-afternoon", "maxAfternoonDays");

    const turnoSelect = panel.querySelector("#solver-prefer-turno");
    if (turnoSelect) {
      turnoSelect.addEventListener("change", () => {
        setFilter("preferTurno", turnoSelect.value === "indiferente" ? null : turnoSelect.value);
      });
    }
    const earliestInput = panel.querySelector("#solver-earliest-start");
    if (earliestInput) {
      earliestInput.addEventListener("change", () => {
        setFilter("earliestStart", earliestInput.value || null);
      });
    }
    const latestInput = panel.querySelector("#solver-latest-end");
    if (latestInput) {
      latestInput.addEventListener("change", () => {
        setFilter("latestEnd", latestInput.value || null);
      });
    }

    const sameTheoryInput = panel.querySelector("#solver-same-theory");
    const samePracticeInput = panel.querySelector("#solver-same-practice");
    if (sameTheoryInput) {
      sameTheoryInput.addEventListener("change", () => {
        setFilter("sameTheoryPerCourse", sameTheoryInput.checked ? true : null);
        // El subgrupo de prácticas no tiene sentido sin el grupo de teoría: al
        // apagar el primero se apaga también el segundo.
        if (!sameTheoryInput.checked) setFilter("samePracticePerCourse", null);
        renderPanel();
      });
    }
    if (samePracticeInput) {
      samePracticeInput.addEventListener("change", () => {
        setFilter("samePracticePerCourse", samePracticeInput.checked ? true : null);
      });
    }

    bindBlockPanel(panel, "", ctx);

    // Lo pintado y lo seleccionado quedan en fase: el próximo
    // `onSelectionChanged` sabe si de verdad hay algo nuevo que repintar.
    seleccionPintada = seleccionFirma();

    if (foco) {
      const destino = foco.id
        ? panel.querySelector(`#${foco.id}`)
        : foco.dia
          ? panel.querySelector(`[data-solver-day="${foco.dia}"]`)
          : foco.prof
            ? [...panel.querySelectorAll("[data-prof-name]")].find((el) => el.dataset.profName === foco.prof)
            : null;
      if (destino && typeof destino.focus === "function") destino.focus();
    }
    renderFilterBlocksTarget();
  }

  // ─── Montaje ────────────────────────────────────────────────

  function setup() {
    renderPanel();
    // Un filtro guardado de una sesión anterior puede traer grupos de
    // asignaturas que hoy no están seleccionadas: se podan al montar.
    onSelectionChanged();
    const gen = el("btn-solver-generate");
    const cancelar = el("btn-solver-cancel");
    if (gen) gen.addEventListener("click", run);
    if (cancelar) cancelar.addEventListener("click", cancel);

    // El tope de asignaturas se guarda con las preferencias del panel y, al
    // cambiarlo, la comprobación de viabilidad deja de aplicar: con tope no se
    // mira la selección entera.
    const maxInput = el("solver-max-subjects");
    if (maxInput) {
      maxInput.value = String(leerMaxSubjects());
      maxInput.addEventListener("change", () => {
        maxInput.value = String(guardarMaxSubjects(maxInput.value));
        scheduleFeasibility();
      });
    }
  }

  return {
    setup,
    renderPanel,
    onSelectionChanged,
    refreshGenerateButton,
    scheduleFeasibility,
    onIgnoreDocentsChanged,
    isBusy: () => busy,
    cancel,
    clear,
    getFilters: () => filters,
    getStrategy: () => strategy,
    getStrategies: () => STRATEGIES,
    applyFilters,
    getResults: () => results,
    saveResult,
  };
}
