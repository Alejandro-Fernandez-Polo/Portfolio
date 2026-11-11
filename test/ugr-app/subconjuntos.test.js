import { describe, it, expect } from "vitest";

import {
  SUBSET_CAP,
  buildSubsets,
  combinationCount,
  mergeResults,
} from "../../public/ugr/src/app/domain/subconjuntos.js";

// El motor asigna todas las asignaturas que le pasan, así que «de estas 7 quiero
// horarios con 5» se resuelve una pasada por subconjunto. Aquí se fija lo puro:
// cuántos subconjuntos hay, cuántos se admiten y cómo se juntan los resultados.

describe("combinaciones de asignaturas", () => {
  it("cuenta C(n, k) sin desbordar", () => {
    expect(combinationCount(7, 5)).toBe(21);
    expect(combinationCount(3, 2)).toBe(3);
    expect(combinationCount(9, 5)).toBe(126);
    expect(combinationCount(12, 6)).toBe(924);
    expect(combinationCount(5, 5)).toBe(1);
    // Sin sentido: negativos, más grandes que la lista o no enteros.
    expect(combinationCount(3, 4)).toBe(0);
    expect(combinationCount(3, -1)).toBe(0);
    expect(combinationCount(3.5, 2)).toBe(0);
  });

  it("enumera todos los subconjuntos de tamaño k, sin repetir", () => {
    const plan = buildSubsets(["A", "B", "C", "D"], 2);
    expect(plan.reason).toBe("");
    expect(plan.total).toBe(6);
    expect(plan.subsets).toHaveLength(6);
    expect(plan.subsets).toEqual([
      ["A", "B"],
      ["A", "C"],
      ["A", "D"],
      ["B", "C"],
      ["B", "D"],
      ["C", "D"],
    ]);
    // Todos del mismo tamaño y sin códigos repetidos dentro.
    for (const subset of plan.subsets) {
      expect(subset).toHaveLength(2);
      expect(new Set(subset).size).toBe(2);
    }
  });

  it("por encima del tope no genera nada y dice cuántas hay", () => {
    const plan = buildSubsets(["A", "B", "C", "D", "E", "F"], 3, 10); // C(6,3)=20
    expect(plan.reason).toBe("demasiadas");
    expect(plan.truncated).toBe(true);
    expect(plan.total).toBe(20);
    expect(plan.subsets).toEqual([]);
    expect(plan.cap).toBe(10);
  });

  it("con el tope igual o mayor que la selección no hay nada que elegir", () => {
    expect(buildSubsets(["A", "B"], 2).reason).toBe("sin-tope");
    expect(buildSubsets(["A", "B"], 3).reason).toBe("sin-tope");
    expect(buildSubsets(["A", "B"], 2).subsets).toEqual([]);
  });

  it("un tamaño sin sentido no rompe: lo dice", () => {
    expect(buildSubsets(["A", "B"], 0).reason).toBe("tope-invalido");
    expect(buildSubsets(["A", "B"], -2).reason).toBe("tope-invalido");
    expect(buildSubsets(["A", "B"], Number.NaN).reason).toBe("tope-invalido");
    expect(buildSubsets([], 1).reason).toBe("sin-tope");
  });

  it("el tope por defecto es una constante del dominio", () => {
    expect(SUBSET_CAP).toBe(200);
    // 9 de 5 son 126 y caben; 10 de 5 son 252 y no.
    expect(buildSubsets("ABCDEFGHI".split(""), 5).subsets).toHaveLength(126);
    expect(buildSubsets("ABCDEFGHIJ".split(""), 5).reason).toBe("demasiadas");
  });
});

describe("juntar los resultados de la tanda", () => {
  const item = (cost, etiqueta) => ({ cost, etiqueta });

  it("ordena por coste y se queda con los k primeros", () => {
    const items = [item(30, "c"), item(10, "a"), item(20, "b"), item(40, "d")];
    expect(mergeResults(items, 2).map((i) => i.etiqueta)).toEqual(["a", "b"]);
    expect(mergeResults(items, 10).map((i) => i.etiqueta)).toEqual(["a", "b", "c", "d"]);
  });

  it("no muta la entrada y aguanta resultados sin coste", () => {
    const items = [item(20, "b"), { etiqueta: "sin-coste" }, item(10, "a")];
    const salida = mergeResults(items, 3);
    expect(salida.map((i) => i.etiqueta)).toEqual(["a", "b", "sin-coste"]);
    expect(items.map((i) => i.etiqueta)).toEqual(["b", "sin-coste", "a"]);
  });

  it("sin resultados devuelve una lista vacía", () => {
    expect(mergeResults([], 5)).toEqual([]);
    expect(mergeResults(null, 5)).toEqual([]);
  });
});
