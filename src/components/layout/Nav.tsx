import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
} from 'motion/react'
import { ArrowUpRight, Moon, Sun } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { EASE, Magnetic } from '@/components/motion/primitives'
import { useActiveSection } from '@/hooks/use-misc'
import { useSmoothScroll } from '@/hooks/use-smooth-scroll'
import { useTheme } from '@/hooks/use-theme'
import { navigation, primaryNavigation, profile, socials } from '@/lib/constants'
import { resumeUrl } from '@/lib/assets'
import { cn } from '@/lib/utils'

const sectionIds = ['home', ...navigation.map((n) => n.id)] as const

export function ThemeToggle({ className }: { className?: string }) {
  const { theme, toggle } = useTheme()
  const isDark = theme === 'dark'
  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={`Switch to ${isDark ? 'light' : 'dark'} theme`}
      className={cn(
        'relative grid size-10 place-items-center overflow-hidden rounded-full border border-line text-ink-soft transition-colors hover:border-line-strong hover:text-ink',
        className,
      )}
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={theme}
          initial={{ y: 14, rotate: -90, opacity: 0 }}
          animate={{ y: 0, rotate: 0, opacity: 1 }}
          exit={{ y: -14, rotate: 90, opacity: 0 }}
          transition={{ duration: 0.35, ease: EASE }}
        >
          {isDark ? <Moon className="size-4" /> : <Sun className="size-4" />}
        </motion.span>
      </AnimatePresence>
    </button>
  )
}

function NavLink({
  id,
  label,
  active,
  onNavigate,
}: {
  id: string
  label: string
  active: boolean
  onNavigate: (id: string) => void
}) {
  return (
    <a
      href={`#${id}`}
      onClick={(e) => {
        e.preventDefault()
        onNavigate(id)
      }}
      aria-current={active ? 'true' : undefined}
      className={cn(
        'relative isolate rounded-full px-4 py-2 text-sm transition-colors',
        active ? 'text-ink' : 'text-ink-soft hover:text-ink',
      )}
    >
      {active && (
        <motion.span
          layoutId="nav-active"
          className="absolute inset-0 -z-10 rounded-full bg-surface-2 ring-1 ring-line"
          transition={{ type: 'spring', stiffness: 380, damping: 32 }}
        />
      )}
      {label}
    </a>
  )
}

export default function Nav() {
  const { scrollTo, setLocked } = useSmoothScroll()
  const active = useActiveSection(sectionIds)
  const { scrollY } = useScroll()
  const [hidden, setHidden] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const menuButtonRef = useRef<HTMLButtonElement>(null)

  useMotionValueEvent(scrollY, 'change', (y) => {
    const prev = scrollY.getPrevious() ?? 0
    setScrolled(y > 40)
    setHidden(y > prev && y > 480)
  })

  useEffect(() => {
    setLocked(menuOpen)
    if (!menuOpen) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMenuOpen(false)
        menuButtonRef.current?.focus()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [menuOpen, setLocked])

  const navigate = (id: string) => {
    setMenuOpen(false)
    // let the menu start closing before scrolling
    window.setTimeout(() => scrollTo(id), menuOpen ? 250 : 0)
  }

  return (
    <>
      <motion.header
        className="fixed inset-x-0 top-0 z-50"
        animate={{ y: hidden && !menuOpen ? '-110%' : '0%' }}
        transition={{ duration: 0.5, ease: EASE }}
      >
        <div
          className={cn(
            'absolute inset-0 -z-10 border-b transition-all duration-500',
            scrolled && !menuOpen
              ? 'glass border-line'
              : 'border-transparent bg-transparent',
          )}
        />
        <div className="container-x flex h-18 items-center justify-between gap-4 py-3">
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault()
              navigate('home')
            }}
            className="group relative z-10 flex items-center gap-3"
            aria-label={`${profile.name} — back to top`}
          >
            <span className="grid size-10 place-items-center rounded-full bg-ink font-serif text-lg italic text-canvas transition-transform duration-500 group-hover:rotate-[-12deg]">
              m
            </span>
            <span className="hidden text-sm font-medium leading-tight sm:block">
              {profile.shortName}
              <span className="block font-mono text-[0.68rem] tracking-wide text-ink-faint">
                .NET Specialist
              </span>
            </span>
          </a>

          <nav
            aria-label="Primary"
            className="glass absolute left-1/2 hidden -translate-x-1/2 items-center gap-0.5 rounded-full border border-line p-1 lg:flex"
          >
            {primaryNavigation.map((item) => (
              <NavLink
                key={item.id}
                id={item.id}
                label={item.label}
                active={active === item.id}
                onNavigate={navigate}
              />
            ))}
          </nav>

          <div className="relative z-10 flex items-center gap-2">
            <ThemeToggle />
            <Magnetic className="hidden md:inline-block">
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault()
                  navigate('contact')
                }}
                className="group inline-flex h-10 items-center gap-1.5 rounded-full bg-ink px-5 text-sm font-medium text-canvas transition-transform"
              >
                Let&apos;s talk
                <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:rotate-45" />
              </a>
            </Magnetic>
            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setMenuOpen((o) => !o)}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              className="relative grid size-10 place-items-center rounded-full border border-line lg:hidden"
            >
              <span className="relative block h-3 w-4">
                <motion.span
                  className="absolute left-0 top-0 h-[1.5px] w-full rounded bg-ink"
                  animate={menuOpen ? { top: '50%', rotate: 45 } : { top: '0%', rotate: 0 }}
                  transition={{ duration: 0.35, ease: EASE }}
                />
                <motion.span
                  className="absolute bottom-0 left-0 h-[1.5px] w-full rounded bg-ink"
                  animate={
                    menuOpen ? { bottom: '50%', rotate: -45 } : { bottom: '0%', rotate: 0 }
                  }
                  transition={{ duration: 0.35, ease: EASE }}
                />
              </span>
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {menuOpen && (
          <MobileMenu active={active} onNavigate={navigate} />
        )}
      </AnimatePresence>
    </>
  )
}

function MobileMenu({
  active,
  onNavigate,
}: {
  active: string
  onNavigate: (id: string) => void
}) {
  const firstLink = useRef<HTMLAnchorElement>(null)
  useEffect(() => {
    firstLink.current?.focus({ preventScroll: true })
  }, [])

  return (
    <motion.div
      id="mobile-menu"
      role="dialog"
      aria-modal="true"
      aria-label="Site navigation"
      className="fixed inset-0 z-40 flex flex-col bg-canvas pt-24 lg:hidden"
      initial={{ clipPath: 'circle(0% at calc(100% - 2.5rem) 2.25rem)' }}
      animate={{ clipPath: 'circle(150% at calc(100% - 2.5rem) 2.25rem)' }}
      exit={{ clipPath: 'circle(0% at calc(100% - 2.5rem) 2.25rem)' }}
      transition={{ duration: 0.7, ease: EASE }}
    >
      <nav aria-label="Mobile" className="container-x flex-1 overflow-y-auto">
        <ul className="border-t border-line">
          {navigation.map((item, i) => (
            <motion.li
              key={item.id}
              className="border-b border-line"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              transition={{ duration: 0.6, ease: EASE, delay: 0.12 + i * 0.045 }}
            >
              <a
                ref={i === 0 ? firstLink : undefined}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault()
                  onNavigate(item.id)
                }}
                className="flex items-baseline justify-between py-3.5"
              >
                <span
                  className={cn(
                    'text-[clamp(2rem,9vw,3.25rem)] leading-none tracking-tight',
                    active === item.id && 'font-serif italic text-signal',
                  )}
                >
                  {item.label}
                </span>
                <span className="font-mono text-xs text-ink-faint">
                  0{i + 1}
                </span>
              </a>
            </motion.li>
          ))}
        </ul>
      </nav>
      <motion.div
        className="container-x flex flex-wrap items-center justify-between gap-4 border-t border-line py-6 text-sm text-ink-soft"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, transition: { delay: 0.45 } }}
        exit={{ opacity: 0 }}
      >
        <a href={`mailto:${profile.email}`} className="hover:text-ink">
          {profile.email}
        </a>
        <div className="flex gap-4">
          {socials.map((s) => (
            <a key={s.label} href={s.href} target="_blank" rel="noreferrer" className="hover:text-ink">
              {s.label}
            </a>
          ))}
          {resumeUrl && (
            <a href={resumeUrl} download className="hover:text-ink">
              Résumé
            </a>
          )}
        </div>
      </motion.div>
    </motion.div>
  )
}
