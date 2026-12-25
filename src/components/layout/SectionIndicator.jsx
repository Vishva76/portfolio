import { AnimatePresence, motion } from 'motion/react'
import { SECTION_IDS, useCurrentSection } from '../../lib/journey'
import { navLinks } from '../../data/content'

const NAMES = ['Intro', ...navLinks.map((l) => l.label)]

/** Fixed "Tech 03 / 05" marker on the right edge. Numbers match the section labels, so the intro has none. Wide screens only: it would sit on top of the content otherwise. */
export default function SectionIndicator() {
  const n = useCurrentSection()
  if (n === SECTION_IDS.length - 1) return null // keep the contact form clear
  return (
    <div aria-hidden="true" className="pointer-events-none fixed right-6 bottom-6 z-40 hidden items-end gap-4 2xl:flex">
      <div className="text-right">
        <AnimatePresence mode="wait">
          <motion.p
            key={n}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3 }}
            className="heading text-2xl"
          >
            {NAMES[n]}
          </motion.p>
        </AnimatePresence>
        {n > 0 && (
          <p className="label tabular-nums">
            {String(n).padStart(2, '0')} / {String(navLinks.length).padStart(2, '0')}
          </p>
        )}
      </div>
      <div className="flex flex-col gap-1.5 pb-1">
        {SECTION_IDS.map((id, i) => (
          <span key={id} className={`block w-px transition-all duration-500 ${i === n ? 'h-6 bg-ink' : 'h-2 bg-ink/25'}`} />
        ))}
      </div>
    </div>
  )
}
