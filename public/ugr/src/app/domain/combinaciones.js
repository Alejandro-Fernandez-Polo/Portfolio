/**
 * Generación de las **combinaciones de subgrupos de prácticas** de una
 * configuración: con los grupos de teoría fijados, todas las formas de repartir
 * los subgrupos de prácticas entre las asignaturas, descartando las que se
 * solapan en el tiempo.
 *
 * Funciones puras —sin DOM, sin globals, sin estado—: la selección, las
 * elecciones de grupo, el catálogo y el apellido llegan por parámetro, igual
 * que en el resto del dominio. Comparar horarios a mano es lo que esto evita:
 * una configuración con cinco asignaturas de tres subgrupos cada una son 243
 * combinaciones y solo unas pocas no se pisan.
 *
 * La **teoría no se toca**: la combinación solo cambia `practica`. El subgrupo
 * preferente del apellido se aplica como en el generador —si el grupo tiene el
 * subgrupo de ese tramo, es el único que se ofrece; si no, se ofrecen todos—,
 * para que las combinaciones que salgan sean las que el motor puede producir.
 */

import { buildActiveSchedule } from "./calendar.js";
import { findConflicts } from "./metrics.js";
import { getSubgrupoForApellido } from "./selection.js";

/** Configuraciones que se devuelven como mucho en una tanda. */
export const COMBINATION_CAP = 100;

/**
 * Combinaciones que se llegan a comprobar antes de rendirse, para que un
 * producto enorme (12 subgrupos en 5 asignaturas son 248 832) no bloquee la
 * pestaña aunque casi todas se descarten.
 */
export const COMBINATION_EVALUATIONS = 50000;

/**
 * Firma de una configuración para reconocer combinaciones ya guardadas: los
 * códigos seleccionados con su teoría y su práctica. Dos configuraciones con la
 * misma firma son el mismo reparto de grupos.
 *
 * @param {{selectedSubjects?: Object, groupChoices?: Object}} config
 * @returns {string}
 */
export function configSignature(config) {
  const selected = (config && config.selectedSubjects) || {};
  const choices = (config && config.groupChoices) || {};
  return Object.keys(selected)
    .filter((code) => selected[code])
    .sort()
    .map((code) => {
      const choice = choices[code] || {};
      return `${code}:${choice.teoria || ""}/${choice.practica || ""}`;
    })
    .join("|");
}

/**
 * Nombre derivado de una combinación (`SO-A1 · ED-B2`). Se ordena por código
 * para que el nombre no dependa del orden en que se marcaron las asignaturas;
 * como cada combinación difiere en al menos un subgrupo, el nombre es único
 * dentro de la tanda.
 *
 * @param {string[]} codes códigos que varían en la tanda.
 * @param {Object} groupChoices elecciones de la combinación.
 * @returns {string}
 */
export function combinationName(codes, groupChoices) {
  return [...codes]
    .sort()
    .map((code) => {
      const choice = (groupChoices || {})[code] || {};
      return `${code}-${choice.practica || choice.teoria || "?"}`;
    })
    .join(" · ");
}

/** Copia las elecciones cambiando solo la práctica de lo que toque. */
function choicesWith(groupChoices, assignment) {
  const out = {};
  for (const code of Object.keys(groupChoices || {})) out[code] = { ...groupChoices[code] };
  for (const code of Object.keys(assignment)) out[code] = { ...out[code], practica: assignment[code] };
  return out;
}

/**
 * Genera las combinaciones de prácticas de una configuración.
 *
 * Solo entran las asignaturas **seleccionadas del cuatrimestre pedido** que
 * tengan una elección de teoría válida: son las que ya están en el horario.
 * Las que no tienen subgrupos se quedan con su teoría y no multiplican la
 * tanda. El resto de la selección (otro cuatrimestre) viaja intacto en cada
 * combinación devuelta, para que guardar una variante no pierda nada.
 *
 * Los solapes se comprueban con el mismo `findConflicts` que pinta el
 * calendario, y solo entre las asignaturas del cuatrimestre generado: dos
 * cuatrimestres distintos nunca comparten semanas.
 *
 * @param {Object} [input]
 * @param {Object} [input.selectedSubjects] mapa `codigo → sí`.
 * @param {Object} [input.groupChoices] mapa `codigo → {teoria, practica}`.
 * @param {Array} [input.subjects] catálogo de materias.
 * @param {number} [input.cuatrimestre] cuatrimestre que se genera.
 * @param {string} [input.apellido] apellido del perfil, para la regla del tramo.
 * @param {number} [input.cap] configuraciones que se devuelven como mucho.
 * @param {number} [input.evaluations] combinaciones que se comprueban como mucho.
 * @param {string[]} [input.existing] firmas (`configSignature`) ya guardadas.
 * @returns {{ok: boolean, reason: ''|'sin-asignaturas'|'sin-practicas',
 *   codes: string[], cuatrimestre: number, total: number, evaluated: number,
 *   truncated: boolean, discarded: {overlap: number, duplicate: number},
 *   missing: {sinGrupo: string[], sinPracticas: string[]},
 *   combinations: Array<{name: string, groupChoices: Object}>}}
 *   `total` es el producto cartesiano completo (sin mirar solapes), para poder
 *   decir cuántas se han descartado; `truncated` avisa de que faltan.
 */
export function buildPracticeCombinations({
  selectedSubjects = {},
  groupChoices = {},
  subjects = [],
  cuatrimestre = 1,
  apellido = "",
  cap = COMBINATION_CAP,
  evaluations = COMBINATION_EVALUATIONS,
  existing = [],
} = {}) {
  const catalog = Array.isArray(subjects) ? subjects : [];
  const byCode = new Map(catalog.map((subject) => [subject.codigo, subject]));
  const term = Number(cuatrimestre) || 1;
  const digit = getSubgrupoForApellido(apellido);

  const codes = [];
  const sinGrupo = [];
  const sinPracticas = [];
  const units = [];

  for (const code of Object.keys(selectedSubjects || {})) {
    if (!selectedSubjects[code]) continue;
    const subject = byCode.get(code);
    if (!subject || Number(subject.cuatrimestre) !== term) continue;

    const choice = groupChoices[code];
    const group = choice ? (subject.grupos || []).find((g) => g.letra === choice.teoria) : null;
    if (!group) {
      sinGrupo.push(code);
      continue;
    }
    codes.push(code);

    const subgrupos = (group.practicas && group.practicas.subgrupos) || [];
    if (!subgrupos.length) {
      sinPracticas.push(code);
      continue;
    }

    // La regla del apellido, como en el generador: el subgrupo del tramo manda
    // si existe; si no existe, el grupo ofrece todos.
    const preferente = digit ? `${group.letra}${digit}` : null;
    const elegidos = preferente && subgrupos.includes(preferente) ? [preferente] : subgrupos;
    units.push({ code, subgrupos: elegidos });
  }

  const base = {
    ok: false,
    reason: codes.length === 0 ? "sin-asignaturas" : units.length === 0 ? "sin-practicas" : "",
    codes,
    cuatrimestre: term,
    total: 0,
    evaluated: 0,
    truncated: false,
    discarded: { overlap: 0, duplicate: 0 },
    missing: { sinGrupo, sinPracticas },
    combinations: [],
  };
  if (base.reason) return base;

  const total = units.reduce((producto, unit) => producto * unit.subgrupos.length, 1);
  const selected = Object.fromEntries(codes.map((code) => [code, true]));
  const taken = new Set(Array.isArray(existing) ? existing : []);
  const combinations = [];
  let evaluated = 0;
  let stopped = false;
  const assignment = {};

  function walk(index) {
    if (stopped) return;
    if (index === units.length) {
      evaluated++;
      const choices = choicesWith(groupChoices, assignment);
      const conflicts = findConflicts(buildActiveSchedule(selected, choices, catalog));
      if (conflicts.length) {
        base.discarded.overlap++;
      } else {
        const signature = configSignature({ selectedSubjects: selected, groupChoices: choices });
        if (taken.has(signature)) {
          base.discarded.duplicate++;
        } else {
          taken.add(signature);
          combinations.push({ name: combinationName(codes, choices), groupChoices: choices });
        }
      }
      // El tope se mira después de guardar: así la tanda nunca pasa del límite
      // y `evaluated < total` sigue significando «quedan combinaciones».
      if (combinations.length >= cap || evaluated >= evaluations) stopped = true;
      return;
    }
    for (const subgroup of units[index].subgrupos) {
      assignment[units[index].code] = subgroup;
      walk(index + 1);
      if (stopped) break;
    }
    delete assignment[units[index].code];
  }

  walk(0);

  return {
    ...base,
    ok: true,
    total,
    evaluated,
    truncated: evaluated < total,
    combinations,
  };
}
