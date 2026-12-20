import {
  animate,
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react'
import { useEffect, useRef, useState } from 'react'
import type { MotionValue } from 'motion/react'
import type { ElementType, ReactNode } from 'react'
import { cn } from '@/lib/utils'
import { useFinePointer } from '@/hooks/use-misc'

export const EASE = [0.16, 1, 0.3, 1] as const

/* -------------------------------------------------------------------------- */
/* Reveal — fade + rise when scrolled into view                               */
/* -------------------------------------------------------------------------- */

export function Reveal({
  children,
  className,
  delay = 0,
  y = 28,
  as = 'div',
}: {
  children: ReactNode
  className?: string
  delay?: number
  y?: number
  as?: 'div' | 'li' | 'section' | 'article' | 'span' | 'p'
}) {
  const Comp = motion[as] as typeof motion.div
  return (
    <Comp
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -12% 0px' }}
      transition={{ duration: 0.9, ease: EASE, delay }}
    >
      {children}
    </Comp>
  )
}

/* -------------------------------------------------------------------------- */
/* SplitReveal — words rise out of a mask, staggered                          */
/* -------------------------------------------------------------------------- */

export function SplitReveal({
  text,
  as: Tag = 'span',
  className,
  wordClassName,
  delay = 0,
  stagger = 0.06,
  play,
}: {
  text: string
  as?: ElementType
  className?: string
  wordClassName?: string
  delay?: number
  stagger?: number
  /** control playback manually; omit to play when in view */
  play?: boolean
}) {
  const ref = useRef<HTMLElement>(null)
  const inView = useInView(ref, { once: true, margin: '0px 0px -10% 0px' })
  const shouldPlay = play ?? inView
  const words = text.split(' ')

  return (
    <Tag ref={ref} className={className}>
      <span className="sr-only">{text}</span>
      {words.map((word, i) => (
        <span
          key={`${word}-${i}`}
          aria-hidden
          className="inline-block overflow-hidden pb-[0.08em] align-bottom"
        >
          <motion.span
            className={cn('inline-block', wordClassName)}
            initial={{ y: '110%' }}
            animate={shouldPlay ? { y: '0%' } : { y: '110%' }}
            transition={{ duration: 1, ease: EASE, delay: delay + i * stagger }}
          >
            {word}
          </motion.span>
          {i < words.length - 1 && '\u00A0'}
        </span>
      ))}
    </Tag>
  )
}

/* -------------------------------------------------------------------------- */
/* ScrollWords — each word brightens as the paragraph scrolls through         */
/* -------------------------------------------------------------------------- */

function ScrollWord({
  word,
  progress,
  range,
}: {
  word: string
  progress: MotionValue<number>
  range: [number, number]
}) {
  const opacity = useTransform(progress, range, [0.16, 1])
  return (
    <motion.span style={{ opacity }} className="inline">
      {word}{' '}
    </motion.span>
  )
}

export function ScrollWords({
  text,
  className,
}: {
  text: string
  className?: string
}) {
  const ref = useRef<HTMLParagraphElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 0.85', 'end 0.45'],
  })
  const words = text.split(' ')

  if (reduce) return <p className={className}>{text}</p>

  return (
    <p ref={ref} className={className}>
      <span className="sr-only">{text}</span>
      <span aria-hidden>
        {words.map((w, i) => (
          <ScrollWord
            key={`${w}-${i}`}
            word={w}
            progress={scrollYProgress}
            range={[i / words.length, (i + 1) / words.length]}
          />
        ))}
      </span>
    </p>
  )
}

/* -------------------------------------------------------------------------- */
/* Magnetic — child drifts toward the pointer                                 */
/* -------------------------------------------------------------------------- */

export function Magnetic({
  children,
  strength = 0.28,
  className,
}: {
  children: ReactNode
  strength?: number
  className?: string
}) {
  const ref = useRef<HTMLDivElement>(null)
  const fine = useFinePointer()
  const reduce = useReducedMotion()
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const sx = useSpring(x, { stiffness: 220, damping: 18, mass: 0.4 })
  const sy = useSpring(y, { stiffness: 220, damping: 18, mass: 0.4 })
  const enabled = fine && !reduce

  return (
    <motion.div
      ref={ref}
      className={cn('inline-block', className)}
      style={enabled ? { x: sx, y: sy } : undefined}
      onPointerMove={(e) => {
        if (!enabled || !ref.current) return
        const r = ref.current.getBoundingClientRect()
        x.set((e.clientX - (r.left + r.width / 2)) * strength)
        y.set((e.clientY - (r.top + r.height / 2)) * strength)
      }}
      onPointerLeave={() => {
        x.set(0)
        y.set(0)
      }}
    >
      {children}
    </motion.div>
  )
}

/* -------------------------------------------------------------------------- */
/* Counter — counts up once visible                                           */
/* -------------------------------------------------------------------------- */

export function Counter({
  to,
  suffix = '',
  className,
}: {
  to: number
  suffix?: string
  className?: string
}) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: '0px 0px -10% 0px' })
  const reduce = useReducedMotion()
  const [value, setValue] = useState(reduce ? to : 0)

  useEffect(() => {
    if (!inView || reduce) return
    const controls = animate(0, to, {
      duration: 1.6,
      ease: EASE,
      onUpdate: (v) => setValue(Math.round(v)),
    })
    return () => controls.stop()
  }, [inView, reduce, to])

  return (
    <span ref={ref} className={cn('tabular-nums', className)}>
      <span aria-hidden>
        {value}
        {suffix}
      </span>
      <span className="sr-only">
        {to}
        {suffix}
      </span>
    </span>
  )
}

/* -------------------------------------------------------------------------- */
/* SectionHeader — editorial index + label + display title                    */
/* -------------------------------------------------------------------------- */

export function SectionHeader({
  index,
  label,
  title,
  italic,
  id,
  aside,
  className,
}: {
  index: string
  label: string
  title: string
  /** trailing words rendered in the serif italic */
  italic?: string
  id: string
  aside?: ReactNode
  className?: string
}) {
  return (
    <header
      className={cn(
        'mb-14 grid gap-8 border-t border-line pt-6 md:mb-20 md:grid-cols-12',
        className,
      )}
    >
      <Reveal className="eyebrow flex gap-3 md:col-span-3" y={12}>
        <span className="text-signal">({index})</span>
        <span>{label}</span>
      </Reveal>
      <div className="md:col-span-9">
        <h2 id={id} className="text-display">
          <SplitReveal text={title} />
          {italic && (
            <>
              {' '}
              <SplitReveal
                text={italic}
                delay={0.12}
                wordClassName="font-serif font-normal italic tracking-[-0.02em] text-ink-soft"
              />
            </>
          )}
        </h2>
        {aside && (
          <Reveal delay={0.15} className="mt-6 max-w-xl text-lg leading-relaxed text-ink-soft">
            {aside}
          </Reveal>
        )}
      </div>
    </header>
  )
}
