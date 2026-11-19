/**
 * Paginación de las tablas largas: el trozo de lista que toca y el pie con los
 * controles. Es aritmética y HTML, sin DOM ni estado: cada vista guarda en qué
 * página está y llama aquí.
 *
 * Se pagina **después** de filtrar, así que los recuentos del pie son los de la
 * lista visible (una mención, una búsqueda) y no los del catálogo entero.
 */

/** Filas por página: 10, que es lo que cabe sin bajar. Con 96 asignaturas son
 *  10 páginas; con 197 profesores, 20. */
export const PAGE_SIZE = 10;

/**
 * @param {Array} lista filas ya filtradas.
 * @param {number} pagina página pedida (1-based); se ajusta al rango válido.
 * @param {number} [tamano] filas por página.
 * @returns {{items: Array, pagina: number, paginas: number, total: number}}
 *   `pagina` es la que se ha usado de verdad: si se borra la última fila de la
 *   última página, la vista no se queda en una página vacía.
 */
export function paginar(lista, pagina, tamano = PAGE_SIZE) {
  const items = Array.isArray(lista) ? lista : [];
  const total = items.length;
  const porPagina = Math.max(1, Number(tamano) || PAGE_SIZE);
  const paginas = Math.max(1, Math.ceil(total / porPagina));
  const pedida = Math.min(Math.max(1, Math.trunc(Number(pagina)) || 1), paginas);
  const desde = (pedida - 1) * porPagina;
  return {
    items: items.slice(desde, desde + porPagina),
    pagina: pedida,
    paginas,
    total,
  };
}

/**
 * Pie de la tabla con «‹ Anterior», el recuento y «Siguiente ›». Con una sola
 * página no se pinta nada.
 *
 * @param {{pagina: number, paginas: number, total: number}} estado salida de `paginar`.
 * @param {string} [etiqueta] nombre de lo que se cuenta («asignaturas», «profesores»).
 * @returns {string} HTML del pie, o cadena vacía si no hay nada que paginar.
 */
export function paginacionHtml({ pagina = 1, paginas = 1, total = 0 } = {}, etiqueta = "filas") {
  if (paginas <= 1) return "";
  const anterior = pagina > 1 ? "" : " disabled";
  const siguiente = pagina < paginas ? "" : " disabled";
  return `<nav class="table-pagination" aria-label="Paginación de la tabla">
      <button type="button" class="btn btn-sm btn-secondary" data-page="${pagina - 1}"${anterior}>‹ Anterior</button>
      <span class="table-pagination-info" role="status">Página ${pagina} de ${paginas} · ${total} ${etiqueta}</span>
      <button type="button" class="btn btn-sm btn-secondary" data-page="${pagina + 1}"${siguiente}>Siguiente ›</button>
    </nav>`;
}
