import { FaArrowDown, FaArrowRight, FaCode, FaGamepad } from 'react-icons/fa'
import profilePhoto from '../../assets/profile.jpg'
import { profile } from '../../data/portfolio'
import { ScrollReveal } from '../ui/ScrollReveal'

const focusAreas = ['GAMEPLAY', 'SYSTEMS', 'GAME AI']

export function HeroSection() {
  return (
    <section
      aria-labelledby="hero-title"
      className="relative isolate overflow-hidden px-5 pb-24 pt-36 sm:px-8 sm:pb-32 sm:pt-44"
      id="home"
    >
      <div aria-hidden="true" className="surface-grid absolute inset-0 -z-10 opacity-60" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-36 top-32 -z-10 h-96 w-96 rounded-full bg-cyan/10 blur-[120px]"
      />
      <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-[1.15fr_0.85fr] lg:gap-10">
        <ScrollReveal>
          <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-cyan/20 bg-cyan/5 px-4 py-2 font-mono text-xs uppercase tracking-[0.16em] text-cyan">
            <span className="h-1.5 w-1.5 rounded-full bg-cyan" />
            Early-career developer
          </p>
          <p className="mb-4 font-mono text-sm uppercase tracking-[0.2em] text-muted">
            {profile.role}
          </p>
          <h1
            className="max-w-3xl font-display text-5xl font-semibold leading-[1.06] tracking-tight text-copy sm:text-6xl lg:text-7xl"
            id="hero-title"
          >
            Building worlds,
            <span className="block text-cyan">one mechanic</span>
            at a time.
          </h1>
          <p className="mt-7 max-w-2xl text-base leading-7 text-muted sm:text-lg sm:leading-8">
            I’m <span className="font-medium text-copy">{profile.name}</span>.{' '}
            {profile.summary}
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <a
              className="inline-flex items-center gap-3 rounded-lg bg-cyan px-5 py-3 font-semibold text-void transition hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan"
              href="#roadmap"
            >
              Explore my roadmap
              <FaArrowDown aria-hidden="true" size={13} />
            </a>
            <a
              className="inline-flex items-center gap-3 rounded-lg border border-white/15 px-5 py-3 font-medium text-copy transition hover:border-magenta/60 hover:text-magenta focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-magenta"
              href={`mailto:${profile.email}`}
            >
              Get in touch
              <FaArrowRight aria-hidden="true" size={13} />
            </a>
          </div>
          <p className="mt-8 font-mono text-xs uppercase tracking-[0.14em] text-muted">
            Learning in public <span className="mx-2 text-magenta">/</span> Less
            than 1 year in development
          </p>
        </ScrollReveal>

        <ScrollReveal className="relative mx-auto w-full max-w-md" delay={0.12}>
          <div className="absolute -inset-5 rounded-[2rem] bg-gradient-to-br from-cyan/10 via-transparent to-magenta/10 blur-2xl" />
          <div className="neon-border relative overflow-hidden rounded-2xl border border-white/10 bg-panel/90 p-6 sm:p-8">
            <div className="mb-10 flex items-center justify-between border-b border-white/10 pb-4">
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-magenta" />
                <span className="h-2 w-2 rounded-full bg-cyan" />
                <span className="ml-2 font-mono text-xs text-muted">ARY / PROFILE</span>
              </div>
              <span className="font-mono text-xs text-muted">01:00</span>
            </div>

            <div className="relative mx-auto mb-8 flex h-64 w-52 items-center justify-center sm:h-72 sm:w-60">
              <div className="absolute inset-0 rounded-[2rem] border border-cyan/20 bg-gradient-to-br from-cyan/10 via-transparent to-magenta/10" />
              <div className="absolute -inset-2 rounded-[2.25rem] border border-dashed border-magenta/30 motion-safe:animate-[spin_32s_linear_infinite]" />
              <div className="absolute inset-5 rounded-[2rem] bg-gradient-to-br from-cyan/20 via-transparent to-magenta/20 blur-xl" />
              <img
                alt="Ary Rahul Kuchekar standing at the beach at dusk"
                className="relative z-10 h-56 w-44 rounded-2xl border border-cyan/30 object-cover object-center shadow-[0_0_40px_rgb(126_249_255/12%)] sm:h-64 sm:w-52"
                decoding="async"
                fetchPriority="high"
                height={981}
                src={profilePhoto}
                width={736}
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-2 z-20 rounded-[1.75rem] bg-gradient-to-t from-void/35 via-transparent to-cyan/5"
              />
              <FaGamepad aria-hidden="true" className="absolute -right-2 top-8 z-30 text-cyan" size={22} />
              <FaCode aria-hidden="true" className="absolute -bottom-1 left-4 z-30 text-magenta" size={20} />
            </div>

            <div className="mb-5 text-center">
              <p className="font-display text-xl font-semibold text-copy">{profile.name}</p>
              <p className="mt-1 font-mono text-xs uppercase tracking-[0.16em] text-muted">
                Game dev / AI &amp; data science
              </p>
            </div>
            <div className="grid grid-cols-3 gap-2 border-t border-white/10 pt-5">
              {focusAreas.map((area, index) => (
                <div className="text-center" key={area}>
                  <p className="font-mono text-[10px] text-muted">0{index + 1}</p>
                  <p className="mt-1 text-[10px] font-semibold tracking-[0.12em] text-cyan sm:text-xs">
                    {area}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
