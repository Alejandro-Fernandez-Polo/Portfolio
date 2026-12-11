/**
 * Completa la **muestra** para que cada profesor y cada asignatura que la app
 * enseña tengan su valoración.
 *
 * Las asignaciones salen de las guías de la ETSIIT y cubren las 93 asignaturas:
 * eso es currículo público y va igual en la muestra y en el paquete cifrado. Lo
 * que cambia son las **valoraciones**: la muestra no puede publicar las de
 * nadie, así que lleva unas inventadas. Lo que no puede pasar es que un profesor
 * aparezca **sin perfil** —la app no tendría nada que enseñar y parece que falta
 * el dato—.
 *
 * Hace dos cosas, las dos idempotentes:
 *   1. Un **perfil** por cada terna (asignatura, modalidad, nombre) que publican
 *      las guías, con dificultad, razón y opiniones inventadas por
 *      `sample-difficulties.js` y `sample-opinions.js`. Los perfiles que ya
 *      estaban se quedan, y los que no corresponden a ninguna asignación vigente
 *      se retiran: no se ven en la app y descuadran el recuento.
 *   2. La **dificultad de la asignatura** (`{teoria, practicas}`) en `data.js`,
 *      que la muestra no llevaba: sin ella la ficha decía «esta asignatura no
 *      trae dificultad» en las 93. También es inventada y estable. `refresh-horarios.mjs`
 *      copia los campos de cada asignatura, así que sobrevive a un repaso del
 *      horario.
 *
 * Uso: `node tools/ugr-pipeline/complete-sample.mjs` y después
 * `node tools/ugr-pipeline/emit-seed.mjs` para reescribir `docentes.js` y el
 * dataset.
 */

import { readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import vm from "node:vm";

import { buildAsignaciones, rellenoDeLaUGR } from "./guias.js";
import { practicasPorAsignatura } from "./horarios.js";
import { dificultadFicticia, razonFicticia } from "./sample-difficulties.js";
import { opinionesFicticias } from "./sample-opinions.js";

const ROOT = fileURLToPath(new URL("../..", import.meta.url));
const DATA_PATH = path.join(ROOT, "public/ugr/data.js");
const FIXTURE_PATH = path.join(ROOT, "tools/ugr-pipeline/sample-docents.json");
const GUIAS_PATH = path.join(ROOT, "tools/ugr-pipeline/guias-docentes.json");
const GRUPOS_PATH = path.join(ROOT, "tools/ugr-pipeline/horarios-grupos.json");

/** El nombre como se compara: sin mayúsculas ni tildes (la guía y el volcado discrepan). */
function nombreClave(nombre) {
  return String(nombre || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/\s+/g, " ")
    .trim();
}

function loadLegacyGlobal(filePath, name) {
  const source = readFileSync(filePath, "utf8");
  const sandbox = {};
  vm.runInNewContext(`${source}\nthis.__VALUE__ = ${name};`, sandbox, { filename: filePath });
  return sandbox.__VALUE__;
}

const subjects = loadLegacyGlobal(DATA_PATH, "SUBJECTS");
const fixture = JSON.parse(readFileSync(FIXTURE_PATH, "utf8"));
const guias = JSON.parse(readFileSync(GUIAS_PATH, "utf8"));
const grupos = JSON.parse(readFileSync(GRUPOS_PATH, "utf8"));

const subgrupos = practicasPorAsignatura(grupos.asignaturas || {});
const { asignaciones } = buildAsignaciones({
  guias: Array.isArray(guias.guias) ? guias.guias : [],
  subjects,
  subgrupos,
  relleno: rellenoDeLaUGR(),
});

// Una terna por (asignatura, modalidad, nombre): los grupos de teoría de la
// misma letra o los subgrupos de prácticas comparten profesor y perfil.
const ternas = new Map();
for (const asignacion of asignaciones) {
  if (!asignacion || !asignacion.name) continue;
  const clave = `${asignacion.subjectCode}|${asignacion.modalidad || "Teoría"}|${nombreClave(asignacion.name)}`;
  if (!ternas.has(clave)) {
    ternas.set(clave, {
      key: `${asignacion.subjectCode}|${asignacion.modalidad || "Teoría"}|${asignacion.name}`,
      name: asignacion.name,
      subjectCode: asignacion.subjectCode,
      modalidad: asignacion.modalidad || "Teoría",
      asignatura: asignacion.subjectCode,
      dificultad: null,
      razon: "",
      opinions: [],
      cruzada: false,
      comentarios: [],
    });
  }
}

const existentes = Array.isArray(fixture.profesores) ? fixture.profesores : [];
const yaEstaba = new Map(
  existentes.map((p) => [`${p.subjectCode}|${p.modalidad}|${nombreClave(p.name)}`, p]),
);

/** El perfil con la valoración inventada que le toca por su terna. */
function conValoracion(perfil) {
  const dificultad = dificultadFicticia(perfil);
  return {
    ...perfil,
    dificultad,
    razon: razonFicticia(perfil, dificultad),
    opinions: opinionesFicticias(perfil),
  };
}

const perfiles = [];
let anadidos = 0;
let retirados = 0;
let renombrados = 0;
for (const [clave, base] of ternas) {
  const previo = yaEstaba.get(clave);
  if (previo) {
    // La terna manda en el nombre: si el perfil se guardó con otra grafía que
    // normaliza igual (una tilde), se corrige aquí. Si no, su clave no casaría
    // con la asignación y el grupo se quedaría sin insignia.
    if (previo.name !== base.name || previo.key !== base.key) {
      previo.name = base.name;
      previo.key = base.key;
      renombrados++;
    }
    perfiles.push(previo);
  } else {
    perfiles.push(conValoracion(base));
    anadidos++;
  }
}
for (const [clave, previo] of yaEstaba) {
  if (!ternas.has(clave)) {
    retirados++;
    if (retirados <= 10) {
      process.stdout.write(`  fuera: ${previo.key} (ninguna asignación vigente)\n`);
    }
  }
}

// Orden estable: asignatura, modalidad y nombre. Así el fichero no cambia de
// orden entre pasadas y el hash del dataset solo se mueve cuando toca.
perfiles.sort(
  (a, b) =>
    a.subjectCode.localeCompare(b.subjectCode) ||
    a.modalidad.localeCompare(b.modalidad) ||
    a.name.localeCompare(b.name),
);

fixture.profesores = perfiles;
writeFileSync(FIXTURE_PATH, `${JSON.stringify(fixture, null, 2)}\n`, "utf8");

/**
 * Dificultad inventada de una asignatura en una modalidad. Se descarta
 * «Desconocido»: en el perfil de un profesor es un nivel más, pero como
 * dificultad de la asignatura se lee como un hueco, y aquí lo que hace falta es
 * que todas tengan la suya.
 */
function dificultadDeAsignatura(codigo, modalidad) {
  for (let intento = 0; intento < 5; intento++) {
    const clave = dificultadFicticia({ subjectCode: codigo, name: `asignatura|${modalidad}|${intento}` });
    if (clave !== "gris") return clave;
  }
  return "amarillo";
}

/**
 * Añade `dificultad` a las asignaturas de `data.js` que no la traigan. La
 * muestra no la llevaba y la ficha decía «no trae dificultad» en todas; el
 * valor es inventado y estable, y `refresh-horarios.mjs` copia los campos, así
 * que no se pierde en el siguiente repaso del horario.
 *
 * @returns {string[]} líneas para el informe.
 */
function completarAsignaturas() {
  let puestas = 0;
  const conDificultad = subjects.map((subject) => {
    if (subject.dificultad && (subject.dificultad.teoria || subject.dificultad.practicas)) return subject;
    puestas++;
    const { grupos, ...resto } = subject;
    return {
      ...resto,
      dificultad: {
        teoria: dificultadDeAsignatura(subject.codigo, "Teoría"),
        practicas: dificultadDeAsignatura(subject.codigo, "Prácticas"),
      },
      grupos,
    };
  });
  if (!puestas) return ["asignaturas: todas tenían ya su dificultad"];

  const actual = readFileSync(DATA_PATH, "utf8");
  const inicio = actual.indexOf("const SUBJECTS = ");
  const abre = actual.indexOf("[", inicio);
  const cierra = actual.lastIndexOf("]");
  if (inicio === -1 || abre === -1 || cierra === -1) {
    throw new Error("data.js no tiene la forma esperada (const SUBJECTS = [...])");
  }
  writeFileSync(
    DATA_PATH,
    `${actual.slice(0, abre)}${JSON.stringify(conDificultad, null, 2)}${actual.slice(cierra + 1)}`,
    "utf8",
  );
  return [`asignaturas: ${puestas} con dificultad inventada · wrote: ${path.relative(ROOT, DATA_PATH)}`];
}

process.stdout.write(
  [
    `asignaciones: ${asignaciones.length} · ternas: ${ternas.size}`,
    `perfiles: ${perfiles.length} (añadidos ${anadidos}, retirados ${retirados}, renombrados ${renombrados})`,
    `sin valoración: ${perfiles.filter((p) => !p.dificultad).length}`,
    `wrote: ${path.relative(ROOT, FIXTURE_PATH)}`,
    ...completarAsignaturas(),
    "",
  ].join("\n"),
);
