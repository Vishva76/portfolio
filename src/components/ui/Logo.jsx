/** Personal wordmark: "vishva." with a coral full stop. */
export default function Logo({ className = 'text-2xl' }) {
  return (
    <span aria-hidden="true" className={`font-display leading-none font-extrabold tracking-[-0.045em] text-ink ${className}`}>
      vishva<span className="text-coral">.</span>
    </span>
  )
}
