import Lenis from 'lenis'
import { useReducedMotion } from 'motion/react'
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
} from 'react'
import type { ReactNode } from 'react'

interface SmoothScrollApi {
  /** Scroll to a section id, or to a pixel offset. */
  scrollTo: (target: string | number) => void
  /** Freeze/unfreeze page scrolling (e.g. while the mobile menu is open). */
  setLocked: (locked: boolean) => void
}

const SmoothScrollContext = createContext<SmoothScrollApi | null>(null)

export function SmoothScrollProvider({ children }: { children: ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null)
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    if (reduceMotion) return
    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      autoRaf: true,
    })
    lenisRef.current = lenis
    return () => {
      lenis.destroy()
      lenisRef.current = null
    }
  }, [reduceMotion])

  const scrollTo = useCallback(
    (target: string | number) => {
      const el = typeof target === 'string' ? document.getElementById(target) : null
      if (typeof target === 'string' && !el) return

      const lenis = lenisRef.current
      if (lenis) {
        lenis.scrollTo(el ?? (target as number), { offset: el ? -16 : 0 })
      } else if (el) {
        el.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' })
      } else {
        window.scrollTo({ top: target as number, behavior: reduceMotion ? 'auto' : 'smooth' })
      }

      if (typeof target === 'string') {
        history.replaceState(
          null,
          '',
          target === 'home' ? location.pathname : `#${target}`,
        )
        // move focus for keyboard / screen-reader users without jumping
        el?.setAttribute('tabindex', '-1')
        el?.focus({ preventScroll: true })
      }
    },
    [reduceMotion],
  )

  const setLocked = useCallback((locked: boolean) => {
    const lenis = lenisRef.current
    if (lenis) {
      if (locked) lenis.stop()
      else lenis.start()
    }
    document.documentElement.style.overflow = locked ? 'hidden' : ''
  }, [])

  const api = useMemo(() => ({ scrollTo, setLocked }), [scrollTo, setLocked])

  return (
    <SmoothScrollContext.Provider value={api}>
      {children}
    </SmoothScrollContext.Provider>
  )
}

export function useSmoothScroll() {
  const ctx = useContext(SmoothScrollContext)
  if (!ctx) throw new Error('useSmoothScroll must be used inside SmoothScrollProvider')
  return ctx
}
