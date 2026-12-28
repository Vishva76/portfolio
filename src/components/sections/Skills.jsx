import { motion } from 'motion/react'
import { skillGroups } from '../../data/content'
import SectionLabel from '../ui/SectionLabel'
import Reveal from '../ui/Reveal'
import { SplitHeading, Words } from '../ui/SplitText'
import { inView, pop, stagger } from '../ui/variants'

// Soft tint that follows the cursor on each card
const TINTS = ['--color-lilac', '--color-peach', '--color-mint', '--color-sky', '--color-butter', '--color-peach']

/** Tells the card where the cursor is (see the `glow` utility). */
const trackCursor = (e) => {
  const r = e.currentTarget.getBoundingClientRect()
  e.currentTarget.style.setProperty('--x', `${e.clientX - r.left}px`)
  e.currentTarget.style.setProperty('--y', `${e.clientY - r.top}px`)
}

/** Chapter 3: one compact card per area. */
export default function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-title" className="relative pt-18 md:pt-24">
      <div className="shell">
        <SectionLabel index={3}>Tech</SectionLabel>
        <div className="mb-8 flex flex-wrap items-end justify-between gap-6 md:mb-12">
          <SplitHeading id="skills-title" className="heading text-5xl leading-[0.95] md:text-7xl">
            <Words>Tools I</Words>
            <Words className="text-coral">work with.</Words>
          </SplitHeading>
          <Reveal as="p" delay={0.2} className="max-w-xs text-ink-2">
            What I use to take a product from the interface down to the database.
          </Reveal>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group, i) => (
            <Reveal
              key={group.title}
              as="article"
              delay={0.08 * (i % 3)}
              onPointerMove={trackCursor}
              style={{ '--tint': `var(${TINTS[i % TINTS.length]})` }}
              className="glow relative flex flex-col rounded-2xl border border-line bg-paper/85 p-6 backdrop-blur-sm transition-[translate,box-shadow,border-color] duration-300 ease-out hover:-translate-y-1 hover:border-ink/25 hover:shadow-[0_18px_36px_-20px_rgb(25_22_20/0.35)]"
            >
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="heading text-2xl">{group.title}</h3>
                <span className="text-xs font-bold text-coral-ink tabular-nums">{String(i + 1).padStart(2, '0')}</span>
              </div>
              <p className="mt-1.5 text-sm leading-relaxed text-pretty text-muted">{group.blurb}</p>
              <motion.ul
                initial="hidden"
                whileInView="show"
                viewport={inView}
                variants={stagger(0.05, 0.25)}
                className="mt-5 flex flex-wrap gap-2"
                aria-label={`${group.title} skills`}
              >
                {group.skills.map(({ name, icon: Icon, color }) => (
                  <motion.li
                    key={name}
                    variants={pop}
                    className="flex items-center gap-2 rounded-full border border-ink/10 bg-paper px-3 py-1.5 text-sm font-semibold"
                  >
                    <Icon aria-hidden="true" style={{ color: color === '#ffffff' ? '#191614' : color }} className="shrink-0 text-base" />
                    {name}
                  </motion.li>
                ))}
              </motion.ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
