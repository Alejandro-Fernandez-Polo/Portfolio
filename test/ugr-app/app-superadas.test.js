// @vitest-environment jsdom
import { describe, it, expect } from "vitest";

import { bootUgrApp, clickSubject, flush, textOf } from "./appHarness.js";

// La rejilla de «Horario» pinta una insignia en las asignaturas que Progreso da
// por superadas (incluidas las convalidadas). Es solo información: la tarjeta
// sigue seleccionable y, si ya estaba en el horario, sus horas no se caen. Quien
// las omite del reparto es el generador, cubierto en `app-solver.test.js`.

const FFT = {
  codigo: "FFT",
  nombre: "Fundamentos Físicos y Tecnológicos",
  curso: 1,
  cuatrimestre: 1,
  creditos: 6,
  caracter: "Básica",
  grupos: [
    {
      letra: "A",
      turno: "mañana",
      teoria: [{ dia: "lunes", inicio: "09:30", fin: "10:30" }],
      practicas: { subgrupos: ["A1"], A1: [{ dia: "martes", inicio: "11:30", fin: "12:30" }] },
    },
  ],
};

const ALG = {
  codigo: "ALG",
  nombre: "Algorítmica",
  curso: 1,
  cuatrimestre: 1,
  creditos: 6,
  caracter: "Básica",
  grupos: [
    {
      letra: "A",
      turno: "mañana",
      teoria: [{ dia: "lunes", inicio: "10:30", fin: "11:30" }],
      practicas: { subgrupos: ["A1"], A1: [{ dia: "lunes", inicio: "12:30", fin: "13:30" }] },
    },
  ],
};

const tarjeta = (codigo) => document.querySelector(`.subject-card[data-codigo="${codigo}"]`);

describe("insignia de «superada» en la rejilla de Horario", () => {
  it("la pinta solo en las que Progreso da por superadas", async () => {
    await bootUgrApp({
      subjects: [FFT, ALG],
      progress: { getPassedCodes: () => ["FFT"] },
    });

    expect(tarjeta("FFT").classList.contains("is-passed")).toBe(true);
    const insignia = tarjeta("FFT").querySelector(".subject-superada");
    expect(insignia).not.toBeNull();
    expect(insignia.textContent).toBe("superada");
    expect(insignia.getAttribute("title")).toContain("Progreso");

    expect(tarjeta("ALG").classList.contains("is-passed")).toBe(false);
    expect(tarjeta("ALG").querySelector(".subject-superada")).toBeNull();
  });

  it("no toca la selección: la superada se marca y sigue en el calendario", async () => {
    const app = await bootUgrApp({
      subjects: [FFT, ALG],
      progress: { getPassedCodes: () => ["FFT"] },
    });

    clickSubject("FFT");
    await flush();

    expect(app.legacy.getState().selectedSubjects).toEqual({ FFT: true });
    expect(app.store.getState().selection.selectedSubjects).toEqual({ FFT: true });
    // El calendario sigue pintando sus horas y el resumen sus créditos.
    expect(textOf("#calendar")).toContain("FFT");
    expect(textOf("#summary-content")).toContain("6");
    // Y la insignia no desaparece al repintar por el clic.
    expect(tarjeta("FFT").querySelector(".subject-superada")).not.toBeNull();
  });

  it("se repinta al volver de la pestaña Progreso, sin recargar", async () => {
    let superadas = [];
    await bootUgrApp({
      subjects: [FFT, ALG],
      progress: { getPassedCodes: () => superadas },
    });
    expect(document.querySelector(".subject-superada")).toBeNull();

    // Marcar en Progreso no avisa a la rejilla: el repintado llega al cambiar
    // de pestaña, que es por donde se vuelve.
    superadas = ["ALG"];
    document.querySelector('button[data-view="progreso"]').click();
    await flush();
    document.querySelector('button[data-view="horario"]').click();
    await flush();

    expect(tarjeta("ALG").querySelector(".subject-superada")).not.toBeNull();
    expect(tarjeta("FFT").classList.contains("is-passed")).toBe(false);
  });

  it("sin el puente del progreso no pinta ninguna insignia", async () => {
    await bootUgrApp({ subjects: [FFT, ALG] });
    expect(document.querySelector(".subject-superada")).toBeNull();
    expect(document.querySelector(".subject-card.is-passed")).toBeNull();
  });
});
