// @vitest-environment jsdom
import { describe, it, expect, afterEach } from "vitest";

import { bootUgrApp, clickSubject, flush, makeStore, textOf } from "./appHarness.js";

// Auditoría de seguridad S02: todo dato del catálogo o del usuario que se
// interpola en `innerHTML` debe salir escapado. Un catálogo importado o un
// enlace/configuración no pueden inyectar marcado ni ejecutar atributos.
//
// La prueba usa el camino real (monolito + features ESM) con nombres, códigos,
// atributos y dificultades maliciosos, y comprueba que no se crea ningún nodo
// inyectado y que el texto aparece literal en las vistas.

const XSS = '<img src=x onerror="window.__ugrXss=1">';
const SVG = '<svg onload="window.__ugrXss=2">';
const ATTR = '" onmouseover="window.__ugrXss=3';

const SO = {
  codigo: "SO",
  nombre: `Sistemas ${XSS}`,
  curso: 1,
  cuatrimestre: 1,
  creditos: 6,
  caracter: `Básica ${SVG}`,
  mencion: `Mención ${XSS}`,
  dificultad: { teoria: `cyan"><img src=x onerror="window.__ugrXss=4">`, practicas: "rojo" },
  grupos: [
    {
      letra: "A",
      turno: `mañana ${SVG}`,
      teoria: [{ dia: "lunes", inicio: "09:00", fin: "10:30" }],
      practicas: { subgrupos: ["A1"], A1: [{ dia: "martes", inicio: "10:00", fin: "11:00" }] },
    },
  ],
};

const ED = {
  codigo: "ED",
  nombre: `Estructuras ${XSS}`,
  curso: 1,
  cuatrimestre: 1,
  creditos: 6,
  grupos: [
    {
      letra: "A",
      turno: "mañana",
      teoria: [{ dia: "lunes", inicio: "09:30", fin: "10:30" }],
      practicas: { subgrupos: [] },
    },
  ],
};

const MAL_CODE = `MAL${ATTR}`;
const MAL = {
  codigo: MAL_CODE,
  nombre: `Código ${XSS}`,
  curso: 1,
  cuatrimestre: 1,
  creditos: 6,
  grupos: [
    {
      letra: "A",
      turno: "mañana",
      teoria: [{ dia: "jueves", inicio: "09:00", fin: "10:00" }],
      practicas: { subgrupos: [] },
    },
  ],
};

/** Configuraciones guardadas con texto malicioso, para la tabla y la comparación. */
const SAVED = [
  {
    id: 1,
    name: `Horario ${XSS}`,
    selectedSubjects: { SO: true },
    groupChoices: { SO: { teoria: "A", practica: "A1" } },
    turnoPreferente: "mañana",
    excluded: [XSS],
  },
  {
    id: 2,
    name: `Otro ${SVG}`,
    selectedSubjects: { ED: true },
    groupChoices: { ED: { teoria: "A", practica: null } },
    turnoPreferente: "tarde",
  },
];

const almacenMalicioso = {
  "ugr-horario-saved-configs-0": JSON.stringify(SAVED),
};

/** No debe haberse colado ningún nodo que el texto malicioso intente crear. */
function sinInyeccion(selector) {
  const raiz = document.querySelector(selector);
  expect(raiz).not.toBeNull();
  expect(raiz.querySelectorAll("img, svg, script, iframe").length).toBe(0);
  expect(window.__ugrXss).toBeUndefined();
  return raiz;
}

afterEach(() => {
  delete window.__ugrXss;
});

describe("S02 · escapado de datos en innerHTML", () => {
  it("las vistas del horario, los grupos y el calendario escapan catálogo y perfil", async () => {
    const app = await bootUgrApp({ subjects: [SO, ED, MAL], storage: almacenMalicioso });
    await flush();

    // Rejilla de asignaturas: nombre, carácter, mención y código salen literales.
    sinInyeccion("#subjects-container");
    expect(textOf("#subjects-container")).toContain(XSS);
    expect(textOf("#subjects-container")).toContain(SVG);
    const cardMal = [...document.querySelectorAll("#subjects-container .subject-card")]
      .find((card) => card.dataset.codigo === MAL_CODE);
    expect(cardMal).not.toBeNull();
    expect(cardMal.dataset.codigo).toBe(MAL_CODE);

    // Panel de grupos con profesor y turno maliciosos.
    clickSubject("SO");
    await flush();
    sinInyeccion("#group-config-content");
    expect(textOf("#group-config-content")).toContain(SVG);

    // Calendario y tooltip (nombre, tipo, grupo, conflictos y profesor).
    sinInyeccion("#calendar");
    const evento = document.querySelector("#calendar .cal-event");
    expect(evento).not.toBeNull();
    evento.dispatchEvent(new MouseEvent("mouseenter"));
    sinInyeccion("#tooltip");
    expect(textOf("#tooltip")).toContain(XSS);

    // Conflictos: los dos nombres maliciosos se pintan escapados.
    clickSubject("ED");
    await flush();
    sinInyeccion("#conflicts-list");
    expect(textOf("#conflicts-list")).toContain(XSS);

    // Bloqueos y gestión de asignaturas: el código malicioso no rompe atributos.
    document.querySelector('button[data-view="datos"]').click();
    await flush();
    sinInyeccion("#block-filters-panel");
    expect(textOf("#block-filters-panel")).toContain(XSS);
    sinInyeccion("#manage-subjects-container");
    const fichaMal = [...document.querySelectorAll("#manage-subjects-container .ficha-name-btn")]
      .find((btn) => btn.dataset.fichaCodigo === MAL_CODE);
    expect(fichaMal).toBeTruthy();
    expect(fichaMal.textContent).toContain(XSS);

    // Panel del generador: nombre de asignatura y de profesor.
    sinInyeccion("#solver-filters-panel");
    expect(textOf("#solver-filters-panel")).toContain(XSS);

    // Tabla de configuraciones guardadas: la fila solo enseña el Reparto y las
    // exclusiones; el nombre ya no vive aquí.
    sinInyeccion("#saved-configs-list");
    expect(textOf("#saved-configs-list")).toContain("SO-A1");
    expect(textOf("#saved-configs-list")).toContain("ED-A");

    // La vista previa del reparto (mini-calendario) escapa el nombre que sí usa
    // en su cabecera y en el aria-label del botón. El grupo de SO-A1 es el que
    // lleva el nombre con XSS.
    const grupoSo = [...document.querySelectorAll("#saved-configs-list tbody.config-group")]
      .find((g) => g.querySelector(".config-group-theory").textContent === "SO-A");
    grupoSo.querySelector(".config-group-toggle").click();
    const tituloPreview = grupoSo.querySelector(".config-title");
    tituloPreview.dispatchEvent(new MouseEvent("mouseenter"));
    sinInyeccion("#config-preview");
    expect(textOf("#config-preview")).toContain(XSS);
    tituloPreview.dispatchEvent(new MouseEvent("mouseleave"));

    // Comparación: nombres de las configuraciones en las miniaturas.
    const marcar = () => [...document.querySelectorAll('#saved-configs-list [data-action="compare"]')];
    expect(marcar()).toHaveLength(2);
    marcar()[0].click();
    await flush();
    marcar()[1].click();
    await flush();
    document.getElementById("btn-compare-floating").click();
    await flush();
    sinInyeccion("#compare-content");
    expect(textOf("#compare-content")).toContain(XSS);
    expect(textOf("#compare-content")).toContain(SVG);

    // El estado no ha sufrido claves raras por el código con comillas.
    expect(app.legacy.getState().selectedSubjects).toEqual({ SO: true, ED: true });
  });

  it("la ficha y el claustro de profesores escapan las valoraciones propias", async () => {
    const store = makeStore();
    const nombre = `Profe ${XSS}`;
    const docentKey = `SO|Teoría|${nombre}`;
    store.reviews.set(docentKey, {
      docentKey,
      name: nombre,
      subjectCode: "SO",
      modalidad: "Teoría",
      dificultad: "amarillo",
      razon: `Razón ${SVG}`,
      opinions: [`Opinión ${XSS}`],
      updatedAt: "2026-01-01",
    });

    await bootUgrApp({ subjects: [SO], store });
    await flush();
    document.querySelector('button[data-view="datos"]').click();
    await flush();

    sinInyeccion("#profesores-container");
    expect(textOf("#profesores-container")).toContain(XSS);

    const boton = [...document.querySelectorAll("#profesores-container .prof-name-btn")]
      .find((btn) => btn.dataset.profName === nombre);
    expect(boton).toBeTruthy();
    boton.click();
    await flush();
    sinInyeccion("#profesor-modal-body");
    expect(textOf("#profesor-modal-body")).toContain(XSS);
    expect(textOf("#profesor-modal-body")).toContain(SVG);
  });
});
