// @vitest-environment jsdom
import { describe, it, expect } from "vitest";

import { bootUgrApp, clickSubject, flush, textOf } from "./appHarness.js";

// Caracterización de los dos últimos paneles de la zona de configuraciones: los
// **bloqueos** (qué grupos no se usan y los topes de días) y la **comparación**
// de hasta cuatro horarios guardados con su mini-calendario.

const FFT = {
  codigo: "FFT",
  nombre: "Fundamentos Físicos y Tecnológicos",
  curso: 1,
  cuatrimestre: 1,
  creditos: 6,
  grupos: [
    {
      letra: "A",
      turno: "mañana",
      teoria: [{ dia: "lunes", inicio: "09:30", fin: "10:30" }],
      practicas: { subgrupos: ["A1"], A1: [{ dia: "martes", inicio: "11:30", fin: "12:30" }] },
    },
    {
      letra: "B",
      turno: "tarde",
      teoria: [{ dia: "lunes", inicio: "17:30", fin: "18:30" }],
      practicas: { subgrupos: ["B1"], B1: [{ dia: "jueves", inicio: "17:30", fin: "18:30" }] },
    },
  ],
};

const CA = {
  codigo: "CA",
  nombre: "Cálculo",
  curso: 1,
  cuatrimestre: 1,
  creditos: 6,
  grupos: [
    {
      letra: "A",
      turno: "mañana",
      teoria: [{ dia: "miercoles", inicio: "09:30", fin: "10:30" }],
      practicas: { subgrupos: ["A1"], A1: [{ dia: "viernes", inicio: "09:30", fin: "10:30" }] },
    },
  ],
};

const panelBloqueos = () => document.getElementById("block-filters-panel");
const desplegar = () => {
  panelBloqueos().querySelector("#btn-toggle-block-filters").click();
  return panelBloqueos().querySelector(".block-filters-body");
};
const elegirBloqueo = (codigo, letra) => {
  const sel = panelBloqueos().querySelector("#block-subject-select");
  sel.value = codigo;
  sel.dispatchEvent(new Event("change"));
  const grupo = panelBloqueos().querySelector("#block-subject-group");
  grupo.value = letra;
  panelBloqueos().querySelector('[data-block-add="subject"]').click();
};
/** Guarda la selección actual como configuración con un nombre. */
const guardarComo = async (nombre) => {
  document.getElementById("config-name").value = nombre;
  document.getElementById("btn-save-config").click();
  await flush();
};

describe("los filtros de configuraciones y la comparación (monolito real)", () => {
  const panelFiltros = () => document.getElementById("block-filters-panel");

  it("sustituye el antiguo botón de Bloqueos por Grupos llenos y Bloquear profesores", async () => {
    await bootUgrApp({ subjects: [FFT, CA] });
    await flush();

    const panel = panelFiltros();
    expect(panel.querySelector("#btn-toggle-block-filters")).toBeNull();
    expect(textOf("#block-filters-panel")).toContain("Grupos llenos");
    expect(textOf("#block-filters-panel")).toContain("Bloquear profesores");

    // Los dos plegables del panel de configuraciones se abren y cierran.
    const fullBtn = panel.querySelector("#btn-toggle-full-groups-cfg");
    const fullBody = panel.querySelector("#solver-full-groups-body-cfg");
    expect(fullBody.style.display).toBe("none");
    fullBtn.click();
    expect(fullBody.style.display).toBe("block");
    fullBtn.click();
    expect(fullBody.style.display).toBe("none");

    const profBtn = panel.querySelector("#btn-toggle-solver-profs-cfg");
    const profBody = panel.querySelector("#solver-profs-body-cfg");
    expect(profBody.style.display).toBe("none");
    profBtn.click();
    expect(profBody.style.display).toBe("block");
  });

  it("los filtros de ambos paneles comparten estado y filtran las configuraciones guardadas", async () => {
    const app = await bootUgrApp({ subjects: [FFT, CA] });
    await flush();
    clickSubject("FFT");
    await flush();
    await guardarComo("Con FFT");
    expect(document.querySelectorAll("#saved-configs-list tr.config-row")).toHaveLength(1);

    const panel = panelFiltros();
    panel.querySelector("#btn-toggle-full-groups-cfg").click();
    const sel = panel.querySelector("#full-group-subject-cfg");
    sel.value = "FFT";
    sel.dispatchEvent(new Event("change"));
    const grupo = panel.querySelector("#full-group-value-cfg");
    grupo.value = "A";
    panel.querySelector("#btn-add-full-group-cfg").click();
    await flush();

    expect(JSON.parse(app.storage.getItem("ugr-solver-filters") || "[]")).toEqual([
      { type: "fullGroups", value: ["FFT-A"], weight: 1 },
    ]);
    // El panel del generador refleja el mismo filtro.
    expect(document.getElementById("btn-toggle-full-groups").textContent).toContain("(1)");
    expect(textOf("#solver-filters-panel .block-filters-active")).toContain("FFT × Grupo A");
    // Y la configuración guardada que usa ese grupo se oculta.
    expect(document.querySelectorAll("#saved-configs-list tr.config-row")).toHaveLength(0);
    expect(textOf("#saved-configs-list")).toContain("No hay resultados con los filtros actuales");

    // Quitar el chip desde el panel de configuración devuelve la fila.
    panel.querySelector('[data-full-group-remove="FFT-A"]').click();
    await flush();
    expect(JSON.parse(app.storage.getItem("ugr-solver-filters") || "[]")).toEqual([]);
    expect(document.getElementById("btn-toggle-full-groups").textContent).toBe("Grupos llenos");
    expect(document.querySelectorAll("#saved-configs-list tr.config-row")).toHaveLength(1);
  });

  it("la comparación marca hasta cuatro horarios y pinta sus mini-calendarios", async () => {
    const app = await bootUgrApp({ subjects: [FFT, CA] });
    clickSubject("FFT");
    await flush();
    await guardarComo("Primero");
    clickSubject("CA");
    await flush();
    await guardarComo("Segundo");

    // Con dos guardadas, se marcan las dos para comparar.
    const marcar = () => [...document.querySelectorAll('#saved-configs-list [data-action="compare"]')];
    expect(marcar()).toHaveLength(2);
    marcar()[0].click();
    await flush();
    marcar()[1].click();
    await flush();

    const flotante = document.getElementById("btn-compare-floating");
    expect(flotante.style.display).toBe("flex");
    expect(document.getElementById("compare-count").textContent).toBe("2");

    flotante.click();
    await flush();

    expect(document.getElementById("compare-modal").style.display).toBe("flex");
    expect(document.querySelectorAll("#compare-content .compare-side")).toHaveLength(2);
    expect(textOf("#compare-content")).toContain("Primero");
    expect(textOf("#compare-content")).toContain("Segundo");
    // Cada calendario lleva dentro las sesiones de su configuración.
    const eventos = document.querySelectorAll("#compare-content .cal-event");
    expect(eventos.length).toBeGreaterThan(0);
    expect(app.legacy.getState().selectedSubjects).toEqual({ FFT: true, CA: true });
  });

  it("cerrar la comparación la esconde y desmarca la selección de comparar", async () => {
    await bootUgrApp({ subjects: [FFT] });
    clickSubject("FFT");
    await flush();
    await guardarComo("Uno");

    const boton = document.querySelector('#saved-configs-list [data-action="compare"]');
    boton.click();
    await flush();
    expect(document.getElementById("btn-compare-floating").style.display).toBe("none");

    // Al cerrar el modal (que puede estar abierto de antes) queda oculto.
    document.getElementById("compare-modal").style.display = "flex";
    document.getElementById("compare-modal-close").click();
    expect(document.getElementById("compare-modal").style.display).toBe("none");
  });
});
