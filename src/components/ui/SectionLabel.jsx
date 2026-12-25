import Reveal from './Reveal'

/** "01 — About" style label used at the top of every section. */
export default function SectionLabel({ index, children, center = false }) {
  return (
    <Reveal as="p" className={`label mb-6 flex items-center gap-3 ${center ? 'justify-center' : ''}`}>
      <span className="text-coral-ink tabular-nums">{String(index).padStart(2, '0')}</span>
      <span aria-hidden="true" className="h-px w-8 bg-ink/25" />
      {children}
    </Reveal>
  )
}
