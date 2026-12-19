import { FaLightbulb } from 'react-icons/fa'
import { aboutHighlights, interests, profile } from '../../data/portfolio'
import { ScrollReveal } from '../ui/ScrollReveal'
import { SectionHeading } from '../ui/SectionHeading'

export function AboutSection() {
  return (
    <section
      aria-labelledby="about-heading"
      className="border-y border-white/10 bg-white/[0.02] px-5 py-20 sm:px-8 sm:py-28"
      id="about"
    >
      <div className="mx-auto max-w-7xl">
        <ScrollReveal>
          <SectionHeading
            description={profile.summary}
            eyebrow="Profile / 03"
            id="about-heading"
            title="About me."
          />
        </ScrollReveal>
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {aboutHighlights.map((highlight, index) => {
            const Icon = highlight.icon

            return (
              <ScrollReveal delay={index * 0.06} key={highlight.label}>
                <article className="h-full rounded-2xl border border-white/10 bg-panel p-6 transition-colors hover:border-cyan/25 sm:p-7">
                  <span className="mb-6 flex h-11 w-11 items-center justify-center rounded-xl border border-cyan/20 bg-cyan/5 text-cyan">
                    <Icon aria-hidden="true" size={19} />
                  </span>
                  <p className="font-mono text-xs uppercase tracking-[0.15em] text-cyan">
                    {highlight.label}
                  </p>
                  <h3 className="mt-2 font-display text-xl font-semibold text-copy">
                    {highlight.title}
                  </h3>
                  <p className="mt-3 leading-7 text-muted">
                    {highlight.description}
                  </p>
                </article>
              </ScrollReveal>
            )
          })}

          <ScrollReveal delay={0.3}>
            <article className="h-full rounded-2xl border border-white/10 bg-panel p-6 sm:p-7">
              <span className="mb-6 flex h-11 w-11 items-center justify-center rounded-xl border border-cyan/20 bg-cyan/5 text-cyan">
                <FaLightbulb aria-hidden="true" size={19} />
              </span>
              <p className="font-mono text-xs uppercase tracking-[0.15em] text-cyan">
                Curious about
              </p>
              <h3 className="mt-2 font-display text-xl font-semibold text-copy">
                Interactive experiences
              </h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {interests.map((interest) => (
                  <li
                    className="rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2 text-sm text-copy"
                    key={interest}
                  >
                    {interest}
                  </li>
                ))}
              </ul>
            </article>
          </ScrollReveal>
        </div>
      </div>
    </section>
  )
}
