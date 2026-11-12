import { describe, it, expect } from "vitest";

import { createDocentIndex } from "../../public/ugr/src/app/docentes.js";

// El índice de docentes cruza dos capas que se escriben por separado: las
// **asignaciones** (qué profesor da cada grupo, tal y como lo publica la guía de
// la ETSIIT) y los **perfiles** (las valoraciones, que vienen del volcado). La
// prueba que importa es que la misma persona case aunque cada fuente la escriba
// a su manera: sin eso, su dificultad existe pero no se pinta.

const DOCENTES = [
  { key: "FFT-A", name: "José Luis Padilla de la Torre", subjectCode: "FFT", groupLetter: "A", modalidad: "Teoría" },
  { key: "FFT-A1", name: "Ana Ruiz", subjectCode: "FFT", groupLetter: "A1", modalidad: "Prácticas" },
  // Este grupo lo da alguien sin perfil: es «sin valoración», no «difícil».
  { key: "FFT-A2", name: "Marta Gómez", subjectCode: "FFT", groupLetter: "A2", modalidad: "Prácticas" },
];

const PROFESORES = [
  {
    key: "FFT|Teoría|José Luis Padilla De la Torre",
    name: "José Luis Padilla De la Torre",
    subjectCode: "FFT",
    modalidad: "Teoría",
    dificultad: "amarillo",
  },
  { key: "FFT|Prácticas|Ana Ruiz", name: "Ana Ruiz", subjectCode: "FFT", modalidad: "Prácticas", dificultad: "verde" },
];

function montar(extra = {}) {
  return createDocentIndex({ docents: DOCENTES, profesores: PROFESORES, ...extra });
}

describe("índice de docentes: cruce de las dos capas", () => {
  it("la asignación y el perfil casan aunque cambien mayúsculas y tildes", () => {
    const idx = montar();
    expect(idx.getDificultad("FFT", "A")).toBe("amarillo");
    expect(idx.getProfesor("FFT", "A").name).toBe("José Luis Padilla De la Torre");
    expect(idx.hasFicha("José Luis Padilla de la Torre")).toBe(true);
  });

  it("sin perfil no hay dificultad: null, no un valor inventado", () => {
    const idx = montar();
    expect(idx.getProfesor("FFT", "A2")).toBeNull();
    expect(idx.getDificultad("FFT", "A2")).toBeNull();
    expect(idx.getProfName("FFT", "A2")).toBe("Marta Gómez");
  });

  it("un grupo sin asignación tampoco tiene profesor", () => {
    const idx = montar();
    expect(idx.getProfName("FFT", "Z")).toBe("");
    expect(idx.getDificultad("FFT", "Z")).toBeNull();
  });

  it("la valoración propia manda sobre la del catálogo para la misma terna", () => {
    const idx = montar();
    idx.setReviews([
      {
        docentKey: "FFT|Teoría|José Luis Padilla De la Torre",
        name: "José Luis Padilla de la Torre",
        subjectCode: "FFT",
        modalidad: "Teoría",
        dificultad: "rojo",
      },
    ]);
    expect(idx.getDificultad("FFT", "A")).toBe("rojo");
  });

  it("una valoración propia sin asignatura no tapa la del catálogo", () => {
    const idx = montar();
    idx.setReviews([{ docentKey: "Vieja", name: "Vieja", subjectCode: "", modalidad: "", dificultad: "rojo" }]);
    expect(idx.getDificultad("FFT", "A")).toBe("amarillo");
    expect(idx.profesoresList().some((p) => p.name === "Vieja")).toBe(true);
  });

  it("la lista de perfiles no repite entradas al fusionar", () => {
    const idx = montar();
    idx.setReviews([
      { docentKey: "FFT|Prácticas|Ana Ruiz", name: "Ana Ruiz", subjectCode: "FFT", modalidad: "Prácticas", dificultad: "rojo" },
    ]);
    const ruiz = idx.profesoresList().filter((p) => p.name === "Ana Ruiz");
    expect(ruiz).toHaveLength(1);
    expect(ruiz[0].dificultad).toBe("rojo");
  });
});
