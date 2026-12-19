const particleIds = [
  'one',
  'two',
  'three',
  'four',
  'five',
  'six',
  'seven',
  'eight',
] as const

export function AmbientBackground() {
  return (
    <div aria-hidden="true" className="ambient-background">
      <div className="ambient-gradient" />
      <div className="ambient-glow ambient-glow-cyan" />
      <div className="ambient-glow ambient-glow-magenta" />
      {particleIds.map((id) => (
        <span className={`ambient-particle ambient-particle-${id}`} key={id} />
      ))}
    </div>
  )
}
