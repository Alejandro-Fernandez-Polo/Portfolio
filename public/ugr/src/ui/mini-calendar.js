/**
 * Mini-calendario semanal de una configuración: el mismo que pinta la ventana
 * de comparación y ahora también la vista previa de la lista de
 * configuraciones. Se construye en un contenedor cualquiera (los estilos los
 * pone `.mini-calendar`); no toca estado ni selección.
 */

import { timeToMinutes } from "../app/domain/schedule.js";
import { escapeHtml } from "../app/domain/text.js";

/**
 * @param {Element} container contenedor donde se pinta la rejilla.
 * @param {Array<Object>} entries entradas de `buildActiveSchedule`.
 * @param {Object} deps datos de rejilla y lookups.
 * @param {Document} deps.document documento dueño del contenedor.
 * @param {Array<string>} deps.weekdays días laborables.
 * @param {Object} deps.dayLabels etiqueta de cada día.
 * @param {number} deps.startHour primera hora de la rejilla.
 * @param {number} deps.endHour hora final exclusiva.
 * @param {(codigo: string, letra: string) => ?} deps.getDificultad dificultad.
 * @param {(d: ?) => string} deps.getDificultadLabel etiqueta de dificultad.
 * @param {() => boolean} deps.isIgnoringDocents modo «ignorar profesores».
 * @param {?(entry: Object, mini: boolean) => string} [deps.buildEventLabel]
 *   etiqueta accesible de una sesión.
 */
export function renderMiniCalendar(container, entries, {
  document,
  weekdays,
  dayLabels,
  startHour,
  endHour,
  getDificultad,
  getDificultadLabel,
  isIgnoringDocents,
  buildEventLabel,
}) {
  // Horas ocupadas por alguna sesión: se recortan las filas de fuera del
  // horario (antes de la primera clase y después de la última), pero no los
  // huecos de en medio, que son la pausa entre asignaturas. Mismo criterio que
  // el calendario principal.
  const busyHours = new Set();
  entries.forEach((entry) => {
    if (!weekdays.includes(entry.dia)) return;
    const startMin = timeToMinutes(entry.inicio);
    const endMin = timeToMinutes(entry.fin);
    const startRow = Math.floor((startMin - startHour * 60) / 60);
    if (startRow < 0 || startRow > endHour - startHour - 1) return;
    const lastMin = Math.max(endMin, startMin + 1);
    for (let h = startHour + startRow; h < endHour && h * 60 < lastMin; h++) {
      busyHours.add(h);
    }
  });
  const horas = [...busyHours];
  const primeraHora = horas.length ? Math.min(...horas) : null;
  const ultimaHora = horas.length ? Math.max(...horas) : null;

  let html = '<div class="cal-header"></div>';
  weekdays.forEach((d) => {
    html += `<div class="cal-header">${escapeHtml(dayLabels[d] || d)}</div>`;
  });
  for (let h = startHour; h < endHour; h++) {
    if (primeraHora !== null && (h < primeraHora || h > ultimaHora)) continue;
    html += `<div class="cal-time">${h}:00</div>`;
    weekdays.forEach((dia) => {
      html += `<div class="cal-cell" data-dia="${dia}" data-hour="${h}"></div>`;
    });
  }
  container.innerHTML = html;

  entries.forEach((entry) => {
    const startMin = timeToMinutes(entry.inicio);
    const endMin = timeToMinutes(entry.fin);
    const startRow = Math.floor((startMin - startHour * 60) / 60);
    const topOffset = ((startMin - startHour * 60) % 60) / 60 * 100;
    const height = ((endMin - startMin) / 60) * 100;
    const cell = container.querySelector(`.cal-cell[data-dia="${entry.dia}"][data-hour="${startHour + startRow}"]`);
    if (!cell) return;
    const eventDiv = document.createElement("div");
    eventDiv.className = `cal-event ${entry.tipo === "Práctica" ? "is-practice" : "is-theory"}`;
    eventDiv.dataset.subject = entry.codigo;
    eventDiv.tabIndex = 0;
    eventDiv.setAttribute("role", "group");
    eventDiv.setAttribute("aria-label", buildEventLabel ? buildEventLabel(entry, false) : "");
    eventDiv.style.top = topOffset + "%";
    eventDiv.style.height = height + "%";
    eventDiv.innerHTML = `<div class="event-label">${escapeHtml(entry.codigo)}</div><div class="event-type">${escapeHtml(entry.tipo)}</div>`;
    if (entry.letra) {
      // Con «Ignorar profesores» tampoco se pinta el punto de dificultad en
      // las miniaturas: el modo es «no influye» **y** «no se muestra».
      const diff = isIgnoringDocents() ? null : getDificultad(entry.codigo, entry.letra);
      if (diff) {
        const dot = document.createElement("span");
        dot.className = `event-diff-dot mini diff-${diff}`;
        dot.title = getDificultadLabel(diff);
        eventDiv.appendChild(dot);
      }
    }
    cell.style.position = "relative";
    cell.appendChild(eventDiv);
  });
}

if (typeof window !== "undefined") {
  window.__ugrMiniCalendar = { renderMiniCalendar };
}
