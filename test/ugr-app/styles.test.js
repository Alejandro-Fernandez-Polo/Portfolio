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

  it("el mini-calendario usa los mismos tokens vivos de dificultad que el calendario", () => {
    const css = readFileSync(path.join(UGR, "styles/04-horario.css"), "utf8");
    for (const color of ["cyan", "verde", "amarillo", "naranja", "rojo", "negro", "gris"]) {
      const selector = `.mini-calendar .event-diff-dot.diff-${color}`;
      const pos = css.indexOf(selector);
      expect(pos, color).toBeGreaterThan(-1);
      const bloque = css.slice(pos, css.indexOf("}", pos));
      expect(bloque, color).toContain(`var(--diff-${color}-vivo)`);
    }
  });

  it("el mini-calendario distingue teoría y práctica y da contraste a los días", () => {
    const css = readFileSync(path.join(UGR, "styles/07-modales.css"), "utf8");
    expect(css).toContain(".mini-calendar .cal-event.is-practice");
    expect(css).toMatch(/\.mini-calendar \.cal-event\.is-practice\s*\{[^}]*var\(--violet\)/);
    expect(css).toMatch(/\.mini-calendar \.cal-event\.is-theory\s*\{[^}]*var\(--accent\)/);
    const header = css.indexOf(".mini-calendar .cal-header {");
    expect(header).toBeGreaterThan(-1);
    const bloque = css.slice(header, css.indexOf("}", header));
    expect(bloque).toContain("background:");
    expect(bloque).toContain("color:");
  });

  it("el pulido base está en el marcado: salto al contenido, tema del navegador y pestaña actual", () => {
    expect(HTML).toContain('<a class="skip-link" href="#main">Saltar al contenido</a>');
    expect(HTML).toContain('<main id="main" tabindex="-1">');
    expect(HTML).toMatch(/<meta name="theme-color" content="#0e1015">/);
    expect(HTML).toMatch(/class="nav-tab active"[^>]*aria-current="page"/);
  });

  it("el CSS de pulido evita transiciones globales y contiene los modales", () => {
    for (const hoja of HOJAS) {
      const css = readFileSync(path.join(UGR, hoja), "utf8").replace(/\/\*[\s\S]*?\*\//g, "");
      expect(css, hoja).not.toMatch(/transition:\s*all\b/);
      expect(css, hoja).not.toMatch(/#solver-prof-search\b/);
    }
    const base = readFileSync(path.join(UGR, "styles/03-base.css"), "utf8");
    expect(base).toContain(".skip-link");
    expect(base).toContain("touch-action: manipulation");
    const modales = readFileSync(path.join(UGR, "styles/07-modales.css"), "utf8");
    expect(modales).toMatch(/\.modal-overlay\s*\{[^}]*overscroll-behavior:\s*contain/);
    expect(modales).toMatch(/\.modal-body\s*\{[^}]*overscroll-behavior:\s*contain/);
  });

  it("los controles, botones y etiquetas comparten la misma piel base", () => {
    const base = readFileSync(path.join(UGR, "styles/03-base.css"), "utf8");
    expect(base).toMatch(/input\[type="time"\],\s*\nselect,/);
    expect(base).toMatch(/\.btn\.btn-sm\s*\{[^}]*min-height:\s*32px/);
    expect(base).toMatch(/\.config-field label,\s*\n\.form-field label\s*\{[^}]*letter-spacing:\s*0\.14em/);
    expect(base).toContain("touch-action: manipulation");

    const legacy = readFileSync(path.join(UGR, "styles/02-legacy.css"), "utf8");
    expect(legacy).not.toMatch(/\.filter-select\s*\{/);
    expect(legacy).not.toMatch(/#solver-strategy\s*\{/);
    expect(legacy).not.toMatch(/\.form-field input,\s*\n\.form-field select\s*\{/);
    expect(legacy).not.toMatch(/\.solver-prof-search\s*\{/);
    expect(legacy).not.toMatch(/\.nav-tab\.active\s*\{/);
    expect(legacy).not.toMatch(/\.tab\.active\s*\{/);
    expect(legacy).not.toMatch(/outline:\s*none/);

    const modales = readFileSync(path.join(UGR, "styles/07-modales.css"), "utf8");
    expect(modales).toMatch(/\.form-field label,\s*\n\.form-field \.form-label,\s*\n\.form-section-header h3\s*\{[^}]*font-weight:\s*700/);
    expect(modales).not.toContain("min-height: 34px");

    const horario = readFileSync(path.join(UGR, "styles/04-horario.css"), "utf8");
    expect(horario).toMatch(/\.calendar-header-row h2\s*\{[^}]*margin:\s*0/);

    const datos = readFileSync(path.join(UGR, "styles/05-datos.css"), "utf8");
    expect(datos).toMatch(/\.manage-table thead th\s*\{[^}]*font-weight:\s*700[^}]*letter-spacing:\s*0\.12em/);
    expect(datos).toMatch(/\.manage-table\s*\{[^}]*font-size:\s*12px/);
    expect(datos).not.toMatch(/\.manage-subjects-actions > \* \+ \*/);
  });

  it("los tokens de los dos temas viven en 01-tokens.css", () => {
    const tokens = readFileSync(path.join(UGR, "styles/01-tokens.css"), "utf8");
    expect(tokens).toContain(":root");
    expect(tokens).toContain('[data-theme="light"]');
    expect(tokens).toContain("--accent-bg");
  });
});
