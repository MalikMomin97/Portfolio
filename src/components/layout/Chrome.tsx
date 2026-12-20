import {
  AnimatePresence,
  animate,
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
} from 'motion/react'
import { useEffect, useState } from 'react'
import { EASE } from '@/components/motion/primitives'
import { useFinePointer } from '@/hooks/use-misc'
import { profile } from '@/lib/constants'

/* -------------------------------------------------------------------------- */
/* Scroll progress — hairline at the very top                                 */
/* -------------------------------------------------------------------------- */

export function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.3 })
  return (
    <motion.div
      aria-hidden
      className="fixed inset-x-0 top-0 z-[60] h-[2px] origin-left bg-signal"
      style={{ scaleX }}
    />
  )
}

/* -------------------------------------------------------------------------- */
/* Custom cursor — dot + trailing ring, labels via [data-cursor]              */
/* -------------------------------------------------------------------------- */

export function Cursor() {
  const fine = useFinePointer()
  const reduce = useReducedMotion()
  const enabled = fine && !reduce

  const x = useMotionValue(-100)
  const y = useMotionValue(-100)
  const rx = useSpring(x, { stiffness: 420, damping: 36, mass: 0.6 })
  const ry = useSpring(y, { stiffness: 420, damping: 36, mass: 0.6 })

  const [variant, setVariant] = useState<'default' | 'hover' | 'label' | 'text'>('default')
  const [label, setLabel] = useState('')
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    if (!enabled) return
    document.documentElement.classList.add('has-custom-cursor')

    const onMove = (e: PointerEvent) => {
      x.set(e.clientX)
      y.set(e.clientY)
      setVisible(true)

      const target = e.target as Element | null
      const labelled = target?.closest<HTMLElement>('[data-cursor]')
      if (labelled) {
        setVariant('label')
        setLabel(labelled.dataset.cursor ?? '')
        return
      }
      if (target?.closest('input, textarea')) {
        setVariant('text')
        return
      }
      setVariant(target?.closest('a, button, [role="button"], label') ? 'hover' : 'default')
    }
    const onLeave = () => setVisible(false)

    window.addEventListener('pointermove', onMove, { passive: true })
    document.documentElement.addEventListener('pointerleave', onLeave)
    return () => {
      document.documentElement.classList.remove('has-custom-cursor')
      window.removeEventListener('pointermove', onMove)
      document.documentElement.removeEventListener('pointerleave', onLeave)
    }
  }, [enabled, x, y])

  if (!enabled) return null

  const ringSize = variant === 'label' ? 88 : variant === 'hover' ? 52 : variant === 'text' ? 4 : 32

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[90]">
      <motion.div
        className="absolute left-0 top-0 grid place-items-center rounded-full border"
        style={{ x: rx, y: ry, translateX: '-50%', translateY: '-50%' }}
        animate={{
          width: ringSize,
          height: ringSize,
          opacity: visible && variant !== 'text' ? 1 : 0,
          backgroundColor:
            variant === 'label' ? 'var(--signal)' : 'rgba(0,0,0,0)',
          borderColor:
            variant === 'hover' ? 'var(--signal)' : variant === 'label' ? 'var(--signal)' : 'var(--line-strong)',
        }}
        transition={{ duration: 0.35, ease: EASE }}
      >
        <AnimatePresence>
          {variant === 'label' && (
            <motion.span
              key={label}
              className="font-mono text-[0.65rem] uppercase tracking-widest text-signal-ink"
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.6 }}
              transition={{ duration: 0.25 }}
            >
              {label}
            </motion.span>
          )}
        </AnimatePresence>
      </motion.div>
      <motion.div
        className="absolute left-0 top-0 size-1.5 rounded-full bg-ink"
        style={{ x, y, translateX: '-50%', translateY: '-50%' }}
        animate={{ opacity: visible && variant !== 'label' ? 1 : 0 }}
      />
    </div>
  )
}

/* -------------------------------------------------------------------------- */
/* Loader — brief counter + curtain, once per session                         */
/* -------------------------------------------------------------------------- */

const SESSION_KEY = 'intro-seen'

export function shouldShowLoader() {
  if (typeof window === 'undefined') return false
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false
  try {
    return sessionStorage.getItem(SESSION_KEY) !== '1'
  } catch {
    return false
  }
}

export function Loader({ onDone }: { onDone: () => void }) {
  const [count, setCount] = useState(0)
  const [leaving, setLeaving] = useState(false)

  useEffect(() => {
    const controls = animate(0, 100, {
      duration: 1.3,
      ease: [0.65, 0, 0.35, 1],
      onUpdate: (v) => setCount(Math.round(v)),
      onComplete: () => {
        try {
          sessionStorage.setItem(SESSION_KEY, '1')
        } catch {
          /* ignore */
        }
        setLeaving(true)
      },
    })
    return () => controls.stop()
  }, [])

  return (
    <motion.div
      role="status"
      aria-label="Loading portfolio"
      className="fixed inset-0 z-[95] flex flex-col justify-between bg-ink p-[clamp(1.25rem,4vw,3.5rem)] text-canvas"
      initial={{ clipPath: 'inset(0 0 0 0)' }}
      animate={leaving ? { clipPath: 'inset(0 0 100% 0)' } : { clipPath: 'inset(0 0 0 0)' }}
      transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
      onAnimationComplete={() => leaving && onDone()}
    >
      <div className="flex justify-between font-mono text-xs uppercase tracking-[0.18em] opacity-60">
        <span>{profile.name}</span>
        <span>Portfolio</span>
      </div>
      <div className="flex items-end justify-between gap-6">
        <div className="overflow-hidden">
          <motion.p
            className="font-serif text-[clamp(2rem,6vw,4.5rem)] italic leading-none"
            initial={{ y: '100%' }}
            animate={{ y: '0%' }}
            transition={{ duration: 0.9, ease: EASE, delay: 0.1 }}
          >
            Software, carefully built.
          </motion.p>
        </div>
        <span className="font-mono text-[clamp(3rem,12vw,9rem)] font-light leading-none tabular-nums">
          {count}
        </span>
      </div>
    </motion.div>
  )
}
