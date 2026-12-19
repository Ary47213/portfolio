import { experienceEntries } from '../../data/portfolio'
import { ScrollReveal } from '../ui/ScrollReveal'
import { SectionHeading } from '../ui/SectionHeading'

export function ExperienceSection() {
  return (
    <section
      aria-labelledby="experience-heading"
      className="px-5 py-20 sm:px-8 sm:py-28"
      id="experience"
    >
      <div className="mx-auto max-w-7xl">
        <ScrollReveal>
          <SectionHeading
            description="My current focus as a student developer."
            eyebrow="Experience / 04"
            id="experience-heading"
            title="My current chapter."
          />
        </ScrollReveal>
        <ol aria-label="Experience timeline" className="relative ml-3 border-l border-cyan/20">
          {experienceEntries.map((entry, index) => (
            <li className="relative pb-2 pl-8 sm:pl-10" key={`${entry.role}-${index}`}>
              <span
                aria-hidden="true"
                className="absolute -left-[7px] top-8 h-3 w-3 rounded-full border-2 border-cyan bg-void shadow-[0_0_12px_rgb(126_249_255/50%)]"
              />
              <ScrollReveal>
                <article className="rounded-2xl border border-white/10 bg-panel p-6 sm:p-8">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <p className="font-mono text-xs uppercase tracking-[0.15em] text-cyan">
                        Current status
                      </p>
                      <h3 className="mt-2 font-display text-xl font-semibold text-copy sm:text-2xl">
                        {entry.role}
                      </h3>
                    </div>
                    <span className="rounded-full border border-cyan/25 bg-cyan/5 px-3 py-1 font-mono text-xs uppercase tracking-wider text-cyan">
                      {entry.status}
                    </span>
                  </div>
                  {entry.responsibilities && entry.responsibilities.length > 0 && (
                    <div className="mt-6">
                      <h4 className="font-mono text-xs uppercase tracking-wider text-muted">
                        Responsibilities
                      </h4>
                      <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-6 text-muted marker:text-cyan">
                        {entry.responsibilities.map((responsibility) => (
                          <li key={responsibility}>{responsibility}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                  {entry.achievements && entry.achievements.length > 0 && (
                    <div className="mt-6">
                      <h4 className="font-mono text-xs uppercase tracking-wider text-muted">
                        Achievements
                      </h4>
                      <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-6 text-muted marker:text-magenta">
                        {entry.achievements.map((achievement) => (
                          <li key={achievement}>{achievement}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </article>
              </ScrollReveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
