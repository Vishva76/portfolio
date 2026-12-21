import { motion } from 'motion/react'
import { ease, inView, reveal } from './variants'

const Tags = { div: motion.div, li: motion.li, article: motion.article, p: motion.p, ul: motion.ul, ol: motion.ol }

/**
 * Animates in the first time it scrolls into view.
 * variant: 'up' (default) | 'left' | 'right' | 'scale' | 'flip' (3D)
 */
export default function Reveal({ as = 'div', variant = 'up', delay = 0, className, children, ...rest }) {
  const Tag = Tags[as] ?? motion.div
  const v = reveal[variant] ?? reveal.up
  return (
    <Tag
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={inView}
      variants={{ hidden: v.hidden, show: { ...v.show, transition: { duration: 0.9, delay, ease } } }}
      {...rest}
    >
      {children}
    </Tag>
  )
}
