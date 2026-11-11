/**
 * Elección del **mejor subconjunto** de asignaturas: las combinaciones y el
 * orden de los resultados.
 *
 * El motor resuelve **una** lista de asignaturas y las asigna todas, así que
 * «de estas 7 quiero horarios con 5» no se le puede pedir dentro: se le pide una
 * vez por cada subconjunto de 5 y los resultados se juntan. Aquí viven las dos
 * reglas puras de eso —qué subconjuntos hay y cómo se ordenan los resultados—;
 * el bucle que llama al motor vive en la vista, que es quien habla con el hilo
 * aparte y puede cancelar.
 *
 * El número de subconjuntos crece muy rápido (C(7,5)=21, C(9,5)=126,
 * C(12,6)=924) y cada uno es una pasada del motor, así que por encima del tope
 * se avisa y no se genera: devolver una muestra de 200 sin decirlo sería peor
 * que no devolver nada.
 */

/** Subconjuntos que se admiten como mucho en una tanda. */
export const SUBSET_CAP = 200;

/**
 * Número de combinaciones de `k` elementos tomados de `n` (C(n, k)), sin
 * factoriales que desborden.
 *
 * @param {number} n elementos disponibles.
 * @param {number} k elementos por combinación.
 * @returns {number} entero; 0 si `k` no tiene sentido.
 */
export function combinationCount(n, k) {
  const total = Number(n);
  const tamano = Number(k);
  if (!Number.isInteger(total) || !Number.isInteger(tamano)) return 0;
  if (tamano < 0 || tamano > total) return 0;
  const m = Math.min(tamano, total - tamano);
  let cuenta = 1;
  for (let i = 1; i <= m; i++) cuenta = (cuenta * (total - m + i)) / i;
  return Math.round(cuenta);
}

/**
 * Todos los subconjuntos de tamaño `size` de `codes`, en orden de la lista.
 *
 * Si el tope es mayor o igual que la selección no hay nada que elegir: se
 * devuelve `reason: "sin-tope"` y la vista genera como siempre. Si hay más
 * combinaciones que el tope, no se generan: `truncated` con el total, para
 * poder decir cuántas hay y pedir que se acote la selección.
 *
 * @param {string[]} codes códigos de las asignaturas del cuatrimestre.
 * @param {number} size asignaturas por horario.
 * @param {number} [cap] subconjuntos admitidos como mucho.
 * @returns {{codes: number, size: number, total: number, cap: number,
 *   subsets: string[][], truncated: boolean,
 *   reason: ''|'sin-tope'|'tope-invalido'|'tope-mayor'|'demasiadas'}}
 */
export function buildSubsets(codes, size, cap = SUBSET_CAP) {
  const lista = (Array.isArray(codes) ? codes : []).filter((code) => code);
  const tamano = Number(size);
  const tope = Number(cap) > 0 ? Number(cap) : SUBSET_CAP;
  const base = {
    codes: lista.length,
    size: tamano,
    total: 0,
    cap: tope,
    subsets: [],
    truncated: false,
    reason: "",
  };
  if (!Number.isInteger(tamano) || tamano <= 0) return { ...base, reason: "tope-invalido" };
  if (tamano >= lista.length) return { ...base, reason: "sin-tope" };

  const total = combinationCount(lista.length, tamano);
  if (total > tope) return { ...base, total, truncated: true, reason: "demasiadas" };

  const subsets = [];
  const actual = [];
  const walk = (inicio) => {
    if (actual.length === tamano) {
      subsets.push([...actual]);
      return;
    }
    for (let i = inicio; i < lista.length; i++) {
      actual.push(lista[i]);
      walk(i + 1);
      actual.pop();
    }
  };
  walk(0);
  return { ...base, total, subsets };
}

/**
 * Junta los resultados de todos los subconjuntos y se queda con los `k` más
 * baratos. El coste es el mismo con el que el motor los ordena, así que el
 * primero de la lista es el mejor horario de todos los subconjuntos.
 *
 * @param {Array<{cost: number}>} items resultados de todas las pasadas.
 * @param {number} k horarios que se devuelven como mucho.
 * @returns {Array} lista nueva, ordenada y recortada.
 */
export function mergeResults(items, k) {
  const lista = (Array.isArray(items) ? items : []).filter(Boolean);
  const coste = (item) => (typeof item.cost === "number" && Number.isFinite(item.cost) ? item.cost : Infinity);
  const ordenados = [...lista].sort((a, b) => coste(a) - coste(b));
  const tope = Number.isInteger(k) && k > 0 ? k : ordenados.length;
  return ordenados.slice(0, tope);
}
