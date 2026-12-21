import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'motion/react'
import { FiArrowUpRight, FiLock } from 'react-icons/fi'
import { projects, profile } from '../../data/content'
import SectionLabel from '../ui/SectionLabel'
import Reveal from '../ui/Reveal'
import { SplitHeading, Words } from '../ui/SplitText'

function ProjectLogo({ project }) {
  const { logo, name, accent } = project
  if (logo?.kind === 'wordmark') {
    return <img src={logo.src} alt={`${name} logo`} width={logo.width} height={logo.height} loading="lazy" decoding="async" className="h-9 w-auto max-w-[70%] md:h-11" />
  }
  if (logo?.kind === 'icon') {
    return (
      <span className="flex items-center gap-3" role="img" aria-label={`${name} logo`}>
        <img src={logo.src} alt="" width={logo.width} height={logo.height} loading="lazy" decoding="async" className="h-11 w-11 md:h-12 md:w-12" />
        <span className="heading text-3xl">{name.replace(/\s+/g, '')}</span>
      </span>
    )
  }
  // No public logo yet: typographic mark
  return (
    <span className="heading text-4xl" style={{ color: accent }} role="img" aria-label={`${name} logo`}>
      {name}
    </span>
  )
}

/** Card that tilts toward the pointer in 3D; the logo floats a little above the surface. */
function ProjectCard({ project, index }) {
  const { name, category, url, description, tags, accent } = project
  const reduce = useReducedMotion()
  const px = useMotionValue(0)
  const py = useMotionValue(0)
  const rx = useSpring(useTransform(py, [-0.5, 0.5], [7, -7]), { stiffness: 200, damping: 20 })
  const ry = useSpring(useTransform(px, [-0.5, 0.5], [-9, 9]), { stiffness: 200, damping: 20 })

  const onMove = (e) => {
    if (reduce || e.pointerType !== 'mouse') return
    const r = e.currentTarget.getBoundingClientRect()
    px.set((e.clientX - r.left) / r.width - 0.5)
    py.set((e.clientY - r.top) / r.height - 0.5)
  }
  const onLeave = () => {
    px.set(0)
    py.set(0)
  }

  return (
    <Reveal variant="flip" delay={0.1 * (index % 2)} className="[perspective:1200px]">
      <motion.article
        aria-labelledby={`project-${index}`}
        onPointerMove={onMove}
        onPointerLeave={onLeave}
        style={{ rotateX: rx, rotateY: ry, transformStyle: 'preserve-3d' }}
        className="group flex h-full flex-col rounded-3xl border border-line bg-paper transition-shadow duration-500 hover:shadow-[0_30px_60px_-30px_rgb(25_22_20/0.45)]"
      >
        {/* Logo stage, tinted with the brand colour */}
        <div
          className="relative grid h-44 place-items-center rounded-t-3xl md:h-52"
          style={{
            background: `radial-gradient(120% 90% at 50% 0%, ${accent}26, ${accent}0a 70%)`,
            transformStyle: 'preserve-3d',
          }}
        >
          <span className="absolute top-5 left-6 text-xs font-bold tabular-nums" style={{ color: accent }}>
            {String(index + 1).padStart(2, '0')}
          </span>
          <div className="transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] [transform:translateZ(40px)] group-hover:scale-110">
            <ProjectLogo project={project} />
          </div>
        </div>

        <div className="flex flex-1 flex-col p-6 md:p-8">
          <p className="label" style={{ color: accent }}>
            {category}
          </p>
          <h3 id={`project-${index}`} className="heading mt-2 text-3xl md:text-4xl">
            {name}
          </h3>
          <p className="mt-3 leading-relaxed text-pretty text-ink-2">{description}</p>
          <ul className="mt-5 flex flex-wrap gap-2" aria-label={`${name} focus areas`}>
            {tags.map((t) => (
              <li key={t} className="rounded-full border border-ink/10 px-3 py-1 text-xs font-medium">
                {t}
              </li>
            ))}
          </ul>

          <div className="mt-auto pt-7">
            {url ? (
              <a
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className="group/v inline-flex items-center gap-3 text-sm font-semibold"
              >
                <span
                  className="grid h-10 w-10 place-items-center rounded-full text-paper transition-transform duration-500 group-hover/v:rotate-45"
                  style={{ background: accent }}
                >
                  <FiArrowUpRight aria-hidden="true" />
                </span>
                <span className="relative">
                  {new URL(url).hostname.replace(/^www\./, '')}
                  <span
                    aria-hidden="true"
                    className="absolute -bottom-0.5 left-0 h-px w-full origin-right bg-current transition-transform duration-500 group-hover/v:origin-left group-hover/v:scale-x-0"
                  />
                </span>
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            ) : (
              <span className="inline-flex items-center gap-3 text-sm text-muted">
                <span className="grid h-10 w-10 place-items-center rounded-full border border-ink/15">
                  <FiLock aria-hidden="true" />
                </span>
                No public link
              </span>
            )}
          </div>
        </div>
      </motion.article>
    </Reveal>
  )
}

/** Chapter 4: the products she has contributed to, as tilting cards. */
export default function Projects() {
  return (
    <section id="projects" aria-labelledby="projects-title" className="relative py-20 md:py-24">
      <div className="shell">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <SectionLabel index={4}>Projects</SectionLabel>
            <SplitHeading id="projects-title" className="heading text-5xl leading-[0.95] md:text-7xl">
              <Words>Real products,</Words>
              <Words className="text-coral">real users.</Words>
            </SplitHeading>
          </div>
          <Reveal as="p" variant="right" className="max-w-xs leading-relaxed text-ink-2">
            Products I have contributed to as part of the {profile.company} team.
          </Reveal>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {projects.map((project, i) => (
            <ProjectCard key={project.name} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
