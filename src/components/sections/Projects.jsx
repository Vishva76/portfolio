import { useEffect, useRef, useState } from 'react'
import { motion, useScroll, useTransform } from 'motion/react'
import { projects, profile } from '../../data/content'
import { SplitHeading, Words } from '../ui/SplitText'

/** Part of the scroll distance the gallery spends moving (the rest is a short pause at each end). */
const TRAVEL = [0.04, 0.96]

/** Is the screen tall enough to show a whole project at once? */
const fitsGallery = () => window.innerHeight >= (window.innerWidth >= 1024 ? 560 : 660)

/**
 * The pinned gallery needs room; on short screens the projects are stacked instead so nothing is cut off.
 * On touch devices only width changes count, otherwise the collapsing address bar would switch layouts mid-scroll.
 */
function useGallery() {
  const [gallery, setGallery] = useState(fitsGallery)
  useEffect(() => {
    let width = window.innerWidth
    const onResize = () => {
      if (window.innerWidth === width && !window.matchMedia('(pointer: fine)').matches) return
      width = window.innerWidth
      setGallery(fitsGallery())
    }
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])
  return gallery
}

/** Accent darkened enough to be readable as small text. */
const accentText = (accent) => `color-mix(in srgb, ${accent} 62%, #191614)`

function ProjectLogo({ project }) {
  const { logo, name, accent } = project
  if (logo?.kind === 'wordmark') {
    return <img src={logo.src} alt={`${name} logo`} width={logo.width} height={logo.height} loading="lazy" decoding="async" className="h-7 w-auto md:h-9" />
  }
  if (logo?.kind === 'icon') {
    return (
      <span className="flex items-center gap-3" role="img" aria-label={`${name} logo`}>
        <img src={logo.src} alt="" width={logo.width} height={logo.height} loading="lazy" decoding="async" className="h-9 w-9 md:h-10 md:w-10" />
        <span className="heading text-2xl">{name.replace(/\s+/g, '')}</span>
      </span>
    )
  }
  // No public logo yet: typographic mark
  return (
    <span className="heading text-3xl" style={{ color: accent }} role="img" aria-label={`${name} logo`}>
      {name}
    </span>
  )
}

function Panel({ project, index, total, gallery, onFocus }) {
  const { name, category, url, description, tags, accent } = project
  const count = `${String(index + 1).padStart(2, '0')} / ${String(total).padStart(2, '0')}`
  return (
    <article
      aria-labelledby={`project-${index}`}
      onFocus={onFocus}
      className={gallery ? 'flex h-full w-screen shrink-0 items-center' : 'pt-10 first:pt-6'}
    >
      <div className="shell grid items-center gap-4 md:gap-8 lg:grid-cols-2 lg:gap-20">
        {/* The 3D tile is placed over this box; without WebGL the flat card inside it shows instead */}
        <div
          id={`project-slot-${index}`}
          aria-hidden="true"
          className={`mx-auto aspect-[16/10] ${gallery ? 'w-[min(84vw,36rem,calc((100svh-490px)*1.6))] md:w-[min(84vw,36rem)]' : 'w-[min(84vw,30rem)]'}`}
        >
          <div
            className="hidden h-full place-items-center rounded-2xl border border-line [.no-webgl_&]:grid"
            style={{ background: `radial-gradient(circle at 90% 5%, ${accent}2e, ${accent}00 90%), #fdfcfa` }}
          >
            <ProjectLogo project={project} />
          </div>
        </div>
        <div>
          <div className="hidden items-center justify-between gap-6 md:flex">
            <ProjectLogo project={project} />
            <span className="label tabular-nums">{count}</span>
          </div>
          <div className="flex items-baseline justify-between gap-4 md:mt-10 short:md:mt-6">
            <p className="label" style={{ color: accentText(accent) }}>
              {category}
            </p>
            <span className="label shrink-0 tabular-nums md:hidden">{count}</span>
          </div>
          <h3 id={`project-${index}`} className="heading mt-1 text-4xl leading-none md:mt-2 md:text-8xl md:leading-[0.9] short:md:text-7xl">
            {name}
          </h3>
          <p className="mt-3 max-w-lg text-[15px] leading-6 text-pretty text-ink-2 md:mt-6 md:text-lg md:leading-relaxed short:md:mt-4">
            {description}
          </p>
          <ul className="mt-3.5 flex flex-wrap gap-1.5 md:mt-5 md:gap-2" aria-label={`${name} focus areas`}>
            {tags.map((t) => (
              <li key={t} className="rounded-full border border-ink/15 px-2.5 py-1 text-xs font-medium md:px-3">
                {t}
              </li>
            ))}
          </ul>
          <div className="mt-4 flex flex-wrap items-center gap-x-8 gap-y-2.5 text-sm md:mt-8 short:md:mt-6">
            {url && (
              <a
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-ink px-5 py-2.5 font-semibold text-paper transition-colors hover:bg-coral-ink"
              >
                Visit live site ↗<span className="sr-only"> (opens in a new tab)</span>
              </a>
            )}
            <span className="text-muted">Contributed as part of the {profile.company} team</span>
          </div>
        </div>
      </div>
    </article>
  )
}

/**
 * Chapter 5: vertical scroll drives a horizontal gallery; each panel carries a 3D logo tile (#project-slot-n).
 * On short screens the same panels are simply stacked.
 */
export default function Projects() {
  const ref = useRef(null)
  const gallery = useGallery()
  const n = projects.length
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  const x = useTransform(p, TRAVEL, ['0vw', `-${(n - 1) * 100}vw`])

  // Tabbing to a link in an off-screen panel scrolls the page until that panel is showing
  const showPanel = (i) => (e) => {
    if (!gallery || !e.target.matches(':focus-visible')) return
    const el = ref.current
    const at = TRAVEL[0] + (i / (n - 1)) * (TRAVEL[1] - TRAVEL[0])
    window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY + (el.offsetHeight - window.innerHeight) * at })
  }

  return (
    <section
      id="projects"
      aria-labelledby="projects-title"
      ref={ref}
      // the negative margin takes back the empty space under the last panel of the full-height stage
      className={`relative ${gallery ? 'mb-[min(0px,calc((600px-100svh)/2))] md:-mb-12 lg:mb-[min(0px,calc((510px-100svh)/2))]' : ''}`}
      style={gallery ? { height: `${n * 100 + 60}vh` } : undefined}
    >
      <div className={gallery ? 'sticky top-0 h-svh overflow-clip' : 'pt-18'}>
        <div className={`shell flex items-end justify-between gap-6 ${gallery ? 'absolute inset-x-0 top-18 z-10 md:top-24 short:md:top-20' : ''}`}>
          <div>
            <p className="label flex items-center gap-3">
              <span className="text-coral-ink">04</span>
              <span aria-hidden="true" className="h-px w-8 bg-ink/25" />
              Projects
            </p>
            <SplitHeading id="projects-title" className="heading mt-2 text-2xl md:mt-3 md:text-4xl short:md:text-3xl">
              <Words>Real products,</Words>
              <Words className="text-coral">real users.</Words>
            </SplitHeading>
          </div>
          {gallery && (
            <div className="hidden h-px w-48 bg-ink/15 md:block" aria-hidden="true">
              <motion.div style={{ scaleX: p }} className="h-full origin-left bg-ink" />
            </div>
          )}
        </div>
        <motion.div
          key={gallery ? 'gallery' : 'stack'}
          style={gallery ? { x } : undefined}
          className={gallery ? 'flex h-full pt-32 md:pt-36 lg:pt-20 short:md:pt-36' : ''}
        >
          {projects.map((project, i) => (
            <Panel key={project.name} project={project} index={i} total={n} gallery={gallery} onFocus={showPanel(i)} />
          ))}
        </motion.div>
      </div>
    </section>
  )
}
