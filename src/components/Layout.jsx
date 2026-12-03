import { SITE, waLink } from '../data/site.js'
import WhatsIcon from './WhatsIcon.jsx'
import Logo from './Logo.jsx'

const NAV = [
  { to: '#treatments', label: 'Treatments' },
  { to: '#symptoms', label: 'Should I come in?' },
  { to: '#visit', label: 'Find us' },
]

export default function Layout({ children }) {
  return (
    <>
      <header className="sticky top-0 z-40 border-b border-line/70 bg-sky/85 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3">
          <a href="#top" className="flex items-center gap-2 font-display text-lg font-semibold">
            <Logo className="size-7" />
            {SITE.clinic.name}
          </a>
          <nav className="hidden gap-7 text-sm font-medium text-mute md:flex" aria-label="Main">
            {NAV.map((n) => (
              <a key={n.to} href={n.to} className="hover:text-ink">{n.label}</a>
            ))}
          </nav>
          <a href="#book" className="rounded-full bg-blue px-4 py-2 text-sm font-semibold text-white hover:bg-blue-dark">
            Book a visit
          </a>
        </div>
        {/* nav do celular */}
        <nav className="flex gap-5 overflow-x-auto px-5 pb-2 text-sm font-medium text-mute md:hidden" aria-label="Main mobile">
          {NAV.map((n) => <a key={n.to} href={n.to} className="shrink-0">{n.label}</a>)}
        </nav>
      </header>

      <main>
        {children}
      </main>

      <footer className="bg-ink text-white/70">
        <div className="mx-auto grid max-w-6xl gap-6 px-5 py-12 text-sm md:grid-cols-3">
          <div>
            <p className="flex items-center gap-2 font-display text-base font-semibold text-white"><Logo className="size-6" /> {SITE.clinic.name}</p>
            <p className="mt-3">{SITE.clinic.address}</p>
          </div>
          <div className="space-y-1">
            {SITE.hours.map((h) => <p key={h.day}><span className="text-white">{h.day}</span> · {h.time}</p>)}
          </div>
          <div className="space-y-1 md:text-right">
            <p>{SITE.clinic.phone}</p>
            <a href={`mailto:${SITE.email}`} className="hover:text-white">{SITE.email}</a>
          </div>
        </div>
        {SITE.isDemo && (
          <p className="border-t border-white/10 px-5 py-4 text-center text-xs text-white/50">
            Demo site. The clinic, team, prices and reviews are made up. Photos from Unsplash.
          </p>
        )}
      </footer>

      <a
        href={waLink(`Hi ${SITE.clinic.shortName}! Quick question:`)}
        target="_blank"
        rel="noreferrer"
        aria-label="Message us on WhatsApp"
        className="fixed bottom-5 right-5 z-40 grid size-14 place-items-center rounded-full bg-[#25d366] text-white shadow-lg transition-transform hover:scale-105"
      >
        <WhatsIcon className="size-7" />
      </a>
    </>
  )
}
