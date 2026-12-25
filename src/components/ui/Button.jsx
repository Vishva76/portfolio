const base =
  'group inline-flex items-center justify-center gap-2.5 rounded-full px-6 py-3.5 text-sm font-semibold transition-all duration-300 disabled:cursor-not-allowed disabled:opacity-60'

const variants = {
  solid: 'bg-ink text-paper hover:bg-coral-ink',
  outline: 'border border-ink/20 text-ink hover:border-ink hover:bg-ink hover:text-paper',
}

/** Renders an <a> when `href` is given, otherwise a <button>. */
export default function Button({ href, variant = 'solid', className = '', children, external, ...rest }) {
  const cls = `${base} ${variants[variant]} ${className}`
  if (href) {
    const ext = external ? { target: '_blank', rel: 'noopener noreferrer' } : {}
    return (
      <a href={href} className={cls} {...ext} {...rest}>
        {children}
      </a>
    )
  }
  return (
    <button className={cls} {...rest}>
      {children}
    </button>
  )
}
