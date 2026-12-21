import { motion } from 'motion/react'
import { FiArrowUp, FiArrowUpRight } from 'react-icons/fi'
import { navLinks, profile, socials } from '../../data/content'
import { ease } from '../ui/variants'

const YEAR = new Date().getFullYear()
const LETTERS = 'vishva'.split('')

export default function Footer() {
  return (
    <footer className="relative z-10 overflow-hidden rounded-t-[2rem] bg-ink text-paper md:rounded-t-[3rem]">
      <div className="shell pt-16 md:pt-20">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <p className="label !text-paper/50">Get in touch</p>
            <a
              href={`mailto:${profile.email}`}
              className="group mt-4 inline-flex items-center gap-3 font-display text-lg font-bold tracking-tight sm:text-2xl md:text-3xl"
            >
              {profile.email}
              <FiArrowUpRight
                aria-hidden="true"
                className="shrink-0 text-coral transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </a>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-paper/60">
              {profile.titles.join(' · ')}, currently at {profile.company}.
            </p>
          </div>

          <nav aria-label="Footer">
            <p className="label !text-paper/50">Explore</p>
            <ul className="mt-4 space-y-2.5">
              {navLinks.map((l) => (
                <li key={l.id}>
                  <a href={`#${l.id}`} className="text-paper/80 transition-colors hover:text-coral">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="label !text-paper/50">Elsewhere</p>
            <ul className="mt-4 space-y-2.5">
              {socials
                .filter((s) => s.href.startsWith('http'))
                .map((s) => (
                  <li key={s.label}>
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-1.5 text-paper/80 transition-colors hover:text-coral"
                    >
                      {s.label}
                      <FiArrowUpRight aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      <span className="sr-only">(opens in a new tab)</span>
                    </a>
                  </li>
                ))}
            </ul>
          </div>
        </div>

        {/* Big wordmark: letters rise in one by one */}
        <motion.p
          aria-label="vishva."
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '0px 0px -5% 0px' }}
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.07 } } }}
          className="mt-16 flex overflow-hidden font-display text-[26vw] leading-[0.82] font-extrabold tracking-[-0.06em] select-none md:mt-20 xl:text-[23rem]"
        >
          {[...LETTERS, '.'].map((ch, i) => (
            <motion.span
              key={i}
              aria-hidden="true"
              variants={{ hidden: { y: '100%' }, show: { y: '0%', transition: { duration: 0.9, ease } } }}
              className={`inline-block ${ch === '.' ? 'text-coral' : ''}`}
            >
              {ch}
            </motion.span>
          ))}
        </motion.p>

        <div className="flex flex-col gap-4 border-t border-paper/15 py-6 text-sm text-paper/60 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {YEAR} {profile.name}. All rights reserved.
          </p>
          <a href="#top" className="group inline-flex items-center gap-2 transition-colors hover:text-paper">
            Back to top
            <span className="grid h-8 w-8 place-items-center rounded-full border border-paper/25 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:border-coral group-hover:bg-coral group-hover:text-paper">
              <FiArrowUp aria-hidden="true" />
            </span>
          </a>
        </div>
      </div>
    </footer>
  )
}
