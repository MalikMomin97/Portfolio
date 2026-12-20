import { skills } from '@/lib/constants'

/** Infinite ribbon of the real tech stack, between hero and about. */
export default function Marquee() {
  const items = skills.map((s) => s.name)
  const row = (hidden: boolean) => (
    <ul
      aria-hidden={hidden || undefined}
      className="flex shrink-0 items-center gap-10 pr-10 md:gap-16 md:pr-16"
    >
      {items.map((name, i) => (
        <li key={name} className="flex items-center gap-10 md:gap-16">
          <span
            className={
              i % 2
                ? 'font-serif italic text-ink-soft'
                : 'font-medium tracking-tight text-ink'
            }
          >
            {name}
          </span>
          <span className="text-[0.5em] text-signal">✦</span>
        </li>
      ))}
    </ul>
  )

  return (
    <section
      aria-label="Technologies I work with"
      className="group relative overflow-hidden border-y border-line py-6 text-[clamp(1.5rem,3.5vw,2.75rem)] md:py-8"
    >
      <div className="flex w-max animate-marquee [--marquee-duration:80s] group-hover:[animation-play-state:paused]">
        {row(false)}
        {row(true)}
      </div>
      <div aria-hidden className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-canvas to-transparent" />
      <div aria-hidden className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-canvas to-transparent" />
    </section>
  )
}
