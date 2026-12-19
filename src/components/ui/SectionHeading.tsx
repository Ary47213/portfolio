interface SectionHeadingProps {
  id: string
  eyebrow: string
  title: string
  description?: string
}

export function SectionHeading({
  id,
  eyebrow,
  title,
  description,
}: SectionHeadingProps) {
  return (
    <div className="mb-10 max-w-2xl sm:mb-14">
      <p className="mb-3 font-mono text-xs font-semibold uppercase tracking-[0.24em] text-cyan">
        {eyebrow}
      </p>
      <h2
        className="font-display text-3xl font-semibold tracking-tight text-copy sm:text-4xl"
        id={id}
      >
        {title}
      </h2>
      {description && (
        <p className="mt-4 max-w-xl text-base leading-7 text-muted">
          {description}
        </p>
      )}
    </div>
  )
}
