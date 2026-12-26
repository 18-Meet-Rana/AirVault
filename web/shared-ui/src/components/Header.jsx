import { useEffect, useRef, useState } from 'react'

const defaultLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Services', href: '#services' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
]

function NavigationLinks({ links, onNavigate, className = '', linkClassName = '' }) {
  return (
    <ul className={className}>
      {links.map(({ label, href, ...linkProps }) => (
        <li key={`${label}-${href}`}>
          <a
            href={href}
            className={`rounded-md text-sm font-medium text-slate-600 transition hover:text-sky-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-700 ${linkClassName}`}
            onClick={onNavigate}
            {...linkProps}
          >
            {label}
          </a>
        </li>
      ))}
    </ul>
  )
}

export default function Header({
  links = defaultLinks,
  logoHref = '#home',
  phoneNumber,
  callLabel = phoneNumber ? 'Call us' : 'Contact us',
  showStickyCallButton = true,
  className = '',
}) {
  const [menuOpen, setMenuOpen] = useState(false)
  const menuButtonRef = useRef(null)
  const callHref = phoneNumber ? `tel:${phoneNumber.replace(/[^\d+]/g, '')}` : '#contact'

  useEffect(() => {
    if (!menuOpen) return undefined

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        setMenuOpen(false)
        menuButtonRef.current?.focus()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [menuOpen])

  function closeMenu() {
    setMenuOpen(false)
  }

  return (
    <>
      <header className={`sticky top-0 z-30 border-b border-slate-200 bg-white/95 shadow-sm backdrop-blur ${className}`}>
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
          <a
            href={logoHref}
            aria-label="AirVault home"
            className="inline-flex items-center gap-2 rounded-md text-xl font-bold tracking-tight text-slate-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-700"
          >
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-sky-700 text-sm font-extrabold text-white" aria-hidden="true">
              A
            </span>
            AirVault
          </a>

          <nav aria-label="Main navigation" className="hidden items-center gap-8 md:flex">
            <NavigationLinks links={links} className="flex items-center gap-8" />
          </nav>

          <div className="hidden md:block">
            <a
              href={callHref}
              className="inline-flex min-h-11 items-center justify-center rounded-lg bg-sky-700 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-sky-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-700"
            >
              {callLabel}
            </a>
          </div>

          <button
            ref={menuButtonRef}
            type="button"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            aria-controls="airvault-mobile-navigation"
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-slate-200 text-slate-700 transition hover:bg-slate-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-700 md:hidden"
            onClick={() => setMenuOpen((isOpen) => !isOpen)}
          >
            {menuOpen ? (
              <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="h-5 w-5">
                <path d="m6 6 12 12M18 6 6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
            ) : (
              <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="h-5 w-5">
                <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
            )}
          </button>
        </div>

        <nav
          id="airvault-mobile-navigation"
          aria-label="Mobile navigation"
          className={`${menuOpen ? 'block' : 'hidden'} border-t border-slate-100 bg-white px-4 py-4 md:hidden`}
        >
          <NavigationLinks
            links={links}
            onNavigate={closeMenu}
            className="mx-auto flex max-w-7xl flex-col gap-1"
            linkClassName="block px-3 py-3 hover:bg-slate-50"
          />
          <a
            href={callHref}
            onClick={closeMenu}
            className="mx-auto mt-3 flex min-h-11 max-w-7xl items-center justify-center rounded-lg bg-sky-700 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-sky-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-700"
          >
            {callLabel}
          </a>
        </nav>
      </header>

      {showStickyCallButton && (
        <a
          href={callHref}
          aria-label={callLabel}
          className="fixed bottom-5 right-4 z-40 inline-flex min-h-12 items-center justify-center rounded-full bg-sky-700 px-5 text-sm font-semibold text-white shadow-lg shadow-sky-950/20 transition hover:bg-sky-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-700 sm:bottom-7 sm:right-7"
        >
          {callLabel}
        </a>
      )}
    </>
  )
}

