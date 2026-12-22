import { describe, it, expect } from "vitest";
import { readFileSync, existsSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

// Las hojas de `/ugr` viven versionadas en `public/ugr/styles/` y se enlazan
// en orden desde `index.html` (sin build para el sub-app). Este test evita que
// vuelva el monolito, que se rompa el orden de cascada o que falte una hoja.

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "..");
const UGR = path.join(ROOT, "public/ugr");
const HTML = readFileSync(path.join(UGR, "index.html"), "utf8");

const HOJAS = [
  "styles/01-tokens.css",
  "styles/02-legacy.css",
  "styles/03-base.css",
  "styles/04-horario.css",
  "styles/05-datos.css",
  "styles/06-progreso.css",
  "styles/07-modales.css",
];

describe("hojas de estilos de /ugr", () => {
  it("index.html enlaza las 7 hojas en orden y ya no el monolito styles.css", () => {
    const enlaces = [...HTML.matchAll(/<link\s+rel="stylesheet"\s+href="\/ugr\/([^"]+)"/g)].map((m) => m[1]);
    expect(enlaces).toEqual(["vendor/driver.css", ...HOJAS]);
    expect(HTML).not.toMatch(/href="\/ugr\/styles\.css"/);
    expect(existsSync(path.join(UGR, "styles.css"))).toBe(false);
  });

  it("cada hoja existe, no está vacía y tiene las llaves equilibradas", () => {
    for (const hoja of HOJAS) {
      const ruta = path.join(UGR, hoja);
      expect(existsSync(ruta), hoja).toBe(true);
      const css = readFileSync(ruta, "utf8").replace(/\/\*[\s\S]*?\*\//g, "");
      expect(css.trim().length, hoja).toBeGreaterThan(0);
      expect((css.match(/\{/g) || []).length, hoja).toBe((css.match(/\}/g) || []).length);
    }
  });

  it("los tokens de los dos temas viven en 01-tokens.css", () => {
    const tokens = readFileSync(path.join(UGR, "styles/01-tokens.css"), "utf8");
    expect(tokens).toContain(":root");
    expect(tokens).toContain('[data-theme="light"]');
    expect(tokens).toContain("--accent-bg");
  });
});
