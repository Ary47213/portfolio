import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { AboutSection } from './components/sections/AboutSection'
import { ContactSection } from './components/sections/ContactSection'
import { EducationSection } from './components/sections/EducationSection'
import { ExperienceSection } from './components/sections/ExperienceSection'
import { HeroSection } from './components/sections/HeroSection'
import { RoadmapSection } from './components/sections/RoadmapSection'
import { SkillsSection } from './components/sections/SkillsSection'
import { SiteFooter } from './components/layout/SiteFooter'
import { LoadingScreen } from './components/layout/LoadingScreen'
import { SiteHeader } from './components/layout/SiteHeader'
import { AmbientBackground } from './components/ui/AmbientBackground'
import { CustomCursor } from './components/ui/CustomCursor'

function App() {
  const [isLoading, setIsLoading] = useState(true)
  const reduceMotion = useReducedMotion()

  return (
    <AnimatePresence mode="wait">
      {isLoading ? (
        <LoadingScreen
          key="loading-screen"
          onComplete={() => setIsLoading(false)}
        />
      ) : (
        <motion.div
          animate={{ opacity: 1 }}
          className="relative isolate min-h-screen"
          initial={reduceMotion ? false : { opacity: 0 }}
          key="portfolio-content"
          transition={{ duration: reduceMotion ? 0 : 0.35, ease: 'easeOut' }}
        >
          <AmbientBackground />
          <div className="relative z-10">
            <CustomCursor />
            <a
              className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-cyan focus:px-4 focus:py-2 focus:text-void"
              href="#main-content"
            >
              Skip to content
            </a>
            <SiteHeader />
            <main id="main-content">
              <HeroSection />
              <RoadmapSection />
              <SkillsSection />
              <AboutSection />
              <ExperienceSection />
              <EducationSection />
              <ContactSection />
            </main>
            <SiteFooter />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export default App
