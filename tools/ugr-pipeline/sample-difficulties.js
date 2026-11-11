/**
 * Las **dificultades y razones** de la muestra son ficticias.
 *
 * La app sin contraseña enseña los nombres reales de los profesores —los
 * publica la ETSIIT y son currículo público—, pero la valoración de cada uno
 * es de la hoja del autor y viaja cifrada en el paquete. Igual que con las
 * opiniones, la muestra no la publica: cada perfil lleva una dificultad
 * **inventada** (de la misma escala de colores que usa la app) y una razón
 * genérica que concuerde con ella.
 *
 * Son estables: se derivan de (asignatura, nombre) con un hash, así que
 * regenerar la muestra no las cambia y el proceso es idempotente. Ninguna razón
 * habla de una persona concreta ni copia texto de la hoja: describen la
 * asignatura, no al docente.
 *
 * El reparto imita una pirámide realista —la mayoría en «Normal», los
 * extremos raros— en vez de un sorteo plano: con una escala de siete colores,
 * un reparto uniforme le pondría «Extremo» a uno de cada siete nombres.
 */

import { createHash } from "node:crypto";

/**
 * Escala de dificultad, de más suave a más dura, con su peso en el reparto.
 * `gris` es «Desconocido» y significa «sin puntuación» en todo el camino: es
 * un valor más de la escala, no la ausencia de valor.
 */
export const ESCALA_FICTICIA = [
  { clave: "gris", peso: 14 },
  { clave: "cyan", peso: 10 },
  { clave: "verde", peso: 19 },
  { clave: "amarillo", peso: 24 },
  { clave: "naranja", peso: 17 },
  { clave: "rojo", peso: 10 },
  { clave: "negro", peso: 6 },
];

/**
 * Razones de ejemplo, por color. Cada una describe la **asignatura** y
 * concuerda con su dificultad, para que la ficha no enseñe un «Normal» con una
 * razón de «lleva muchas horas».
 */
export const RAZONES_FICTICIAS = {
  gris: [
    "Sin valoración formada de este curso.",
    "Poca información para opinar todavía.",
  ],
  cyan: [
    "Se aprueba con trabajo constante y sin sobresaltos.",
    "El temario es corto y las prácticas acompañan.",
    "El examen se parece bastante a lo que se hace en clase.",
  ],
  verde: [
    "Se sigue bien y las prácticas son asequibles.",
    "Conviene llevar los ejercicios al día, pero no cuesta.",
    "Los exámenes van con lo que se trabaja en clase.",
  ],
  amarillo: [
    "Ni fácil ni imposible: pide constancia.",
    "Depende mucho de cómo se lleven las prácticas.",
    "Temario amplio, con partes más densas que otras.",
  ],
  naranja: [
    "Pide bastante trabajo fuera de clase.",
    "Conviene no dejarla para el final del cuatrimestre.",
    "Las prácticas llevan su tiempo si no se empiezan pronto.",
  ],
  rojo: [
    "El examen pesa mucho y el tiempo aprieta.",
    "Requiere base previa y muchas horas de estudio.",
    "Conviene repasar los temas anteriores antes de empezar.",
  ],
  negro: [
    "Densa de principio a fin; quien la lleva bien es por horas.",
    "Se puede, pero hay que organizarla desde el primer día.",
  ],
};

const PESO_TOTAL = ESCALA_FICTICIA.reduce((suma, paso) => suma + paso.peso, 0);

/** Hash hex de la semilla, con un prefijo propio para no compartir dominio. */
function hashDe(semilla) {
  return createHash("sha256").update(`ugr-muestra:dificultad:${semilla}`, "utf8").digest("hex");
}

/** Entero a partir de un tramo del hash. */
function tramo(hash, desde, largo = 4) {
  return parseInt(hash.slice(desde, desde + largo), 16);
}

/** Clave con la que se siembra la valoración: persona y asignatura. */
function semillaDe({ subjectCode, name } = {}) {
  return `${subjectCode || ""}|${name || ""}`;
}

/**
 * Dificultad inventada de un perfil de la muestra. Determinada por la persona y
 * la asignatura, y repartida por pesos para que la escala se vea completa sin
 * llenar de extremos los nombres reales.
 *
 * La **modalidad no entra en la semilla** a propósito: teoría y prácticas de la
 * misma persona en la misma asignatura salen del mismo color, como en la hoja
 * del autor (allí coinciden en la mayoría de los casos). Si salieran colores
 * opuestos, la ficha del profesor parecería un error de la app.
 *
 * @param {{subjectCode: string, name: string}} perfil
 * @returns {string} clave de color de la escala (`gris`, `cyan`, …, `negro`).
 */
export function dificultadFicticia(perfil) {
  const h = hashDe(semillaDe(perfil));
  let resto = tramo(h, 0) % PESO_TOTAL;
  for (const paso of ESCALA_FICTICIA) {
    if (resto < paso.peso) return paso.clave;
    resto -= paso.peso;
  }
  return "amarillo";
}

/**
 * Razón inventada de un perfil, sacada del repertorio de su dificultad (la de
 * `dificultadFicticia` si no se pasa). Estable: la misma persona y asignatura
 * dan siempre el mismo texto.
 *
 * @param {{subjectCode: string, name: string}} perfil
 * @param {string} [clave] dificultad ya decidida.
 * @returns {string} razón de ejemplo.
 */
export function razonFicticia(perfil, clave = dificultadFicticia(perfil)) {
  const repertorio = RAZONES_FICTICIAS[clave] || RAZONES_FICTICIAS.gris;
  const h = hashDe(semillaDe(perfil));
  return repertorio[tramo(h, 8) % repertorio.length];
}

/**
 * ¿Este texto es una de las razones de ejemplo? Sirve para comprobar que la
 * muestra no publica la valoración real de nadie.
 *
 * @param {string} texto
 * @returns {boolean}
 */
export function esRazonFicticia(texto) {
  return Object.values(RAZONES_FICTICIAS).some((repertorio) => repertorio.includes(texto));
}
