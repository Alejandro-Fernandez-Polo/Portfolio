import { describe, it, expect } from "vitest";
import { createGroupConfigView } from "../../public/ugr/src/app/features/groupConfig.js";

// La vista de configuración de grupos pinta las franjas con el nombre del día.
// Un catálogo importado puede traer un día fuera de `dayLabels`: la vista debe
// pintarlo tal cual en vez de lanzar un TypeError.

function makeEl(id) {
  const clases = new Set();
  return {
    id,
    style: {},
    innerHTML: "",
    classList: {
      add: (c) => clases.add(c),
      remove: (c) => clases.delete(c),
      toggle(c, force) {
        const on = force === undefined ? !clases.has(c) : !!force;
        if (on) clases.add(c);
        else clases.delete(c);
        return on;
      },
      contains: (c) => clases.has(c),
    },
    querySelectorAll: () => [],
    querySelector: () => null,
    addEventListener() {},
  };
}

const DAY_LABELS = {
  lunes: "Lunes",
  martes: "Martes",
  miercoles: "Miércoles",
  jueves: "Jueves",
  viernes: "Viernes",
};

describe("configuración de grupos — día desconocido", () => {
  it("pinta la franja con el día tal cual en vez de reventar", () => {
    const nodos = {
      "group-config": makeEl("group-config"),
      "group-config-content": makeEl("group-config-content"),
      "toggle-group-config": makeEl("toggle-group-config"),
    };
    const state = {
      selectedSubjects: { X: true },
      groupChoices: { X: { teoria: "A", practica: null } },
      apellido: "",
      turnoPreferente: "indiferente",
    };
    const subjects = [
      {
        codigo: "X",
        grupos: [
          {
            letra: "A",
            turno: "mañana",
            teoria: [{ dia: "sabado", inicio: "09:00", fin: "10:00" }],
            practicas: { subgrupos: [] },
          },
        ],
      },
    ];
    const vista = createGroupConfigView({
      document: { getElementById: (id) => nodos[id] || null },
      getState: () => state,
      getSubjects: () => subjects,
      dayLabels: DAY_LABELS,
      getProfName: () => "",
      getDificultad: () => null,
      dificultadBadgeHtml: () => "",
      hasFicha: () => false,
      isIgnoringDocents: () => false,
      escape: (t) => t,
      getSubgrupoForApellido: () => null,
      onGroupChosen: () => {},
    });

    expect(() => vista.render()).not.toThrow();
    expect(nodos["group-config-content"].innerHTML).toContain("sab 09:00");
  });
});
