import { ArrowUp } from 'lucide-react'
import { Magnetic } from '@/components/motion/primitives'
import { useLocalTime } from '@/hooks/use-misc'
import { useSmoothScroll } from '@/hooks/use-smooth-scroll'
import { resumeUrl } from '@/lib/assets'
import { navigation, profile, socials } from '@/lib/constants'

export default function Footer() {
  const { scrollTo } = useSmoothScroll()
  const time = useLocalTime(profile.timeZone)

  return (
    <footer className="relative overflow-hidden border-t border-line pt-20">
      <div className="container-x">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="max-w-sm text-2xl leading-snug tracking-tight">
              {profile.role}, based in{' '}
              <span className="font-serif italic text-ink-soft">{profile.locationShort}</span>.
            </p>
            <p className="eyebrow mt-4 tabular-nums">Local time {time} IST</p>
          </div>

          <nav aria-label="Footer" className="md:col-span-3 md:col-start-7">
            <p className="eyebrow mb-4">Index</p>
            <ul className="grid grid-cols-2 gap-y-2 text-sm">
              {navigation.map((n) => (
                <li key={n.id}>
                  <a
                    href={`#${n.id}`}
                    onClick={(e) => {
                      e.preventDefault()
                      scrollTo(n.id)
                    }}
                    className="text-ink-soft transition-colors hover:text-ink"
                  >
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-3">
            <p className="eyebrow mb-4">Elsewhere</p>
            <ul className="space-y-2 text-sm">
              <li>
                <a href={`mailto:${profile.email}`} className="text-ink-soft hover:text-ink">
                  Email
                </a>
              </li>
              <li>
                <a href={`tel:+91${profile.phone}`} className="text-ink-soft hover:text-ink">
                  Phone
                </a>
              </li>
              {socials.map((s) => (
                <li key={s.label}>
                  <a href={s.href} target="_blank" rel="noreferrer" className="text-ink-soft hover:text-ink">
                    {s.label}
                  </a>
                </li>
              ))}
              {resumeUrl && (
                <li>
                  <a href={resumeUrl} download className="text-ink-soft hover:text-ink">
                    Résumé
                  </a>
                </li>
              )}
            </ul>
          </div>
        </div>

        <div className="mt-20 flex items-end justify-between gap-6">
          <p
            aria-hidden
            className="select-none whitespace-nowrap text-[clamp(3.5rem,15vw,14rem)] font-medium leading-[0.78] tracking-[-0.07em]"
          >
            {profile.firstName}{' '}
            <span className="font-serif font-normal italic tracking-[-0.03em] text-ink-soft">
              {profile.lastName}
            </span>
          </p>
          <Magnetic strength={0.4} className="mb-2 shrink-0">
            <button
              type="button"
              onClick={() => scrollTo(0)}
              aria-label="Back to top"
              className="grid size-14 place-items-center rounded-full border border-line-strong transition-colors hover:bg-ink hover:text-canvas md:size-20"
            >
              <ArrowUp className="size-5" />
            </button>
          </Magnetic>
        </div>

        <div className="mt-10 flex flex-wrap justify-between gap-4 border-t border-line py-6 font-mono text-xs text-ink-faint">
          <span>
            © {new Date().getFullYear()} {profile.name}
          </span>
          <span>Designed &amp; built with React, TypeScript &amp; Motion</span>
        </div>
      </div>
    </footer>
  )
}
