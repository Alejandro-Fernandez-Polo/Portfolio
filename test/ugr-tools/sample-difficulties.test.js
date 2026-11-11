import { describe, it, expect } from "vitest";

import {
  ESCALA_FICTICIA,
  RAZONES_FICTICIAS,
  dificultadFicticia,
  esRazonFicticia,
  razonFicticia,
} from "../../tools/ugr-pipeline/sample-difficulties.js";
import { DIFFICULTY_UI_LABELS } from "../../public/ugr/src/solver/catalog.js";

// La valoración de la muestra es de ejemplo y la ficha del profesor lo dice.
// Aquí se fija la otra mitad del contrato: que la escala sea la de la app, que
// el reparto sea estable, que teoría y prácticas de la misma persona coincidan
// y que ninguna razón salga de su repertorio.

describe("dificultades de ejemplo", () => {
  it("solo usa colores de la escala real", () => {
    for (const paso of ESCALA_FICTICIA) {
      expect(Object.keys(DIFFICULTY_UI_LABELS)).toContain(paso.clave);
      expect(paso.peso).toBeGreaterThan(0);
    }
    expect(new Set(ESCALA_FICTICIA.map((paso) => paso.clave)).size).toBe(ESCALA_FICTICIA.length);
  });

  it("cada color tiene razones propias y todas son del repertorio", () => {
    for (const paso of ESCALA_FICTICIA) {
      expect(RAZONES_FICTICIAS[paso.clave].length).toBeGreaterThan(0);
      for (const razon of RAZONES_FICTICIAS[paso.clave]) {
        expect(esRazonFicticia(razon)).toBe(true);
      }
    }
    expect(esRazonFicticia("Bonachón pero explica fatal, bueno corrigiendo")).toBe(false);
    expect(esRazonFicticia(undefined)).toBe(false);
  });

  it("es estable: la misma persona y asignatura dan siempre lo mismo", () => {
    const perfil = { subjectCode: "SO", modalidad: "Teoría", name: "Miguel Lastra Leidinger" };
    expect(dificultadFicticia(perfil)).toBe(dificultadFicticia(perfil));
    expect(razonFicticia(perfil)).toBe(razonFicticia(perfil));
  });

  it("la modalidad no cambia el color: teoría y prácticas coinciden", () => {
    const base = { subjectCode: "SO", name: "Patricia Paderewski Rodríguez" };
    expect(dificultadFicticia({ ...base, modalidad: "Prácticas" })).toBe(
      dificultadFicticia({ ...base, modalidad: "Teoría" }),
    );
  });

  it("la razón siempre concuerda con su dificultad", () => {
    for (let i = 0; i < 60; i++) {
      const perfil = { subjectCode: "FFT", modalidad: "Teoría", name: `Persona ${i}` };
      const clave = dificultadFicticia(perfil);
      expect(RAZONES_FICTICIAS[clave]).toContain(razonFicticia(perfil));
      expect(razonFicticia(perfil, clave)).toBe(razonFicticia(perfil, clave));
    }
  });

  it("reparte por toda la escala, con los extremos en minoría", () => {
    const cuentas = {};
    for (let i = 0; i < 700; i++) {
      const clave = dificultadFicticia({ subjectCode: "FFT", name: `Persona ${i}` });
      cuentas[clave] = (cuentas[clave] || 0) + 1;
    }
    for (const paso of ESCALA_FICTICIA) expect(cuentas[paso.clave] || 0).toBeGreaterThan(0);
    // El peso manda: «Normal» sale más que «Extremo», no es un sorteo plano.
    expect(cuentas.amarillo).toBeGreaterThan(cuentas.negro);
    expect(cuentas.amarillo).toBeGreaterThan(cuentas.rojo);
  });
});
