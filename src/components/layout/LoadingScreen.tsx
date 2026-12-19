import { useEffect } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { profile } from '../../data/portfolio'

interface LoadingScreenProps {
  onComplete: () => void
}

export function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    const timeout = window.setTimeout(onComplete, reduceMotion ? 120 : 720)

    return () => window.clearTimeout(timeout)
  }, [onComplete, reduceMotion])

  return (
    <motion.div
      animate={{ opacity: 1 }}
      aria-label={`Loading ${profile.name}'s portfolio`}
      className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden bg-void px-6"
      exit={{ opacity: 0 }}
      initial={{ opacity: 0 }}
      role="status"
      transition={{ duration: reduceMotion ? 0.1 : 0.22, ease: 'easeOut' }}
    >
      <div
        aria-hidden="true"
        className="surface-grid pointer-events-none absolute inset-0 opacity-35"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan/10 blur-[100px]"
      />

      <div className="relative w-full max-w-md">
        <div className="mb-8 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-muted sm:text-xs">
          <span>Boot sequence / 01</span>
          <span className="text-cyan">Portfolio system</span>
        </div>

        <div className="border-y border-white/10 py-8 sm:py-10">
          <p className="mb-3 font-mono text-xs uppercase tracking-[0.24em] text-cyan">
            Game developer / learner
          </p>
          <h1 className="font-display text-3xl font-semibold tracking-tight text-copy sm:text-5xl">
            {profile.name}
          </h1>

          <div
            aria-hidden="true"
            className="mt-8 h-1 overflow-hidden rounded-full bg-white/10"
          >
            <motion.div
              animate={{ scaleX: 1 }}
              className="h-full origin-left rounded-full bg-gradient-to-r from-cyan via-cyan to-magenta shadow-[0_0_16px_rgb(126_249_255/70%)]"
              initial={{ scaleX: 0 }}
              transition={{
                duration: reduceMotion ? 0.12 : 0.65,
                ease: 'linear',
              }}
            />
          </div>

          <div className="mt-3 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
            <span>Loading experience</span>
            <span className="text-cyan">Please wait</span>
          </div>
        </div>
      </div>
    </motion.div>
  )
}
