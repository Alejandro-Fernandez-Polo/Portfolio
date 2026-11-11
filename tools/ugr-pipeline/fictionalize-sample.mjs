/**
 * Deja `sample-docents.json` con **opiniones, dificultades y razones inventadas**.
 *
 * La muestra publica los nombres reales de los profesores (los da la ETSIIT),
 * pero no lo que se opina de ellos: eso vive en `privado/` y viaja cifrado.
 * Este script sustituye las opiniones del fixture por las de
 * `sample-opinions.js` y la dificultad y su razón por las de
 * `sample-difficulties.js`, y deja el fichero marcado con
 * `opinionesFicticias: true` y `dificultadesFicticias: true`, que es lo que el
 * emisor propaga al catálogo para que la interfaz lo avise.
 *
 * Es idempotente: todo se deriva de (asignatura, modalidad, nombre), así que
 * pasar dos veces el fichero por aquí no lo cambia.
 *
 * Uso: `node tools/ugr-pipeline/fictionalize-sample.mjs`
 */

import { readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

import { OPINIONES_FICTICIAS, esOpinionFicticia, opinionesFicticias } from "./sample-opinions.js";
import {
  ESCALA_FICTICIA,
  dificultadFicticia,
  esRazonFicticia,
  razonFicticia,
} from "./sample-difficulties.js";

const ROOT = fileURLToPath(new URL("../..", import.meta.url));
const FIXTURE_PATH = path.join(ROOT, "tools/ugr-pipeline/sample-docents.json");

const fixture = JSON.parse(readFileSync(FIXTURE_PATH, "utf8"));
const perfiles = Array.isArray(fixture.profesores) ? fixture.profesores : [];

let cambiadas = 0;
let dificultadesCambiadas = 0;
fixture.profesores = perfiles.map((perfil) => {
  const opiniones = opinionesFicticias(perfil);
  if (JSON.stringify(opiniones) !== JSON.stringify(perfil.opinions || [])) cambiadas++;
  const dificultad = dificultadFicticia(perfil);
  const razon = razonFicticia(perfil, dificultad);
  if (dificultad !== perfil.dificultad || razon !== perfil.razon) dificultadesCambiadas++;
  return { ...perfil, dificultad, razon, opinions: opiniones };
});
fixture.opinionesFicticias = true;
fixture.dificultadesFicticias = true;

// Ni una opinión fuera del repertorio: si quedara texto de la hoja, es que el
// fichero traía algo que este script no ha sabido sustituir.
const intrusas = fixture.profesores
  .flatMap((perfil) => perfil.opinions || [])
  .filter((texto) => !esOpinionFicticia(texto));
if (intrusas.length) {
  throw new Error(`quedan opiniones que no son del repertorio: ${intrusas.slice(0, 3).join(" | ")}`);
}

// Lo mismo con la valoración: ninguna razón de la hoja puede quedarse puesta.
const razonesAjenas = fixture.profesores
  .map((perfil) => perfil.razon)
  .filter((texto) => texto && !esRazonFicticia(texto));
if (razonesAjenas.length) {
  throw new Error(`quedan razones que no son del repertorio: ${razonesAjenas.slice(0, 3).join(" | ")}`);
}

writeFileSync(FIXTURE_PATH, `${JSON.stringify(fixture, null, 2)}\n`, "utf8");

process.stdout.write(
  [
    `perfiles: ${fixture.profesores.length} (opiniones cambiadas: ${cambiadas}, valoraciones cambiadas: ${dificultadesCambiadas})`,
    `opiniones del repertorio: ${OPINIONES_FICTICIAS.length}`,
    `escala de dificultad: ${ESCALA_FICTICIA.map((paso) => paso.clave).join(", ")}`,
    `wrote: ${path.relative(ROOT, FIXTURE_PATH)}`,
    "",
  ].join("\n"),
);
