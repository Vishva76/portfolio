import { FiArrowUpRight } from 'react-icons/fi'

/** External link shown as "domain.com" + a round arrow that fills and turns on hover. */
export default function ArrowLink({ href, label, srLabel }) {
  const domain = label ?? new URL(href).hostname.replace(/^www\./, '')
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className="group/al inline-flex items-center gap-3 font-semibold">
      <span className="relative">
        {domain}
        <span
          aria-hidden="true"
          className="absolute -bottom-0.5 left-0 h-px w-full origin-right scale-x-100 bg-current transition-transform duration-500 group-hover/al:origin-left group-hover/al:scale-x-0"
        />
      </span>
      <span
        aria-hidden="true"
        className="grid h-10 w-10 place-items-center rounded-full border border-ink/20 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/al:rotate-45 group-hover/al:border-coral group-hover/al:bg-coral group-hover/al:text-paper"
      >
        <FiArrowUpRight />
      </span>
      <span className="sr-only">{srLabel ?? '(opens in a new tab)'}</span>
    </a>
  )
}
