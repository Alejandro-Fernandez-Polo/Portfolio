/**
 * Vista de las configuraciones guardadas de `/ugr`: la tabla, su orden, su
 * paginación y sus acciones.
 *
 * Es la **extracción** del bloque que vivía en el monolito: aquí están la lista
 * de configuraciones guardadas, su persistencia residual, el DOM y el estado de
 * la vista (orden, página, «solo favoritos»). El llamante le inyecta lo que es
 * suyo —el estado del que se construye una configuración, el catálogo, los
 * avisos y las confirmaciones— y las rutas que siguen en el monolito (cargar,
 * exportar, el solver) leen y escriben la lista por `getAll`/`append`/
 * `replaceAll`.
 *
 * El orden y los filtros (bloqueos, favoritos, techos de días) son reglas puras
 * y vienen del dominio; aquí solo se inyectan el catálogo y los lookups legacy.
 *
 * `document` es inyectable (el del IIFE; simulado en tests).
 */

import {
  calculateConfigDeadHours,
  calculateConfigDays,
  calculateConfigFreeDays,
  calculateConfigMetrics,
} from "../domain/metrics.js";
import { buildActiveSchedule } from "../domain/calendar.js";
import {
  applyConfigToState,
  buildBatchConfigExport,
  buildConfigFromState,
  buildSingleConfigExport,
  configAssignmentLabel,
  configFilename,
  findDuplicateConfig,
  groupConfigsByTheory,
  isConfigFavorited,
  isConfigHiddenByFilters,
  paginateConfigs,
  removeConfigById,
  selectVisibleConfigs,
  sortConfigGroups,
} from "../domain/configs.js";
import {
  COMBINATION_CAP,
  buildPracticeCombinations,
  configSignature,
} from "../domain/combinaciones.js";
import { MAX_DIFFICULTY_SCORE } from "../../solver/catalog.js";
import { renderMiniCalendar } from "../../ui/mini-calendar.js";
import { requireViewDeps } from "./deps.js";

/** Configuraciones por página: las mismas 10 que las tablas de Datos. */
const PAGE_SIZE = 10;

/**
 * @param {Object} deps dependencias del monolito.
 * @param {Document} deps.document raíz DOM.
 * @param {() => Object} deps.getState lee el estado corriente del monolito
 *   (para construir la configuración al guardar).
 * @param {Object} deps.persistence persistencia residual de configuraciones
 *   (`{loadSavedConfigs, saveAllConfigs}` del adaptador).
 * @param {(mensaje: string, tipo: string) => void} deps.notify aviso al usuario.
 * @param {(mensaje: string) => boolean} deps.confirmFn confirmación (borrado).
 * @param {() => void} deps.onConfigLoaded lo que el monolito hace al cargar una
 *   configuración (empujar el perfil al store, persistir y repintar).
 * @param {(data: Object, filename: string) => void} deps.download descarga JSON.
 * @param {(texto: string) => string} deps.escape escapador de HTML (el nombre
 *   de una configuración lo escribe el usuario).
 * @param {() => Array} deps.getSubjects lee el catálogo corriente.
 * @param {() => Array} deps.getExtraConfigs configuraciones que **no** viven
 *   aquí y que la tabla enseña igual (los resultados del solver, con su botón
 *   «Guardar»); las mutaciones de esta vista solo tocan las guardadas.
 * @param {string[]} deps.weekdays días laborables, para «Días libres».
 * @param {() => Array} [deps.getSolverFilters] filtros del generador
 *   (`fullGroups`/`blockGroups`) que también filtran la lista.
 * @param {() => Array} deps.getCompareIds lee los ids en comparación.
 * @param {(codigo: string, letra: string) => ?} deps.getDificultad dificultad.
 * @param {(d: ?) => ?} deps.difficultyScore puntuación de una dificultad.
 * @param {Object} deps.dayShort iniciales por día (legacy `DAY_SHORT`).
 * @param {(id: number) => void} deps.onLoad cargar una configuración.
 * @param {(id: number) => void} deps.onSaveSolver guardar un resultado del solver.
 * @param {(id: number) => void} deps.onExport exportar una configuración.
 * @param {(id: number) => void} deps.onCompare añadir/quitar de la comparación.
 * @returns {Object} la vista y sus operaciones: `render`, `resetPage`, `getAll`,
 *   `loadFromStorage`, `replaceAll`, `append`, `saveCurrent`, `generate`,
 *   `remove`, `toggleFavorite`, `load`, `exportOne` y `exportAll`.
 */
export function createSavedConfigsView({
  document,
  getState,
  persistence,
  notify,
  confirmFn,
  onConfigLoaded,
  download,
  escape,
  getSubjects,
  getExtraConfigs,
  weekdays,
  getCompareIds,
  getDificultad,
  difficultyScore,
  dayShort,
  onLoad,
  onSaveSolver,
  onExport,
  onCompare,
  dayLabels = {},
  startHour = 8,
  endHour = 21,
  getDificultadLabel = (d) => String(d ?? ""),
  isIgnoringDocents = () => false,
  buildEventLabel = null,
  getSolverFilters = () => [],
}) {
  requireViewDeps("createSavedConfigsView", { document, getState, persistence, notify, confirmFn, onConfigLoaded, download, escape, getSubjects, getExtraConfigs, weekdays, getCompareIds, getDificultad, difficultyScore, dayShort, onLoad, onSaveSolver, onExport, onCompare });

  let configs = [];
  let page = 1;
  let sortField = "reparto";
  let sortDir = "asc";
  let showFavoritesOnly = false;
  /** Grupos de teoría desplegados en la tabla (por defecto, todos plegados). */
  const expandedGroups = new Set();
  let previewBound = false;

  /** La página vuelve a la primera cuando cambia la lista (alta o borrado). */
  function resetPage() {
    page = 1;
  }

  function persist() {
    if (persistence && typeof persistence.saveAllConfigs === "function") {
      persistence.saveAllConfigs(configs);
    }
  }

  /** Lee la lista de la persistencia (lo hace el arranque del monolito). */
  function loadFromStorage() {
    try {
      configs = persistence && typeof persistence.loadSavedConfigs === "function"
        ? persistence.loadSavedConfigs()
        : [];
    } catch {
      configs = [];
    }
    return configs;
  }

  function getAll() {
    return configs;
  }

  /**
   * Lo que enseña la tabla: las guardadas **más** las que aporta el llamante
   * (resultados del solver). Es la misma unión de siempre; las mutaciones de
   * esta vista solo tocan `configs`, nunca las de fuera.
   */
  function displayedConfigs() {
    const extra = typeof getExtraConfigs === "function" ? getExtraConfigs() : [];
    return configs.concat(Array.isArray(extra) ? extra : []);
  }

  /** Sustituye la lista entera (importación masiva, reinicio, borrado total). */
  function replaceAll(list) {
    configs = Array.isArray(list) ? list : [];
    persist();
    return configs;
  }

  /** Añade configuraciones al final (resultado del solver, importación). */
  function append(list) {
    const incoming = Array.isArray(list) ? list : [list];
    incoming.forEach((config) => config && configs.push(config));
    persist();
    return configs;
  }

  /**
   * Guarda lo que hay en el formulario. Exige nombre y al menos una materia
   * seleccionada, avisa si ya existe una configuración con los mismos grupos y
   * emite `ugr:configSaved` **después** de persistir (la telemetría cuenta
   * configuraciones guardadas, no intentos).
   */
  function saveCurrent() {
    const nameInput = document.getElementById("config-name");
    const name = nameInput ? nameInput.value.trim() : "";
    if (!name) {
      notify("Introduce un nombre para la configuración", "error");
      return;
    }
    const state = getState();
    const selectedCodes = Object.keys(state.selectedSubjects).filter(c => state.selectedSubjects[c]);
    if (selectedCodes.length === 0) {
      notify("Selecciona al menos una asignatura", "error");
      return;
    }

    const config = buildConfigFromState(state, Date.now(), name);
    const duplicate = findDuplicateConfig(configs, state.groupChoices, state.selectedSubjects);
    configs.push(config);
    if (duplicate) {
      notify(`Aviso: "${duplicate.name}" tiene los mismos grupos`, "info");
    }
    persist();
    document.dispatchEvent(new Event("ugr:configSaved"));
    if (nameInput) nameInput.value = "";
    resetPage();
    render();
    notify(`"${name}" guardada`, "success");
  }

  /**
   * Cuatrimestre de una configuración: el suyo si todas sus asignaturas son del
   * mismo, y el activo si mezcla los dos (una configuración guardada no recuerda
   * el cuatrimestre en el que se hizo).
   */
  function termOf(selectedSubjects, subjects, fallback) {
    const terms = new Set();
    Object.keys(selectedSubjects || {}).forEach((code) => {
      if (!selectedSubjects[code]) return;
      const subject = subjects.find((s) => s.codigo === code);
      if (subject) terms.add(Number(subject.cuatrimestre));
    });
    return terms.size === 1 ? [...terms][0] : fallback;
  }

  /**
   * Genera las combinaciones de subgrupos de prácticas que no se solapan, o de
   * la configuración guardada `sourceId`, o de la selección activa.
   *
   * La tanda se guarda como configuraciones normales: el nombre sale del reparto
   * (`SO-A1 · ED-B2`), así que se leen en la tabla y se comparan con la métrica
   * de siempre. Antes de escribir se pide confirmación con el recuento, y se
   * saltan las que ya están guardadas: pulsar dos veces no duplica nada.
   *
   * @param {number|null} [sourceId] configuración de la que partir; sin id, la
   *   selección activa.
   * @returns {Object|null} el resultado del dominio, o `null` si no se genera.
   */
  function generate(sourceId = null) {
    const state = getState();
    const config = sourceId != null ? displayedConfigs().find((c) => c.id === sourceId) : null;
    if (sourceId != null && !config) return null;

    const subjects = getSubjects();
    const selectedSubjects = config ? config.selectedSubjects : state.selectedSubjects;
    const groupChoices = config ? config.groupChoices : state.groupChoices;
    const activeTerm = Number(state.cuatrimestreActivo) || 1;
    const resultado = buildPracticeCombinations({
      selectedSubjects,
      groupChoices,
      subjects,
      cuatrimestre: termOf(selectedSubjects, subjects, activeTerm),
      apellido: config ? config.apellido : state.apellido,
      existing: displayedConfigs().map(configSignature),
    });

    if (!resultado.ok) {
      notify(
        resultado.reason === "sin-practicas"
          ? "Ninguna asignatura de la selección tiene subgrupos de prácticas"
          : `No hay asignaturas del ${resultado.cuatrimestre}º cuatrimestre en la selección`,
        "error",
      );
      return resultado;
    }

    // Sin ninguna combinación viva no hay nada que confirmar: se dice por qué.
    if (resultado.combinations.length === 0) {
      const motivo = resultado.discarded.overlap === resultado.total
        ? "Los grupos de teoría de esta configuración ya se solapan entre sí"
        : "Todos los repartos de prácticas se solapan o ya están guardados";
      notify(`${motivo} (${resultado.discarded.overlap} con solapes, ${resultado.discarded.duplicate} ya en la lista)`, "info");
      return resultado;
    }

    const { combinations, discarded, total } = resultado;
    const aviso = [
      `De ${total} reparto(s) posible(s), ${combinations.length} no se solapan`,
      discarded.overlap ? `${discarded.overlap} descartado(s) por solapes` : "",
      discarded.duplicate ? `${discarded.duplicate} ya estaban guardados` : "",
      resultado.truncated ? `tope de ${COMBINATION_CAP}: hay más` : "",
    ].filter(Boolean);
    if (!confirmFn(`Se guardarán ${combinations.length} configuración(es). ${aviso.join(" · ")}. ¿Seguir?`)) {
      return resultado;
    }

    // Los ids de una tanda se separan del reloj: guardar a mano después usa
    // `Date.now()`, y una tanda de 100 con ids correlativos chocaría con ese
    // valor (y `load`/`delete` buscan por id).
    const stamp = Date.now() * 1000;
    append(
      combinations.map((combination, index) => ({
        id: stamp + index,
        name: combination.name,
        selectedSubjects: { ...selectedSubjects },
        groupChoices: combination.groupChoices,
        apellido: config ? config.apellido : state.apellido,
        turnoPreferente: config ? config.turnoPreferente : state.turnoPreferente,
      })),
    );
    document.dispatchEvent(new Event("ugr:configSaved"));
    resetPage();
    render();
    notify(
      `${combinations.length} configuración(es) guardada(s)${resultado.truncated ? " (hay más repartos)" : ""}`,
      "success",
    );
    return resultado;
  }

  /** Borra una configuración, con confirmación. */
  function remove(id) {
    const config = configs.find(c => c.id === id);
    if (!config) return;
    if (!confirmFn(`¿Eliminar "${config.name}"?`)) return;
    configs = removeConfigById(configs, id);
    persist();
    resetPage();
    render();
    notify(`"${config.name}" eliminada`, "info");
  }

  /** Marca/desmarca una configuración como favorita. */
  function toggleFavorite(id) {
    const config = configs.find(c => c.id === id);
    if (!config) return;
    config.favorite = !config.favorite;
    persist();
    render();
  }

  /**
   * Carga una configuración en el estado: la aplica, sincroniza los campos del
   * perfil que viven en la cabecera y deja al monolito persistir y repintar el
   * resto de vistas (el store y las otras secciones son suyos).
   */
  function load(id) {
    const config = displayedConfigs().find(c => c.id === id);
    if (!config) return;
    applyConfigToState(getState(), config);
    const apellido = document.getElementById("apellido");
    const state = getState();
    if (apellido) apellido.value = state.apellido;
    onConfigLoaded();
    notify(`"${config.name}" cargada`, "success");
  }

  /** Exporta una configuración (guardada o resultado del solver). */
  function exportOne(id) {
    const config = displayedConfigs().find(c => c.id === id);
    if (!config) return;
    const data = buildSingleConfigExport(config, new Date().toISOString());
    download(data, configFilename(config.name));
    notify(`"${config.name}" exportada`, "success");
  }

  /** Exporta todas las guardadas en un envoltorio batch. */
  function exportAll() {
    if (configs.length === 0) {
      notify("No hay configuraciones propias que exportar", "info");
      return;
    }
    const data = buildBatchConfigExport(configs, new Date().toISOString());
    download(data, "ugr-horario-configs.json");
    notify(`${configs.length} configuración(es) exportada(s)`, "success");
  }

  function toolbarHtml() {
    const enLista = SORT_FIELDS.some(([field]) => field === sortField);
    const options = (enLista ? "" : '<option value="" selected>Por defecto</option>')
      + SORT_FIELDS.map(
        ([field, label]) => `<option value="${field}"${sortField === field ? " selected" : ""}>${label}</option>`,
      ).join("");
    return '<div class="saved-configs-toolbar">'
      + `<button class="btn btn-sm ${showFavoritesOnly ? "btn-primary" : "btn-secondary"}" id="btn-toggle-favorites" aria-pressed="${showFavoritesOnly}">\u2605 Favoritos${showFavoritesOnly ? " (activado)" : ""}</button>`
      + '<label class="saved-configs-sort" for="config-sort-field">Ordenar por '
      + `<select id="config-sort-field" class="filter-select">${options}</select></label>`
      + `<button type="button" class="btn btn-sm btn-secondary" id="config-sort-dir" aria-label="Cambiar dirección del orden (ahora ${sortDir === "asc" ? "ascendente" : "descendente"})" title="${sortDir === "asc" ? "Ascendente" : "Descendente"}">${sortDir === "asc" ? "\u2191" : "\u2193"}</button>`
      + "</div>";
  }

  const SORT_FIELDS = [
    ["count", "N. Asig"],
    ["turno", "Turno"],
    ["manana", "D\u00EDas ma\u00F1ana"],
    ["tarde", "D\u00EDas tarde"],
    ["freeDays", "D\u00EDas libres"],
    ["deadHours", "Huecos"],
    ["profScore", "Profesores"],
    ["sameGroup", "Grupo"],
  ];
  const GROUP_SORT_FIELDS = new Set(["reparto", "groupCount"]);

  function arrow(field) {
    if (sortField !== field) return "";
    return sortDir === "asc" ? " \u25B2" : " \u25BC";
  }

  /** `aria-sort` de la cabecera: solo la columna activa lo lleva distinto de «none». */
  function ariaSort(field) {
    if (sortField !== field) return "none";
    return sortDir === "asc" ? "ascending" : "descending";
  }

  /** Fila de columnas de detalle: va dentro de cada grupo, bajo su cabecera. */
  function detailHeaderRowHtml(freeDaysSortable) {
    // Cada cabecera ordenable lleva un botón de verdad (enfocable y con
    // Enter/Espacio) y el `aria-sort` que anuncia el orden actual.
    const col = (field, label) =>
      `<th scope="col" data-sort="${field}" aria-sort="${ariaSort(field)}" class="sortable${sortField === field ? " sort-active" : ""}">` +
      `<button type="button" class="th-sort" data-sort="${field}">${label}${arrow(field)}</button></th>`;
    let detail = '<tr class="config-detail-head" hidden>';
    detail += '<th class="col-fav-head" scope="col">\u2605</th>';
    detail += '<th scope="col" class="col-groups-head">Reparto</th>';
    detail += col("count", "N. Asig");
    detail += col("turno", "Turno");
    detail += col("manana", "D\u00EDas M");
    detail += col("tarde", "D\u00EDas T");
    // La columna «Días libres» solo es ordenable si hay algo que ordenar: con
    // todas las configuraciones con los mismos días libres, el clic no movería
    // nada y la cabecera no debe invitar a pulsarla.
    detail += freeDaysSortable
      ? col("freeDays", "D\u00EDas libres")
      : '<th scope="col" class="col-freedays">D\u00EDas libres</th>';
    detail += col("deadHours", "Huecos");
    detail += col("profScore", "Prof");
    detail += col("sameGroup", "Grupo");
    detail += '<th class="col-actions-head" scope="col">Acciones</th>';
    detail += "</tr>";
    return detail;
  }

  function headerHtml() {
    // La cabecera resumen (reparto y cuántas configuraciones) está siempre
    // visible y es ordenable sin necesidad de abrir ningún grupo.
    const col = (field, label, colspan, extra) =>
      `<th scope="col" colspan="${colspan}" data-sort="${field}" aria-sort="${ariaSort(field)}" class="sortable${sortField === field ? " sort-active" : ""}${extra ? ` ${extra}` : ""}">` +
      `<button type="button" class="th-sort" data-sort="${field}">${label}${arrow(field)}</button></th>`;
    const summary =
      '<tr class="config-summary-head">' +
      col("reparto", "Reparto", 10) +
      col("groupCount", "N\u00ba configuraciones", 1, "col-summary-count") +
      "</tr>";
    return `<thead>${summary}</thead>`;
  }

  function rowHtml(config, subjects, open = false) {
    const count = Object.keys(config.selectedSubjects).filter(c => config.selectedSubjects[c]).length;
    const metrics = calculateConfigMetrics(config.selectedSubjects, config.groupChoices, {
      subjects,
      dificultad: getDificultad,
      difficultyScore,
    });
    const dayCounts = calculateConfigDays(config.selectedSubjects, config.groupChoices, { subjects });
    const freeDays = calculateConfigFreeDays(config.selectedSubjects, config.groupChoices, {
      subjects,
      weekdays,
    });
    const favorited = isConfigFavorited(config);
    const comparing = getCompareIds().includes(config.id);
    let html = `<tr class="config-row"${open ? "" : " hidden"}>`;
    html += `<td class="col-fav"><button class="btn-fav ${favorited ? "active" : ""}" data-action="favorite" data-id="${escape(config.id)}" aria-pressed="${favorited}" aria-label="${favorited ? "Quitar de favoritas" : "Marcar como favorita"}" title="${favorited ? "Quitar de favoritas" : "Marcar como favorita"}">${favorited ? "\u2605" : "\u2606"}</button></td>`;
    // Los horarios generados con tope de asignaturas dicen qué se quedó fuera:
    // es lo que distingue una fila de otra cuando las dos son de N materias.
    const fuera = Array.isArray(config.excluded) && config.excluded.length
      ? `<span class="config-excluded">Fuera: ${escape(config.excluded.join(", "))}</span>`
      : "";
    const reparto = configAssignmentLabel(config);
    html += `<td class="col-groups"><button type="button" class="config-title" data-preview-id="${escape(config.id)}" aria-label="Vista previa de ${escape(config.name)}">${reparto ? escape(reparto) : "\u2014"}</button>${fuera}</td>`;
    html += `<td class="col-count">${count}</td>`;
    html += `<td class="col-turno">${escape(config.turnoPreferente)}</td>`;
    html += `<td class="col-manana">${dayCounts.manana}</td>`;
    html += `<td class="col-tarde">${dayCounts.tarde}</td>`;
    // Días sin ninguna clase, con las iniciales L,M,X,J,V; guion si no hay
    // ninguno libre.
    html += `<td class="col-freedays">${freeDays.map(day => dayShort[day] || "").join(", ") || "\u2014"}</td>`;
    const dead = config.deadHours != null
      ? config.deadHours
      : calculateConfigDeadHours(config.selectedSubjects, config.groupChoices, { subjects });
    html += `<td class="col-deadhours">${dead}</td>`;
    // El máximo es el mismo para cualquier reparto de la misma selección: las
    // plazas sin valoración cuentan (como «Difícil»), no se descuentan. El hueco
    // queda solo para una configuración sin ninguna asignatura con grupo.
    html += `<td class="col-prof">${metrics.profCount ? `${metrics.profScore}/${metrics.profCount * MAX_DIFFICULTY_SCORE}` : "\u2014"}</td>`;
    html += `<td class="col-group ${metrics.sameGroupPerYear ? "group-ok" : "group-warn"}">${metrics.sameGroupPerYear ? "\u2713 Uniforme" : "\u2717 Mixtos"}</td>`;
    html += '<td class="col-actions">';
    html += `<button class="btn btn-sm btn-secondary" data-action="load" data-id="${escape(config.id)}">Cargar</button>`;
    html += `<button class="btn btn-sm btn-secondary" data-action="combinations" data-id="${escape(config.id)}" title="Todos los repartos de subgrupos de prácticas con esta teoría">Combin.</button>`;
    html += `<button class="btn btn-sm ${comparing ? "btn-danger" : "btn-secondary"}" data-action="compare" data-id="${escape(config.id)}">${comparing ? "Quitar" : "Comparar"}</button>`;
    html += `<button class="btn btn-sm btn-secondary" data-action="export-config" data-id="${escape(config.id)}">Exportar</button>`;
    if (config.solver) {
      html += `<button class="btn btn-sm btn-primary" data-action="save-solver" data-id="${escape(config.id)}">Guardar</button>`;
    } else {
      html += `<button class="btn btn-sm btn-danger" data-action="delete" data-id="${escape(config.id)}">Eliminar</button>`;
    }
    html += "</td></tr>";
    return html;
  }

  function paginationHtml(totalGroups, totalPages, totalConfigs) {
    if (totalPages <= 1) return "";
    const grupos = `${totalGroups} ${totalGroups === 1 ? "grupo" : "grupos"}`;
    const configsLabel = `${totalConfigs} ${totalConfigs === 1 ? "configuraci\u00f3n" : "configuraciones"}`;
    let html = '<div class="pagination">';
    html += `<button class="btn btn-sm btn-secondary" id="cfg-page-prev" ${page <= 1 ? "disabled" : ""}>\u2190 Anterior</button>`;
    html += `<span class="page-info" role="status">P\u00e1gina ${page} de ${totalPages} (${grupos} \u00b7 ${configsLabel})</span>`;
    html += `<button class="btn btn-sm btn-secondary" id="cfg-page-next" ${page >= totalPages ? "disabled" : ""}>Siguiente \u2192</button>`;
    html += "</div>";
    return html;
  }

  /** Un grupo de teoría: cabecera plegable, su cabecera de detalle y filas. */
  function groupHtml(group, subjects, freeDaysSortable) {
    const open = expandedGroups.has(group.key);
    const total = group.configs.length;
    const countLabel = `${total} ${total === 1 ? "configuraci\u00f3n" : "configuraciones"}`;
    let html = `<tbody class="config-group" data-group-key="${escape(group.key)}">`;
    html += '<tr class="config-group-header"><td colspan="11">';
    html += `<button type="button" class="config-group-toggle" data-group-key="${escape(group.key)}" aria-expanded="${open}">`;
    html += `<span class="config-group-caret" aria-hidden="true">${open ? "\u25be" : "\u25b8"}</span>`;
    html += `<span class="config-group-theory">${escape(group.theoryLabel || "sin grupos")}</span>`;
    html += `<span class="config-group-count">${countLabel}</span>`;
    html += "</button></td></tr>";
    // La fila de columnas aparece justo debajo de la cabecera del grupo, no
    // arriba del todo: así se lee pegada a las filas que describe.
    html += detailHeaderRowHtml(freeDaysSortable).replace('class="config-detail-head" hidden', `class="config-detail-head"${open ? "" : " hidden"}`);
    group.configs.forEach((config) => {
      html += rowHtml(config, subjects, open);
    });
    html += "</tbody>";
    return html;
  }

  function bindHeader(container) {
    container.querySelectorAll("th.sortable").forEach((th) => {
      th.addEventListener("click", () => {
        const field = th.dataset.sort;
        if (sortField === field) {
          sortDir = sortDir === "asc" ? "desc" : "asc";
        } else {
          sortField = field;
          sortDir = field === "name" || field === "turno" || field === "reparto" ? "asc" : "desc";
        }
        page = 1;
        render();
      });
    });
  }

  // ─── Vista previa del mini-calendario al pasar por el título ─────────
  function previewElement() {
    return document.getElementById("config-preview");
  }

  function hidePreview() {
    const preview = previewElement();
    if (!preview) return;
    preview.hidden = true;
    preview.innerHTML = "";
  }

  function showPreview(id, target) {
    const preview = previewElement();
    if (!preview) return;
    const config = displayedConfigs().find((c) => c.id === id);
    if (!config) return;
    const reparto = configAssignmentLabel(config);
    preview.innerHTML =
      '<div class="config-preview-head">' +
        `<strong class="config-preview-title">${escape(config.name)}</strong>` +
        `<span class="config-preview-groups">${escape(reparto)}</span>` +
      '</div>' +
      '<div class="config-preview-cal mini-calendar"></div>';
    const cal = preview.querySelector(".config-preview-cal");
    if (cal) {
      renderMiniCalendar(
        cal,
        buildActiveSchedule(config.selectedSubjects, config.groupChoices, getSubjects()),
        {
          document,
          weekdays,
          dayLabels,
          startHour,
          endHour,
          getDificultad,
          getDificultadLabel,
          isIgnoringDocents,
          buildEventLabel,
        },
      );
    }
    preview.hidden = false;
    preview.style.position = "fixed";
    const win = document.defaultView || (typeof window !== "undefined" ? window : null);
    const rect = target && typeof target.getBoundingClientRect === "function"
      ? target.getBoundingClientRect()
      : { left: 0, right: 0, top: 0, bottom: 0 };
    const box = typeof preview.getBoundingClientRect === "function"
      ? preview.getBoundingClientRect()
      : { width: 0, height: 0 };
    const vw = win && win.innerWidth ? win.innerWidth : 1024;
    const vh = win && win.innerHeight ? win.innerHeight : 768;
    const width = box.width || 560;
    const height = box.height || 360;
    let left = rect.right + 12;
    if (left + width > vw - 8) left = Math.max(8, rect.left - width - 12);
    let top = rect.top;
    if (top + height > vh - 8) top = Math.max(8, vh - height - 8);
    preview.style.left = `${Math.round(left)}px`;
    preview.style.top = `${Math.round(top)}px`;
  }

  function bindGroups(container) {
    container.querySelectorAll(".config-group-toggle").forEach((btn) => {
      btn.addEventListener("click", () => {
        const key = btn.dataset.groupKey;
        const abierto = !expandedGroups.has(key);
        if (abierto) expandedGroups.add(key);
        else expandedGroups.delete(key);
        btn.setAttribute("aria-expanded", String(abierto));
        const caret = btn.querySelector(".config-group-caret");
        if (caret) caret.textContent = abierto ? "\u25be" : "\u25b8";
        const tbody = btn.closest("tbody");
        if (tbody) {
          tbody.querySelectorAll(".config-row, .config-detail-head").forEach((tr) => {
            tr.hidden = !abierto;
          });
        }
        hidePreview();
      });
    });
  }

  function bindPreview(container) {
    const win = document.defaultView || (typeof window !== "undefined" ? window : null);
    if (!previewBound && win && typeof win.addEventListener === "function") {
      previewBound = true;
      win.addEventListener("scroll", hidePreview, true);
      win.addEventListener("resize", hidePreview);
    }
    container.querySelectorAll(".config-title").forEach((btn) => {
      const id = parseInt(btn.dataset.previewId);
      btn.addEventListener("mouseenter", () => showPreview(id, btn));
      btn.addEventListener("mouseleave", hidePreview);
      btn.addEventListener("focus", () => showPreview(id, btn));
      btn.addEventListener("blur", hidePreview);
      btn.addEventListener("click", () => showPreview(id, btn));
      btn.addEventListener("keydown", (event) => {
        if (event.key === "Escape") hidePreview();
      });
    });
  }

  function bindRows(container) {
    container.querySelectorAll("[data-action]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = parseInt(btn.dataset.id);
        if (btn.dataset.action === "load") onLoad(id);
        else if (btn.dataset.action === "delete") remove(id);
        else if (btn.dataset.action === "save-solver") onSaveSolver(id);
        else if (btn.dataset.action === "export-config") onExport(id);
        else if (btn.dataset.action === "compare") onCompare(id);
        else if (btn.dataset.action === "favorite") toggleFavorite(id);
        else if (btn.dataset.action === "combinations") generate(id);
      });
    });
  }

  function bindToolbar(container) {
    const toggleFavBtn = container.querySelector("#btn-toggle-favorites");
    if (toggleFavBtn) {
      toggleFavBtn.addEventListener("click", () => {
        showFavoritesOnly = !showFavoritesOnly;
        page = 1;
        render();
      });
    }
    const sortSelect = container.querySelector("#config-sort-field");
    if (sortSelect) {
      sortSelect.addEventListener("change", () => {
        if (sortSelect.value === "") {
          sortField = "reparto";
          sortDir = "asc";
        } else {
          sortField = SORT_FIELDS.some(([field]) => field === sortSelect.value) ? sortSelect.value : "reparto";
          sortDir = ["turno", "reparto"].includes(sortField) ? "asc" : "desc";
        }
        page = 1;
        render();
      });
    }
    const sortDirBtn = container.querySelector("#config-sort-dir");
    if (sortDirBtn) {
      sortDirBtn.addEventListener("click", () => {
        sortDir = sortDir === "asc" ? "desc" : "asc";
        page = 1;
        render();
      });
    }
  }

  function bindPagination(container) {
    const prevBtn = container.querySelector("#cfg-page-prev");
    const nextBtn = container.querySelector("#cfg-page-next");
    if (prevBtn) prevBtn.addEventListener("click", () => { page--; render(); });
    if (nextBtn) nextBtn.addEventListener("click", () => { page++; render(); });
  }

  function render() {
    const container = document.getElementById("saved-configs-list");
    if (!container) return;
    hidePreview();
    // La tabla se reescribe entera en cada acción: se guarda qué control tenía
    // el foco para devolvérselo (si sigue existiendo) después del repintado.
    const activo = document.activeElement;
    const foco =
      activo && container.contains(activo)
        ? { action: activo.dataset.action || "", id: activo.dataset.id || "", elId: activo.id || "" }
        : null;
    const restaurarFoco = () => {
      if (!foco) return;
      const selector = foco.action
        ? `[data-action="${foco.action}"][data-id="${foco.id}"]`
        : foco.elId
          ? `#${foco.elId}`
          : "";
      const destino = selector ? container.querySelector(selector) : null;
      if (destino && typeof destino.focus === "function") destino.focus();
    };
    const displayConfigs = displayedConfigs();
    const toolbar = toolbarHtml();
    if (displayConfigs.length === 0) {
      container.innerHTML = toolbar + '<p class="empty-state" role="status">No hay configuraciones guardadas.</p>';
      bindToolbar(container);
      restaurarFoco();
      return;
    }

    const subjects = getSubjects();
    const freeDaysCounts = new Set(
      displayConfigs.map(c => calculateConfigFreeDays(c.selectedSubjects, c.groupChoices, { subjects, weekdays }).length),
    );
    const freeDaysSortable = freeDaysCounts.size > 1;

    // Orden + filtros (favoritos y filtros activos del generador) son reglas
    // del dominio; aquí solo se inyectan el catálogo y los lookups legacy. Los
    // criterios de grupo (reparto y nº de configuraciones) ordenan los grupos
    // después de agrupar; el resto ordena las configuraciones antes.
    const porGrupo = GROUP_SORT_FIELDS.has(sortField);
    const solverFilters = typeof getSolverFilters === "function" ? getSolverFilters() : [];
    const valorFiltro = (tipo) => {
      const f = Array.isArray(solverFilters) ? solverFilters.find((x) => x && x.type === tipo) : null;
      return f && Array.isArray(f.value) ? f.value : [];
    };
    const fullGroups = valorFiltro("fullGroups");
    const blockGroups = isIgnoringDocents() ? [] : valorFiltro("blockGroups");
    const visibles = selectVisibleConfigs(displayConfigs, {
      sortField: porGrupo ? "name" : sortField,
      sortDir: porGrupo ? "asc" : sortDir,
      showFavoritesOnly,
      subjects,
      dificultad: getDificultad,
      difficultyScore,
    });
    const filtered = visibles.filter((c) => !isConfigHiddenByFilters(c, { fullGroups, blockGroups }));

    if (filtered.length === 0) {
      container.innerHTML = toolbar + '<p class="empty-state" role="status">No hay resultados con los filtros actuales.</p>';
      bindToolbar(container);
      restaurarFoco();
      return;
    }

    let groups = groupConfigsByTheory(filtered);
    if (porGrupo) groups = sortConfigGroups(groups, { field: sortField, dir: sortDir });
    const { totalEntries: totalGroups, totalPages, page: safePage, entries: pageGroups } = paginateConfigs(groups, page, PAGE_SIZE);
    page = safePage;
    container.innerHTML = toolbar
      + '<table class="saved-configs-table">'
      + headerHtml()
      + pageGroups.map((group) => groupHtml(group, subjects, freeDaysSortable)).join("")
      + '</table>'
      + paginationHtml(totalGroups, totalPages, filtered.length);

    bindToolbar(container);
    bindHeader(container);
    bindGroups(container);
    bindRows(container);
    bindPreview(container);
    bindPagination(container);
    restaurarFoco();
  }

  return {
    render,
    resetPage,
    getAll,
    loadFromStorage,
    replaceAll,
    append,
    saveCurrent,
    generate,
    remove,
    toggleFavorite,
    load,
    exportOne,
    exportAll,
  };
}
