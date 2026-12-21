import { motion } from 'motion/react'
import { inView, stagger, word } from './variants'

/** Words that rise out of a mask one after another. Use inside <SplitHeading>. */
export function Words({ children, className = '' }) {
  return String(children)
    .split(' ')
    .map((w, i) => (
      <span key={i} className="-mb-[0.12em] inline-block overflow-hidden pb-[0.12em] align-bottom">
        <motion.span variants={word} className={`mr-[0.22em] inline-block origin-bottom-left ${className}`}>
          {w}
        </motion.span>
      </span>
    ))
}

const Tags = { h2: motion.h2, h3: motion.h3, p: motion.p, span: motion.span }

/** Heading whose <Words> animate in, staggered, when it scrolls into view. */
export function SplitHeading({ as = 'h2', className = '', gap = 0.07, children, ...rest }) {
  const Tag = Tags[as] ?? motion.h2
  return (
    <Tag className={className} initial="hidden" whileInView="show" viewport={inView} variants={stagger(gap)} {...rest}>
      {children}
    </Tag>
  )
}
