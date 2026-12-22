// @vitest-environment jsdom
import { describe, it, expect, beforeEach, vi } from "vitest";

import { createSavedConfigsView } from "../../public/ugr/src/app/features/savedConfigs.js";

// Test de la vista de configuraciones **por su interfaz**: lo que no cubría el
// camino del monolito. En particular la **unión** que enseña la tabla (guardadas
// + resultados del solver), que es justo lo que se me escapó al mover la lista:
// el solver aporta filas con botón «Guardar» y las mutaciones de la vista solo
// pueden tocar las guardadas.

const SUBJECTS = [
  {
    codigo: "FFT",
    nombre: "Fundamentos",
    curso: 1,
    cuatrimestre: 1,
    creditos: 6,
    grupos: [{ letra: "A", turno: "mañana", teoria: [{ dia: "lunes", inicio: "09:30", fin: "10:30" }], practicas: { subgrupos: [] } }],
  },
];

/** Catálogo con subgrupos de prácticas, para la generación de combinaciones. */
const SUBJECTS_CON_PRACTICAS = [
  {
    codigo: "SO",
    nombre: "Sistemas Operativos",
    curso: 2,
    cuatrimestre: 1,
    grupos: [
      {
        letra: "A",
        turno: "mañana",
        teoria: [{ dia: "lunes", inicio: "09:00", fin: "10:00" }],
        practicas: {
          subgrupos: ["A1", "A2"],
          A1: [{ dia: "martes", inicio: "09:00", fin: "10:00" }],
          A2: [{ dia: "jueves", inicio: "09:00", fin: "10:00" }],
        },
      },
    ],
  },
  {
    codigo: "ED",
    nombre: "Estructuras de Datos",
    curso: 2,
    cuatrimestre: 1,
    grupos: [
      {
        letra: "A",
        turno: "mañana",
        teoria: [{ dia: "miércoles", inicio: "10:00", fin: "11:00" }],
        practicas: {
          subgrupos: ["A1", "A2"],
          A1: [{ dia: "martes", inicio: "09:00", fin: "10:00" }],
          A2: [{ dia: "viernes", inicio: "11:00", fin: "12:00" }],
        },
      },
    ],
  },
];

const ESTADO_CON_PRACTICAS = {
  selectedSubjects: { SO: true, ED: true },
  groupChoices: { SO: { teoria: "A", practica: "A1" }, ED: { teoria: "A", practica: "A1" } },
  apellido: "",
  turnoPreferente: "mañana",
  cuatrimestreActivo: 1,
};

function config(overrides) {
  return {
    id: 1,
    name: "Guardada",
    selectedSubjects: { FFT: true },
    groupChoices: { FFT: { teoria: "A" } },
    turnoPreferente: "mañana",
    ...overrides,
  };
}

/** Vista con dobles de todo lo que el monolito inyecta. */
function makeView({ persisted = [], extra = [], subjects = SUBJECTS, state = null, solverFilters = [] } = {}) {
  const saved = [...persisted];
  const calls = { notify: [], downloaded: [], loaded: 0, confirmed: true, confirmations: [] };
  const view = createSavedConfigsView({
    document: globalThis.document,
    getState: () =>
      state || { selectedSubjects: { FFT: true }, groupChoices: { FFT: { teoria: "A" } }, apellido: "Ruiz", turnoPreferente: "tarde" },
    persistence: {
      loadSavedConfigs: () => [...saved],
      saveAllConfigs: (list) => { saved.length = 0; saved.push(...list); },
    },
    notify: (mensaje, tipo) => calls.notify.push({ mensaje, tipo }),
    confirmFn: (mensaje) => {
      calls.confirmations.push(mensaje);
      return calls.confirmed;
    },
    onConfigLoaded: () => { calls.loaded++; },
    download: (data, filename) => calls.downloaded.push({ data, filename }),
    escape: (texto) => String(texto).replace(/[&<>"']/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[ch]),
    getSubjects: () => subjects,
    getExtraConfigs: () => extra,
    weekdays: ["lunes", "martes", "miercoles", "jueves", "viernes"],
    getSolverFilters: () => solverFilters,
    getCompareIds: () => [],
    getDificultad: () => null,
    difficultyScore: () => null,
    dayShort: { lunes: "L", martes: "M", miercoles: "X", jueves: "J", viernes: "V" },
    onLoad: () => {},
    onSaveSolver: () => {},
    onExport: () => {},
    onCompare: () => {},
  });
  // Contrato de arranque del monolito: crear la vista y cargarle la lista.
  view.loadFromStorage();
  return { view, calls, saved };
}

const filas = () => [...document.querySelectorAll("#saved-configs-list tr.config-row")];

beforeEach(() => {
  document.body.innerHTML = `
    <input id="config-name">
    <input id="apellido">
    <div id="saved-configs-list"></div>
    <div id="config-preview" class="config-preview" role="tooltip" hidden></div>`;
  vi.restoreAllMocks();
});

describe("vista de configuraciones (unidad)", () => {
  it("la tabla enseña las guardadas **y** los resultados del solver, solo con Reparto y sin columna Nombre", () => {
    const { view } = makeView({
      persisted: [config({ id: 1, name: "Guardada" })],
      extra: [config({ id: 2, name: "Solver", solver: true })],
    });
    view.render();

    expect(filas()).toHaveLength(2);
    expect(document.querySelector('#saved-configs-list th[data-sort="name"]')).toBeNull();
    const cabeceras = [...document.querySelectorAll("#saved-configs-list thead th")]
      .map((th) => th.textContent.replace(/[\u25B2\u25BC]/g, "").trim());
    expect(cabeceras).toContain("Reparto");
    expect(cabeceras).not.toContain("Nombre");
    expect(filas().map((tr) => tr.querySelector(".col-groups .config-title").textContent)).toEqual(["FFT-A", "FFT-A"]);
    const solverRow = filas()[1];
    expect(solverRow.querySelector('[data-action="save-solver"]')).not.toBeNull();
    // La guardada, en cambio, se borra.
    expect(filas()[0].querySelector('[data-action="delete"]')).not.toBeNull();
  });

  it("borrar y marcar favorita solo tocan las guardadas", () => {
    const { view, saved } = makeView({
      persisted: [config({ id: 1, name: "Guardada" })],
      extra: [config({ id: 2, name: "Solver", solver: true })],
    });
    view.render();

    view.remove(2);              // el resultado del solver no se borra aquí
    expect(saved).toHaveLength(1);

    view.toggleFavorite(1);
    expect(saved[0].favorite).toBe(true);
    expect(saved[1]).toBeUndefined(); // el extra sigue fuera de la lista persistida
  });

  it("borrar pide confirmación y borra de verdad cuando se acepta", () => {
    const { view, saved } = makeView({ persisted: [config({ id: 1, name: "Guardada" })] });
    view.render();
    view.remove(1);
    expect(saved).toHaveLength(0);
    expect(document.getElementById("saved-configs-list").textContent).toContain("No hay configuraciones guardadas");
  });

  it("guardar exige nombre y selección, y persiste con la forma de siempre", () => {
    const { view, saved, calls } = makeView();
    view.render();

    view.saveCurrent();
    expect(saved).toHaveLength(0);
    expect(calls.notify.at(-1).mensaje).toContain("nombre");

    document.getElementById("config-name").value = "Mi horario";
    view.saveCurrent();
    expect(saved).toHaveLength(1);
    expect(saved[0].name).toBe("Mi horario");
    expect(document.getElementById("config-name").value).toBe("");
  });

  it("cargar aplica la configuración, sincroniza el perfil y avisa al monolito", () => {
    const { view, calls } = makeView({ persisted: [config({ id: 1, name: "Guardada" })] });
    view.render();
    view.load(1);

    expect(calls.loaded).toBe(1);
    expect(document.getElementById("apellido").value).toBe("Ruiz");
    expect(calls.notify.at(-1).mensaje).toContain("cargada");
  });

  it("exportar: una usa su nombre de fichero; todas avisa si no hay ninguna", () => {
    const vacia = makeView();
    vacia.view.render();
    vacia.view.exportAll();
    expect(vacia.calls.downloaded).toHaveLength(0);
    expect(vacia.calls.notify.at(-1).mensaje).toContain("No hay configuraciones");

    const { view, calls } = makeView({ persisted: [config({ id: 1, name: "Mi horario" })] });
    view.render();
    view.exportOne(1);
    expect(calls.downloaded[0].filename).toBe("config-mi-horario.json");
    view.exportAll();
    expect(calls.downloaded[1].filename).toBe("ugr-horario-configs.json");
  });

  it("el nombre que escribe el usuario se escapa en la vista previa (ya no hay columna Nombre)", () => {
    const { view } = makeView({ persisted: [config({ id: 1, name: '<img src=x onerror="boom">' })] });
    view.render();

    // La fila no enseña el nombre; sí lo usa el aria-label de su botón de reparto.
    expect(document.querySelector("#saved-configs-list").textContent).not.toContain("img");
    document.querySelector("#saved-configs-list .config-group-toggle").click();
    const titulo = document.querySelector("#saved-configs-list .config-title");
    titulo.dispatchEvent(new MouseEvent("mouseenter"));
    const preview = document.getElementById("config-preview");
    expect(preview.innerHTML).toContain("&lt;img");
    expect(preview.querySelector("img")).toBeNull();
    expect(titulo.getAttribute("aria-label")).toContain("Vista previa de");
  });

  it("un horario generado con tope enseña en su fila qué asignaturas deja fuera", () => {
    const { view } = makeView({
      persisted: [
        config({
          id: 9,
          name: "Generado 1 · Equilibrado",
          selectedSubjects: { SO: true, ED: true },
          groupChoices: { SO: { teoria: "A", practica: "A1" }, ED: { teoria: "A", practica: "A1" } },
          solver: true,
          excluded: ["ALG", "FBD"],
        }),
      ],
    });
    view.render();

    const fuera = document.querySelector("#saved-configs-list .config-excluded");
    expect(fuera).not.toBeNull();
    expect(fuera.textContent).toBe("Fuera: ALG, FBD");
    // Y una configuración normal no lleva la línea.
    const normal = makeView({ persisted: [config({ id: 1 })] });
    normal.view.render();
    expect(document.querySelector("#saved-configs-list .config-excluded")).toBeNull();
  });

  it("la puntuación de profesor se pinta sobre el techo de la escala, derivado del dominio", () => {    const { view } = makeView({ persisted: [config({ id: 1 })] });
    // Un doble que puntúa: la escala del dominio da 6 como máximo.
    const conProfes = createSavedConfigsView({
      document: globalThis.document,
      getState: () => ({ selectedSubjects: { FFT: true }, groupChoices: { FFT: { teoria: "A" } }, apellido: "", turnoPreferente: "indiferente" }),
      persistence: { loadSavedConfigs: () => [config({ id: 1 })], saveAllConfigs: () => {} },
      notify: () => {},
      confirmFn: () => true,
      onConfigLoaded: () => {},
      download: () => {},
      escape: (t) => String(t),
      getSubjects: () => SUBJECTS,
      getExtraConfigs: () => [],
      weekdays: ["lunes", "martes", "miercoles", "jueves", "viernes"],
      getSolverFilters: () => [],
      getCompareIds: () => [],
      getDificultad: () => "cyan",
      difficultyScore: () => 6,
      dayShort: { lunes: "L" },
      onLoad: () => {}, onSaveSolver: () => {}, onExport: () => {}, onCompare: () => {},
    });
    conProfes.loadFromStorage();
    conProfes.render();

    expect(document.querySelector("#saved-configs-list .col-prof").textContent).toBe("6/6");
    expect(view).toBeTruthy();
  });
});

// La generación de combinaciones vive en la vista porque es donde se ven y se
// pulsan: un botón en la barra (selección activa) y una acción por fila (una
// configuración guardada). El dominio ya está probado aparte; aquí se fija lo
// que toca a la interfaz: dónde está, qué guarda y qué avisa.
describe("combinaciones de prácticas desde la vista", () => {
  it("la barra se pinta sin configuraciones guardadas y ya no ofrece Generar combinaciones", () => {
    const { view } = makeView();
    view.render();

    expect(document.getElementById("btn-generar-combinaciones")).toBeNull();
    expect(document.getElementById("config-sort-field")).not.toBeNull();
    const opciones = [...document.querySelectorAll("#config-sort-field option")].map((o) => o.textContent);
    expect(opciones).not.toContain("Reparto");
    expect(opciones).not.toContain("Nº configuraciones");
    expect(opciones).toContain("Profesores");
    expect(opciones).not.toContain("Prof");
    expect(document.getElementById("saved-configs-list").textContent).toContain("No hay configuraciones guardadas");
  });

  it("cada fila guardada lleva su acción de combinaciones", () => {
    const { view } = makeView({ persisted: [config({ id: 1, name: "Guardada" })] });
    view.render();

    expect(filas()[0].querySelector('[data-action="combinations"]')).not.toBeNull();
  });

  it("guardar una configuración por reparto que no se solapa, con nombre derivado", () => {
    const { view, saved, calls } = makeView({ subjects: SUBJECTS_CON_PRACTICAS, state: ESTADO_CON_PRACTICAS });
    view.render();
    view.generate();

    // 2 × 2 repartos, uno se pisa (SO-A1 con ED-A1 en martes 9:00).
    expect(saved).toHaveLength(3);
    expect(saved.map((c) => c.name).sort()).toEqual(["ED-A1 · SO-A2", "ED-A2 · SO-A1", "ED-A2 · SO-A2"]);
    // La configuración guardada conserva la selección y la teoría.
    expect(saved[0].selectedSubjects).toEqual({ SO: true, ED: true });
    expect(saved[0].groupChoices.SO.teoria).toBe("A");
    expect(calls.notify.at(-1).mensaje).toContain("guardada");
    // La confirmación dice cuántos repartos hay y cuántos caen.
    expect(calls.confirmations[0]).toContain("3 configuración");
    expect(calls.confirmations[0]).toContain("1 descartado");
  });

  it("si se cancela la confirmación no se guarda nada", () => {
    const { view, saved, calls } = makeView({ subjects: SUBJECTS_CON_PRACTICAS, state: ESTADO_CON_PRACTICAS });
    calls.confirmed = false;
    view.render();
    view.generate();

    expect(saved).toHaveLength(0);
    expect(calls.confirmations).toHaveLength(1);
  });

  it("pulsar dos veces no duplica: la segunda tanda no encuentra nada nuevo", () => {
    const { view, saved, calls } = makeView({ subjects: SUBJECTS_CON_PRACTICAS, state: ESTADO_CON_PRACTICAS });
    view.render();
    view.generate();
    expect(saved).toHaveLength(3);

    view.generate();
    expect(saved).toHaveLength(3);
    expect(calls.confirmations).toHaveLength(1); // la segunda ni pregunta
    expect(calls.notify.at(-1).mensaje).toContain("ya están guardad");
  });

  it("la acción Combin. de una fila funciona también en un resultado del solver", () => {
    const { view, saved, calls } = makeView({
      subjects: SUBJECTS_CON_PRACTICAS,
      state: ESTADO_CON_PRACTICAS,
      extra: [
        config({
          id: 21,
          name: "Generado",
          solver: true,
          selectedSubjects: { SO: true, ED: true },
          groupChoices: ESTADO_CON_PRACTICAS.groupChoices,
        }),
      ],
    });
    calls.confirmed = true;
    view.render();

    filas()[0].querySelector('[data-action="combinations"]').click();
    expect(saved.length).toBeGreaterThan(1);
    expect(saved[0].name).not.toBe("Generado");
  });

  it("oculta las configuraciones que usan grupos llenos o profesores bloqueados", () => {
    const C1 = config({ id: 1, name: "Con SO-A", selectedSubjects: { SO: true }, groupChoices: { SO: { teoria: "A", practica: "A1" } } });
    const C2 = config({ id: 2, name: "Con SO-B", selectedSubjects: { SO: true }, groupChoices: { SO: { teoria: "B", practica: "B1" } } });
    const conFiltro = (solverFilters) => {
      const { view } = makeView({ subjects: SUBJECTS_CON_PRACTICAS, persisted: [C1, C2], solverFilters });
      view.render();
      return filas().map((tr) => tr.querySelector(".col-groups").textContent);
    };

    expect(conFiltro([{ type: "fullGroups", value: ["SO-A"], weight: 1 }])).toEqual(["SO-B1"]);
    expect(conFiltro([{ type: "blockGroups", value: ["SO-A1"], weight: 1 }])).toEqual(["SO-B1"]);
    expect(conFiltro([])).toEqual(["SO-A1", "SO-B1"].sort((a, b) => a.localeCompare(b)));
  });

  it("la acción de una fila parte de esa configuración, no de la selección activa", () => {
    const { view, saved, calls } = makeView({
      persisted: [
        config({
          id: 7,
          name: "Dos",
          selectedSubjects: { SO: true, ED: true },
          groupChoices: ESTADO_CON_PRACTICAS.groupChoices,
        }),
      ],
      subjects: SUBJECTS_CON_PRACTICAS,
      state: ESTADO_CON_PRACTICAS,
    });
    calls.confirmed = true;
    view.render();

    // La selección activa es otra (SO+ED con prácticas); la fila es "Dos".
    filas()[0].querySelector('[data-action="combinations"]').click();
    expect(saved.length).toBeGreaterThan(1);
    expect(calls.confirmations[0]).toContain("configuración");
    // Las nuevas no sustituyen a la de origen: se añaden.
    expect(saved[0].name).toBe("Dos");
  });

  it("sin subgrupos de prácticas lo dice en vez de guardar nada", () => {
    const { view, saved, calls } = makeView(); // FFT no tiene prácticas
    view.render();
    view.generate();

    expect(saved).toHaveLength(0);
    expect(calls.confirmations).toHaveLength(0);
    expect(calls.notify.at(-1).mensaje).toContain("prácticas");
    expect(calls.notify.at(-1).tipo).toBe("error");
  });
});

describe("agrupado por teoría, reparto y vista previa", () => {
  const conPracticas = (id, name, { so = "A1", ed = "A1", teoria = "A" } = {}) =>
    config({
      id,
      name,
      selectedSubjects: { SO: true, ED: true },
      groupChoices: { SO: { teoria, practica: so }, ED: { teoria, practica: ed } },
    });

  it("agrupa por los mismos grupos de teoría, con todos los grupos plegados al cargar", () => {
    const { view } = makeView({
      subjects: SUBJECTS_CON_PRACTICAS,
      persisted: [
        conPracticas(1, "Variante A1", { so: "A1", ed: "A1" }),
        conPracticas(2, "Variante A2", { so: "A2", ed: "A2" }),
        conPracticas(3, "Otra teoría", { so: "B1", ed: "B1", teoria: "B" }),
      ],
    });
    view.render();

    const grupos = [...document.querySelectorAll("#saved-configs-list tbody.config-group")];
    expect(grupos).toHaveLength(2);
    expect(grupos[0].querySelector(".config-group-theory").textContent).toBe("ED-A · SO-A");
    expect(grupos[0].querySelector(".config-group-count").textContent).toBe("2 configuraciones");
    expect(grupos[1].querySelector(".config-group-theory").textContent).toBe("ED-B · SO-B");

    // Todos plegados: ningún grupo expandido, filas ocultas y cabecera resumen
    // (solo Reparto y nº de configuraciones); la cabecera de detalle no se ve.
    const toggles = [...document.querySelectorAll(".config-group-toggle")];
    expect(toggles.every((b) => b.getAttribute("aria-expanded") === "false")).toBe(true);
    expect(filas().every((tr) => tr.hidden === true)).toBe(true);
    const resumen = document.querySelector("#saved-configs-list .config-summary-head");
    const detalle = document.querySelector("#saved-configs-list .config-detail-head");
    expect(resumen.hidden).toBe(false);
    expect(detalle.hidden).toBe(true);
    expect([...resumen.querySelectorAll("th")].map((th) => th.textContent.replace(/[\u25B2\u25BC]/g, "").trim()))
      .toEqual(["Reparto", "Nº configuraciones"]);

    // Abrir el primer grupo enseña sus filas y la cabecera de detalle debajo
    // de su cabecera; la cabecera resumen sigue siempre visible.
    toggles[0].click();
    expect(toggles[0].getAttribute("aria-expanded")).toBe("true");
    expect(filas().filter((tr) => tr.closest("tbody") === grupos[0]).every((tr) => tr.hidden === false)).toBe(true);
    expect(filas().filter((tr) => tr.closest("tbody") === grupos[1]).every((tr) => tr.hidden === true)).toBe(true);
    expect(resumen.hidden).toBe(false);
    expect(detalle.hidden).toBe(false);
    expect(detalle.previousElementSibling.classList.contains("config-group-header")).toBe(true);

    // Cerrar vuelve a ocultar las filas y la cabecera de detalle; la resumen sigue.
    toggles[0].click();
    expect(filas().filter((tr) => tr.closest("tbody") === grupos[0]).every((tr) => tr.hidden === true)).toBe(true);
    expect(resumen.hidden).toBe(false);
    expect(detalle.hidden).toBe(true);
  });

  it("permite ordenar los grupos sin abrir ninguno: cabecera resumen y selector de orden", () => {
    const { view } = makeView({
      subjects: SUBJECTS_CON_PRACTICAS,
      persisted: [
        conPracticas(1, "Uno", { so: "A1", ed: "A1" }),
        conPracticas(2, "Dos", { so: "A2", ed: "A2" }),
        config({ id: 3, name: "Otra", selectedSubjects: { FFT: true }, groupChoices: { FFT: { teoria: "B" } } }),
      ],
    });
    view.render();

    const grupos = () => [...document.querySelectorAll("#saved-configs-list tbody.config-group")]
      .map((tb) => tb.querySelector(".config-group-theory").textContent);
    // Por defecto, orden por reparto ascendente: FFT-A va antes que FFT-B... y ED-A · SO-A antes que FFT-B.
    expect(grupos()).toEqual(["ED-A · SO-A", "FFT-B"]);

    // Cabecera resumen ordenable por nº de configuraciones: primero el grupo de 2.
    const thCount = document.querySelector('#saved-configs-list .config-summary-head th[data-sort="groupCount"]');
    expect(thCount).not.toBeNull();
    thCount.querySelector("button").click();
    expect(grupos()).toEqual(["ED-A · SO-A", "FFT-B"]);
    document.querySelector('#saved-configs-list .config-summary-head th[data-sort="groupCount"] button').click();
    expect(grupos()).toEqual(["FFT-B", "ED-A · SO-A"]);

    // Selector siempre visible: ordenar por N. Asig (desc por defecto) y cambiar dirección.
    const select = document.getElementById("config-sort-field");
    expect(select).not.toBeNull();
    select.value = "count";
    select.dispatchEvent(new Event("change"));
    // N. Asig empieza en descendente: el grupo con filas de 2 asignaturas va antes.
    expect(grupos()).toEqual(["ED-A · SO-A", "FFT-B"]);
    document.getElementById("config-sort-dir").click();
    expect(grupos()).toEqual(["FFT-B", "ED-A · SO-A"]);
    // Cambiar el criterio en el selector no necesita abrir ningún grupo.
    select.value = "reparto";
    select.dispatchEvent(new Event("change"));
    expect(grupos()).toEqual(["ED-A · SO-A", "FFT-B"]);
  });

  it("muestra el reparto completo de cada fila como único identificador y botón enfocable", () => {
    const { view } = makeView({
      subjects: SUBJECTS_CON_PRACTICAS,
      persisted: [conPracticas(1, "Mi configuración", { so: "A1", ed: "A2" })],
    });
    view.render();

    expect(document.querySelector("#saved-configs-list .col-groups").textContent).toBe("ED-A2 · SO-A1");
    const titulo = document.querySelector("#saved-configs-list .config-title");
    expect(titulo.tagName).toBe("BUTTON");
    expect(titulo.textContent).toBe("ED-A2 · SO-A1");
    expect(titulo.getAttribute("aria-label")).toBe("Vista previa de Mi configuración");
  });

  it("el mini-calendario recorta las horas de fuera y conserva los huecos de en medio", () => {
    const CON_HUECOS = [
      {
        codigo: "A",
        nombre: "A",
        curso: 1,
        cuatrimestre: 1,
        creditos: 6,
        grupos: [
          {
            letra: "A",
            turno: "mañana",
            teoria: [
              { dia: "lunes", inicio: "09:00", fin: "10:00" },
              { dia: "lunes", inicio: "12:00", fin: "13:00" },
            ],
            practicas: { subgrupos: [] },
          },
        ],
      },
    ];
    const { view } = makeView({
      subjects: CON_HUECOS,
      persisted: [config({ id: 1, name: "Con huecos", selectedSubjects: { A: true }, groupChoices: { A: { teoria: "A" } } })],
    });
    view.render();
    document.querySelector("#saved-configs-list .config-group-toggle").click();
    document.querySelector("#saved-configs-list .config-title").dispatchEvent(new MouseEvent("mouseenter"));

    const horas = [...document.querySelectorAll("#config-preview .mini-calendar .cal-time")].map((el) => el.textContent);
    // 9 y 12 son las clases; 10 y 11 quedan como huecos de en medio; 8 y 13–20 sobran.
    expect(horas).toEqual(["9:00", "10:00", "11:00", "12:00"]);
    expect(document.querySelector('#config-preview .cal-cell[data-hour="8"]')).toBeNull();
    expect(document.querySelector('#config-preview .cal-cell[data-hour="13"]')).toBeNull();
  });

  it("al pasar por el título o enfocarlo enseña el mini-calendario sin cargar la configuración", () => {
    const { view, calls } = makeView({
      subjects: SUBJECTS_CON_PRACTICAS,
      persisted: [conPracticas(1, "Preview", { so: "A1", ed: "A1" })],
    });
    view.render();
    const titulo = document.querySelector("#saved-configs-list .config-title");
    const preview = document.getElementById("config-preview");
    expect(preview.hidden).toBe(true);

    titulo.dispatchEvent(new MouseEvent("mouseenter"));
    expect(preview.hidden).toBe(false);
    expect(preview.querySelector(".config-preview-title").textContent).toBe("Preview");
    expect(preview.querySelector(".config-preview-groups").textContent).toBe("ED-A1 · SO-A1");
    expect(preview.querySelectorAll(".mini-calendar .cal-event").length).toBeGreaterThan(0);
    // Teoría y práctica se distinguen por clase (el filete va en el CSS).
    expect(preview.querySelectorAll(".mini-calendar .cal-event.is-theory").length).toBeGreaterThan(0);
    expect(preview.querySelectorAll(".mini-calendar .cal-event.is-practice").length).toBeGreaterThan(0);
    expect(calls.loaded).toBe(0);

    titulo.dispatchEvent(new MouseEvent("mouseleave"));
    expect(preview.hidden).toBe(true);

    titulo.focus();
    titulo.dispatchEvent(new FocusEvent("focus"));
    expect(preview.hidden).toBe(false);
    titulo.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape" }));
    expect(preview.hidden).toBe(true);
    expect(calls.loaded).toBe(0);
  });
});
