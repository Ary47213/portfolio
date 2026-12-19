import { profile } from '../../data/portfolio'

const currentYear = new Date().getFullYear()

export function SiteFooter() {
  return (
    <footer className="border-t border-white/10 px-5 py-6 sm:px-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-2 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
        <p>
          <span className="font-medium text-copy">{profile.name}</span>
          <span className="mx-2 text-cyan">/</span>
          Game development in progress.
        </p>
        <p>© {currentYear} {profile.name}</p>
      </div>
    </footer>
  )
}
