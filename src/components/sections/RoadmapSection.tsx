import { roadmapItems } from '../../data/portfolio'
import { ScrollReveal } from '../ui/ScrollReveal'
import { SectionHeading } from '../ui/SectionHeading'

export function RoadmapSection() {
  return (
    <section
      aria-labelledby="roadmap-heading"
      className="border-y border-white/10 bg-white/[0.02] px-5 py-20 sm:px-8 sm:py-28"
      id="roadmap"
    >
      <div className="mx-auto max-w-7xl">
        <ScrollReveal>
          <SectionHeading
            description="I’m building toward my first playable projects. These are the areas I’m exploring next—not finished projects."
            eyebrow="Current direction / 01"
            id="roadmap-heading"
            title="The next things I’m building toward."
          />
        </ScrollReveal>
        <div className="grid gap-4 md:grid-cols-3">
          {roadmapItems.map((item, index) => {
            const Icon = item.icon

            return (
              <ScrollReveal delay={index * 0.08} key={item.title}>
                <article className="group h-full rounded-2xl border border-white/10 bg-panel p-6 transition duration-300 hover:-translate-y-1 hover:border-cyan/30 hover:bg-panel-raised sm:p-7">
                  <div className="mb-8 flex items-start justify-between">
                    <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-cyan/20 bg-cyan/5 text-cyan transition group-hover:border-cyan/40 group-hover:bg-cyan/10">
                      <Icon aria-hidden="true" size={21} />
                    </span>
                    <span
                      className={`rounded-full border px-3 py-1 font-mono text-[10px] uppercase tracking-[0.12em] ${
                        item.status === 'Exploring'
                          ? 'border-cyan/25 bg-cyan/5 text-cyan'
                          : 'border-magenta/25 bg-magenta/5 text-magenta'
                      }`}
                    >
                      {item.status}
                    </span>
                  </div>
                  <p className="mb-2 font-mono text-xs text-muted">0{index + 1}</p>
                  <h3 className="font-display text-xl font-semibold text-copy">{item.title}</h3>
                  <p className="mt-3 min-h-20 text-sm leading-6 text-muted">
                    {item.description}
                  </p>
                  <ul aria-label={`${item.title} topics`} className="mt-6 flex flex-wrap gap-2">
                    {item.topics.map((topic) => (
                      <li
                        className="rounded-md border border-white/10 px-2.5 py-1 font-mono text-[10px] text-muted"
                        key={topic}
                      >
                        {topic}
                      </li>
                    ))}
                  </ul>
                </article>
              </ScrollReveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
