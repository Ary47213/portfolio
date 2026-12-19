import { FaGraduationCap } from 'react-icons/fa'
import { education } from '../../data/portfolio'
import { ScrollReveal } from '../ui/ScrollReveal'
import { SectionHeading } from '../ui/SectionHeading'

export function EducationSection() {
  return (
    <section
      aria-labelledby="education-heading"
      className="border-y border-white/10 bg-white/[0.02] px-5 py-20 sm:px-8 sm:py-28"
      id="education"
    >
      <div className="mx-auto max-w-7xl">
        <ScrollReveal>
          <SectionHeading
            description="My current degree program and expected graduation."
            eyebrow="Education / 05"
            id="education-heading"
            title="Learning for what’s next."
          />
        </ScrollReveal>
        <ol aria-label="Education timeline" className="relative ml-3 border-l border-magenta/20">
          <li className="relative pl-8 sm:pl-10">
            <span
              aria-hidden="true"
              className="absolute -left-[7px] top-8 h-3 w-3 rounded-full border-2 border-magenta bg-void shadow-[0_0_12px_rgb(255_85_213/45%)]"
            />
            <ScrollReveal>
              <article className="rounded-2xl border border-white/10 bg-panel p-6 sm:p-8">
                <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
                  <div className="flex gap-4">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-magenta/20 bg-magenta/5 text-magenta">
                      <FaGraduationCap aria-hidden="true" size={21} />
                    </span>
                    <div>
                      <p className="font-mono text-xs uppercase tracking-[0.15em] text-muted">
                        {education.institution}
                      </p>
                      <h3 className="mt-2 font-display text-xl font-semibold leading-snug text-copy sm:text-2xl">
                        {education.degree}
                      </h3>
                    </div>
                  </div>
                  <span className="self-start rounded-full border border-magenta/25 bg-magenta/5 px-3 py-1 font-mono text-xs uppercase tracking-wider text-magenta sm:mt-1">
                    Expected {education.expectedGraduation}
                  </span>
                </div>
              </article>
            </ScrollReveal>
          </li>
        </ol>
      </div>
    </section>
  )
}
