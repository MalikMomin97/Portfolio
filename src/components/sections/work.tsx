import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'motion/react'
import { ArrowUpRight, GitBranch, X } from 'lucide-react'
import { useCallback, useEffect, useRef, useState } from 'react'
import type { MotionValue } from 'motion/react'
import type { ReactNode } from 'react'
import type { Project, ProjectVisual } from '@/lib/constants'
import { EASE, Reveal, SectionHeader } from '@/components/motion/primitives'
import { useSmoothScroll } from '@/hooks/use-smooth-scroll'
import { projects } from '@/lib/constants'
import { cn } from '@/lib/utils'

/* ========================================================================== */
/* Illustrations — abstract, clearly not screenshots                          */
/* ========================================================================== */

function Glass({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <div
      className={cn(
        'glass absolute rounded-xl border border-line-strong p-3.5 shadow-[0_24px_60px_-20px_rgb(0_0_0/0.45)]',
        className,
      )}
    >
      {children}
    </div>
  )
}

function Backdrop() {
  return (
    <>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_75%_20%,var(--aurora-1),transparent_55%),radial-gradient(circle_at_15%_95%,var(--aurora-2),transparent_50%)]" />
      <div className="bg-grid absolute inset-0 opacity-70" />
    </>
  )
}

const ROUTE = 'M40 250 C 110 250, 120 170, 190 165 S 260 90, 330 95 S 410 60, 440 40'
const STOPS: Array<[number, number]> = [
  [40, 250],
  [190, 165],
  [330, 95],
  [440, 40],
]

function TransportVisual() {
  const reduce = useReducedMotion()
  return (
    <div aria-hidden className="relative size-full overflow-hidden">
      <Backdrop />
      <svg viewBox="0 0 480 300" className="absolute inset-0 size-full" fill="none" preserveAspectRatio="xMidYMid slice">
        <path d={ROUTE} stroke="var(--line-strong)" strokeWidth="10" strokeLinecap="round" />
        <motion.path
          d={ROUTE}
          stroke="var(--signal)"
          strokeWidth="2.5"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 2, ease: EASE }}
        />
        {STOPS.map(([x, y], i) => (
          <g key={i}>
            <circle cx={x} cy={y} r="9" fill="var(--surface)" stroke={i === 2 ? 'var(--destructive)' : 'var(--signal)'} strokeWidth="2" />
            <circle cx={x} cy={y} r="3" fill={i === 2 ? 'var(--destructive)' : 'var(--ink)'} />
          </g>
        ))}
        {!reduce && (
          <circle r="6" fill="var(--signal)">
            <animateMotion dur="7s" repeatCount="indefinite" path={ROUTE} />
          </circle>
        )}
      </svg>

      <Glass className="left-[5%] top-[7%] w-[46%] min-w-44">
        <p className="mb-2.5 flex items-center justify-between font-mono text-[0.6rem] text-ink-faint">
          Journey log
          <span className="flex items-center gap-1 text-emerald-700 dark:text-emerald-300">
            <span className="size-1.5 animate-pulse rounded-full bg-current" /> live
          </span>
        </p>
        {[
          ['Stop 01', 'Scanned', 'text-emerald-700 dark:text-emerald-300'],
          ['Stop 02', 'Scanned', 'text-emerald-700 dark:text-emerald-300'],
          ['Stop 03', 'Missed', 'text-destructive'],
        ].map(([stop, state, cls], i) => (
          <motion.div
            key={stop}
            className="flex items-center justify-between border-t border-line py-1.5 font-mono text-[0.65rem]"
            initial={{ opacity: 0, x: -6 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 + i * 0.15 }}
          >
            <span className="text-ink-soft">{stop}</span>
            <span className={cls}>{state}</span>
          </motion.div>
        ))}
      </Glass>

      <Glass className="bottom-[7%] right-[5%]">
        <p className="font-mono text-[0.6rem] text-ink-faint">Passengers</p>
        <p className="mt-1 text-xl font-medium tracking-tight">
          School <span className="text-ink-faint">·</span> University
        </p>
      </Glass>
    </div>
  )
}

function ClinicalVisual() {
  const readings = [62, 70, 58, 74, 66, 52, 48]
  return (
    <div aria-hidden className="relative size-full overflow-hidden">
      <Backdrop />
      <div className="absolute inset-x-[7%] top-[9%] flex items-center gap-2">
        {['Phase 1', 'Phase 2', 'Phase 3', 'Phase 4'].map((p, i) => (
          <motion.div
            key={p}
            className="flex-1"
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15 * i, duration: 0.6, ease: EASE }}
          >
            <div className={cn('h-1.5 rounded-full', i < 2 ? 'bg-signal' : i === 2 ? 'bg-signal/40' : 'bg-line-strong')} />
            <p className="mt-2 font-mono text-[0.6rem] text-ink-faint">{p}</p>
          </motion.div>
        ))}
      </div>

      <Glass className="left-[7%] top-[30%] w-[58%] min-w-48">
        <p className="mb-3 flex justify-between font-mono text-[0.6rem] text-ink-faint">
          <span>Daily readings</span>
          <span>threshold</span>
        </p>
        <div className="relative h-24">
          <div className="absolute inset-x-0 top-[28%] border-t border-dashed border-destructive/60" />
          <svg viewBox="0 0 120 60" className="absolute inset-0 size-full" preserveAspectRatio="none">
            <motion.polyline
              points={readings.map((r, i) => `${i * 20},${60 - r * 0.7}`).join(' ')}
              fill="none"
              stroke="var(--signal)"
              strokeWidth="1.6"
              vectorEffect="non-scaling-stroke"
              initial={{ pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.6, ease: EASE, delay: 0.3 }}
            />
          </svg>
        </div>
      </Glass>

      <Glass className="bottom-[8%] right-[6%] w-[44%] min-w-44">
        <p className="mb-2.5 font-mono text-[0.6rem] text-ink-faint">Assessment result</p>
        <div className="flex gap-1.5">
          {['Accept', 'Amend', 'Monitor'].map((a, i) => (
            <span
              key={a}
              className={cn(
                'flex-1 rounded-md border px-2 py-1.5 text-center text-[0.7rem]',
                i === 0 ? 'border-transparent bg-signal text-signal-ink' : 'border-line-strong text-ink-soft',
              )}
            >
              {a}
            </span>
          ))}
        </div>
      </Glass>
    </div>
  )
}

function NutritionVisual() {
  const r = 34
  const c = 2 * Math.PI * r
  return (
    <div aria-hidden className="relative size-full overflow-hidden">
      <Backdrop />
      <Glass className="left-[7%] top-[10%] flex items-center gap-4">
        <svg viewBox="0 0 80 80" className="size-20 -rotate-90">
          <circle cx="40" cy="40" r={r} stroke="var(--line-strong)" strokeWidth="7" fill="none" />
          <motion.circle
            cx="40"
            cy="40"
            r={r}
            stroke="var(--signal)"
            strokeWidth="7"
            fill="none"
            strokeLinecap="round"
            strokeDasharray={c}
            initial={{ strokeDashoffset: c }}
            whileInView={{ strokeDashoffset: c * 0.35 }}
            viewport={{ once: true }}
            transition={{ duration: 1.6, ease: EASE }}
          />
        </svg>
        <div>
          <p className="font-mono text-[0.6rem] text-ink-faint">Protein today</p>
          <p className="text-xl font-medium tracking-tight">Within limit</p>
        </div>
      </Glass>

      <Glass className="left-[30%] top-[44%] flex items-center gap-3 !py-2.5">
        <span className="grid size-7 place-items-center rounded-full bg-surface-2 font-mono text-[0.6rem]">C</span>
        <span className="h-px w-8 bg-signal" />
        <span className="grid size-7 place-items-center rounded-full bg-signal font-mono text-[0.6rem] text-signal-ink">P</span>
        <span className="font-mono text-[0.6rem] text-ink-faint">Carer · Patient linked</span>
      </Glass>

      <Glass className="bottom-[8%] right-[6%] w-[52%] min-w-52">
        <p className="mb-2 font-mono text-[0.6rem] text-ink-faint">Food exchanges</p>
        {[3, 2, 1].map((n, i) => (
          <motion.div
            key={i}
            className="flex items-center justify-between border-t border-line py-2"
            initial={{ opacity: 0, y: 6 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 + i * 0.12 }}
          >
            <span className="h-1.5 rounded-full bg-line-strong" style={{ width: `${70 - i * 15}%` }} />
            <span className="flex gap-1">
              {Array.from({ length: n }).map((_, j) => (
                <span key={j} className="size-2.5 rounded-sm bg-signal/70" />
              ))}
            </span>
          </motion.div>
        ))}
      </Glass>
    </div>
  )
}

function InventoryVisual() {
  const reduce = useReducedMotion()
  const bars = [42, 64, 50, 78, 58, 88, 70]
  const nodes: Array<[number, number]> = [
    [80, 70],
    [320, 90],
    [110, 230],
    [300, 225],
  ]
  return (
    <div aria-hidden className="relative size-full overflow-hidden">
      <Backdrop />
      <svg viewBox="0 0 400 300" className="absolute inset-0 size-full" fill="none" preserveAspectRatio="xMidYMid slice">
        {nodes.map(([x, y], i) => (
          <g key={i}>
            <motion.path
              d={`M200 150 L${x} ${y}`}
              stroke="var(--signal)"
              strokeOpacity="0.45"
              strokeDasharray="4 6"
              initial={{ pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.4, delay: 0.2 + i * 0.15, ease: EASE }}
            />
            {!reduce && (
              <motion.circle
                r="3"
                fill="var(--signal)"
                animate={{ cx: [200, x], cy: [150, y], opacity: [0, 1, 0] }}
                transition={{ duration: 2.4, repeat: Infinity, delay: i * 0.6, ease: 'easeInOut' }}
              />
            )}
            <circle cx={x} cy={y} r="9" fill="var(--surface)" stroke="var(--line-strong)" />
            <circle cx={x} cy={y} r="3" fill="var(--ink)" />
          </g>
        ))}
        <circle cx="200" cy="150" r="22" fill="var(--signal)" fillOpacity="0.15" />
        <circle cx="200" cy="150" r="11" fill="var(--signal)" />
      </svg>
      <Glass className="bottom-[8%] right-[6%] w-[44%] min-w-40">
        <p className="mb-3 font-mono text-[0.6rem] text-ink-faint">Stock levels</p>
        <div className="flex h-14 items-end gap-1.5">
          {bars.map((h, i) => (
            <motion.span
              key={i}
              className="flex-1 rounded-sm bg-signal/70"
              initial={{ height: '8%' }}
              whileInView={{ height: `${h}%` }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 0.4 + i * 0.06, ease: EASE }}
            />
          ))}
        </div>
      </Glass>
    </div>
  )
}

const visuals: Record<ProjectVisual, () => ReactNode> = {
  transport: TransportVisual,
  clinical: ClinicalVisual,
  nutrition: NutritionVisual,
  inventory: InventoryVisual,
}

/* ========================================================================== */
/* Detail panel                                                               */
/* ========================================================================== */

function ProjectDetail({ project, onClose }: { project: Project; onClose: () => void }) {
  const { setLocked, scrollTo } = useSmoothScroll()
  const closeRef = useRef<HTMLButtonElement>(null)
  const Visual = visuals[project.visual]

  useEffect(() => {
    setLocked(true)
    closeRef.current?.focus()
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => {
      setLocked(false)
      window.removeEventListener('keydown', onKey)
    }
  }, [onClose, setLocked])

  const hasLinks = Boolean(project.liveUrl || project.repoUrl)

  return (
    <motion.div
      className="fixed inset-0 z-[70] flex items-end justify-center md:items-center md:p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <button
        type="button"
        aria-label="Close case study"
        className="absolute inset-0 bg-canvas/75 backdrop-blur-md"
        onClick={onClose}
      />
      <motion.article
        role="dialog"
        aria-modal="true"
        aria-labelledby="case-title"
        data-lenis-prevent
        className="relative max-h-[90svh] w-full max-w-4xl overflow-y-auto rounded-t-[1.75rem] border border-line-strong bg-surface shadow-2xl md:rounded-[1.75rem]"
        initial={{ y: 60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 40, opacity: 0 }}
        transition={{ duration: 0.6, ease: EASE }}
      >
        <div className="relative h-52 border-b border-line md:h-64">
          <Visual />
        </div>
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="glass absolute right-5 top-5 grid size-10 place-items-center rounded-full border border-line-strong"
        >
          <X className="size-4" />
        </button>

        <div className="p-6 md:p-10">
          <p className="eyebrow">{project.category}</p>
          <h3 id="case-title" className="mt-4 max-w-2xl text-[clamp(2rem,4.5vw,3.25rem)] leading-[1.02] tracking-[-0.035em]">
            {project.title}
          </h3>
          <dl className="mt-6 flex flex-wrap gap-x-10 gap-y-4 text-sm">
            {[
              ['Context', project.context],
              ['Role', project.role],
              ['Timeline', project.period],
            ].map(([k, v]) => (
              <div key={k}>
                <dt className="eyebrow mb-1">{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>

          <p className="mt-8 max-w-2xl text-lg leading-relaxed text-ink-soft">{project.description}</p>

          {project.metrics.length > 0 && (
            <dl className="mt-10 grid grid-cols-3 border-y border-line">
              {project.metrics.map((m) => (
                <div key={m.label} className="flex flex-col-reverse border-r border-line py-5 pr-4 last:border-r-0 [&:not(:first-child)]:pl-5">
                  <dt className="eyebrow mt-1.5">{m.label}</dt>
                  <dd className="text-2xl font-medium tracking-tight md:text-3xl">{m.value}</dd>
                </div>
              ))}
            </dl>
          )}

          <div className="mt-10 grid gap-10 md:grid-cols-[1.4fr_1fr]">
            <div>
              <p className="eyebrow mb-4">What I built</p>
              <ul className="space-y-3">
                {project.highlights.map((h) => (
                  <li key={h} className="flex gap-3 leading-relaxed">
                    <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-signal" />
                    {h}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="eyebrow mb-4">Stack</p>
              <div className="flex flex-wrap gap-2">
                {project.stack.map((s) => (
                  <span key={s} className="rounded-full border border-line px-3 py-1.5 font-mono text-xs">
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-x-5 gap-y-3 border-t border-line pt-8">
            {project.liveUrl && (
              <a href={project.liveUrl} target="_blank" rel="noreferrer" className="inline-flex h-11 items-center gap-2 rounded-full bg-ink px-5 text-sm font-medium text-canvas">
                Live demo <ArrowUpRight className="size-4" />
              </a>
            )}
            {project.repoUrl && (
              <a href={project.repoUrl} target="_blank" rel="noreferrer" className="inline-flex h-11 items-center gap-2 rounded-full border border-line-strong px-5 text-sm font-medium">
                <GitBranch className="size-4" /> Source
              </a>
            )}
            {!hasLinks && (
              <>
                <button
                  type="button"
                  onClick={() => {
                    onClose()
                    window.setTimeout(() => scrollTo('contact'), 300)
                  }}
                  className="inline-flex h-11 items-center gap-2 rounded-full bg-ink px-5 text-sm font-medium text-canvas"
                >
                  Discuss this project <ArrowUpRight className="size-4" />
                </button>
                {project.context !== 'Project' && (
                  <p className="text-xs text-ink-faint">Client system — code and data are confidential.</p>
                )}
              </>
            )}
          </div>
        </div>
      </motion.article>
    </motion.div>
  )
}

/* ========================================================================== */
/* Stacked case-study card                                                    */
/* ========================================================================== */

function CaseCard({
  project,
  index,
  total,
  progress,
  onOpen,
}: {
  project: Project
  index: number
  total: number
  progress: MotionValue<number>
  onOpen: () => void
}) {
  const reduce = useReducedMotion()
  // earlier cards recede slightly as later ones slide over them
  const scale = useTransform(progress, [index / total, 1], [1, 1 - (total - index - 1) * 0.035])
  const Visual = visuals[project.visual]

  return (
    <li className="md:sticky" style={{ top: `calc(6.5rem + ${index * 1.1}rem)` }}>
      <motion.article
        style={reduce ? undefined : { scale, transformOrigin: 'top center' }}
        className="group grid overflow-hidden rounded-[2rem] border border-line bg-surface shadow-[0_-20px_60px_-30px_rgb(0_0_0/0.35)] lg:min-h-[34rem] lg:grid-cols-12"
        aria-labelledby={`case-${project.slug}`}
      >
        <div className="flex flex-col justify-between gap-10 p-7 md:p-10 lg:col-span-5 lg:p-12">
          <div className="flex items-center justify-between gap-4">
            <span className="font-mono text-xs text-ink-faint">
              {String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
            </span>
            <span className="eyebrow text-right">{project.context}</span>
          </div>

          <div>
            <p className="eyebrow mb-4">{project.category}</p>
            <h3 id={`case-${project.slug}`} className="text-[clamp(1.9rem,3.4vw,3rem)] leading-[1.02] tracking-[-0.035em]">
              {project.title}
            </h3>
            <p className="mt-5 max-w-md leading-relaxed text-ink-soft">{project.summary}</p>
          </div>

          <div>
            {project.metrics.length > 0 ? (
              <dl className="grid grid-cols-3 gap-4 border-t border-line pt-6">
                {project.metrics.map((m) => (
                  <div key={m.label} className="flex flex-col-reverse">
                    <dt className="mt-1 text-[0.7rem] leading-tight text-ink-faint">{m.label}</dt>
                    <dd className="text-xl font-medium tracking-tight md:text-2xl">{m.value}</dd>
                  </div>
                ))}
              </dl>
            ) : (
              <p className="border-t border-line pt-6 font-mono text-xs text-ink-faint">{project.stack.join(' · ')}</p>
            )}
            <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
              <span className="font-mono text-xs text-ink-faint">{project.period}</span>
              <button
                type="button"
                onClick={onOpen}
                data-cursor="Read"
                className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-canvas transition-transform duration-500 hover:-translate-y-0.5"
              >
                Read case study <ArrowUpRight className="size-4 transition-transform duration-500 group-hover:rotate-45" />
              </button>
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={onOpen}
          data-cursor="Read"
          aria-label={`Open case study: ${project.title}`}
          className="relative min-h-[17rem] border-t border-line sm:min-h-[22rem] lg:col-span-7 lg:min-h-0 lg:border-l lg:border-t-0"
        >
          <div className="absolute inset-0 transition-transform duration-[1.4s] ease-[var(--ease-out-expo)] group-hover:scale-[1.03]">
            <Visual />
          </div>
          <span className="eyebrow absolute bottom-4 left-5 text-[0.6rem]">Illustration</span>
        </button>
      </motion.article>
    </li>
  )
}

export default function Work() {
  const [open, setOpen] = useState<Project | null>(null)
  const close = useCallback(() => setOpen(null), [])
  const { scrollTo } = useSmoothScroll()
  const listRef = useRef<HTMLOListElement>(null)
  const { scrollYProgress } = useScroll({ target: listRef, offset: ['start start', 'end end'] })

  return (
    <section id="work" aria-labelledby="work-title" className="py-24 md:py-32">
      <div className="container-x">
        <SectionHeader
          id="work-title"
          index="03"
          label="Selected work"
          title="Selected"
          italic="case studies."
          aside="Client platforms in healthcare and passenger transport, where I build and maintain the backends behind web portals and mobile apps."
        />

        <ol ref={listRef} className="space-y-6 md:space-y-10">
          {projects.map((p, i) => (
            <CaseCard
              key={p.slug}
              project={p}
              index={i}
              total={projects.length}
              progress={scrollYProgress}
              onOpen={() => setOpen(p)}
            />
          ))}
        </ol>

        <Reveal className="mt-10 flex flex-col items-start justify-between gap-4 rounded-[1.5rem] border border-dashed border-line-strong px-7 py-6 sm:flex-row sm:items-center">
          <p className="text-ink-soft">
            Client code is confidential, but I&apos;m happy to walk through architecture, decisions and trade-offs in a conversation.
          </p>
          <button
            type="button"
            onClick={() => scrollTo('contact')}
            className="inline-flex shrink-0 items-center gap-1.5 text-sm font-medium underline decoration-signal underline-offset-4"
          >
            Start a conversation <ArrowUpRight className="size-4" />
          </button>
        </Reveal>
      </div>

      <AnimatePresence>{open && <ProjectDetail project={open} onClose={close} />}</AnimatePresence>
    </section>
  )
}
