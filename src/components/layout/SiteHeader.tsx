import { useState } from 'react'
import { FiMenu, FiX } from 'react-icons/fi'
import { navigationItems, profile, socialLinks } from '../../data/portfolio'

export function SiteHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-void/85 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8">
        <a
          aria-label={`${profile.name} — home`}
          className="font-display text-lg font-bold tracking-[0.12em] text-copy"
          href="#home"
          onClick={() => setIsMenuOpen(false)}
        >
          ARY<span className="text-cyan">.</span>
        </a>

        <button
          aria-controls="primary-navigation"
          aria-expanded={isMenuOpen}
          aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="rounded-lg border border-white/10 p-2 text-copy transition hover:border-cyan/50 hover:text-cyan lg:hidden"
          onClick={() => setIsMenuOpen((open) => !open)}
          type="button"
        >
          {isMenuOpen ? <FiX aria-hidden="true" size={20} /> : <FiMenu aria-hidden="true" size={20} />}
        </button>

        <nav
          aria-label="Main navigation"
          className={`${isMenuOpen ? 'flex' : 'hidden'} absolute inset-x-0 top-full flex-col gap-1 border-b border-white/10 bg-void px-5 py-4 lg:static lg:flex lg:flex-row lg:items-center lg:gap-7 lg:border-0 lg:bg-transparent lg:p-0`}
          id="primary-navigation"
        >
          {navigationItems.map((item) => (
            <a
              className="rounded-md px-3 py-2 text-sm text-muted transition hover:bg-white/5 hover:text-cyan lg:px-0 lg:py-1"
              href={item.href}
              key={item.href}
              onClick={() => setIsMenuOpen(false)}
            >
              {item.label}
            </a>
          ))}
          <div className="mt-2 flex gap-2 border-t border-white/10 pt-3 lg:ml-2 lg:mt-0 lg:border-0 lg:pt-0">
            {socialLinks.map((link) => {
              const Icon = link.icon

              return (
                <a
                  aria-label={link.label}
                  className="rounded-md p-2 text-muted transition hover:bg-white/5 hover:text-cyan"
                  href={link.href}
                  key={link.label}
                  rel="noreferrer"
                  target="_blank"
                >
                  <Icon aria-hidden="true" size={18} />
                </a>
              )
            })}
          </div>
        </nav>
      </div>
    </header>
  )
}
