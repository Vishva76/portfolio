import { motion } from 'motion/react'
import { FiArrowUpRight, FiDatabase, FiLayers, FiLayout, FiServer } from 'react-icons/fi'
import { about } from '../../data/content'
import DrawLine from '../ui/DrawLine'
import { SplitHeading, Words } from '../ui/SplitText'
import { ease, inView } from '../ui/variants'

const ICONS = [FiLayout, FiServer, FiDatabase, FiLayers]

/**
 * Big interactive rows. On hover (desktop) a pastel colour sweeps up behind the row,
 * the title slides, the icon pops and the arrow turns. On touch screens everything is simply visible.
 */
function Row({ item, index }) {
  const Icon = ICONS[index % ICONS.length]
  return (
    <motion.li
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={inView}
      transition={{ duration: 0.9, delay: index * 0.08, ease }}
      className="group relative"
    >
      <DrawLine className="bg-ink/80" delay={index * 0.08} />
      <div className="relative overflow-hidden">
        <span
          aria-hidden="true"
          className="absolute inset-0 origin-bottom scale-y-0 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-y-100"
          style={{ background: item.color }}
        />
        <div className="relative grid items-center gap-4 px-1 py-7 md:grid-cols-[5rem_1fr_1.1fr_4rem] md:gap-8 md:px-4 md:py-9">
          <span className="heading text-sm text-muted tabular-nums md:text-base">{String(index + 1).padStart(2, '0')}</span>

          <h3 className="heading flex items-center gap-4 text-4xl transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-3 md:text-6xl">
            <span
              aria-hidden="true"
              className="grid h-11 w-11 shrink-0 scale-100 place-items-center rounded-full text-ink transition-transform duration-500 md:h-14 md:w-14 md:scale-0 md:group-hover:scale-100"
              style={{ background: item.color }}
            >
              <Icon className="text-lg md:text-xl" />
            </span>
            {item.title}
          </h3>

          <div>
            <p className="text-ink-2 md:text-lg">{item.text}</p>
            <ul className="mt-3 flex flex-wrap gap-2" aria-label={`${item.title} tools`}>
              {item.tags.map((t) => (
                <li key={t} className="rounded-full border border-ink/15 bg-paper/60 px-3 py-1 text-xs font-semibold">
                  {t}
                </li>
              ))}
            </ul>
          </div>

          <span
            aria-hidden="true"
            className="hidden h-14 w-14 place-items-center justify-self-end rounded-full border border-ink/20 transition-all duration-500 group-hover:rotate-45 group-hover:border-ink group-hover:bg-ink group-hover:text-paper md:grid"
          >
            <FiArrowUpRight className="text-xl" />
          </span>
        </div>
      </div>
    </motion.li>
  )
}

export default function WhatIDo() {
  return (
    <section aria-labelledby="what-title" className="relative pt-20 pb-4 md:pt-28 md:pb-8">
      <div className="shell">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-6 md:mb-16">
          <SplitHeading id="what-title" className="heading text-5xl leading-[0.95] md:text-7xl">
            <Words>What I</Words>
            <Words className="text-coral">do.</Words>
          </SplitHeading>
          <motion.p
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={inView}
            transition={{ duration: 0.9, delay: 0.2, ease }}
            className="max-w-xs text-ink-2"
          >
            Four things I bring to every product I work on, from the first screen to the last query.
          </motion.p>
        </div>
        <ol>
          {about.highlights.map((h, i) => (
            <Row key={h.title} item={h} index={i} />
          ))}
        </ol>
        <DrawLine className="bg-ink/80" />
      </div>
    </section>
  )
}
