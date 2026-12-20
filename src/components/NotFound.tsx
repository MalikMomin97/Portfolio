import { Link } from '@tanstack/react-router'
import { motion } from 'motion/react'
import { ArrowLeft } from 'lucide-react'
import { useEffect } from 'react'
import { EASE } from './motion/primitives'
import { ThemeToggle } from './layout/Nav'
import { profile } from '@/lib/constants'

export default function NotFound() {
  useEffect(() => {
    const prev = document.title
    document.title = `Page not found — ${profile.name}`
    return () => {
      document.title = prev
    }
  }, [])

  return (
    <main className="relative isolate flex min-h-[100svh] flex-col overflow-hidden">
      <div aria-hidden className="absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-1/3 size-[70vmax] -translate-x-1/2 -translate-y-1/2 animate-aurora rounded-full bg-[radial-gradient(circle,var(--aurora-1),transparent_60%)] blur-2xl" />
        <div className="bg-grid absolute inset-0" />
      </div>

      <header className="container-x flex h-18 items-center justify-between py-3">
        <Link to="/" className="flex items-center gap-3" aria-label="Back to home">
          <span className="grid size-10 place-items-center rounded-full bg-ink font-serif text-lg italic text-canvas">
            m
          </span>
          <span className="hidden text-sm font-medium sm:block">{profile.shortName}</span>
        </Link>
        <ThemeToggle />
      </header>

      <div className="container-x flex flex-1 flex-col justify-center pb-24">
        <p className="eyebrow">Error 404</p>
        <h1 className="mt-6 overflow-hidden text-[clamp(6rem,26vw,22rem)] font-medium leading-[0.8] tracking-[-0.07em]">
          <motion.span
            className="inline-block"
            initial={{ y: '100%' }}
            animate={{ y: '0%' }}
            transition={{ duration: 1.1, ease: EASE }}
          >
            4<span className="font-serif font-normal italic text-signal">0</span>4
          </motion.span>
        </h1>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: EASE, delay: 0.3 }}
        >
          <p className="mt-8 max-w-md text-xl leading-snug tracking-tight text-ink-soft">
            This endpoint returned <span className="font-mono text-base text-ink">NotFound()</span>.
            The page you&apos;re looking for doesn&apos;t exist or has moved.
          </p>
          <Link
            to="/"
            className="mt-10 inline-flex h-13 items-center gap-3 rounded-full bg-ink pl-2 pr-6 text-sm font-medium text-canvas"
          >
            <span className="grid size-9 place-items-center rounded-full bg-signal text-signal-ink">
              <ArrowLeft className="size-4" />
            </span>
            Back to the portfolio
          </Link>
        </motion.div>
      </div>
    </main>
  )
}
