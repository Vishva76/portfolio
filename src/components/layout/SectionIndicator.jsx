import { AnimatePresence, motion } from 'motion/react'
import { SECTION_IDS, useCurrentSection } from '../../lib/journey'
import { navLinks } from '../../data/content'

const NAMES = ['Intro', ...navLinks.map((l) => l.label)]

/** Fixed "03 / 07 Skills" marker on the right edge: where you are on the journey. */
export default function SectionIndicator() {
  const n = useCurrentSection()
  if (n === SECTION_IDS.length - 1) return null // keep the contact form clear
  return (
    <div aria-hidden="true" className="pointer-events-none fixed right-6 bottom-6 z-40 hidden items-end gap-4 lg:flex">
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
        <p className="label tabular-nums">
          {String(n + 1).padStart(2, '0')} / {String(SECTION_IDS.length).padStart(2, '0')}
        </p>
      </div>
      <div className="flex flex-col gap-1.5 pb-1">
        {SECTION_IDS.map((id, i) => (
          <span key={id} className={`block w-px transition-all duration-500 ${i === n ? 'h-6 bg-ink' : 'h-2 bg-ink/25'}`} />
        ))}
      </div>
    </div>
  )
}
