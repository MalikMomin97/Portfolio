import { motion, useScroll, useTransform } from 'motion/react'
import { useRef } from 'react'
import {
  Counter,
  EASE,
  Reveal,
  ScrollWords,
  SectionHeader,
} from '@/components/motion/primitives'
import { profilePhotoUrl } from '@/lib/assets'
import { experiences, profile, projects, skills } from '@/lib/constants'
import { yearsSince } from '@/lib/dates'

const firstStart = [...experiences].sort((a, b) => a.start.localeCompare(b.start))[0].start

const stats = [
  { value: yearsSince(firstStart), suffix: '+', label: 'Years building with .NET' },
  { value: projects.filter((p) => p.context.startsWith('Client')).length, suffix: '', label: 'Client platforms' },
  { value: new Set(experiences.map((e) => e.company)).size, suffix: '', label: 'Companies' },
  { value: skills.length, suffix: '', label: 'Core technologies' },
]

const principles = [
  {
    title: 'Clean, maintainable code',
    body: 'Readable structure and clear boundaries, so a codebase stays easy to change long after it ships.',
  },
  {
    title: 'Performance by design',
    body: 'Asynchronous programming and caching considered from the start rather than bolted on later.',
  },
  {
    title: 'AI-assisted, human-owned',
    body: 'Claude Code and OpenCode help me move faster — but every change is understood, reviewed and tested before it ships.',
  },
  {
    title: 'Always learning',
    body: 'Specialised in .NET, never limited by it — I pick up whatever the product needs.',
  },
]

function Portrait() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const innerY = useTransform(scrollYProgress, [0, 1], ['-8%', '8%'])

  return (
    <motion.div
      ref={ref}
      className="relative aspect-[4/5] overflow-hidden rounded-[1.75rem] border border-line bg-surface"
      initial={{ clipPath: 'inset(18% 18% 18% 18% round 1.75rem)' }}
      whileInView={{ clipPath: 'inset(0% 0% 0% 0% round 1.75rem)' }}
      viewport={{ once: true, margin: '0px 0px -15% 0px' }}
      transition={{ duration: 1.3, ease: EASE }}
    >
      <motion.div style={{ y: innerY }} className="absolute -inset-[10%]">
        {profilePhotoUrl ? (
          <img
            src={profilePhotoUrl}
            alt={`Portrait of ${profile.name}`}
            loading="lazy"
            decoding="async"
            className="size-full object-cover"
          />
        ) : (
          <div aria-hidden className="relative size-full">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_25%,var(--aurora-1),transparent_55%),radial-gradient(circle_at_75%_80%,var(--aurora-2),transparent_55%)]" />
            <div className="bg-grid absolute inset-0 opacity-70" />
            <span className="absolute inset-0 grid place-items-center font-serif text-[clamp(8rem,22vw,15rem)] italic leading-none tracking-[-0.06em] text-ink/90">
              mm
            </span>
          </div>
        )}
      </motion.div>
      <div className="glass absolute inset-x-4 bottom-4 flex items-center justify-between rounded-2xl border border-line px-4 py-3">
        <div>
          <p className="text-sm font-medium">{profile.name}</p>
          <p className="font-mono text-[0.68rem] text-ink-faint">
            {profile.locationShort} — {profile.postalCode}
          </p>
        </div>
        <span className="font-mono text-[0.68rem] text-signal">.NET Specialist</span>
      </div>
    </motion.div>
  )
}

export default function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="py-24 md:py-32">
      <div className="container-x">
        <SectionHeader
          id="about-title"
          index="01"
          label="About"
          title="Clean code,"
          italic="built to last."
        />

        <div className="grid gap-14 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <Portrait />
            </div>
          </div>

          <div className="lg:col-span-7 lg:col-start-6">
            <ScrollWords
              className="text-[clamp(1.6rem,3.2vw,2.75rem)] leading-[1.18] tracking-tight"
              text="A software engineer specialising in .NET — APIs, backends and data — who uses AI-assisted engineering to build whatever a product needs, from web and mobile apps to internal tools. Today that means client platforms in healthcare and passenger transport."
            />

            <div className="mt-14 grid gap-8 text-ink-soft sm:grid-cols-2">
              <Reveal>
                <p className="leading-relaxed">
                  My foundation is .NET — designing RESTful Web APIs with ASP.NET
                  Core and robust data access layers with Entity Framework
                  Core — and I own features end to end: clinical
                  rule checks, live journey tracking, payments, bulk imports,
                  document generation and push notifications.
                </p>
              </Reveal>
              <Reveal delay={0.1}>
                <p className="leading-relaxed">
                  Beyond .NET, I use AI-assisted tools like Claude Code and
                  OpenCode to build across the stack — web front-ends, mobile
                  apps and internal tools — while staying accountable for every
                  change: reviewed, built and tested. I&apos;m committed to
                  writing clean, maintainable code and staying current with the
                  latest development practices.
                </p>
              </Reveal>
            </div>

            {/* stats */}
            <dl className="mt-16 grid grid-cols-2 border-t border-line md:grid-cols-4">
              {stats.map((s, i) => (
                <Reveal
                  key={s.label}
                  delay={i * 0.08}
                  className="flex flex-col-reverse border-b border-line py-6 pr-4 md:border-b-0 md:border-r md:last:border-r-0 md:[&:not(:first-child)]:pl-6"
                >
                  <dt className="eyebrow mt-2">{s.label}</dt>
                  <dd className="text-5xl font-medium tracking-tight md:text-6xl">
                    <Counter to={s.value} suffix={s.suffix} />
                  </dd>
                </Reveal>
              ))}
            </dl>

            {/* philosophy */}
            <div className="mt-20">
              <Reveal className="eyebrow mb-6">How I work</Reveal>
              <ol className="divide-y divide-line border-y border-line">
                {principles.map((p, i) => (
                  <Reveal
                    as="li"
                    key={p.title}
                    delay={i * 0.06}
                    className="group grid gap-2 py-6 md:grid-cols-[3rem_1fr_1.4fr] md:items-baseline md:gap-6"
                  >
                    <span className="font-mono text-xs text-signal">0{i + 1}</span>
                    <h3 className="text-xl tracking-tight transition-transform duration-500 group-hover:translate-x-1">
                      {p.title}
                    </h3>
                    <p className="text-ink-soft">{p.body}</p>
                  </Reveal>
                ))}
              </ol>
            </div>

            {/* languages */}
            <Reveal className="mt-12 flex flex-wrap items-center gap-3">
              <span className="eyebrow mr-2">Languages</span>
              {profile.languages.map((l) => (
                <span
                  key={l}
                  className="rounded-full border border-line px-4 py-1.5 text-sm text-ink-soft"
                >
                  {l}
                </span>
              ))}
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
