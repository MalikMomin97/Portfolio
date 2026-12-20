import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react'
import { ArrowDownRight, Check, Copy, Download, MessageSquare } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import type { MotionValue } from 'motion/react'
import { EASE, Magnetic } from '@/components/motion/primitives'
import { useIntroDone } from '@/hooks/use-intro'
import { useCopy, useLocalTime } from '@/hooks/use-misc'
import { useSmoothScroll } from '@/hooks/use-smooth-scroll'
import { resumeUrl } from '@/lib/assets'
import { heroRoles, profile, socials } from '@/lib/constants'
import { cn } from '@/lib/utils'

/* -------------------------------------------------------------------------- */

function Letters({
  text,
  play,
  delay = 0,
  className,
}: {
  text: string
  play: boolean
  delay?: number
  className?: string
}) {
  return (
    <span className={cn('inline-flex overflow-hidden pb-[0.06em]', className)} aria-hidden>
      {text.split('').map((ch, i) => (
        <motion.span
          key={i}
          className="inline-block"
          initial={{ y: '105%', rotate: 6 }}
          animate={play ? { y: '0%', rotate: 0 } : undefined}
          transition={{ duration: 1.1, ease: EASE, delay: delay + i * 0.045 }}
        >
          {ch}
        </motion.span>
      ))}
    </span>
  )
}

function RotatingWords({ words, play }: { words: Array<string>; play: boolean }) {
  const [index, setIndex] = useState(0)
  const reduce = useReducedMotion()

  useEffect(() => {
    if (!play || reduce) return
    const id = window.setInterval(() => setIndex((i) => (i + 1) % words.length), 2600)
    return () => window.clearInterval(id)
  }, [play, reduce, words.length])

  return (
    <span className="relative inline-grid overflow-hidden align-bottom" aria-live="polite">
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={words[index]}
          className="col-start-1 row-start-1 whitespace-nowrap font-serif italic text-signal"
          initial={{ y: '100%', opacity: 0 }}
          animate={{ y: '0%', opacity: 1 }}
          exit={{ y: '-100%', opacity: 0 }}
          transition={{ duration: 0.7, ease: EASE }}
        >
          {words[index]}
        </motion.span>
      </AnimatePresence>
    </span>
  )
}

/* -------------------------------------------------------------------------- */
/* Code window — the floating visual                                          */
/* -------------------------------------------------------------------------- */

type Tok = [string, 'kw' | 'ty' | 'st' | 'cm' | 'fn' | 'tx']
const tokClass: Record<Tok[1], string> = {
  kw: 'text-signal',
  ty: 'text-sky-700 dark:text-sky-300',
  st: 'text-amber-700 dark:text-amber-300',
  cm: 'text-ink-faint italic',
  fn: 'text-emerald-700 dark:text-emerald-300',
  tx: 'text-ink-soft',
}

const apiCode: Array<Array<Tok>> = [
  [['// api — minimal endpoint', 'cm']],
  [['var ', 'kw'], ['builder = ', 'tx'], ['WebApplication', 'ty'], ['.', 'tx'], ['CreateBuilder', 'fn'], ['(args);', 'tx']],
  [['builder.Services.', 'tx'], ['AddDbContext', 'fn'], ['<', 'tx'], ['AppDb', 'ty'], ['>();', 'tx']],
  [['var ', 'kw'], ['app = builder.', 'tx'], ['Build', 'fn'], ['();', 'tx']],
  [['', 'tx']],
  [['app.', 'tx'], ['MapGet', 'fn'], ['(', 'tx'], ['"/api/journeys/{id}"', 'st'], [',', 'tx']],
  [['  ', 'tx'], ['async ', 'kw'], ['(', 'tx'], ['int ', 'kw'], ['id, ', 'tx'], ['AppDb ', 'ty'], ['db) =>', 'tx']],
  [['    ', 'tx'], ['await ', 'kw'], ['db.Journeys.', 'tx'], ['FindAsync', 'fn'], ['(id) ', 'tx'], ['is ', 'kw'], ['{ } j', 'tx']],
  [['      ? ', 'tx'], ['Results', 'ty'], ['.', 'tx'], ['Ok', 'fn'], ['(j)', 'tx']],
  [['      : ', 'tx'], ['Results', 'ty'], ['.', 'tx'], ['NotFound', 'fn'], ['());', 'tx']],
  [['', 'tx']],
  [['app.', 'tx'], ['Run', 'fn'], ['();', 'tx']],
]

const webCode: Array<Array<Tok>> = [
  [['// front-end — built with Claude Code', 'cm']],
  [['export function ', 'kw'], ['Journey', 'fn'], ['({ id }: ', 'tx'], ['Props', 'ty'], [') {', 'tx']],
  [['  const ', 'kw'], ['{ data } = ', 'tx'], ['useQuery', 'fn'], ['(journeyQuery(id))', 'tx']],
  [['', 'tx']],
  [['  ', 'tx'], ['return ', 'kw'], ['(', 'tx']],
  [['    <', 'tx'], ['Timeline', 'ty'], ['>', 'tx']],
  [['      {data?.stops.', 'tx'], ['map', 'fn'], ['((stop) => (', 'tx']],
  [['        <', 'tx'], ['StopRow ', 'ty'], ['key', 'kw'], ['={stop.id} {...stop} />', 'tx']],
  [['      ))}', 'tx']],
  [['    </', 'tx'], ['Timeline', 'ty'], ['>', 'tx']],
  [['  )', 'tx']],
  [['}', 'tx']],
]

const files = [
  { name: 'Program.cs', lang: 'C#', code: apiCode, footer: ['GET /api/journeys/42', '200 OK'] },
  { name: 'Journey.tsx', lang: 'TSX', code: webCode, footer: ['vite build', 'ready'] },
] as const

function CodeWindow({
  play,
  rotateX,
  rotateY,
}: {
  play: boolean
  rotateX: MotionValue<number>
  rotateY: MotionValue<number>
}) {
  const reduce = useReducedMotion()
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)

  // gently alternate between the API and the web front-end
  useEffect(() => {
    if (!play || reduce || paused) return
    const id = window.setInterval(() => setActive((a) => (a + 1) % files.length), 6500)
    return () => window.clearInterval(id)
  }, [play, reduce, paused])

  const file = files[active]

  return (
    <motion.figure
      aria-label="Illustrative code: a C# API endpoint and an AI-assisted front-end component"
      className="relative w-full max-w-[34rem] [transform-style:preserve-3d]"
      style={{ rotateX, rotateY, transformPerspective: 1200 }}
      initial={{ opacity: 0, y: 60, scale: 0.96 }}
      animate={play ? { opacity: 1, y: 0, scale: 1 } : undefined}
      transition={{ duration: 1.2, ease: EASE, delay: 0.55 }}
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
    >
      <div className="absolute -inset-8 -z-10 rounded-[2.5rem] bg-signal/15 blur-3xl" />
      <div className="glass overflow-hidden rounded-2xl border border-line-strong shadow-[0_40px_120px_-30px_rgb(0_0_0/0.45)]">
        <div className="flex items-center gap-3 border-b border-line px-4 pt-3">
          <div className="flex gap-1.5 pb-3">
            <span className="size-2.5 rounded-full bg-[#ff5f57]" />
            <span className="size-2.5 rounded-full bg-[#febc2e]" />
            <span className="size-2.5 rounded-full bg-[#28c840]" />
          </div>
          <div role="tablist" aria-label="Code samples" className="ml-2 flex gap-1">
            {files.map((f, i) => (
              <button
                key={f.name}
                type="button"
                role="tab"
                aria-selected={active === i}
                onClick={() => setActive(i)}
                className={cn(
                  'relative px-3 pb-3 pt-0.5 font-mono text-[0.7rem] transition-colors',
                  active === i ? 'text-ink' : 'text-ink-faint hover:text-ink-soft',
                )}
              >
                {f.name}
                {active === i && (
                  <motion.span layoutId="code-tab" className="absolute inset-x-2 bottom-0 h-px bg-signal" />
                )}
              </button>
            ))}
          </div>
          <span className="mb-3 ml-auto rounded-md border border-line px-2 py-0.5 font-mono text-[0.65rem] text-ink-faint">
            {file.lang}
          </span>
        </div>
        <pre className="h-[21rem] overflow-x-auto px-5 py-5 font-mono text-[0.74rem] leading-[1.75] sm:text-[0.8rem]">
          <AnimatePresence mode="wait" initial={false}>
            <motion.code
              key={file.name}
              className="block"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.35, ease: EASE }}
            >
              {file.code.map((line, i) => (
                <motion.span
                  key={i}
                  className="flex"
                  initial={{ opacity: 0, x: -8 }}
                  animate={play ? { opacity: 1, x: 0 } : undefined}
                  transition={{ duration: 0.5, ease: EASE, delay: (active === 0 ? 0.9 : 0.05) + i * 0.04 }}
                >
                  <span className="mr-5 w-4 shrink-0 select-none text-right text-ink-faint/60">{i + 1}</span>
                  <span className="whitespace-pre">
                    {line.map(([t, k], j) => (
                      <span key={j} className={tokClass[k]}>
                        {t}
                      </span>
                    ))}
                    {i === file.code.length - 1 && (
                      <span className="ml-0.5 inline-block h-[1.1em] w-[0.5em] translate-y-[0.2em] animate-pulse bg-signal/80" />
                    )}
                  </span>
                </motion.span>
              ))}
            </motion.code>
          </AnimatePresence>
        </pre>
        <div className="flex items-center justify-between border-t border-line px-4 py-2.5 font-mono text-[0.68rem] text-ink-faint">
          <span>{file.footer[0]}</span>
          <span className="flex items-center gap-1.5 text-emerald-700 dark:text-emerald-300">
            <span className="size-1.5 rounded-full bg-current" /> {file.footer[1]}
          </span>
        </div>
      </div>
    </motion.figure>
  )
}

function FloatingChip({
  label,
  className,
  px,
  py,
  depth,
  delay,
  play,
}: {
  label: string
  className: string
  px: MotionValue<number>
  py: MotionValue<number>
  depth: number
  delay: number
  play: boolean
}) {
  const x = useTransform(px, (v) => v * depth)
  const y = useTransform(py, (v) => v * depth)
  return (
    <motion.span
      aria-hidden
      className={cn(
        'glass absolute hidden rounded-full border border-line-strong px-3.5 py-1.5 font-mono text-[0.7rem] text-ink-soft shadow-lg md:block',
        className,
      )}
      style={{ x, y }}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={play ? { opacity: 1, scale: 1 } : undefined}
      transition={{ duration: 0.9, ease: EASE, delay }}
    >
      {label}
    </motion.span>
  )
}

/* -------------------------------------------------------------------------- */

export default function Hero() {
  const play = useIntroDone()
  const reduce = useReducedMotion()
  const { scrollTo } = useSmoothScroll()
  const time = useLocalTime(profile.timeZone)
  const { copied, copy } = useCopy()
  const sectionRef = useRef<HTMLElement>(null)

  // scroll parallax
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  })
  const nameY = useTransform(scrollYProgress, [0, 1], ['0%', '35%'])
  const visualY = useTransform(scrollYProgress, [0, 1], ['0%', '-18%'])
  const fade = useTransform(scrollYProgress, [0, 0.75], [1, 0])

  // pointer parallax (-0.5 … 0.5)
  const px = useSpring(useMotionValue(0), { stiffness: 60, damping: 20 })
  const py = useSpring(useMotionValue(0), { stiffness: 60, damping: 20 })
  const rotateY = useTransform(px, [-0.5, 0.5], [-9, 9])
  const rotateX = useTransform(py, [-0.5, 0.5], [7, -7])
  const pxPixels = useTransform(px, (v) => v * 60)
  const pyPixels = useTransform(py, (v) => v * 60)

  const onPointerMove = (e: React.PointerEvent<HTMLElement>) => {
    const el = sectionRef.current
    if (!el || e.pointerType !== 'mouse') return
    const r = el.getBoundingClientRect()
    el.style.setProperty('--mx', `${e.clientX - r.left}px`)
    el.style.setProperty('--my', `${e.clientY - r.top}px`)
    if (reduce) return
    px.set((e.clientX - r.left) / r.width - 0.5)
    py.set((e.clientY - r.top) / r.height - 0.5)
  }

  return (
    <section
      id="home"
      ref={sectionRef}
      onPointerMove={onPointerMove}
      aria-label="Introduction"
      className="relative isolate flex min-h-[100svh] flex-col overflow-hidden pb-10 pt-24 md:pt-28"
    >
      {/* ---------- background ---------- */}
      <div aria-hidden className="absolute inset-0 -z-10">
        <div className="absolute -left-[10%] -top-[20%] size-[60vmax] animate-aurora rounded-full bg-[radial-gradient(circle,var(--aurora-1),transparent_62%)] blur-2xl" />
        <div className="absolute -right-[15%] top-[10%] size-[50vmax] animate-aurora rounded-full bg-[radial-gradient(circle,var(--aurora-2),transparent_60%)] blur-2xl [animation-delay:-7s]" />
        <div className="absolute bottom-[-30%] left-[30%] size-[45vmax] animate-aurora rounded-full bg-[radial-gradient(circle,var(--aurora-3),transparent_60%)] blur-2xl [animation-delay:-14s]" />
        <div className="bg-grid absolute inset-0" />
        <div className="spotlight absolute inset-0 hidden md:block" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-canvas" />
      </div>

      <motion.div style={{ opacity: fade }} className="container-x flex flex-1 flex-col">
        {/* ---------- meta row ---------- */}
        <motion.div
          className="flex flex-wrap items-center justify-between gap-3"
          initial={{ opacity: 0, y: -10 }}
          animate={play ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: 0.8, ease: EASE, delay: 0.2 }}
        >
          <span className="glass inline-flex items-center gap-2.5 rounded-full border border-line px-3.5 py-1.5 text-xs text-ink-soft sm:text-sm">
            <span className="relative flex size-2">
              <span className="absolute inset-0 animate-pulse-ring rounded-full bg-emerald-500" />
              <span className="relative size-2 rounded-full bg-emerald-500" />
            </span>
            {profile.availability}
          </span>
          <span className="eyebrow hidden sm:block">
            {profile.locationShort} · <span className="tabular-nums">{time}</span> IST
          </span>
        </motion.div>

        {/* ---------- name ---------- */}
        <motion.h1
          style={{ y: nameY }}
          className="relative mt-[clamp(1.5rem,5vh,3.5rem)] select-none font-medium leading-[0.84] tracking-[-0.065em] text-[clamp(3.5rem,21vw,8.5rem)] md:text-[clamp(6rem,13vw,13rem)]"
          aria-label={profile.name}
        >
          <Letters text={profile.firstName} play={play} delay={0.25} />
          <span className="flex items-start gap-[0.12em] pl-[12%] md:pl-[22%]">
            <Letters
              text={profile.lastName}
              play={play}
              delay={0.45}
              className="font-serif font-normal italic tracking-[-0.03em]"
            />
            <motion.span
              aria-hidden
              className="mt-[0.12em] inline-block text-[0.28em] text-signal"
              initial={{ opacity: 0, scale: 0, rotate: -90 }}
              animate={play ? { opacity: 1, scale: 1, rotate: 0 } : undefined}
              transition={{ duration: 1.2, ease: EASE, delay: 0.9 }}
            >
              <motion.span
                className="inline-block"
                animate={reduce ? undefined : { rotate: 360 }}
                transition={{ duration: 18, ease: 'linear', repeat: Infinity }}
              >
                ✳
              </motion.span>
            </motion.span>
          </span>
        </motion.h1>

        {/* ---------- body ---------- */}
        <div className="relative mt-10 grid flex-1 grid-cols-[minmax(0,1fr)] items-start gap-12 lg:mt-4 lg:grid-cols-12 [&>*]:min-w-0">
          <motion.div
            className="lg:col-span-5 lg:pt-6"
            initial={{ opacity: 0, y: 30 }}
            animate={play ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: 1, ease: EASE, delay: 0.7 }}
          >
            <p className="eyebrow mb-4 text-ink-soft">
              {profile.role} <span className="text-ink-faint">—</span> {profile.discipline}
            </p>
            <p className="text-[clamp(1.6rem,3vw,2.4rem)] leading-[1.1] tracking-tight">
              Building
              <br />
              <RotatingWords words={heroRoles} play={play} />
            </p>
            <p className="mt-6 max-w-md leading-relaxed text-ink-soft">{profile.intro}</p>

            <div className="mt-9 flex flex-wrap items-center gap-3">
              <Magnetic>
                <a
                  href="#work"
                  onClick={(e) => {
                    e.preventDefault()
                    scrollTo('work')
                  }}
                  className="group inline-flex h-13 items-center gap-3 rounded-full bg-ink pl-6 pr-2 text-sm font-medium text-canvas"
                >
                  View my work
                  <span className="grid size-9 place-items-center rounded-full bg-signal text-signal-ink transition-transform duration-500 group-hover:rotate-[-45deg]">
                    <ArrowDownRight className="size-4" />
                  </span>
                </a>
              </Magnetic>
              <Magnetic>
                {resumeUrl ? (
                  <a
                    href={resumeUrl}
                    download="Malik-Momin-Amin-Resume.pdf"
                    className="inline-flex h-13 items-center gap-2 rounded-full border border-line-strong px-6 text-sm font-medium transition-colors hover:bg-surface-2"
                  >
                    <Download className="size-4" /> Download résumé
                  </a>
                ) : (
                  <a
                    href="#contact"
                    onClick={(e) => {
                      e.preventDefault()
                      scrollTo('contact')
                    }}
                    className="inline-flex h-13 items-center gap-2 rounded-full border border-line-strong px-6 text-sm font-medium transition-colors hover:bg-surface-2"
                  >
                    <MessageSquare className="size-4" /> Get in touch
                  </a>
                )}
              </Magnetic>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-ink-soft">
              <button
                type="button"
                onClick={() => copy(profile.email)}
                className="group inline-flex items-center gap-2 transition-colors hover:text-ink"
                aria-label={copied ? 'Email copied to clipboard' : `Copy email address ${profile.email}`}
              >
                {copied ? (
                  <Check className="size-3.5 text-emerald-500" />
                ) : (
                  <Copy className="size-3.5" />
                )}
                <span className="underline decoration-line-strong underline-offset-4 group-hover:decoration-signal">
                  {copied ? 'Copied to clipboard' : profile.email}
                </span>
              </button>
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  className="underline decoration-line-strong underline-offset-4 transition-colors hover:text-ink hover:decoration-signal"
                >
                  {s.label}
                </a>
              ))}
            </div>
          </motion.div>

          <motion.div
            style={{ y: visualY }}
            className="relative flex justify-center lg:col-span-6 lg:col-start-7 lg:-mt-12 lg:justify-end"
          >
            <CodeWindow play={play} rotateX={rotateX} rotateY={rotateY} />
            <FloatingChip label=".NET 8 · C#" className="-left-2 bottom-16 lg:-left-12" px={pxPixels} py={pyPixels} depth={0.6} delay={1.3} play={play} />
            <FloatingChip label="EF Core · SQL Server" className="-bottom-5 right-[22%]" px={pxPixels} py={pyPixels} depth={-0.45} delay={1.45} play={play} />
            <FloatingChip label="Claude Code · OpenCode" className="-right-2 top-[30%] lg:-right-6" px={pxPixels} py={pyPixels} depth={0.9} delay={1.6} play={play} />
          </motion.div>
        </div>

        {/* ---------- scroll cue ---------- */}
        <motion.button
          type="button"
          onClick={() => scrollTo('about')}
          className="eyebrow mt-14 flex items-center gap-3 self-start hover:text-ink"
          initial={{ opacity: 0 }}
          animate={play ? { opacity: 1 } : undefined}
          transition={{ delay: 1.6, duration: 1 }}
        >
          <span className="relative h-10 w-px overflow-hidden bg-line">
            <span className="absolute inset-0 animate-scroll-cue bg-ink" />
          </span>
          Scroll to explore
        </motion.button>
      </motion.div>
    </section>
  )
}
