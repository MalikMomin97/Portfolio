import { motion, useInView, useScroll, useSpring } from 'motion/react'
import { useRef } from 'react'
import type { Experience as Exp } from '@/lib/constants'
import { EASE, Reveal, SectionHeader } from '@/components/motion/primitives'
import { experiences } from '@/lib/constants'
import { formatDuration, formatMonth, monthsBetween } from '@/lib/dates'
import { cn } from '@/lib/utils'

function TimelineItem({ exp, index }: { exp: Exp; index: number }) {
  const ref = useRef<HTMLLIElement>(null)
  const inView = useInView(ref, { margin: '0px 0px -45% 0px' })
  const current = exp.end === null
  const duration = formatDuration(monthsBetween(exp.start, exp.end))

  return (
    <li ref={ref} className="relative pb-16 pl-10 last:pb-0 md:pl-16">
      {/* node */}
      <span
        aria-hidden
        className={cn(
          'absolute left-0 top-1.5 grid size-[15px] place-items-center rounded-full border bg-canvas transition-colors duration-500',
          inView ? 'border-signal' : 'border-line-strong',
        )}
      >
        <span
          className={cn(
            'size-[7px] rounded-full transition-all duration-500',
            inView ? 'scale-100 bg-signal' : 'scale-0 bg-line-strong',
          )}
        />
        {current && (
          <span className="absolute inset-0 animate-pulse-ring rounded-full border border-signal" />
        )}
      </span>

      <Reveal y={24}>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-xs text-ink-faint">
          <time dateTime={exp.start}>{formatMonth(exp.start)}</time>
          <span aria-hidden className="h-px w-6 bg-line-strong" />
          <time dateTime={exp.end ?? undefined}>{formatMonth(exp.end)}</time>
          <span className="rounded-full border border-line px-2.5 py-0.5">{duration}</span>
          <span
            className={cn(
              'rounded-full px-2.5 py-0.5',
              current ? 'bg-signal text-signal-ink' : 'border border-line',
            )}
          >
            {current ? 'Current role' : exp.type}
          </span>
        </div>

        <h3 className="mt-5 text-[clamp(1.6rem,3vw,2.4rem)] leading-tight tracking-tight">
          {exp.title}
          <span className="text-ink-faint"> at </span>
          <span className="font-serif italic text-ink-soft">{exp.company}</span>
        </h3>

        <p className="mt-4 max-w-2xl leading-relaxed text-ink-soft">{exp.description}</p>

        <ul className="mt-7 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-3">
          {exp.achievements.map((a, i) => (
            <motion.li
              key={a}
              className="bg-surface p-5 text-sm leading-relaxed"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '0px 0px -10% 0px' }}
              transition={{ duration: 0.7, ease: EASE, delay: 0.1 + i * 0.08 }}
            >
              <span className="mb-3 block font-mono text-[0.65rem] text-signal">
                {String(index + 1).padStart(2, '0')}.{i + 1}
              </span>
              {a}
            </motion.li>
          ))}
        </ul>
      </Reveal>
    </li>
  )
}

export default function Experience() {
  const listRef = useRef<HTMLOListElement>(null)
  const { scrollYProgress } = useScroll({
    target: listRef,
    offset: ['start 0.65', 'end 0.6'],
  })
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 30 })

  const companies = new Set(experiences.map((e) => e.company)).size
  const earliest = [...experiences].sort((a, b) => a.start.localeCompare(b.start))[0]

  return (
    <section id="experience" aria-labelledby="experience-title" className="py-24 md:py-32">
      <div className="container-x">
        <SectionHeader
          id="experience-title"
          index="04"
          label="Experience"
          title="My professional"
          italic="journey."
        />

        <div className="grid gap-14 lg:grid-cols-12">
          <aside className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <Reveal>
                <p className="text-2xl leading-snug tracking-tight">
                  {experiences.length} roles across {companies} companies since{' '}
                  <span className="font-serif italic text-ink-soft">{formatMonth(earliest.start)}</span>
                  , growing from internships into a full-time .NET engineering role.
                </p>
              </Reveal>
              <Reveal delay={0.1}>
                <ul className="mt-8 space-y-3 border-t border-line pt-6 text-sm">
                  {experiences.map((e) => (
                    <li key={e.start} className="flex justify-between gap-4 text-ink-soft">
                      <span className="text-ink">{e.company}</span>
                      <span className="font-mono text-xs">{e.period}</span>
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>
          </aside>

          <div className="relative lg:col-span-8">
            <span aria-hidden className="absolute bottom-0 left-[7px] top-2 w-px bg-line" />
            <motion.span
              aria-hidden
              className="absolute bottom-0 left-[7px] top-2 w-px origin-top bg-signal"
              style={{ scaleY }}
            />
            <ol ref={listRef} className="relative">
              {experiences.map((exp, i) => (
                <TimelineItem key={`${exp.company}-${exp.start}`} exp={exp} index={i} />
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  )
}
