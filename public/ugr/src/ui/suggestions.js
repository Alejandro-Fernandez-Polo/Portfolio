/**
 * Modal de **sugerencias** de `/ugr`: envía un mensaje por EmailJS con el mismo
 * servicio, plantilla y campos que el formulario de contacto del portfolio.
 * Las claves públicas las inyecta Vite en `/ugr/src/contact/config.js`
 * (`window.__UGR_EMAILJS__`); sin ellas el envío falla igual que en el contacto
 * cuando faltan las variables de entorno.
 *
 * El foco, Escape y la vuelta al botón que abrió la ventana quedan en
 * `modal.js`, como en el resto de modales del sub-app.
 */

import { focusFirst, releaseFocus, returnFocus, trapFocus } from "./modal.js";

/** Endpoint al que apunta `emailjs.send` con la clave pública. */
export const EMAILJS_ENDPOINT = "https://api.emailjs.com/api/v1.0/email/send";
/** Espera mínima entre envíos correctos desde el mismo navegador. */
export const COOLDOWN_MS = 60_000;
export const COOLDOWN_STORAGE_KEY = "ugr-suggestions-last-sent";

const LIMITS = { message: 4000 };

const TEXTS = {
  submit: "Enviar sugerencia",
  sending: "Enviando…",
  success: "¡Sugerencia enviada! Gracias por el consejo.",
  error: "Ups, algo salió mal. Inténtalo de nuevo.",
};

/**
 * @param {Object} deps
 * @param {Document} [deps.document] raíz DOM.
 * @param {Window} [deps.window] ventana (`fetch` y `__UGR_EMAILJS__`).
 * @param {(mensaje: string, tipo: string) => void} [deps.notify] aviso de éxito.
 * @param {Function} [deps.fetchFn] fetch inyectable en pruebas.
 * @param {() => Object|null} [deps.getConfig] configuración inyectable en pruebas.
 * @param {() => number} [deps.now] reloj inyectable en pruebas.
 * @param {Storage|null} [deps.storage] almacén del último envío.
 * @returns {{setup: () => boolean, open: (opener?: Object|null) => void, close: () => void, submit: (event?: Event) => Promise<void>}}
 */
export function createSuggestions({
  document: doc = globalThis.document,
  window: win = globalThis.window,
  notify,
  fetchFn,
  getConfig,
  now = () => Date.now(),
  storage,
} = {}) {
  const el = (id) => (doc && typeof doc.getElementById === "function" ? doc.getElementById(id) : null);
  let opener = null;
  let sending = false;
  let memoryLastSent = 0;

  function refs() {
    return {
      modal: el("suggestions-modal"),
      openBtn: el("btn-suggestions"),
      form: el("suggestions-form"),
      message: el("suggestions-message"),
      error: el("suggestions-error"),
      submit: el("suggestions-submit"),
      close: el("suggestions-close"),
      cancel: el("suggestions-cancel"),
    };
  }

  function store() {
    if (storage !== undefined) return storage;
    try {
      return win && win.localStorage ? win.localStorage : null;
    } catch {
      return null;
    }
  }

  function lastSentAt() {
    try {
      const guardado = Number(store() && store().getItem(COOLDOWN_STORAGE_KEY));
      if (Number.isFinite(guardado) && guardado > 0) return guardado;
    } catch {
      /* almacén bloqueado: vale la espera en memoria */
    }
    return memoryLastSent;
  }

  function markSent() {
    const marca = now();
    memoryLastSent = marca;
    try {
      if (store()) store().setItem(COOLDOWN_STORAGE_KEY, String(marca));
    } catch {
      /* sin persistencia: la espera sigue valiendo en esta pestaña */
    }
  }

  function cooldownLeft() {
    const ultimo = lastSentAt();
    if (!ultimo) return 0;
    return Math.max(0, COOLDOWN_MS - (now() - ultimo));
  }

  function config() {
    const raw = typeof getConfig === "function" ? getConfig() : win && win.__UGR_EMAILJS__;
    if (!raw || typeof raw !== "object") return null;
    const serviceId = String(raw.serviceId || "").trim();
    const templateId = String(raw.templateId || "").trim();
    const publicKey = String(raw.publicKey || "").trim();
    if (!serviceId || !templateId || !publicKey) return null;
    return { serviceId, templateId, publicKey };
  }

  function sendEmail(body) {
    const fetcher =
      typeof fetchFn === "function"
        ? fetchFn
        : win && typeof win.fetch === "function"
          ? win.fetch.bind(win)
          : null;
    if (!fetcher) return Promise.reject(new Error("fetch_unavailable"));
    return fetcher(EMAILJS_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
  }

  function showError(message) {
    const r = refs();
    if (!r.error) return;
    r.error.textContent = message;
    r.error.hidden = false;
  }

  function hideError() {
    const r = refs();
    if (!r.error) return;
    r.error.textContent = "";
    r.error.hidden = true;
  }

  function setInvalid(input, invalid) {
    if (!input) return;
    if (invalid) input.setAttribute("aria-invalid", "true");
    else input.removeAttribute("aria-invalid");
  }

  function clearInvalid() {
    const r = refs();
    setInvalid(r.message, false);
  }

  function setBusy(busy) {
    sending = busy;
    const r = refs();
    if (r.form) r.form.setAttribute("aria-busy", busy ? "true" : "false");
    if (r.submit) {
      r.submit.disabled = busy;
      r.submit.textContent = busy ? TEXTS.sending : TEXTS.submit;
    }
  }

  function validate({ message }) {
    if (!message) return { field: "message", message: "Escribe tu sugerencia en el mensaje." };
    return null;
  }

  async function submit(event) {
    if (event && typeof event.preventDefault === "function") event.preventDefault();
    if (sending) return;
    const r = refs();
    if (!r.form || !r.message) return;

    const values = {
      message: r.message.value.trim().slice(0, LIMITS.message),
    };

    const problem = validate(values);
    if (problem) {
      hideError();
      showError(problem.message);
      setInvalid(r[problem.field], true);
      if (r[problem.field] && typeof r[problem.field].focus === "function") r[problem.field].focus();
      return;
    }
    clearInvalid();

    const espera = cooldownLeft();
    if (espera > 0) {
      showError(`Espera ${Math.ceil(espera / 1000)} s antes de enviar otra sugerencia.`);
      return;
    }

    const cfg = config();
    if (!cfg) {
      showError(TEXTS.error);
      return;
    }

    hideError();
    setBusy(true);
    try {
      const response = await sendEmail({
        lib_version: "4.4.1",
        user_id: cfg.publicKey,
        service_id: cfg.serviceId,
        template_id: cfg.templateId,
        template_params: {
          // La sugerencia es anónima: la plantilla recibe un remitente válido
          // pero no los datos de quien escribe.
          from_name: "Anónimo",
          to_name: "Alejandro",
          from_email: "no-reply@alejandrofernandezpolo.com",
          to_email: "afernanpolo@gmail.com",
          message: `[Sugerencia desde /ugr]\n\n${values.message}`,
        },
      });
      if (!response || !response.ok) throw new Error("emailjs_error");
      markSent();
      setBusy(false);
      if (typeof r.form.reset === "function") r.form.reset();
      close();
      if (typeof notify === "function") notify(TEXTS.success, "success");
    } catch {
      setBusy(false);
      const current = refs();
      if (current.modal && !current.modal.hidden) showError(TEXTS.error);
    }
  }

  function open(openerEl) {
    const r = refs();
    if (!r.modal || !r.modal.hidden) return;
    opener = openerEl || (doc && doc.activeElement) || null;
    hideError();
    clearInvalid();
    r.modal.hidden = false;
    trapFocus(r.modal, close);
    focusFirst(r.modal, r.message || r.close);
  }

  function close() {
    const r = refs();
    if (!r.modal || r.modal.hidden) return;
    releaseFocus(r.modal);
    r.modal.hidden = true;
    hideError();
    clearInvalid();
    const target = opener;
    opener = null;
    returnFocus(target);
  }

  function setup() {
    const r = refs();
    if (!r.modal || r.modal.dataset.suggestionsBound) return false;
    r.modal.dataset.suggestionsBound = "1";
    if (r.openBtn) r.openBtn.addEventListener("click", () => open(r.openBtn));
    if (r.close) r.close.addEventListener("click", close);
    if (r.cancel) r.cancel.addEventListener("click", close);
    if (r.form) r.form.addEventListener("submit", submit);
    r.modal.addEventListener("click", (event) => {
      if (event.target === r.modal) close();
    });
    if (r.message) {
      r.message.addEventListener("input", () => {
        setInvalid(r.message, false);
        const current = refs();
        if (current.error && !current.error.hidden) hideError();
      });
    }
    return true;
  }

  return { setup, open, close, submit };
}
