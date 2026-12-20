import { motion, useReducedMotion } from 'motion/react'
import type { ReactNode } from 'react'
import { Reveal, SectionHeader } from '@/components/motion/primitives'
import { usePointerSpotlight } from '@/hooks/use-misc'
import { cn } from '@/lib/utils'

/* ---------------------------- custom icons ---------------------------- */

const iconProps = {
  width: 28,
  height: 28,
  viewBox: '0 0 28 28',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.4,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  'aria-hidden': true,
}

const Icons = {
  api: (
    <svg {...iconProps}>
      <path d="M9 7 3 14l6 7M19 7l6 7-6 7" />
      <circle cx="14" cy="14" r="2.2" fill="currentColor" />
    </svg>
  ),
  web: (
    <svg {...iconProps}>
      <rect x="3" y="5" width="22" height="18" rx="3" />
      <path d="M3 10h22M8 15h6M8 18.5h10" />
    </svg>
  ),
  data: (
    <svg {...iconProps}>
      <ellipse cx="14" cy="7" rx="9" ry="3.2" />
      <path d="M5 7v14c0 1.8 4 3.2 9 3.2s9-1.4 9-3.2V7M5 14c0 1.8 4 3.2 9 3.2s9-1.4 9-3.2" />
    </svg>
  ),
  ai: (
    <svg {...iconProps}>
      <path d="M14 3.5 16.2 10 22.5 12l-6.3 2-2.2 6.5L11.8 14 5.5 12l6.3-2L14 3.5Z" />
      <path d="M21.5 19.5l.9 2.6 2.6.9-2.6.9-.9 2.6-.9-2.6-2.6-.9 2.6-.9.9-2.6Z" />
    </svg>
  ),
  cloud: (
    <svg {...iconProps}>
      <path d="M8.5 21a5 5 0 0 1-.6-9.96A7 7 0 0 1 21.5 12a4.5 4.5 0 0 1-.5 9H8.5Z" />
      <path d="m11.5 16.5 2.5-2.5 2.5 2.5M14 14v6" />
    </svg>
  ),
}

/* ---------------------------- mini visuals ---------------------------- */

const methodColor: Record<string, string> = {
  GET: 'text-emerald-700 dark:text-emerald-300',
  POST: 'text-sky-700 dark:text-sky-300',
  PUT: 'text-amber-700 dark:text-amber-300',
  DELETE: 'text-rose-700 dark:text-rose-300',
}

function EndpointsVisual() {
  const reduce = useReducedMotion()
  const rows = [
    ['GET', '/api/items'],
    ['POST', '/api/items'],
    ['PUT', '/api/items/{id}'],
    ['DELETE', '/api/items/{id}'],
  ] as const
  return (
    <div aria-hidden className="space-y-1.5 font-mono text-xs">
      {rows.map(([m, p], i) => (
        <div key={m} className="relative flex items-center gap-4 overflow-hidden rounded-lg border border-line px-3 py-2.5">
          {!reduce && (
            <motion.span
              className="absolute inset-0 bg-signal-soft"
              initial={{ opacity: 0 }}
              animate={{ opacity: [0, 1, 0] }}
              transition={{ duration: 1.4, repeat: Infinity, repeatDelay: 4.2, delay: i * 1.4 }}
            />
          )}
          <span className={cn('relative w-14 font-medium', methodColor[m])}>{m}</span>
          <span className="relative text-ink-soft">{p}</span>
          <span className="relative ml-auto text-ink-faint">{m === 'POST' ? '201' : m === 'DELETE' ? '204' : '200'}</span>
        </div>
      ))}
    </div>
  )
}

function PipelineVisual() {
  const reduce = useReducedMotion()
  const steps = ['Commit', 'Build', 'Test', 'Deploy']
  return (
    <div aria-hidden className="relative">
      <div className="absolute left-0 right-0 top-[18px] h-px bg-line-strong" />
      {!reduce && (
        <motion.span
          className="absolute top-[14px] size-2 rounded-full bg-signal shadow-[0_0_16px_var(--signal)]"
          animate={{ left: ['0%', '100%'] }}
          transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut', repeatDelay: 0.6 }}
        />
      )}
      <ol className="relative grid grid-cols-4">
        {steps.map((s, i) => (
          <li key={s} className={cn('flex flex-col gap-3', i === 3 ? 'items-end' : i === 0 ? 'items-start' : 'items-center')}>
            <span className="grid size-9 place-items-center rounded-full border border-line-strong bg-surface font-mono text-[0.65rem] text-ink-soft">
              0{i + 1}
            </span>
            <span className="font-mono text-[0.7rem] text-ink-soft">{s}</span>
          </li>
        ))}
      </ol>
      <div className="mt-5 flex items-center justify-between font-mono text-[0.7rem] text-ink-faint">
        <span>GitHub Actions</span>
        <span>→ Azure App Service</span>
      </div>
    </div>
  )
}

function TableVisual() {
  return (
    <div aria-hidden className="overflow-hidden rounded-lg border border-line font-mono text-[0.68rem]">
      <div className="grid grid-cols-[1fr_1.5fr_1fr] border-b border-line bg-surface-2 px-3 py-2 text-ink-faint">
        <span>Id</span>
        <span>Name</span>
        <span className="text-right">Qty</span>
      </div>
      {[0, 1, 2].map((r) => (
        <motion.div
          key={r}
          className="grid grid-cols-[1fr_1.5fr_1fr] items-center border-b border-line px-3 py-2 last:border-b-0"
          initial={{ opacity: 0, x: -10 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 + r * 0.12, duration: 0.6 }}
        >
          <span className="text-ink-faint">{r + 1}</span>
          <span className="h-1.5 rounded-full bg-line-strong" style={{ width: `${80 - r * 18}%` }} />
          <span className="ml-auto h-1.5 w-6 rounded-full bg-signal/50" />
        </motion.div>
      ))}
    </div>
  )
}

function BrowserVisual() {
  return (
    <div aria-hidden className="overflow-hidden rounded-lg border border-line">
      <div className="flex items-center gap-1.5 border-b border-line bg-surface-2 px-3 py-2">
        <span className="size-1.5 rounded-full bg-line-strong" />
        <span className="size-1.5 rounded-full bg-line-strong" />
        <span className="size-1.5 rounded-full bg-line-strong" />
        <span className="ml-2 h-2 w-24 rounded-full bg-line" />
      </div>
      <div className="grid grid-cols-[0.7fr_2fr] gap-2 p-3">
        <div className="space-y-1.5">
          {[0, 1, 2, 3].map((i) => (
            <span key={i} className={cn('block h-1.5 rounded-full', i === 1 ? 'bg-signal/60' : 'bg-line-strong')} />
          ))}
        </div>
        <div className="space-y-2">
          <span className="block h-8 rounded-md bg-signal-soft" />
          <div className="grid grid-cols-3 gap-1.5">
            {[0, 1, 2].map((i) => (
              <span key={i} className="block h-6 rounded-md bg-line" />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

function AgentVisual() {
  const reduce = useReducedMotion()
  const lines: Array<[string, string]> = [
    ['>', 'add carer email to patient endpoint'],
    ['+', 'PatientDto.CarerEmail'],
    ['+', 'map + validate in PatientService'],
    ['✓', 'build · review · test'],
  ]
  return (
    <div aria-hidden className="overflow-hidden rounded-lg border border-line font-mono text-[0.7rem]">
      <div className="flex items-center gap-2 border-b border-line bg-surface-2 px-3 py-2 text-ink-faint">
        <span className="size-1.5 rounded-full bg-line-strong" />
        <span className="size-1.5 rounded-full bg-line-strong" />
        <span className="ml-1">agent session</span>
      </div>
      <div className="space-y-1.5 p-3">
        {lines.map(([sym, text], i) => (
          <motion.p
            key={text}
            className="flex gap-3"
            initial={{ opacity: 0, x: -6 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: reduce ? 0 : 0.25 + i * 0.35, duration: 0.4 }}
          >
            <span className={sym === '+' ? 'text-emerald-700 dark:text-emerald-300' : sym === '✓' ? 'text-signal' : 'text-ink-faint'}>
              {sym}
            </span>
            <span className={i === 0 ? 'text-ink' : 'text-ink-soft'}>{text}</span>
          </motion.p>
        ))}
      </div>
    </div>
  )
}

/* ------------------------------- cards ------------------------------- */

function ServiceCard({
  icon,
  title,
  body,
  visual,
  className,
  index,
  wide = false,
}: {
  icon: ReactNode
  title: string
  body: string
  visual: ReactNode
  className?: string
  index: number
  wide?: boolean
}) {
  const ref = usePointerSpotlight<HTMLElement>()
  return (
    <Reveal delay={index * 0.08} className={className}>
      <article
        ref={ref}
        className={cn(
          'card-spotlight group flex h-full flex-col justify-between gap-10 overflow-hidden rounded-[1.5rem] border border-line bg-surface p-6 transition-[border-color,transform] duration-500 hover:-translate-y-1 hover:border-line-strong md:p-8',
          wide && 'md:grid md:grid-cols-2 md:gap-x-16',
        )}
      >
        <div className={cn('flex items-start justify-between', wide && 'md:col-span-2')}>
          <span className="grid size-12 place-items-center rounded-xl border border-line text-signal transition-transform duration-500 group-hover:rotate-[-8deg] group-hover:scale-110">
            {icon}
          </span>
          <span className="font-mono text-xs text-ink-faint">0{index + 1}</span>
        </div>
        <div className={cn('max-w-md', wide && 'md:order-last md:w-full md:max-w-lg md:justify-self-end md:self-end')}>
          {visual}
        </div>
        <div className={cn(wide && 'md:self-end')}>
          <h3 className="text-2xl tracking-tight md:text-[1.7rem]">{title}</h3>
          <p className="mt-2 max-w-md leading-relaxed text-ink-soft">{body}</p>
        </div>
      </article>
    </Reveal>
  )
}

export default function Services() {
  return (
    <section id="services" aria-labelledby="services-title" className="py-24 md:py-32">
      <div className="container-x">
        <SectionHeader
          id="services-title"
          index="02"
          label="What I do"
          title="Specialised in .NET,"
          italic="building anything."
          aside="My depth is .NET — APIs, data and deployment. With AI-assisted engineering, I take on whatever else a product needs."
        />
        <div className="grid gap-4 md:grid-cols-12 md:gap-5">
          <ServiceCard
            index={0}
            className="md:col-span-7"
            icon={Icons.api}
            title="Backend & APIs"
            body="Secure, well-structured RESTful Web APIs with ASP.NET Core — authentication, role permissions, business rules and background jobs."
            visual={<EndpointsVisual />}
          />
          <ServiceCard
            index={1}
            className="md:col-span-5"
            icon={Icons.data}
            title="Data access layers"
            body="Robust data layers with C# and Entity Framework Core on SQL Server — from schema to queries."
            visual={<TableVisual />}
          />
          <ServiceCard
            index={2}
            className="md:col-span-5"
            icon={Icons.web}
            title="Web applications"
            body="Web applications with C# and ASP.NET MVC, built and tested end to end."
            visual={<BrowserVisual />}
          />
          <ServiceCard
            index={3}
            className="md:col-span-7"
            icon={Icons.cloud}
            title="CI/CD & cloud"
            body="Automated pipelines with GitHub Actions and deployments to Azure App Services, with performance tuned through async code and caching."
            visual={<PipelineVisual />}
          />
          <ServiceCard
            index={4}
            className="md:col-span-12"
            wide
            icon={Icons.ai}
            title="Any app, AI-assisted"
            body="Claude Code and OpenCode extend my reach beyond .NET — web front-ends, mobile apps, internal tools and automations. AI speeds up the build; I own the design, the review and the testing."
            visual={<AgentVisual />}
          />
        </div>
      </div>
    </section>
  )
}
