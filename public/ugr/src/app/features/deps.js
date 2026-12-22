/**
 * Guarda de contrato en el borde de las vistas: si falta una dependencia
 * obligatoria, falla al construir la vista con un mensaje que la nombra, en vez
 * de un `TypeError` opaco a mitad de un render.
 *
 * @param {string} vista nombre de la factoría (`createSubjectsView`…).
 * @param {Object} dependencias pares `{ nombre: valor }` de las obligatorias.
 */
export function requireViewDeps(vista, dependencias = {}) {
  const faltan = Object.keys(dependencias).filter(
    (nombre) => dependencias[nombre] === undefined || dependencias[nombre] === null,
  );
  if (faltan.length) {
    throw new Error(`[ugr] ${vista}: faltan dependencias: ${faltan.join(", ")}`);
  }
}
