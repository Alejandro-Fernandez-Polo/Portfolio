/**
 * Construcción del problema que recibe el solver.
 *
 * Extraído del monolito `public/ugr/app.js` sin cambio de comportamiento y
 * ampliado con dos decisiones de producto: una plaza de profesor **sin
 * valoración** puntúa como «Difícil» —así el coste no premia a quien no se
 * conoce— y el **modo profesores** deja a los docentes fuera de la generación.
 *
 * Funciones puras —sin DOM, sin globals, sin estado—: el catálogo, el estado
 * de selección y los lookups de dificultad llegan por parámetro. El monolito
 * conserva la lectura de `state`, `SUBJECTS` y `__ugrProgress` en un adaptador
 * delgado y delega aquí; así el interruptor entra por parámetro en vez de por
 * un global nuevo.
 */

import { UNKNOWN_DIFFICULTY_SCORE } from "../../solver/catalog.js";

/**
 * Puntuación por grupo (`CODE-LETRA`) y por subgrupo de prácticas
 * (`CODE-A1`) de la parte del profesor del coste. **Toda** plaza entra, tenga
 * valoración o no: la que no la tiene puntúa `UNKNOWN_DIFFICULTY_SCORE`, el peso
 * de «Difícil». Es la misma regla que la columna «Prof» de las configuraciones,
 * y la que evita que un profesor sin datos salga gratis en el coste.
 *
 * Las dos modalidades cuentan: la teoría de un grupo la da una persona y las
 * prácticas de un subgrupo, otra, así que saber de la segunda cambia el reparto
 * que conviene. La clave de prácticas es el subgrupo (`A1`), que es como el
 * catálogo guarda esa valoración y como lo resuelve el índice de docentes.
 *
 * @param {string[]} codes códigos de asignatura ya filtrados (los del dominio).
 * @param {Array} catalog catálogo activo (`SUBJECTS` en producción).
 * @param {(codigo: string, letra: string) => string|null} dificultadOf
 *   lookup de dificultad de un grupo **o subgrupo**.
 * @param {(d: string|null) => number|null} scoreOf peso de una dificultad;
 *   `null` (o el resultado `null` de la función) = sin puntuación.
 * @returns {Record<string, number>} mapa de puntuaciones; `{}` si no hay
 *   ninguna dificultad conocida.
 */
export function buildDocentScores(codes, catalog, dificultadOf, scoreOf) {
  const byCode = new Map((catalog || []).map((s) => [s.codigo, s]));
  const scores = {};
  for (const code of codes || []) {
    const subject = byCode.get(code);
    if (!subject) continue;
    for (const group of subject.grupos || []) {
      const teoria = scoreOf(dificultadOf(code, group.letra));
      scores[`${code}-${group.letra}`] = teoria == null ? UNKNOWN_DIFFICULTY_SCORE : teoria;
      const subgrupos =
        (group.practicas && Array.isArray(group.practicas.subgrupos) ? group.practicas.subgrupos : []);
      for (const subgrupo of subgrupos) {
        const practicas = scoreOf(dificultadOf(code, subgrupo));
        scores[`${code}-${subgrupo}`] = practicas == null ? UNKNOWN_DIFFICULTY_SCORE : practicas;
      }
    }
  }
  return scores;
}

/**
 * Problema del solver a partir de la selección del usuario.
 *
 * Tres filtros se aplican en este orden: la asignatura tiene que existir en el
 * catálogo, estar en el cuatrimestre activo y no estar superada (el solver no
 * planifica lo aprobado). Las superadas se devuelven en `excludedPassed` para
 * que el llamante pueda informarlo en pantalla.
 *
 * Con `ignoreDocents` («Ignorar profesores», preferencia `ui.ignoreDocents`)
 * se vacía `docentScores` —el término del profesor desaparece del coste sin
 * tocar el motor— y se retira el filtro `blockGroups` de `filters`: ese bloqueo
 * lo escribe el panel «Bloquear profesores» y con el modo activo quedaría
 * decidiendo en silencio desde una interfaz oculta. El dato **no** se borra del
 * almacén del usuario: al apagar el modo vuelve a aplicarse tal cual. El filtro
 * `fullGroups` («Grupos llenos») **no** se retira: las plazas no dependen del
 * modo de profesores.
 *
 * @param {Object} [input]
 * @param {Record<string, boolean>} [input.selectedSubjects] mapa `codigo → sí`.
 * @param {Array} [input.catalog] catálogo activo (`SUBJECTS` en producción).
 * @param {number} [input.cuatrimestre] cuatrimestre activo.
 * @param {string[]} [input.passedCodes] códigos superados (`__ugrProgress`).
 * @param {Array} [input.filters] filtros del solver (`FilterSpec[]`).
 * @param {boolean} [input.ignoreDocents] modo profesores activo.
 * @param {(codigo: string, letra: string) => string|null} [input.dificultad]
 *   lookup de dificultad inyectado por el llamante.
 * @param {(d: string|null) => number|null} [input.difficultyScore] peso de una
 *   dificultad inyectado por el llamante.
 * @returns {{subjects: string[], excludedPassed: string[], filters: Array,
 *   catalogVersion: string, docentScores: Record<string, number>}}
 *   `catalogVersion` sigue siendo `"legacy"`: el problema viaja al solver con
 *   esa etiqueta y cambiarla alteraría la clave de la caché.
 */
export function buildProblem({
  selectedSubjects = {},
  catalog = [],
  cuatrimestre = 1,
  passedCodes = [],
  filters = [],
  ignoreDocents = false,
  dificultad = () => null,
  difficultyScore = () => null,
} = {}) {
  const inTerm = Object.keys(selectedSubjects).filter((code) => {
    if (!selectedSubjects[code]) return false;
    const subject = catalog.find((s) => s.codigo === code);
    return !!subject && subject.cuatrimestre === cuatrimestre;
  });

  const passed = new Set(passedCodes);
  const subjects = [];
  const excludedPassed = [];
  for (const code of inTerm) {
    if (passed.has(code)) excludedPassed.push(code);
    else subjects.push(code);
  }

  return {
    subjects,
    excludedPassed,
    filters: ignoreDocents ? filters.filter((f) => f.type !== "blockGroups") : filters,
    catalogVersion: "legacy",
    docentScores: ignoreDocents
      ? {}
      : buildDocentScores(subjects, catalog, dificultad, difficultyScore),
  };
}

/**
 * Asignaturas que el bloqueo de profesores deja **sin ningún grupo**. El motor
 * las descartaría; la vista avisa antes de generar. Con «Ignorar profesores» el
 * bloqueo no se aplica (`buildProblem` lo retira), así que no puede dejar nada
 * vacío: devolver una lista aquí haría avisar por un filtro que el motor ya no
 * mira.
 *
 * @param {Object} problem problema del solver (su `subjects` son códigos).
 * @param {Object} [ctx]
 * @param {Array} [ctx.subjects] catálogo de materias.
 * @param {Array<string>} [ctx.blocked] claves bloqueadas por profesor (`CODIGO-LETRA`).
 * @param {Array<string>} [ctx.fullGroups] claves de grupos llenos (`CODIGO-LETRA`).
 * @param {boolean} [ctx.ignoreDocents] modo profesores ignorados (retira solo
 *   los bloqueos de profesor, no los grupos llenos).
 * @returns {string[]} códigos sin ningún reparto utilizable: ni letra de teoría
 *   libre ni, si el grupo tiene prácticas, algún subgrupo sin llenar.
 */
export function blockedEmptySubjects(
  problem,
  { subjects = [], blocked = [], fullGroups = [], ignoreDocents = false } = {},
) {
  const set = new Set([...(ignoreDocents ? [] : blocked), ...fullGroups]);
  const lista = Array.isArray(subjects) ? subjects : [];
  return (problem?.subjects || []).filter((code) => {
    const subject = lista.find((s) => s.codigo === code);
    if (!subject) return false;
    return !(subject.grupos || []).some((g) => {
      if (set.has(`${code}-${g.letra}`)) return false;
      const subgrupos = g.practicas && Array.isArray(g.practicas.subgrupos) ? g.practicas.subgrupos : [];
      // Sin prácticas, la letra libre basta; con ellas, hace falta un subgrupo
      // libre: el motor no puede repartir la asignatura con todos llenos.
      return subgrupos.length === 0 || subgrupos.some((s) => !set.has(`${code}-${s}`));
    });
  });
}

/**
 * Firma barata de un problema (asignaturas + filtros) para no volver a preguntar
 * al motor si nada ha cambiado entre dos comprobaciones de viabilidad.
 *
 * @param {Object} problem problema del solver.
 * @returns {string}
 */
export function feasibilitySignature(problem) {
  return JSON.stringify([problem?.subjects, problem?.filters]);
}
