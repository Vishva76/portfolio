import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'motion/react'
import { projects, profile } from '../../data/content'
import { SplitHeading, Words } from '../ui/SplitText'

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

function Panel({ project, index, total }) {
  const { name, category, url, description, tags, accent } = project
  return (
    <article aria-labelledby={`project-${index}`} className="flex h-full w-screen shrink-0 items-center">
      <div className="shell grid items-center gap-8 lg:grid-cols-2 lg:gap-20">
        <div id={`project-slot-${index}`} aria-hidden="true" className="mx-auto aspect-[16/10] w-[min(84vw,36rem)]" />
        <div>
          <div className="flex items-center justify-between gap-6">
            <ProjectLogo project={project} />
            <span className="label tabular-nums">
              {String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
            </span>
          </div>
          <p className="label mt-6 md:mt-10" style={{ color: accent }}>
            {category}
          </p>
          <h3 id={`project-${index}`} className="heading mt-2 text-5xl leading-[0.9] md:text-8xl">
            {name}
          </h3>
          <p className="mt-4 max-w-lg leading-relaxed text-pretty text-ink-2 md:mt-6 md:text-lg">{description}</p>
          <ul className="mt-5 flex flex-wrap gap-2" aria-label={`${name} focus areas`}>
            {tags.map((t) => (
              <li key={t} className="rounded-full border border-ink/15 px-3 py-1 text-xs font-medium">
                {t}
              </li>
            ))}
          </ul>
          <div className="mt-6 flex flex-wrap items-center gap-x-8 gap-y-3 text-sm md:mt-8">
            {url && (
              <a
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-ink px-5 py-2.5 font-semibold text-paper transition-colors hover:bg-coral"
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

/** Chapter 5: vertical scroll drives a horizontal gallery; each panel carries a 3D logo tile (#project-slot-n). */
export default function Projects() {
  const ref = useRef(null)
  const n = projects.length
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  const x = useTransform(p, [0.04, 0.96], ['0vw', `-${(n - 1) * 100}vw`])
  const bar = useTransform(p, [0, 1], [0, 1])

  return (
    <section id="projects" aria-labelledby="projects-title" ref={ref} className="relative" style={{ height: `${n * 100 + 60}vh` }}>
      <div className="sticky top-0 h-svh overflow-hidden">
        <div className="shell absolute inset-x-0 top-20 z-10 flex items-end justify-between gap-6 md:top-24">
          <div>
            <p className="label flex items-center gap-3">
              <span className="text-coral">04</span>
              <span aria-hidden="true" className="h-px w-8 bg-ink/25" />
              Projects
            </p>
            <SplitHeading id="projects-title" className="heading mt-3 text-2xl md:text-4xl">
              <Words>Real products,</Words>
              <Words className="text-coral">real users.</Words>
            </SplitHeading>
          </div>
          <div className="hidden h-px w-48 bg-ink/15 md:block" aria-hidden="true">
            <motion.div style={{ scaleX: bar }} className="h-full origin-left bg-ink" />
          </div>
        </div>
        <motion.div style={{ x }} className="flex h-full pt-28 md:pt-20">
          {projects.map((project, i) => (
            <Panel key={project.name} project={project} index={i} total={n} />
          ))}
        </motion.div>
      </div>
    </section>
  )
}
