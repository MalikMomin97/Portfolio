import { Reveal, SectionHeader } from '@/components/motion/primitives'
import { education } from '@/lib/constants'

export default function Education() {
  return (
    <section id="education" aria-labelledby="education-title" className="py-24 md:py-32">
      <div className="container-x">
        <SectionHeader
          id="education-title"
          index="06"
          label="Education"
          title="Where it"
          italic="started."
        />

        <ol className="border-t border-line">
          {education.map((edu, i) => (
            <Reveal as="li" key={edu.degree} delay={i * 0.07} className="border-b border-line">
              <div className="group relative grid items-baseline gap-3 overflow-hidden py-8 md:grid-cols-12 md:gap-6 md:py-10">
                <span
                  aria-hidden
                  className="absolute inset-0 -z-10 origin-left scale-x-0 bg-surface transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:scale-x-100"
                />
                <span className="font-serif text-5xl italic leading-none text-ink-faint transition-colors duration-500 group-hover:text-signal md:col-span-2 md:pl-4 md:text-6xl">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <div className="md:col-span-7">
                  <h3 className="text-[clamp(1.4rem,2.6vw,2.1rem)] leading-tight tracking-tight transition-transform duration-500 md:group-hover:translate-x-2">
                    {edu.degree}
                  </h3>
                  <p className="mt-2 text-ink-soft">{edu.institution}</p>
                </div>
                <div className="md:col-span-3 md:pr-4 md:text-right">
                  <span className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-1.5 font-mono text-xs">
                    {edu.percentage !== 'Completed' && <span className="text-ink-faint">Score</span>}
                    {edu.percentage}
                  </span>
                </div>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}
