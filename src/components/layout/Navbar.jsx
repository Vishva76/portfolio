import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { navLinks, profile, socials } from '../../data/content'
import { SECTION_IDS, useCurrentSection } from '../../lib/journey'
import Logo from '../ui/Logo'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const activeId = SECTION_IDS[useCurrentSection()]

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      {/* own layer: a backdrop filter on <header> itself would trap the full-screen mobile menu inside it */}
      <div
        aria-hidden="true"
        className={`absolute inset-0 -z-10 bg-paper/80 backdrop-blur-md transition-opacity duration-500 ${scrolled && !open ? 'opacity-100' : 'opacity-0'}`}
      />
      <nav aria-label="Primary" className="shell flex items-center justify-between py-4">
        <a href="#top" className="flex items-center gap-3" aria-label={`${profile.name}, back to top`}>
          <Logo />
        </a>

        <ul className="hidden items-center gap-8 lg:flex">
          {navLinks.map((link) => {
            const active = activeId === link.id
            return (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  aria-current={active ? 'true' : undefined}
                  className={`relative text-sm transition-colors ${active ? 'text-ink' : 'text-muted hover:text-ink'}`}
                >
                  {link.label}
                  <span
                    aria-hidden="true"
                    className={`absolute -bottom-2 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-coral transition-opacity ${active ? 'opacity-100' : 'opacity-0'}`}
                  />
                </a>
              </li>
            )
          })}
        </ul>

        <div className="flex items-center gap-3">
          <a
            href="#contact"
            className="hidden rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-paper transition-colors hover:bg-coral-ink sm:inline-block"
          >
            Let&apos;s talk
          </a>
          <button
            type="button"
            className="relative z-10 h-10 w-10 lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((v) => !v)}
          >
            <span className={`absolute left-2 h-px w-6 bg-ink transition-all duration-300 ${open ? 'top-5 rotate-45' : 'top-4'}`} />
            <span className={`absolute left-2 h-px w-6 bg-ink transition-all duration-300 ${open ? 'top-5 -rotate-45' : 'top-6'}`} />
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ clipPath: 'inset(0 0 100% 0)' }}
            animate={{ clipPath: 'inset(0 0 0% 0)' }}
            exit={{ clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 -z-10 flex flex-col justify-between bg-paper px-6 pt-24 pb-10 lg:hidden"
          >
            <ul>
              {navLinks.map((link, i) => (
                <motion.li
                  key={link.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.15 + i * 0.05 }}
                  className="border-b border-line"
                >
                  <a href={`#${link.id}`} onClick={() => setOpen(false)} className="flex items-baseline justify-between py-4">
                    <span className="heading text-4xl">{link.label}</span>
                    <span className="label">{String(i + 1).padStart(2, '0')}</span>
                  </a>
                </motion.li>
              ))}
            </ul>
            <div className="flex gap-6 text-sm">
              {socials.map((s) => (
                <a key={s.label} href={s.href} className="link-underline" {...(s.href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
                  {s.label}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
