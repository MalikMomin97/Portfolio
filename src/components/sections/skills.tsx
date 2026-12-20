import { AnimatePresence, LayoutGroup, motion } from 'motion/react'
import { useState } from 'react'
import type { Skill, SkillCategory } from '@/lib/constants'
import { EASE, Reveal, SectionHeader } from '@/components/motion/primitives'
import { usePointerSpotlight } from '@/hooks/use-misc'
import { skillCategories, skills, softSkills } from '@/lib/constants'
import { cn } from '@/lib/utils'

type Filter = 'All' | SkillCategory

function SkillCard({ skill }: { skill: Skill }) {
  const ref = usePointerSpotlight<HTMLElement>()
  return (
    <motion.li
      layout
      initial={{ opacity: 0, scale: 0.92 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.92 }}
      transition={{ duration: 0.5, ease: EASE }}
    >
      <article
        ref={ref}
        tabIndex={0}
        aria-label={`${skill.name}: ${skill.description}`}
        className="card-spotlight group relative flex min-h-52 flex-col justify-between gap-6 overflow-hidden rounded-[1.25rem] border border-line bg-surface p-5 transition-colors duration-500 hover:border-line-strong focus-visible:border-signal md:aspect-[4/5] md:min-h-0 md:gap-0 md:p-6"
      >
        <div className="flex items-start justify-between">
          <span className="font-mono text-[0.65rem] uppercase tracking-wider text-ink-faint">
            {skill.category}
          </span>
          <span className="size-1.5 rounded-full bg-signal opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100" />
        </div>

        <span
          aria-hidden
          className="font-serif text-[clamp(3rem,7vw,5rem)] italic leading-none tracking-[-0.04em] text-ink transition-[color,transform] duration-700 ease-[var(--ease-out-expo)] md:group-hover:scale-90 md:group-hover:text-signal md:group-focus-visible:scale-90 md:group-focus-visible:text-signal"
        >
          {skill.glyph}
        </span>

        <div>
          <h3 className="text-base font-medium tracking-tight md:text-lg">{skill.name}</h3>
          <p className="mt-1.5 text-xs leading-relaxed text-ink-soft md:grid md:grid-rows-[0fr] md:text-sm md:opacity-0 md:transition-all md:duration-500 md:ease-[var(--ease-out-expo)] md:group-hover:grid-rows-[1fr] md:group-hover:opacity-100 md:group-focus-visible:grid-rows-[1fr] md:group-focus-visible:opacity-100">
            <span className="min-h-0 overflow-hidden">
            {skill.description}</span>
          </p>
        </div>
      </article>
    </motion.li>
  )
}

export default function Skills() {
  const [filter, setFilter] = useState<Filter>('All')
  const filters: Array<Filter> = ['All', ...skillCategories]
  const visible = filter === 'All' ? skills : skills.filter((s) => s.category === filter)

  return (
    <section id="skills" aria-labelledby="skills-title" className="py-24 md:py-32">
      <div className="container-x">
        <SectionHeader
          id="skills-title"
          index="05"
          label="Stack"
          title="Tools of"
          italic="the trade."
          aside="Technologies I use in production, grouped by where they sit in the stack. Hover or focus a card for how I use it."
        />

        <Reveal className="mb-8">
          <LayoutGroup id="skill-filter">
            <div role="group" aria-label="Filter skills by category" className="flex flex-wrap gap-2">
              {filters.map((f) => {
                const count = f === 'All' ? skills.length : skills.filter((s) => s.category === f).length
                const active = filter === f
                return (
                  <button
                    key={f}
                    type="button"
                    onClick={() => setFilter(f)}
                    aria-pressed={active}
                    className={cn(
                      'relative isolate rounded-full border px-4 py-2 text-sm transition-colors',
                      active ? 'border-transparent text-canvas' : 'border-line text-ink-soft hover:border-line-strong hover:text-ink',
                    )}
                  >
                    {active && (
                      <motion.span
                        layoutId="skill-filter-pill"
                        className="absolute inset-0 -z-10 rounded-full bg-ink"
                        transition={{ type: 'spring', stiffness: 400, damping: 34 }}
                      />
                    )}
                    {f}
                    <sup className="ml-1 font-mono text-[0.6rem] opacity-60">{count}</sup>
                  </button>
                )
              })}
            </div>
          </LayoutGroup>
        </Reveal>

        <motion.ul layout className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:gap-4 lg:grid-cols-4 xl:grid-cols-5">
          <AnimatePresence mode="popLayout">
            {visible.map((s) => (
              <SkillCard key={s.name} skill={s} />
            ))}
          </AnimatePresence>
        </motion.ul>

        {/* soft skills */}
        <div className="mt-24">
          <Reveal className="eyebrow mb-6">Beyond the code</Reveal>
          <ul className="grid border-t border-line sm:grid-cols-2 lg:grid-cols-4">
            {softSkills.map((s, i) => (
              <Reveal
                as="li"
                key={s.name}
                delay={i * 0.07}
                className="group border-b border-line py-7 sm:pr-8 lg:border-b-0 lg:border-r lg:px-6 lg:first:pl-0 lg:last:border-r-0"
              >
                <span className="font-mono text-xs text-signal">0{i + 1}</span>
                <h3 className="mt-4 text-xl tracking-tight transition-colors group-hover:text-signal">
                  {s.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">{s.description}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
