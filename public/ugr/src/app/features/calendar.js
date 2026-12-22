/**
 * Vista del calendario: render de la semana, tooltip y el interruptor de
 * huecos.
 *
 * Réplica de `renderCalendar`, `getEntryDificultadLabel`, `buildEventLabel`,
 * `getBusyHours`, `showTooltip`, `hideTooltip`, `isCalendarCompact`,
 * `applyCalendarCompact`, `setCalendarCompact` y
 * `setupCalendarCompactToggle` del monolito `public/ugr/app.js`, que ahora
 * delega aquí vía `import()` dinámico (`ensureCalendarViewFeature`). La vista
 * lista se retiró: el calendario es siempre la rejilla semanal.
 *
 * Nada de globals: el DOM, la ventana, la persistencia, el estado, el catálogo,
 * las entradas del horario, las constantes de rejilla
 * (`days`/`dayLabels`/`startHour`/`endHour` — se quedan en el IIFE porque
 * otras vistas las usan) y los helpers de dificultad/profesor llegan por
 * parámetro; los conflictos se leen del estado corriente vía `getConflicts`.
 * `buildConflictSet` y `timeToMinutes` NO se duplican: se importan del
 * dominio ESM, que es su única implementación.
 *
 * El recorte de huecos se aparta del monolito en un punto: las horas que
 * quedan fuera del horario —antes de la primera clase y después de la
 * última— no se pintan nunca, y el interruptor «Compactar huecos» retira
 * además los huecos de en medio. Antes el interruptor gobernaba todo el
 * recorte y venía apagado, así que la rejilla abría con el día entero.
 *
 * A diferencia de otros renders, el listener del interruptor se engancha a un
 * botón estático del HTML (no reconstruido por `innerHTML`), así que re-montar
 * `init()` SÍ lo duplicaría: por eso `mount()`/`destroy()` son idempotentes y
 * guardan la referencia del handler para poder desenganchar. Los listeners de
 * tooltip, en cambio, se recrean con cada `render()` porque viven en los
 * `div.cal-event` que ese render reconstruye.
 */

import { buildConflictSet } from '../domain/calendar.js';
import { timeToMinutes } from '../domain/schedule.js';
import { escapeHtml } from '../domain/text.js';
import { requireViewDeps } from "./deps.js";

/**
 * Crea la vista del calendario inyectada por `app.js`.
 *
 * @param {Object} deps dependencias del monolito.
 * @param {Document} deps.document raíz DOM (el del IIFE, simulado en tests).
 * @param {Window} deps.window ventana (viewport del tooltip).
 * @param {Storage} deps.storage persistencia (`window.localStorage` en prod).
 * @param {() => Array} deps.getConflicts lee el array `conflicts` corriente.
 * @param {() => Array} deps.getActiveSchedule entradas del horario activo.
 * @param {string[]} deps.days días laborables de la rejilla (legacy `DAYS`).
 * @param {Object} deps.dayLabels etiqueta por día (legacy `DAY_LABELS`).
 * @param {number} deps.startHour primera hora de la rejilla.
 * @param {number} deps.endHour hora final exclusiva de la rejilla.
 * @param {(codigo: string, letra: string) => ?} deps.getDificultad dificultad.
 * @param {(d: ?) => string} deps.getDificultadLabel etiqueta de dificultad.
 * @param {(d: ?) => string} deps.getDificultadColor token del color de la
 *   dificultad (`var(--diff-…)`): el valor lo tiene la hoja de estilos.
 * @param {(codigo: string, letra: string) => string} deps.getProfName profesor.
 * @returns {{mount: () => void, destroy: () => void,
 *   isCompact: () => boolean, setCompact: (compact: boolean) => void,
 *   applyCompact: () => void, render: () => void,
 *   buildEventLabel: (entry: Object, isConflict: boolean) => string,
 *   getBusyHours: (entries: Array<Object>) => Set<number>}}
 */
export function createCalendarView({
  document,
  window,
  storage,
  getConflicts,
  getActiveSchedule,
  days,
  dayLabels,
  startHour,
  endHour,
  getDificultad,
  getDificultadLabel,
  getDificultadColor,
  getProfName,
}) {
  requireViewDeps("createCalendarView", { document, window, storage, getConflicts, getActiveSchedule, days, dayLabels, startHour, endHour, getDificultad, getDificultadLabel, getDificultadColor, getProfName });

  let mounted = false;

  /**
   * Nombre del día con respaldo: un catálogo importado puede traer un día
   * fuera de `dayLabels`, y el calendario debe pintarlo en vez de lanzar.
   */
  const diaLabel = (dia) => dayLabels[dia] || dia || "";

  // Referencias vivas del botón y de su handler: sin la MISMA función que se
  // pasó a `addEventListener`, `removeEventListener` no hace nada.
  let compactBtnEl = null;
  let onCompactClick = null;

  /**
   * Modo compacto persistido (`'1'` = activo). Viene apagado: el recorte de
   * las horas de fuera ya no depende de este interruptor.
   */
  function isCompact() {
    return storage.getItem('ugr-calendar-compact') === '1';
  }

  /** Persiste el modo compacto y lo repinta. */
  function setCompact(compact) {
    storage.setItem('ugr-calendar-compact', compact ? '1' : '0');
    applyCompact();
  }

  /**
   * Aplica la clase `is-compact` y el estado del botón. El botón sigue ahí en
   * todas las vistas: solo hay rejilla.
   */
  function applyCompact() {
    const cal = document.getElementById('calendar');
    const btn = document.getElementById('btn-view-compact');
    const compact = isCompact();
    if (cal) cal.classList.toggle('is-compact', compact);
    if (!btn) return;
    btn.setAttribute('aria-pressed', String(compact));
  }

  /**
   * Engancha el interruptor y pinta el estado inicial. Idempotente: un segundo
   * `mount()` (p. ej. `init()` reiniciado desde consola) no añade listeners.
   */
  function mount() {
    if (mounted) return;

    compactBtnEl = document.getElementById('btn-view-compact');

    if (compactBtnEl) {
      onCompactClick = () => setCompact(!isCompact());
      compactBtnEl.addEventListener('click', onCompactClick);
    }

    mounted = true;
    applyCompact();
  }

  /** Desengancha todo; seguro de llamar varias veces y re-montable después. */
  function destroy() {
    if (!mounted) return;

    if (compactBtnEl && onCompactClick) compactBtnEl.removeEventListener('click', onCompactClick);

    compactBtnEl = null;
    onCompactClick = null;
    mounted = false;
  }

  // ─── Etiquetas y ocupación ──────────────────────────────────

  /** Dificultad del profesor del grupo (teoría) o subgrupo (prácticas)
   *  elegido; '' sin dato. */
  function getEntryDificultadLabel(entry) {
    if (!entry.letra) return '';
    const diff = getDificultad(entry.codigo, entry.letra);
    return diff ? getDificultadLabel(diff) : '';
  }

  /** `aria-label` accesible de un evento (rejilla y mini-calendarios). */
  function buildEventLabel(entry, isConflict) {
    const diffLabel = getEntryDificultadLabel(entry);
    return `${entry.codigo} — ${entry.tipo}, ${diaLabel(entry.dia).toLowerCase()} ${entry.inicio}–${entry.fin}, ${entry.grupo}` +
      `${diffLabel ? `, dificultad del profesor: ${diffLabel}` : ''}` +
      `${isConflict ? ', en conflicto: solape de horario' : ''}`;
  }

  /**
   * Horas (enteras) con al menos una sesión, para no pintar filas vacías.
   * Sesiones fuera de `days` o empezadas antes de `startHour` se ignoran
   * (mismo corte legacy: `startRow < 0` descarta la entrada entera).
   */
  function getBusyHours(entries) {
    const busy = new Set();
    entries.forEach(entry => {
      if (days.indexOf(entry.dia) === -1) return;
      const startMin = timeToMinutes(entry.inicio);
      const endMin = timeToMinutes(entry.fin);
      const startRow = Math.floor((startMin - startHour * 60) / 60);
      if (startRow < 0 || startRow > endHour - startHour - 1) return;
      const lastMin = Math.max(endMin, startMin + 1);
      for (let h = startHour + startRow; h < endHour && h * 60 < lastMin; h++) {
        busy.add(h);
      }
    });
    return busy;
  }

  // ─── Tooltip ────────────────────────────────────────────────

  /**
   * Las **otras** asignaturas con las que solapa una entrada, con su tramo.
   * Se busca por solape real y no por la clave del conflicto: así también
   * aparece en la sesión que empieza más tarde.
   */
  function conflictsOf(entry) {
    const inicio = timeToMinutes(entry.inicio);
    const fin = timeToMinutes(entry.fin);
    const agenda = getActiveSchedule();
    const salida = [];
    const vistos = new Set();
    getConflicts().forEach((c) => {
      if (c.dia !== entry.dia) return;
      let otro = null;
      if (c.codigo1 === entry.codigo) otro = { codigo: c.codigo2, nombre: c.nombre2, tipo: c.tipo2 };
      else if (c.codigo2 === entry.codigo) otro = { codigo: c.codigo1, nombre: c.nombre1, tipo: c.tipo1 };
      if (!otro) return;
      // El conflicto guarda el tramo de la primera sesión; el de la otra se
      // toma de la agenda (la que de verdad solapa con esta).
      const sesion = agenda.find(
        (e) =>
          e.codigo === otro.codigo &&
          e.dia === entry.dia &&
          timeToMinutes(e.inicio) < fin &&
          timeToMinutes(e.fin) > inicio,
      );
      if (!sesion) return;
      // La misma otra sesión puede salir en varios pares: una línea por sesión.
      const clave = `${otro.codigo}|${otro.tipo}|${sesion.inicio}|${sesion.fin}`;
      if (vistos.has(clave)) return;
      vistos.add(clave);
      salida.push({ ...otro, inicio: sesion.inicio, fin: sesion.fin });
    });
    return salida;
  }

  /** Posiciona `#tooltip` junto al evento y lo muestra (con clamp de viewport). */
  function showTooltip(e, entry) {
    const tt = document.getElementById('tooltip');
    const prof = entry.letra ? getProfName(entry.codigo, entry.letra) : '';
    const diff = entry.letra ? getDificultad(entry.codigo, entry.letra) : null;
    const diffLabel = diff ? getDificultadLabel(diff) : '';
    const diffColor = diff ? getDificultadColor(diff) : '';
    const conflictos = conflictsOf(entry);
    const conflictosHtml = conflictos.length
      ? `<div class="tt-conflicts"><strong>En conflicto con:</strong> ${conflictos
          .map((c) => `${escapeHtml(c.nombre)} (${escapeHtml(c.tipo)}, ${escapeHtml(c.inicio)}–${escapeHtml(c.fin)})`)
          .join(' · ')}</div>`
      : '';
    tt.innerHTML = `
      <div class="tt-title">${escapeHtml(entry.nombre)}</div>
      <div>${escapeHtml(entry.tipo)} - ${escapeHtml(entry.grupo)}</div>
      <div>${escapeHtml(diaLabel(entry.dia))} ${escapeHtml(entry.inicio)} - ${escapeHtml(entry.fin)}</div>
      ${conflictosHtml}
      ${prof ? `<div class="tt-prof">${escapeHtml(prof)}${diffLabel ? ` — <span style="color:${escapeHtml(diffColor)}">${escapeHtml(diffLabel)}</span>` : ''}</div>` : ''}
    `;
    tt.style.display = 'block';
    const rect = e.target.getBoundingClientRect();
    tt.style.left = (rect.right + 8) + 'px';
    tt.style.top = rect.top + 'px';

    // Keep within viewport
    const ttRect = tt.getBoundingClientRect();
    if (ttRect.right > window.innerWidth) {
      tt.style.left = (rect.left - ttRect.width - 8) + 'px';
    }
    if (ttRect.bottom > window.innerHeight) {
      tt.style.top = (window.innerHeight - ttRect.height - 8) + 'px';
    }
  }

  function hideTooltip() {
    document.getElementById('tooltip').style.display = 'none';
  }

  // ─── Render semana ──────────────────────────────────────────

  /**
   * HTML de la rejilla semanal: cabecera de días y filas de horas. Se recortan
   * solo los huecos de fuera del horario (antes de la primera clase y después
   * de la última); los de en medio se quedan pintados porque son la pausa
   * entre asignaturas.
   */
  function buildWeekGridHtml(entries) {
    const busyHours = getBusyHours(entries);
    const horasOcupadas = [...busyHours];
    const primeraHora = horasOcupadas.length ? Math.min(...horasOcupadas) : null;
    const ultimaHora = horasOcupadas.length ? Math.max(...horasOcupadas) : null;

    let html = `<div class="cal-header"></div>`;
    days.forEach(d => {
      html += `<div class="cal-header">${dayLabels[d]}</div>`;
    });

    for (let h = startHour; h < endHour; h++) {
      const fueraDeHorario = primeraHora === null || h < primeraHora || h > ultimaHora;
      const rowClass = fueraDeHorario
        ? ' cal-hour-empty'
        : (busyHours.has(h) ? '' : ' cal-hour-gap');
      html += `<div class="cal-time${rowClass}">${h}:00</div>`;
      days.forEach(dia => {
        html += `<div class="cal-cell${rowClass}" data-dia="${dia}" data-hour="${h}"></div>`;
      });
    }
    return html;
  }

  /** Coloca un evento en su celda de la rejilla, con tooltip y dificultad. */
  function createEventDiv(cal, entry, conflictSet) {
    const startMin = timeToMinutes(entry.inicio);
    const endMin = timeToMinutes(entry.fin);
    if (days.indexOf(entry.dia) === -1) return;

    const startRow = Math.floor((startMin - startHour * 60) / 60);
    const topOffset = ((startMin - startHour * 60) % 60) / 60 * 100;
    const height = ((endMin - startMin) / 60) * 100;

    const cellSelector = `.cal-cell[data-dia="${entry.dia}"][data-hour="${startHour + startRow}"]`;
    const cell = cal.querySelector(cellSelector);
    if (!cell) return;

    const isConflict = conflictSet.has(`${entry.codigo}-${entry.dia}-${entry.inicio}`);
    // La modalidad se pinta con una clase: el filete izquierdo del evento es
    // del acento en teoría y violeta en práctica (ver `styles/04-horario.css`).
    const tipoClase = entry.tipo === 'Práctica' ? 'is-practice' : 'is-theory';

    const eventDiv = document.createElement('div');
    eventDiv.className = `cal-event ${tipoClase}${isConflict ? ' conflict' : ''}`;
    eventDiv.dataset.subject = entry.codigo;
    eventDiv.tabIndex = 0;
    eventDiv.setAttribute('role', 'group');
    eventDiv.setAttribute('aria-label', buildEventLabel(entry, isConflict));
    eventDiv.style.top = topOffset + '%';
    eventDiv.style.height = height + '%';
    eventDiv.innerHTML = `
      <div class="event-label">${escapeHtml(entry.codigo)}</div>
      <div class="event-type">${escapeHtml(entry.grupo)}</div>
    `;

    if (entry.letra) {
      const diff = getDificultad(entry.codigo, entry.letra);
      if (diff) {
        const dot = document.createElement('span');
        dot.className = `event-diff-dot diff-${diff}`;
        dot.title = getDificultadLabel(diff);
        eventDiv.appendChild(dot);
      }
    }

    // Tooltip
    eventDiv.addEventListener('mouseenter', (e) => showTooltip(e, entry));
    eventDiv.addEventListener('mouseleave', hideTooltip);
    eventDiv.addEventListener('focus', (e) => showTooltip(e, entry));
    eventDiv.addEventListener('blur', hideTooltip);

    cell.style.position = 'relative';
    cell.appendChild(eventDiv);
  }

  /** Re-construye la rejilla `#calendar` y termina re-aplicando la vista. */
  function render() {
    const cal = document.getElementById('calendar');
    const entries = getActiveSchedule();
    const conflictSet = buildConflictSet(getConflicts());

    cal.innerHTML = buildWeekGridHtml(entries);
    entries.forEach(entry => createEventDiv(cal, entry, conflictSet));
  }


  return {
    mount,
    destroy,
    isCompact,
    setCompact,
    applyCompact,
    render,
    buildEventLabel,
    getBusyHours,
  };
}
