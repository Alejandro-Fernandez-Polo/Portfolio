import { useEffect, useRef, useState } from "react"
import { useTranslation } from "react-i18next"
import { projects } from "../constants/projects.js"
import { useReveal } from "../hooks/useReveal.js"
import "./css/Projects.css"

/** Formatea el índice de proyecto como etiqueta estable `P.0n`. */
const pad = (n) => String(n).padStart(2, "0")
const positionById = new Map(projects.map((project, index) => [project.id, index]))
const featuredProject = projects.find((project) => project.featured)
const carouselProjects = projects.filter((project) => !project.featured)
const expandedQuery = "(max-width: 900px)"
// Dos copias: la posición `i` y `i + carouselProjects.length` son idénticas, así el
// salto sin transición al final del recorrido no se ve y el bucle queda infinito.
const trackItems = carouselProjects.concat(carouselProjects)
const loopLength = carouselProjects.length

/**
 * Renderiza un proyecto; el id del array también identifica sus traducciones.
 * @param {object} props Datos de tarjeta y consulta de idioma.
 * @param {(key: string) => string} props.t Consulta de traducciones del namespace `projects`.
 * @param {{ id: string, img: string, technology: string, link: string, live?: boolean }} props.project Datos del proyecto.
 * @param {boolean} [props.featured=false] Indica si es la tarjeta destacada fija.
 * @returns {import("react").JSX.Element} Tarjeta enlazada al proyecto.
 */
function ProjectCard({ t, project, featured = false }) {
  return (
    <article className={`proj${featured ? " proj-featured" : ""}`}>
      <a className="proj-media" href={project.link} target="_blank" rel="noreferrer">
        <span className="proj-idx mono">P.{pad(positionById.get(project.id) + 1)}</span>
        <img src={project.img} alt={t(`${project.id}.name`)} loading="lazy" />
      </a>
      <div className="proj-meta">
        {featured && <p className="proj-kicker mono">{t("featured")}</p>}
        <h3>{t(`${project.id}.name`)}</h3>
        <p className="proj-desc">{t(`${project.id}.description`)}</p>
        <p className="proj-tech mono">
          <span>{t("made")}</span>
          {project.technology}
        </p>
        <a className="proj-link mono" href={project.link} target="_blank" rel="noreferrer">
          {t(project.live ? "livedemo" : "viewcode")}&nbsp;↗
        </a>
      </div>
    </article>
  )
}

/**
 * Muestra una lista desplegada en pantallas compactas y un carrusel en escritorio.
 * @returns {import("react").JSX.Element} Sección de proyectos.
 */
export default function Projects() {
  const { t } = useTranslation("projects")
  const [isExpanded, setIsExpanded] = useState(() => window.matchMedia(expandedQuery).matches)
  const sectionRef = useRef(null)
  const carouselRef = useRef(null)
  const viewportRef = useRef(null)
  const trackRef = useRef(null)
  const goRef = useRef(() => {})
  useReveal(sectionRef)

  useEffect(() => {
    const media = window.matchMedia(expandedQuery)
    const update = () => setIsExpanded(media.matches)
    media.addEventListener("change", update)
    return () => media.removeEventListener("change", update)
  }, [])

  useEffect(() => {
    if (isExpanded) return

    const track = trackRef.current
    const viewport = viewportRef.current
    const carousel = carouselRef.current
    if (!track || !viewport || !carousel) return

    const cycle = loopLength
    let index = 0
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches

    const step = () =>
      track.children[0].getBoundingClientRect().width +
      (parseFloat(getComputedStyle(track).gap) || 0)

    const place = (animated) => {
      track.style.transition = animated ? "" : "none"
      track.style.transform = `translateX(${-index * step()}px)`
      if (!animated) void track.offsetWidth // Separar el salto silencioso del siguiente movimiento animado.
    }

    const go = (direction) => {
      if (direction < 0 && index === 0) {
        index = cycle
        place(false) // salto silencioso a la copia de la posición 0
      }
      index += direction
      if (index > cycle) {
        index -= cycle
        place(false)
      }
      place(true)
    }
    goRef.current = go

    const onTransitionEnd = () => {
      if (index === cycle) {
        index = 0
        place(false) // la posición `cycle` se ve igual que la 0
      }
    }
    const onResize = () => {
      index = 0
      place(false)
    }

    let autoplayId = null
    const pause = () => {
      if (autoplayId) {
        clearInterval(autoplayId)
        autoplayId = null
      }
    }
    const resume = () => {
      if (!autoplayId && !reduceMotion) autoplayId = setInterval(() => go(1), 2200)
    }
    const onVisibility = () => (document.hidden ? pause() : resume())

    track.addEventListener("transitionend", onTransitionEnd)
    window.addEventListener("resize", onResize)
    carousel.addEventListener("mouseenter", pause)
    carousel.addEventListener("mouseleave", resume)
    carousel.addEventListener("focusin", pause)
    carousel.addEventListener("focusout", resume)
    document.addEventListener("visibilitychange", onVisibility)

    // El arrastre usa pointer events para funcionar tanto con dedo como con ratón.
    // No se captura el puntero hasta que el gesto supera un umbral: capturarlo en
    // `pointerdown` redirige el clic al viewport y las tarjetas dejan de enlazar.
    let pointerId = null
    let startX = 0
    let dx = 0
    let dragging = false
    const onPointerDown = (event) => {
      if (event.pointerType === "mouse" && event.button !== 0) return
      pointerId = event.pointerId
      startX = event.clientX
      dx = 0
      dragging = false
      track.style.transition = "none"
    }
    const onPointerMove = (event) => {
      if (event.pointerId !== pointerId) return
      dx = event.clientX - startX
      if (!dragging && Math.abs(dx) > 6) {
        dragging = true
        viewport.setPointerCapture?.(event.pointerId)
      }
      if (!dragging) return
      track.style.transform = `translateX(${-index * step() + dx}px)`
    }
    const onPointerUp = (event) => {
      if (event.pointerId !== pointerId) return
      pointerId = null
      track.style.transition = ""
      if (!dragging) return
      dragging = false
      if (dx < -40) go(1)
      else if (dx > 40) go(-1)
      else place(true)
    }
    viewport.addEventListener("pointerdown", onPointerDown)
    viewport.addEventListener("pointermove", onPointerMove)
    viewport.addEventListener("pointerup", onPointerUp)
    viewport.addEventListener("pointercancel", onPointerUp)

    place(false)
    resume()

    return () => {
      pause()
      track.removeEventListener("transitionend", onTransitionEnd)
      window.removeEventListener("resize", onResize)
      carousel.removeEventListener("mouseenter", pause)
      carousel.removeEventListener("mouseleave", resume)
      carousel.removeEventListener("focusin", pause)
      carousel.removeEventListener("focusout", resume)
      document.removeEventListener("visibilitychange", onVisibility)
      viewport.removeEventListener("pointerdown", onPointerDown)
      viewport.removeEventListener("pointermove", onPointerMove)
      viewport.removeEventListener("pointerup", onPointerUp)
      viewport.removeEventListener("pointercancel", onPointerUp)
    }
  }, [isExpanded])

  return (
    <section className="section section-projects" id="projects" ref={sectionRef}>
      <div className="container">
        <header className="sec-head reveal">
          <span className="sec-num mono">{t("sec")}</span>
          <h2 className="sec-title">{t("title")}</h2>
          <p className="sec-intro">{t("intro")}</p>
        </header>

        <ProjectCard t={t} project={featuredProject} featured />

        {/* La lista queda desplegada justo donde desaparecen los controles del carrusel. */}
        {isExpanded ? (
          <div className="proj-grid">
            {carouselProjects.map((project) => (
              <ProjectCard key={project.id} t={t} project={project} />
            ))}
          </div>
        ) : (
          <div className="proj-carousel reveal" ref={carouselRef}>
            <button
              className="proj-btn prev mono"
              type="button"
              aria-label={t("prev")}
              onClick={() => goRef.current(-1)}
            >
              ←
            </button>
            <div className="proj-viewport" ref={viewportRef}>
              <div className="proj-track" ref={trackRef}>
                {trackItems.map((project, index) => (
                  <ProjectCard key={`${project.id}-${index}`} t={t} project={project} />
                ))}
              </div>
            </div>
            <button
              className="proj-btn next mono"
              type="button"
              aria-label={t("next")}
              onClick={() => goRef.current(1)}
            >
              →
            </button>
          </div>
        )}
      </div>
    </section>
  )
}
