import { motion } from 'motion/react'
import { ease, inView } from './variants'

/** A hairline that draws itself from left to right when it scrolls into view. */
export default function DrawLine({ className = 'bg-line', delay = 0 }) {
  return (
    <motion.div
      aria-hidden="true"
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={inView}
      transition={{ duration: 1.2, delay, ease }}
      className={`h-px w-full origin-left ${className}`}
    />
  )
}
