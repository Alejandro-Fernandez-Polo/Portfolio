import { open, isAvailable, getStoreMode } from "./store/db.js";
import { initStore, flush, getState, dispatch, subscribe, getActiveScope, setActiveScope } from "./store/commands.js";
import { listReviews, saveReviews, deleteReview } from "./store/reviews.js";
import { run as migrateLegacy } from "./migrate/migrateLegacy.js";
import { hasLegacyData } from "./migrate/legacyKeys.js";
import { registerModule, startAll, stopAll, getModule } from "./kernel/registry.js";
import { bus } from "./kernel/bus.js";
import { createDevtools } from "./devtools/index.js";
import { recordBootTiming } from "./devtools/index.js";
import { registerCatalog } from "./modules/catalog.js";
import { registerSolver } from "./modules/solver.js";
import { registerProgress } from "./modules/progress.js";
import { setupImportWizard } from "./ui/import-wizard.js";
import { setupProgressDashboard } from "./ui/progress-dashboard.js";
import { setupStickyHeaders } from "./ui/sticky-headers.js";
import { setupScopeMode } from "./ui/scope-mode.js";
import { createThemeToggle } from "./ui/theme.js";
import { createTutorial } from "./ui/tutorial.js";
import { createWelcome } from "./ui/welcome.js";
import { count } from "./monitoring/index.js";

async function bootstrap() {
  recordBootTiming("bootstrap_start");

  const storeResult = await open();
  recordBootTiming("store_open");

  if (!storeResult.ok) {
    console.warn("[bootstrap] IndexedDB unavailable, running in degraded mode");
    count("ugr.degraded_mode");
    showDegradedBanner();
  }

  // Un navegador con datos del formato anterior sigue en el mundo personal:
  // los suyos son los que hay, y arrancar en la muestra parecería perderlos.
  const state = await initStore({ hasLegacyData: hasLegacyData() });
  recordBootTiming("store_hydrate");

  const migrateResult = await migrateLegacy();
  recordBootTiming("migrate_legacy");

  // Solo se avisa cuando algo va mal: la migración que sale bien es silenciosa,
  // que es lo que la regla del repo pide (nada de `console.log` de adorno).
  if (!migrateResult.ok && !migrateResult.skipped) {
    if (migrateResult.degraded) {
      console.warn("[bootstrap] Migration skipped due to IDB unavailability");
    } else {
      console.error("[bootstrap] Migration failed:", migrateResult.error);
    }
  }

  registerModule({
    id: "store",
    version: "1.0.0",
    api: { getState, dispatch, subscribe, flush, listReviews, saveReviews, deleteReview, getActiveScope, setActiveScope },
    requires: [],
    publishes: ["store:changed"],
    subscribes: [],
  });

  registerModule({
    id: "backup",
    version: "1.0.0",
    api: {},
    requires: ["store@^1"],
    publishes: ["backup:imported", "backup:failed"],
    subscribes: [],
  });

  const catalogModuleApi = registerCatalog();
  const solverApi = registerSolver();
  const progressApi = registerProgress();

  await startAll(bus);
  recordBootTiming("kernel_started");

  bus.emit("app:booted", { schema: 1, degraded: !storeResult.ok });
  recordBootTiming("app_booted");

  window.__ugrCatalog = catalogModuleApi;

  bus.on("catalog:updated", (envelope) => {
    document.dispatchEvent(
      new CustomEvent("ugr:catalogUpdated", { detail: envelope.payload, bubbles: false }),
    );
  });

  window.__ugrSolver = {
    solve: solverApi.solve,
    solveTopK: solverApi.solveTopK,
    cancel: solverApi.cancel,
    explain: solverApi.explain,
    checkFeasible: solverApi.checkFeasible,
    diagnose: solverApi.diagnose,
    getCatalog: () => {
      const catalogApi = getModule("catalog");
      return catalogApi ? catalogApi.getCatalog() : null;
    },
    listModules: () => getModule("solver") !== null,
  };

  // Puente para app.js (IIFE clásico, sin imports): excluye del dominio del
  // solver las asignaturas ya superadas. Si falta (modo degradado), app.js
  // simplemente no excluye nada.
  window.__ugrProgress = progressApi;

  // Puente para app.js: acceso al store (blocks, etc.). app.js es un IIFE
  // clásico sin imports, así que necesita acceder al store vía window.
  window.__ugrStore = {
    dispatch,
    subscribe,
    getState,
    flush,
    listReviews,
    saveReviews,
    deleteReview,
    getActiveScope,
    setActiveScope,
  };

  if (typeof window !== "undefined" && !window.__ugrDegraded) {
    window.__ugr = createDevtools();
  } else {
    window.__ugr = {
      dump: () => ({ degraded: true }),
      selfTest: () => ({ passed: 0, failed: 0 }),
      bench: () => ({}),
      resetLegacy: () => {},
      legacy: { start: startLegacyApp },
      bootTiming: () => ({}),
    };
  }

  // El conmutador de mundo y su aviso, más el recorrido guiado del botón de
  // ayuda. Se monta antes del monolito: los botones de la cabecera y el aviso
  // son HTML estático, y así se ven desde el primer pintado en vez de aparecer
  // cuando termina de arrancar la app.
  //
  // El recorrido se crea una vez y se comparte con la bienvenida: dos
  // instancias podrían abrir dos capas encima si se pulsan los dos botones.
  const tutorial = createTutorial();
  setupScopeMode({
    document,
    getScope: () => getActiveScope(),
    setScope: (scope) => setActiveScope(scope),
    activateCatalog: (scope) => {
      const catalogApi = getModule("catalog");
      return catalogApi && typeof catalogApi.activateCatalogForScope === "function"
        ? catalogApi.activateCatalogForScope(scope)
        : { ok: false, error: "catalog_unavailable" };
    },
    reload: () => window.location.reload(),
    tutorial,
  });

  // La bienvenida de la primera visita. Va aquí y no al final del arranque para
  // que aparezca con la página ya pintada, antes de que nadie empiece a pulsar
  // botones que la ventana taparía igual.
  const welcome = createWelcome({ document, tutorial });
  welcome.bind();
  welcome.showIfNew();

  // Tema claro/oscuro. El atributo `data-theme` ya viene fijado por el script
  // del <head>; aquí solo se pinta el botón y se atiende el clic, antes del
  // monolito para que la cabecera esté completa desde el primer momento.
  createThemeToggle({ document, storage: window.localStorage }).bind();

  await startLegacyApp();
  recordBootTiming("legacy_started");

  setupImportWizard();
  // Tras startLegacyApp: el catálogo kernel ya está cargado y la vista
  // #progress-dashboard ya está en el DOM, así el primer render del dashboard
  // sale con datos reales.
  setupProgressDashboard();
  // Y con las vistas ya montadas: mide las tablas y vuelve a medirlas cuando
  // se repintan, se cambia de pestaña o se redimensiona la ventana.
  setupStickyHeaders();

  window.addEventListener("beforeunload", () => flush());
  window.addEventListener("pagehide", () => flush());
}

function showDegradedBanner() {
  const banner = document.createElement("div");
  banner.id = "ugr-degraded-banner";
  banner.style.cssText = "position:fixed;top:0;left:0;right:0;background:#ffc107;color:#000;padding:8px;text-align:center;z-index:9999;font-family:system-ui;";
  banner.innerHTML = "⚠ Modo degradado: IndexedDB no disponible. Los cambios no se guardarán. Usa Exportar para respaldar tus datos.";
  document.body.prepend(banner);
  window.__ugrDegraded = true;
}

async function startLegacyApp() {
  if (window.__ugrLegacy && typeof window.__ugrLegacy.init === "function") {
    await window.__ugrLegacy.init();
  }
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", bootstrap);
} else {
  bootstrap();
}
