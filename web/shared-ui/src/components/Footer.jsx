const defaultLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Services', href: '#services' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
]

export default function Footer({
  links = defaultLinks,
  contact = {},
  legalName = 'Legal company name to be supplied',
  abn = 'Guildford ABN to be supplied',
  className = '',
}) {
  const year = new Date().getFullYear()

  return (
    <footer id="contact" className={`bg-slate-950 text-slate-300 ${className}`}>
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-3 lg:px-8 lg:py-16">
        <div>
          <a
            href="#home"
            className="inline-flex items-center gap-2 rounded-md text-xl font-bold tracking-tight text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-400"
          >
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-sky-600 text-sm font-extrabold text-white" aria-hidden="true">
              A
            </span>
            AirVault
          </a>
          <p className="mt-4 max-w-xs text-sm leading-6 text-slate-400">
            Secure storage, thoughtfully designed around your needs.
          </p>
        </div>

        <div>
          <h2 className="text-sm font-semibold uppercase tracking-wider text-white">Explore</h2>
          <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-3">
            {links.map(({ label, href, ...linkProps }) => (
              <li key={`${label}-${href}`}>
                <a
                  href={href}
                  className="rounded text-sm text-slate-400 transition hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-400"
                  {...linkProps}
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-sm font-semibold uppercase tracking-wider text-white">Contact</h2>
          <address className="mt-4 space-y-3 text-sm not-italic text-slate-400">
            <p>{contact.address || 'Business address to be supplied'}</p>
            <p>
              {contact.phone ? (
                <a href={`tel:${contact.phone.replace(/[^\d+]/g, '')}`} className="transition hover:text-white">
                  {contact.phone}
                </a>
              ) : (
                'Phone number to be supplied'
              )}
            </p>
            <p>
              {contact.email ? (
                <a href={`mailto:${contact.email}`} className="transition hover:text-white">
                  {contact.email}
                </a>
              ) : (
                'Email address to be supplied'
              )}
            </p>
          </address>
          <p className="mt-4 text-xs leading-5 text-slate-500">
            {legalName} · {abn}
          </p>
        </div>
      </div>

      <div className="border-t border-slate-800">
        <p className="mx-auto max-w-7xl px-4 py-5 text-xs text-slate-500 sm:px-6 lg:px-8">
          © {year} {legalName}. All rights reserved.
        </p>
      </div>
    </footer>
  )
}

