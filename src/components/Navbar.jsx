import { useState } from 'react'

const links = [
  { label: 'About', href: '#about' },
  { label: 'Mission', href: '#mission' },
  { label: 'Projects', href: '#projects' },
  { label: 'Team', href: '#team' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [logoFailed, setLogoFailed] = useState(false)
  const close = () => setOpen(false)

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-paper">
      <nav aria-label="Main" className="wrap flex h-20 items-center justify-between gap-4">
        <a href="#about" onClick={close} className="shrink-0">
          {logoFailed ? (
            <span className="text-xl font-bold text-brand">
              Fekra | <span lang="ar">فكرة</span>
            </span>
          ) : (
            <img
              src="/images/logo.png"
              alt="Fekra | فكرة"
              className="h-14 w-auto"
              onError={() => setLogoFailed(true)}
            />
          )}
        </a>

        <div className="flex items-center gap-2 md:gap-8">
          <ul className="hidden items-center gap-8 md:flex">
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="font-medium underline-offset-8 decoration-sun decoration-2 hover:text-brand hover:underline"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href="#donate"
            onClick={close}
            className="inline-flex min-h-11 items-center rounded-xl bg-brand px-5 font-semibold text-white transition-colors hover:bg-brand-dark"
          >
            Donate
          </a>
          <button
            type="button"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen(!open)}
            className="flex size-11 items-center justify-center rounded-xl text-brand md:hidden"
          >
            <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <path d={open ? 'M6 6l12 12M18 6L6 18' : 'M4 7h16M4 12h16M4 17h16'} />
            </svg>
          </button>
        </div>
      </nav>

      {open && (
        <ul id="mobile-menu" className="wrap absolute inset-x-0 border-b border-line bg-paper pb-4 md:hidden">
          {links.map((link) => (
            <li key={link.href}>
              <a href={link.href} onClick={close} className="block py-3 text-lg font-medium">
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </header>
  )
}
