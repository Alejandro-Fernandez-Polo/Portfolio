/**
 * Vista del **panel de grupos** de `/ugr`: la elección de grupo de teoría y de
 * subgrupo de prácticas de cada materia seleccionada, con el profesor que la da.
 *
 * Extraída del monolito. La vista pinta y encola la elección; quién decide lo que
 * se guarda es el llamante (`onGroupChosen` = persistir y repintar todo), y el
 * subgrupo que «toca» por apellido lo resuelve el dominio (se le pasa ya
 * resuelto). El panel nace **colapsado** en el HTML: esta vista solo lo despliega
 * con su interruptor.
 *
 * `document` es inyectable (el del IIFE; simulado en tests).
 */
import { requireViewDeps } from "./deps.js";


/**
 * @param {Object} deps dependencias del monolito.
 * @param {Document} deps.document raíz DOM.
 * @param {() => Object} deps.getState estado corriente (selección y perfil).
 * @param {() => Array} deps.getSubjects catálogo activo.
 * @param {Object} deps.dayLabels nombre de cada día.
 * @param {(codigo: string, letra: string) => string} deps.getProfName nombre del profesor ('' si no hay).
 * @param {(codigo: string, letra: string) => ?} deps.getDificultad dificultad del grupo (o `null`).
 * @param {(d: ?) => string} deps.dificultadBadgeHtml insignia de dificultad.
 * @param {(nombre: string) => boolean} deps.hasFicha ¿el nombre tiene ficha que abrir?
 * @param {() => boolean} deps.isIgnoringDocents lee el modo «ignorar profesores».
 * @param {(texto: string) => string} deps.escape escapador de HTML.
 * @param {(apellido: string) => (number|null)} deps.getSubgrupoForApellido subgrupo que toca por apellido.
 * @param {() => void} deps.onGroupChosen lo que hace el monolito al elegir grupo (persistir y repintar).
 * @returns {{render: () => void, setup: () => void}} la vista.
 */
export function createGroupConfigView({
  document,
  getState,
  getSubjects,
  dayLabels,
  getProfName,
  getDificultad,
  dificultadBadgeHtml,
  hasFicha,
  isIgnoringDocents,
  escape,
  getSubgrupoForApellido,
  onGroupChosen,
}) {
  requireViewDeps("createGroupConfigView", { document, getState, getSubjects, dayLabels, getProfName, getDificultad, dificultadBadgeHtml, hasFicha, isIgnoringDocents, escape, getSubgrupoForApellido, onGroupChosen });

  const el = (id) => document.getElementById(id);

  /**
   * Nombre del día con respaldo: un catálogo importado puede traer un día
   * fuera de `dayLabels`, y pintarlo tal cual es mejor que romper el panel.
   */
  const diaLabel = (dia) => dayLabels[dia] || dia || "";

  /**
   * Materias que caben en el panel sin recortarlo. De dos en dos son tres
   * filas, y por debajo de ahí el calendario se queda a la vista.
   */
  const MAX_SIN_RECORTE = 6;

  /** Alto que se le deja a la ventana encima del panel, sin contarlo. */
  const AIRE_DE_VENTANA = 160;

  /** Materias del último pintado: al abrir el panel hay que volver a medir. */
  let materiasPintadas = 0;

  /**
   * Decide si el panel necesita recorte y, si lo necesita, con qué alto. No se
   * adivina: se mide la sexta tarjeta, de modo que las seis primeras materias
   * entran de un vistazo y el scroll empieza justo en la séptima. Nunca pasa
   * de lo que cabe en la pantalla, porque entonces no habría «vistazo».
   */
  function ajustarTope(content, materias) {
    content.classList.remove("is-long");
    content.style.maxHeight = "";
    if (materias <= MAX_SIN_RECORTE) return;

    const sexta = content.querySelectorAll(".group-config-item")[MAX_SIN_RECORTE - 1];
    if (!sexta) return;

    const caja = content.getBoundingClientRect();
    const altoSeis = sexta.getBoundingClientRect().bottom - caja.top + content.scrollTop + 2;
    const ventana = (typeof window !== "undefined" && window.innerHeight ? window.innerHeight : 900) - AIRE_DE_VENTANA;

    content.style.maxHeight = `${Math.max(240, Math.min(altoSeis, ventana))}px`;
    content.classList.add("is-long");
  }

  /** Etiqueta de dificultad en texto, para el desplegable. */
  function dificultadTexto(clave) {
    return clave ? dificultadBadgeHtml(clave).replace(/<[^>]*>/g, "") : "";
  }

  /** Franjas en una línea: «Lun 9:30 · Lun 10:30». */
  function franjasTexto(sesiones) {
    return (sesiones || []).map((s) => `${diaLabel(s.dia).substr(0, 3)} ${s.inicio}`).join(" · ");
  }

  /** Fila de un grupo en el mismo formato para el botón y para la lista. */
  function filaHtml({ letra, turno, sesiones, prof, diff }) {
    let html = `<span class="group-picker-radio" aria-hidden="true"></span>`;
    html += `<span class="group-label">${escape(letra)}${turno ? ` <span class="group-turno">${escape(turno)}</span>` : ""}</span>`;
    html += `<span class="group-schedule">`;
    (sesiones || []).forEach((s) => {
      html += `<span class="session">${escape(diaLabel(s.dia).substr(0, 3))} ${escape(s.inicio)}</span>`;
    });
    html += `</span>`;
    if (prof) {
      html += `<span class="group-picker-prof"><span class="prof-name">${escape(prof)}</span>${diff ? dificultadBadgeHtml(diff) : ""}</span>`;
    }
    return html;
  }

  /** El bloque de profesor de un grupo: nombre (o botón de ficha) e insignia. */
  function profesorHtml(nombre, codigo, modalidad, diff) {
    let html = '<div class="group-profesor">';
    if (hasFicha(nombre)) {
      html += `<button type="button" class="prof-name-btn" data-prof-name="${escape(nombre)}"`
        + ` data-prof-codigo="${escape(codigo)}" data-prof-modalidad="${escape(modalidad)}">${escape(nombre)}</button>`;
    } else {
      html += `<span class="prof-name">${escape(nombre)}</span>`;
    }
    if (diff) html += dificultadBadgeHtml(diff);
    html += "</div>";
    return html;
  }

  function render() {
    const state = getState();
    const panel = el("group-config");
    const content = el("group-config-content");
    const toggleBtn = el("toggle-group-config");
    const selectedCodes = Object.keys(state.selectedSubjects).filter((c) => state.selectedSubjects[c]);
    materiasPintadas = selectedCodes.length;

    if (selectedCodes.length === 0) {
      panel.style.display = "none";
      toggleBtn.style.display = "none";
      return;
    }

    toggleBtn.style.display = "inline-flex";
    let html = '<div class="group-config-grid">';
    // ¿Hay algún nombre de la guía sin valoración? Entonces se explica arriba
    // de dónde salen los nombres, porque si no parecen «inventados».
    let haySinValoracion = false;
    const ignoring = isIgnoringDocents();

    selectedCodes.forEach((codigo) => {
      const subject = getSubjects().find((s) => s.codigo === codigo);
      if (!subject) return;
      const choice = state.groupChoices[codigo];

      html += `<div class="group-config-item">`;
      html += `<h3>${escape(subject.codigo)}</h3>`;
      html += `<div class="group-config-columns">`;

      // Columna de teoría: un grupo por letra, con su profesor y su dificultad.
      html += `<div class="group-config-col">`;
      html += `<div class="group-config-col-label">Teoría</div>`;
      const grupoElegido = subject.grupos.find((x) => choice && x.letra === choice.teoria);
      const contenidoTeoria = grupoElegido
        ? filaHtml({
            letra: grupoElegido.letra,
            turno: grupoElegido.turno,
            sesiones: grupoElegido.teoria,
            prof: getProfName(codigo, grupoElegido.letra),
            diff: getDificultad(codigo, grupoElegido.letra),
          })
        : '<span class="group-picker-vacio">Elige grupo…</span>';
      html += `<div class="group-picker" data-type="teoria" data-codigo="${escape(codigo)}">`;
      html += `<button type="button" class="group-picker-btn" aria-expanded="false" aria-label="Grupo de teoría de ${escape(subject.codigo)}">`;
      html += `${contenidoTeoria}<span class="group-picker-caret" aria-hidden="true">▾</span></button>`;
      html += `<div class="group-list" hidden>`;
      subject.grupos.forEach((group) => {
        const isSelected = choice && choice.teoria === group.letra;
        const isPreferred = state.turnoPreferente !== "indiferente" && group.turno === state.turnoPreferente;

        html += `<div class="group-option ${isSelected ? "selected" : ""} ${isPreferred ? "preferred" : ""}" `;
        html += `data-codigo="${escape(codigo)}" data-letra="${escape(group.letra)}" data-type="teoria">`;
        html += `<input type="radio" name="teoria-${escape(codigo)}" id="grupo-teoria-${escape(codigo)}-${escape(group.letra)}" aria-label="Grupo ${escape(group.letra)}, ${escape(group.turno)}" ${isSelected ? "checked" : ""}>`;
        html += `<div class="group-info">`;
        const profName = getProfName(codigo, group.letra);

        html += `<div class="group-label">G${escape(group.letra)} <span class="group-turno">${escape(group.turno)}</span></div>`;
        html += `<div class="group-schedule">`;
        group.teoria.forEach((s) => {
          html += `<span class="session">${escape(diaLabel(s.dia).substr(0, 3))} ${escape(s.inicio)}</span>`;
        });
        if (group.teoria.length === 0) {
          html += `<span class="session session-empty">-</span>`;
        }
        html += `</div>`;
        // Con «Ignorar profesores» el bloque del profesor no se pinta: el modo
        // apaga también la parte informativa, no solo el peso en el coste.
        //
        // El bloque se queda corto a propósito: el nombre, que abre la ficha, y
        // la insignia de dificultad. La razón, las opiniones y los comentarios
        // viven en la ficha. El nombre solo es un botón cuando hay ficha que
        // abrir, es decir, cuando el catálogo activo trae perfil para esa terna.
        if (profName && !ignoring) {
          if (!hasFicha(profName)) haySinValoracion = true;
          html += profesorHtml(profName, codigo, "Teoría", getDificultad(codigo, group.letra));
        }
        html += `</div></div>`;
      });
      html += "</div></div></div>";

      // Columna de prácticas del grupo de teoría elegido.
      if (choice) {
        const selectedGroup = subject.grupos.find((g) => g.letra === choice.teoria);
        if (selectedGroup && selectedGroup.practicas && selectedGroup.practicas.subgrupos.length > 0) {
          html += `<div class="group-config-col">`;
          html += `<div class="group-config-col-label">Práctica</div>`;
          const subElegido = choice.practica;
          const contenidoPractica = subElegido
            ? filaHtml({
                letra: subElegido,
                sesiones: selectedGroup.practicas[subElegido],
                prof: getProfName(codigo, subElegido),
                diff: getDificultad(codigo, subElegido),
              })
            : '<span class="group-picker-vacio">Elige subgrupo…</span>';
          html += `<div class="group-picker" data-type="practica" data-codigo="${escape(codigo)}">`;
          html += `<button type="button" class="group-picker-btn" aria-expanded="false" aria-label="Subgrupo de prácticas de ${escape(subject.codigo)}">`;
          html += `${contenidoPractica}<span class="group-picker-caret" aria-hidden="true">▾</span></button>`;
          html += `<div class="group-list" hidden>`;
          selectedGroup.practicas.subgrupos.forEach((sub) => {
            const isCurrentPractica = choice.practica === sub;
            const sessions = selectedGroup.practicas[sub] || [];
            const subgrupoNum = parseInt(sub.replace(/[A-Z]/g, ""));
            const apellidoNum = getSubgrupoForApellido(state.apellido);
            const isAutoSelected = apellidoNum && subgrupoNum === apellidoNum;

            html += `<div class="group-option ${isCurrentPractica ? "selected" : ""} ${isAutoSelected ? "preferred-practica" : ""}" `;
            html += `data-codigo="${escape(codigo)}" data-sub="${escape(sub)}" data-type="practica">`;
            html += `<input type="radio" name="practica-${escape(codigo)}" id="grupo-practica-${escape(codigo)}-${escape(sub)}" aria-label="Subgrupo ${escape(sub)}" ${isCurrentPractica ? "checked" : ""}>`;
            html += `<div class="group-info">`;
            html += `<div class="group-label">${escape(sub)} ${isAutoSelected ? '<span class="group-auto">auto</span>' : ""}</div>`;
            html += `<div class="group-schedule">`;
            sessions.forEach((s) => {
              html += `<span class="session practice">${escape(diaLabel(s.dia).substr(0, 3))} ${escape(s.inicio)}</span>`;
            });
            if (sessions.length === 0) {
              html += `<span class="session practice session-empty">-</span>`;
            }
            html += `</div>`;
            // La columna de prácticas dice también quién la da: la dificultad es
            // por modalidad, así que la de prácticas no tiene por qué coincidir
            // con la de teoría del mismo grupo.
            const profPracticas = getProfName(codigo, sub);
            if (profPracticas && !ignoring) {
              if (!hasFicha(profPracticas)) haySinValoracion = true;
              html += profesorHtml(profPracticas, codigo, "Prácticas", getDificultad(codigo, sub));
            }
            html += `</div></div>`;
          });
          html += "</div></div></div>";
        }
      }

      html += `</div></div>`;
    });

    html += "</div>";
    content.innerHTML = (haySinValoracion
      ? '<p class="group-config-hint">Los nombres de los profesores son los de las <strong>guías oficiales</strong> de la ETSIIT. Los que aparecen <strong>sin insignia</strong> todavía no tienen valoración: no están inventados.</p>'
      : "") + html;

    // Hasta seis materias el panel se enseña entero; con siete o más se le pone
    // techo y se recorre por dentro, que si no empuja el calendario.
    ajustarTope(content, selectedCodes.length);
    // El repintado vuelve a esconder todas las listas, así que el recorte
    // apagado para un desplegable abierto tampoco tiene por qué quedarse.
    content.classList.remove("is-dropdown-open");

    // La elección se encola aquí; persistir y repintar es del llamante. Elegir
    // teoría reinicia el subgrupo de prácticas al primero de ese grupo.
    // Desplegable propio: el botón abre y cierra su lista; elegir una fila
    // reutiliza su clic de siempre y el repintado lo deja cerrado.
    content.querySelectorAll(".group-picker-btn").forEach((btn) => {
      btn.addEventListener("click", (event) => {
        event.stopPropagation();
        const caja = btn.closest(".group-picker");
        const lista = caja.querySelector(".group-list");
        const abierta = !lista.hidden;
        content.querySelectorAll(".group-list").forEach((l) => { l.hidden = true; });
        content.querySelectorAll(".group-picker-btn").forEach((b) => b.setAttribute("aria-expanded", "false"));
        lista.hidden = abierta;
        btn.setAttribute("aria-expanded", abierta ? "false" : "true");
        // El panel recorta por dentro para no estirar la página, y ese recorte
        // se come el globo: mientras hay uno abierto, el recorte se apaga.
        content.classList.toggle("is-dropdown-open", !lista.hidden);
      });
    });

    // La elección se encola aquí; persistir y repintar es del llamante. Elegir
    // teoría reinicia el subgrupo de prácticas al primero de ese grupo.
    const aplicarOpcion = (opt) => {
      const codigo = opt.dataset.codigo;
      if (opt.dataset.type === "teoria") {
        state.groupChoices[codigo].teoria = opt.dataset.letra;
        const subject = getSubjects().find((s) => s.codigo === codigo);
        const group = subject.grupos.find((g) => g.letra === opt.dataset.letra);
        if (group && group.practicas && group.practicas.subgrupos.length > 0) {
          state.groupChoices[codigo].practica = group.practicas.subgrupos[0];
        } else {
          state.groupChoices[codigo].practica = null;
        }
      } else {
        state.groupChoices[codigo].practica = opt.dataset.sub;
      }
      onGroupChosen();
    };

    content.querySelectorAll(".group-option").forEach((opt) => {
      opt.addEventListener("click", (event) => {
        // El clic en el propio radio lo resuelve `change` (ratón y teclado).
        if (event.target && event.target.type === "radio") return;
        aplicarOpcion(opt);
      });
    });

    // Teclado: el radio es nativo y enfocable; al cambiarlo con flechas o
    // Espacio, `change` aplica la misma elección que el clic.
    content.addEventListener("change", (event) => {
      const radio = event.target;
      if (!radio || radio.type !== "radio") return;
      const opt = radio.closest(".group-option");
      if (opt) aplicarOpcion(opt);
    });
  }

  /** El interruptor: el panel nace colapsado y se abre y cierra desde aquí. */
  function setup() {
    const btn = el("toggle-group-config");
    if (!btn) return;
    btn.addEventListener("click", () => {
      const panel = el("group-config");
      const isOpen = panel.style.display !== "none";
      panel.style.display = isOpen ? "none" : "block";
      btn.classList.toggle("open", !isOpen);
      btn.querySelector(".toggle-icon").innerHTML = isOpen ? "&#9660;" : "&#9650;";
      // El panel nace cerrado: al pintarlo no había nada que medir, así que el
      // alto del recorte se calcula ahora, que ya tiene layout.
      if (!isOpen) ajustarTope(el("group-config-content"), materiasPintadas);
    });

    // Al cambiar el ancho, las tarjetas se reparten de otra forma y la sexta
    // puede medir otra cosa: el techo se vuelve a medir.
    if (typeof window !== "undefined" && window.addEventListener) {
      window.addEventListener("resize", () => {
        const content = el("group-config-content");
        if (content && materiasPintadas > MAX_SIN_RECORTE) ajustarTope(content, materiasPintadas);
      });
    }
  }

  return { render, setup };
}
