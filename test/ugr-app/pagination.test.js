import { describe, it, expect } from "vitest";

import { PAGE_SIZE, paginar, paginacionHtml } from "../../public/ugr/src/ui/pagination.js";

// Paginación de las tablas largas: el trozo que toca y el pie con los mandos.
// Es aritmética pura, así que se prueba sin DOM: lo que importa es que la
// página pedida nunca deje la tabla vacía ni se salga del rango.

const filas = (n) => Array.from({ length: n }, (_, i) => ({ id: i + 1 }));

describe("paginar", () => {
  it("con la lista vacía devuelve una página vacía, no cero páginas", () => {
    const r = paginar([], 1);
    expect(r).toEqual({ items: [], pagina: 1, paginas: 1, total: 0 });
  });

  it("corta en trozos de 10", () => {
    const r = paginar(filas(93), 1);
    expect(r.items).toHaveLength(PAGE_SIZE);
    expect(r.paginas).toBe(10);
    expect(r.total).toBe(93);
    expect(r.items[0].id).toBe(1);
    expect(r.items[9].id).toBe(10);
  });

  it("la última página trae el resto", () => {
    const r = paginar(filas(93), 10);
    expect(r.items).toHaveLength(3);
    expect(r.items[0].id).toBe(91);
  });

  it("una página fuera de rango se ajusta a la última", () => {
    expect(paginar(filas(93), 99).pagina).toBe(10);
    expect(paginar(filas(93), 0).pagina).toBe(1);
    expect(paginar(filas(93), -3).pagina).toBe(1);
    expect(paginar(filas(93), undefined).pagina).toBe(1);
  });

  it("si la lista encoge, la página se recoloca en vez de quedarse vacía", () => {
    const r = paginar(filas(10), 4);
    expect(r.pagina).toBe(1);
    expect(r.paginas).toBe(1);
    expect(r.items).toHaveLength(10);
  });
});

describe("paginacionHtml", () => {
  it("con una sola página no se pinta nada", () => {
    expect(paginacionHtml({ pagina: 1, paginas: 1, total: 10 })).toBe("");
  });

  it("pinta los dos botones, el recuento y desactiva el borde", () => {
    const primera = paginacionHtml({ pagina: 1, paginas: 10, total: 93 }, "asignaturas");
    expect(primera).toContain('data-page="0" disabled');
    expect(primera).toContain('data-page="2"');
    expect(primera).toContain("Página 1 de 10 · 93 asignaturas");

    const ultima = paginacionHtml({ pagina: 10, paginas: 10, total: 93 });
    expect(ultima).toContain('data-page="9"');
    expect(ultima).toContain('data-page="11" disabled');
  });
});
