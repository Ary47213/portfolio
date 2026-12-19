import { skillGroups } from '../../data/portfolio'
import { ScrollReveal } from '../ui/ScrollReveal'
import { SectionHeading } from '../ui/SectionHeading'

export function SkillsSection() {
  return (
    <section
      aria-labelledby="skills-heading"
      className="px-5 py-20 sm:px-8 sm:py-28"
      id="skills"
    >
      <div className="mx-auto max-w-7xl">
        <ScrollReveal>
          <SectionHeading
            description="A growing toolkit, organized around the kinds of interactive experiences I want to create."
            eyebrow="Toolkit / 02"
            id="skills-heading"
            title="Learning the tools behind the worlds."
          />
        </ScrollReveal>
        <div className="grid gap-4 md:grid-cols-3">
          {skillGroups.map((group, index) => (
            <ScrollReveal delay={index * 0.08} key={group.category}>
              <article className="skill-card h-full rounded-2xl border border-white/10 bg-panel/80 p-6 sm:p-7">
                <div className="relative z-10">
                  <div className="mb-5 flex items-center justify-between gap-3 border-b border-white/10 pb-4">
                    <div className="flex min-w-0 items-center gap-2.5">
                      <group.icon
                        aria-hidden="true"
                        className="shrink-0 text-cyan"
                        size={16}
                      />
                      <p className="truncate font-mono text-xs uppercase tracking-[0.15em] text-cyan">
                        {group.category}
                      </p>
                    </div>
                    <span className="font-mono text-[10px] uppercase tracking-wider text-muted">
                      {String(index + 1).padStart(2, '0')} / {group.skills.length} nodes
                    </span>
                  </div>
                  <ul aria-label={`${group.category} abilities`} className="space-y-2.5">
                    {group.skills.map((skill) => (
                      <li
                        className="ability-item flex items-center justify-between gap-3 rounded-lg px-3.5 py-3"
                        key={skill.name}
                        tabIndex={0}
                      >
                        <span className="flex min-w-0 items-center gap-3">
                          <skill.icon
                            aria-hidden="true"
                            className="ability-icon shrink-0"
                            size={17}
                          />
                          <span className="truncate font-display text-base font-medium text-copy sm:text-lg">
                            {skill.name}
                          </span>
                        </span>
                        {skill.detail && (
                          <span className="ability-detail shrink-0 font-mono text-[9px] uppercase tracking-[0.12em] sm:text-[10px]">
                            {skill.detail}
                          </span>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
