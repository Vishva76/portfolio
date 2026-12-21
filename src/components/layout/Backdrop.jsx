/**
 * Quiet, professional page background: a fine dot grid that fades toward the edges.
 * Static on purpose; the 3D scenes sit on top of it.
 */
export default function Backdrop() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10">
      <div className="backdrop-grid absolute inset-0" />
    </div>
  )
}
