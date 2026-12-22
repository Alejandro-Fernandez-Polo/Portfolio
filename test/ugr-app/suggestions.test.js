// @vitest-environment jsdom
import { describe, it, expect, afterEach, vi } from "vitest";
import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

import { bootUgrApp, flush, waitFor, textOf } from "./appHarness.js";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "..");
const INDEX_HTML = readFileSync(path.join(ROOT, "public/ugr/index.html"), "utf8");
const ORIGINAL_FETCH = globalThis.window.fetch;

const modal = () => document.getElementById("suggestions-modal");
const form = () => document.getElementById("suggestions-form");
const submit = () => document.getElementById("suggestions-submit");
const error = () => document.getElementById("suggestions-error");

function abrir() {
  document.getElementById("btn-suggestions").click();
  return waitFor(() => modal().hidden === false);
}

function rellenar({ message = "Añadir modo oscuro" } = {}) {
  document.getElementById("suggestions-message").value = message;
}

function enviar() {
  form().dispatchEvent(new Event("submit", { bubbles: true, cancelable: true }));
}

afterEach(() => {
  delete globalThis.window.__UGR_EMAILJS__;
  if (ORIGINAL_FETCH === undefined) delete globalThis.window.fetch;
  else globalThis.window.fetch = ORIGINAL_FETCH;
});

describe("sugerencias de /ugr", () => {
  it("el HTML trae el botón en el nav, el modal y la config de EmailJS antes de la app", () => {
    expect(INDEX_HTML).toContain('id="btn-suggestions"');
    expect(INDEX_HTML).toContain('id="suggestions-modal"');
    expect(INDEX_HTML).not.toContain('id="suggestions-name"');
    expect(INDEX_HTML).not.toContain('id="suggestions-email"');
    const configPos = INDEX_HTML.indexOf('<script src="/ugr/src/contact/config.js"></script>');
    const appPos = INDEX_HTML.indexOf('<script src="/ugr/app.js"></script>');
    expect(configPos).toBeGreaterThan(-1);
    expect(appPos).toBeGreaterThan(-1);
    expect(configPos).toBeLessThan(appPos);
  });

  it("abre el modal desde el nav, enfoca el mensaje y devuelve el foco al cerrar", async () => {
    await bootUgrApp();
    await flush();
    const boton = document.getElementById("btn-suggestions");
    expect(modal().hidden).toBe(true);

    boton.focus();
    boton.click();
    await waitFor(() => modal().hidden === false);
    expect(document.activeElement).toBe(document.getElementById("suggestions-message"));
    // Es una acción del nav: no cambia la vista activa.
    expect(document.querySelector(".nav-tab.active").dataset.view).toBe("horario");

    document.getElementById("suggestions-close").click();
    expect(modal().hidden).toBe(true);
    expect(document.activeElement).toBe(boton);
  });

  it("exige un mensaje antes de llamar a EmailJS", async () => {
    await bootUgrApp();
    await flush();
    globalThis.window.__UGR_EMAILJS__ = { serviceId: "svc", templateId: "tpl", publicKey: "pub" };
    globalThis.window.fetch = vi.fn(async () => ({ ok: true }));
    await abrir();

    enviar();
    await flush();
    expect(textOf("#suggestions-error")).toContain("Escribe tu sugerencia");
    expect(document.getElementById("suggestions-message").getAttribute("aria-invalid")).toBe("true");
    expect(document.getElementById("suggestions-message") === document.activeElement).toBe(true);
    expect(globalThis.window.fetch).not.toHaveBeenCalled();

    rellenar({ message: "   " });
    enviar();
    await flush();
    expect(textOf("#suggestions-error")).toContain("Escribe tu sugerencia");
    expect(globalThis.window.fetch).not.toHaveBeenCalled();
  });

  it("envía con el mismo endpoint y los mismos campos que el contacto del portfolio", async () => {
    await bootUgrApp();
    await flush();
    globalThis.window.__UGR_EMAILJS__ = { serviceId: "svc_test", templateId: "tpl_test", publicKey: "pk_test" };
    const fetchMock = vi.fn(async () => ({ ok: true }));
    globalThis.window.fetch = fetchMock;

    await abrir();
    rellenar();
    enviar();
    await waitFor(() => modal().hidden === true);

    expect(fetchMock).toHaveBeenCalledTimes(1);
    const [url, init] = fetchMock.mock.calls[0];
    expect(url).toBe("https://api.emailjs.com/api/v1.0/email/send");
    expect(init.method).toBe("POST");
    expect(init.headers).toEqual({ "Content-Type": "application/json" });
    const body = JSON.parse(init.body);
    expect(body).toMatchObject({
      lib_version: "4.4.1",
      service_id: "svc_test",
      template_id: "tpl_test",
      user_id: "pk_test",
    });
    expect(body.template_params).toMatchObject({
      from_name: "Anónimo",
      to_name: "Alejandro",
      from_email: "no-reply@alejandrofernandezpolo.com",
      to_email: "afernanpolo@gmail.com",
    });
    expect(body.template_params.message).toContain("[Sugerencia desde /ugr]");
    expect(body.template_params.message).toContain("Añadir modo oscuro");

    expect(textOf("#toast-container")).toContain("Sugerencia enviada");
    expect(document.getElementById("suggestions-message").value).toBe("");
  });

  it("aplica una espera de 60 s entre envíos correctos y avisa con el tiempo restante", async () => {
    await bootUgrApp();
    await flush();
    globalThis.window.__UGR_EMAILJS__ = { serviceId: "svc", templateId: "tpl", publicKey: "pub" };
    const fetchMock = vi.fn(async () => ({ ok: true }));
    globalThis.window.fetch = fetchMock;

    await abrir();
    rellenar();
    enviar();
    await waitFor(() => modal().hidden === true);
    expect(fetchMock).toHaveBeenCalledTimes(1);
    expect(Number(globalThis.localStorage.getItem("ugr-suggestions-last-sent"))).toBeGreaterThan(0);

    await abrir();
    rellenar({ message: "Otra sugerencia" });
    enviar();
    await waitFor(() => error().hidden === false);
    expect(textOf("#suggestions-error")).toMatch(/Espera \d+ s antes de enviar otra sugerencia/);
    expect(fetchMock).toHaveBeenCalledTimes(1);
    expect(modal().hidden).toBe(false);

    // Pasada la espera, se puede volver a enviar.
    globalThis.localStorage.setItem("ugr-suggestions-last-sent", String(Date.now() - 61_000));
    enviar();
    await waitFor(() => fetchMock.mock.calls.length === 2);
    await waitFor(() => modal().hidden === true);
  });

  it("si el almacén está bloqueado, la espera sigue valiendo en memoria", async () => {
    await bootUgrApp();
    await flush();
    globalThis.window.__UGR_EMAILJS__ = { serviceId: "svc", templateId: "tpl", publicKey: "pub" };
    const fetchMock = vi.fn(async () => ({ ok: true }));
    globalThis.window.fetch = fetchMock;
    const originalSetItem = globalThis.Storage.prototype.setItem;
    globalThis.Storage.prototype.setItem = function () { throw new Error("cuota"); };
    try {
      await abrir();
      rellenar();
      enviar();
      await waitFor(() => modal().hidden === true);
      await abrir();
      rellenar({ message: "Otra más" });
      enviar();
      await waitFor(() => error().hidden === false);
      expect(textOf("#suggestions-error")).toMatch(/Espera \d+ s/);
      expect(fetchMock).toHaveBeenCalledTimes(1);
    } finally {
      globalThis.Storage.prototype.setItem = originalSetItem;
    }
  });

  it("si EmailJS falla, se queda abierto con el error y deja reintentar", async () => {
    await bootUgrApp();
    await flush();
    globalThis.window.__UGR_EMAILJS__ = { serviceId: "svc", templateId: "tpl", publicKey: "pub" };
    globalThis.window.fetch = vi.fn(async () => ({ ok: false, status: 500 }));

    await abrir();
    rellenar();
    enviar();
    await waitFor(() => error().hidden === false);

    expect(modal().hidden).toBe(false);
    expect(textOf("#suggestions-error")).toContain("Ups, algo salió mal");
    expect(submit().disabled).toBe(false);
    expect(submit().textContent).toBe("Enviar sugerencia");
  });

  it("sin claves públicas avisa igual que el contacto y no intenta el envío", async () => {
    await bootUgrApp();
    await flush();
    const fetchMock = vi.fn(async () => ({ ok: true }));
    globalThis.window.fetch = fetchMock;

    await abrir();
    rellenar();
    enviar();
    await flush();

    expect(fetchMock).not.toHaveBeenCalled();
    expect(textOf("#suggestions-error")).toContain("Ups, algo salió mal");
    expect(modal().hidden).toBe(false);
  });
});
