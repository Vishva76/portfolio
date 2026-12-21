import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import Logo from '../ui/Logo'

/** Intro screen while the 3D world loads. Never blocks for more than a few seconds. */
export default function Loader({ done }) {
  const [timedOut, setTimedOut] = useState(false)
  useEffect(() => {
    const t = setTimeout(() => setTimedOut(true), 6000)
    return () => clearTimeout(t)
  }, [])
  const show = !done && !timedOut

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          role="status"
          aria-label="Loading"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } }}
          className="fixed inset-0 z-[100] grid place-items-center bg-paper"
        >
          <div className="flex flex-col items-center gap-6">
            <Logo className="text-5xl" />
            <div className="h-px w-40 overflow-hidden bg-ink/10">
              <motion.div
                className="h-full w-1/3 bg-ink"
                animate={{ x: ['-100%', '300%'] }}
                transition={{ duration: 1.2, repeat: Infinity, ease: 'easeInOut' }}
              />
            </div>
            <p className="label">Preparing the experience</p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
