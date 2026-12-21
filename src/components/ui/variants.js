export const ease = [0.22, 1, 0.36, 1]

/** Parent that staggers its animated children when it scrolls into view. */
export const stagger = (gap = 0.06, delay = 0) => ({
  hidden: {},
  show: { transition: { staggerChildren: gap, delayChildren: delay } },
})

export const word = {
  hidden: { y: '110%', rotate: 7 },
  show: { y: '0%', rotate: 0, transition: { duration: 0.9, ease } },
}

export const pop = {
  hidden: { opacity: 0, y: 14, scale: 0.85 },
  show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.5, ease } },
}

export const reveal = {
  up: { hidden: { opacity: 0, y: 40 }, show: { opacity: 1, y: 0 } },
  left: { hidden: { opacity: 0, x: -50 }, show: { opacity: 1, x: 0 } },
  right: { hidden: { opacity: 0, x: 50 }, show: { opacity: 1, x: 0 } },
  scale: { hidden: { opacity: 0, scale: 0.9 }, show: { opacity: 1, scale: 1 } },
  flip: { hidden: { opacity: 0, rotateX: -75, y: 40, transformPerspective: 900 }, show: { opacity: 1, rotateX: 0, y: 0, transformPerspective: 900 } },
}

export const inView = { once: true, margin: '0px 0px -12% 0px' }
