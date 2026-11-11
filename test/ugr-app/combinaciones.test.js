import { describe, it, expect } from "vitest";

import {
  COMBINATION_CAP,
  buildPracticeCombinations,
  combinationName,
  configSignature,
} from "../../public/ugr/src/app/domain/combinaciones.js";

// La generación de combinaciones de prácticas es lo que evita comparar a mano
// los repartos de subgrupos: teoría fija, prácticas que varían, y fuera las que
// se pisan. Aquí se fija el contrato: el producto completo, el descarte por
// solape, la regla del apellido (la misma del generador), el tope y que la
// teoría no se mueva.

/** Catálogo propio: SO con 3 subgrupos y ED con 2, uno de ellos pisado. */
function makeSubjects() {
  return [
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
            subgrupos: ["A1", "A2", "A3"],
            A1: [{ dia: "martes", inicio: "09:00", fin: "10:00" }],
            A2: [{ dia: "jueves", inicio: "09:00", fin: "10:00" }],
            A3: [{ dia: "viernes", inicio: "09:00", fin: "10:00" }],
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
            // A1 choca con SO-A1 (martes 9:00): ese reparto no vale.
            subgrupos: ["A1", "A2"],
            A1: [{ dia: "martes", inicio: "09:00", fin: "10:00" }],
            A2: [{ dia: "lunes", inicio: "11:00", fin: "12:00" }],
          },
        },
      ],
    },
  ];
}

const SELECCION = { SO: true, ED: true };
const ELECCIONES = { SO: { teoria: "A", practica: "A1" }, ED: { teoria: "A", practica: "A1" } };

function generar(extra = {}) {
  return buildPracticeCombinations({
    selectedSubjects: SELECCION,
    groupChoices: ELECCIONES,
    subjects: makeSubjects(),
    cuatrimestre: 1,
    ...extra,
  });
}

describe("combinaciones de prácticas", () => {
  it("enumera el producto y descarta solo los repartos que se solapan", () => {
    const resultado = generar();

    expect(resultado.ok).toBe(true);
    expect(resultado.total).toBe(6); // 3 subgrupos × 2 subgrupos
    expect(resultado.evaluated).toBe(6);
    expect(resultado.combinations).toHaveLength(5); // SO-A1 con ED-A1 se pisa
    expect(resultado.discarded.overlap).toBe(1);
    expect(resultado.truncated).toBe(false);
  });

  it("la teoría no cambia nunca y la entrada no se muta", () => {
    const elecciones = JSON.parse(JSON.stringify(ELECCIONES));
    const resultado = generar({ groupChoices: elecciones });

    for (const combination of resultado.combinations) {
      expect(combination.groupChoices.SO.teoria).toBe("A");
      expect(combination.groupChoices.ED.teoria).toBe("A");
    }
    // El estado vivo se queda como estaba: las combinaciones son copias.
    expect(elecciones).toEqual(ELECCIONES);
    expect(resultado.combinations[0].groupChoices).not.toBe(elecciones);
  });

  it("aplica la regla del apellido igual que el generador", () => {
    // García → tramo 2 → A2 en las dos asignaturas: un único reparto.
    const conApellido = generar({ apellido: "García" });
    expect(conApellido.total).toBe(1);
    expect(conApellido.combinations[0].groupChoices.SO.practica).toBe("A2");
    expect(conApellido.combinations[0].groupChoices.ED.practica).toBe("A2");
  });

  it("si el subgrupo del tramo no existe, el grupo ofrece todos", () => {
    // Tramo 4 (T–Z) pide A4, que no está en ningún grupo: no recorta.
    const resultado = generar({ apellido: "Zamora" });
    expect(resultado.total).toBe(6);
  });

  it("el nombre sale del reparto y no depende del orden de la selección", () => {
    const resultado = generar();
    const primero = resultado.combinations[0];
    expect(primero.name).toBe(combinationName(["ED", "SO"], primero.groupChoices));
    expect(primero.name).toMatch(/^ED-A\d · SO-A\d$/);
  });

  it("salta los repartos que ya están guardados", () => {
    const subjects = makeSubjects();
    const yaGuardada = buildPracticeCombinations({
      selectedSubjects: SELECCION,
      groupChoices: ELECCIONES,
      subjects,
      cuatrimestre: 1,
    }).combinations[0];

    const resultado = generar({
      existing: [configSignature({ selectedSubjects: SELECCION, groupChoices: yaGuardada.groupChoices })],
    });
    expect(resultado.discarded.duplicate).toBe(1);
    expect(resultado.combinations).toHaveLength(4);
    expect(resultado.combinations.some((c) => c.name === yaGuardada.name)).toBe(false);
  });

  it("no se cuelga con un producto enorme: corta por tope y lo dice", () => {
    const resultado = generar({ cap: 2 });
    expect(resultado.combinations).toHaveLength(2);
    expect(resultado.truncated).toBe(true);
    expect(resultado.evaluated).toBeLessThan(resultado.total);
  });

  it("solo genera el cuatrimestre pedido y conserva el resto de la selección", () => {
    const subjects = makeSubjects();
    subjects.push({
      codigo: "ALG",
      nombre: "Álgebra",
      curso: 1,
      cuatrimestre: 2,
      grupos: [
        {
          letra: "B",
          turno: "tarde",
          teoria: [{ dia: "lunes", inicio: "16:00", fin: "17:00" }],
          practicas: { subgrupos: ["B1"], B1: [{ dia: "martes", inicio: "16:00", fin: "17:00" }] },
        },
      ],
    });

    const resultado = buildPracticeCombinations({
      selectedSubjects: { ...SELECCION, ALG: true },
      groupChoices: { ...ELECCIONES, ALG: { teoria: "B", practica: "B1" } },
      subjects,
      cuatrimestre: 1,
    });

    expect(resultado.codes.sort()).toEqual(["ED", "SO"]);
    expect(resultado.total).toBe(6);
    // El otro cuatrimestre viaja en cada combinación: guardar no pierde nada.
    expect(resultado.combinations[0].groupChoices.ALG).toEqual({ teoria: "B", practica: "B1" });

    // Generando el cuatrimestre 2 sale el suyo.
    const otro = buildPracticeCombinations({
      selectedSubjects: { ...SELECCION, ALG: true },
      groupChoices: { ...ELECCIONES, ALG: { teoria: "B", practica: "B1" } },
      subjects,
      cuatrimestre: 2,
    });
    expect(otro.codes).toEqual(["ALG"]);
    expect(otro.total).toBe(1);
  });

  it("dice por qué no hay nada cuando no hay nada", () => {
    const sinPracticas = buildPracticeCombinations({
      selectedSubjects: { MAT: true },
      groupChoices: { MAT: { teoria: "A", practica: null } },
      subjects: [
        {
          codigo: "MAT",
          cuatrimestre: 1,
          grupos: [
            {
              letra: "A",
              teoria: [{ dia: "lunes", inicio: "09:00", fin: "10:00" }],
              practicas: { subgrupos: [] },
            },
          ],
        },
      ],
      cuatrimestre: 1,
    });
    expect(sinPracticas.ok).toBe(false);
    expect(sinPracticas.reason).toBe("sin-practicas");
    expect(sinPracticas.missing.sinPracticas).toEqual(["MAT"]);

    const sinAsignaturas = buildPracticeCombinations({
      selectedSubjects: { SO: true },
      groupChoices: ELECCIONES,
      subjects: makeSubjects(),
      cuatrimestre: 2,
    });
    expect(sinAsignaturas.ok).toBe(false);
    expect(sinAsignaturas.reason).toBe("sin-asignaturas");
    expect(sinAsignaturas.combinations).toEqual([]);
  });

  it("el tope por defecto es una constante del dominio", () => {
    expect(COMBINATION_CAP).toBeGreaterThan(0);
    expect(generar().combinations.length).toBeLessThanOrEqual(COMBINATION_CAP);
  });
});
