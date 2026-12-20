import { MotionConfig } from 'motion/react'
import { Suspense, lazy, useEffect, useState } from 'react'
import Footer from './components/layout/Footer'
import Nav from './components/layout/Nav'
import { Cursor, Loader, ScrollProgress, shouldShowLoader } from './components/layout/Chrome'
import About from './components/sections/about'
import Education from './components/sections/education'
import Experience from './components/sections/experience'
import Hero from './components/sections/hero'
import Marquee from './components/sections/marquee'
import Services from './components/sections/services'
import Skills from './components/sections/skills'
import Work from './components/sections/work'
import { IntroContext } from './hooks/use-intro'

// The contact form pulls in zod + react-hook-form; load it off the critical path.
const loadContact = () => import('./components/sections/contact')
const Contact = lazy(loadContact)

/** Same id + footprint as the real section so anchors work before it loads. */
function ContactPlaceholder() {
  return <section id="contact" aria-label="Contact" className="min-h-[100svh]" />
}

export default function App() {
  const [showLoader] = useState(shouldShowLoader)
  const [introDone, setIntroDone] = useState(!showLoader)

  // prefetch the contact chunk once the browser is idle
  useEffect(() => {
    // Safari has no requestIdleCallback — fall back to a short timeout
    if ('requestIdleCallback' in window) window.requestIdleCallback(() => void loadContact())
    else setTimeout(() => void loadContact(), 1500)
  }, [])

  return (
    <MotionConfig reducedMotion="user">
      <IntroContext.Provider value={introDone}>
        <a
          href="#main"
          className="fixed left-4 top-4 z-[100] -translate-y-24 rounded-full bg-ink px-4 py-2 text-sm text-canvas transition-transform focus:translate-y-0"
        >
          Skip to content
        </a>

        {showLoader && !introDone && <Loader onDone={() => setIntroDone(true)} />}

        <ScrollProgress />
        <Cursor />
        <Nav />

        <main id="main">
          <Hero />
          <Marquee />
          <About />
          <Services />
          <Work />
          <Experience />
          <Skills />
          <Education />
          <Suspense fallback={<ContactPlaceholder />}>
            <Contact />
          </Suspense>
        </main>

        <Footer />
      </IntroContext.Provider>
    </MotionConfig>
  )
}
