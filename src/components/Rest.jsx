import { SITE, waLink } from '../data/site.js'
import Photo from './Photo.jsx'
import WhatsIcon from './WhatsIcon.jsx'
import { useInView } from './useInView.js'

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-line/70 bg-enamel/85 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3">
        <a href="#top" className="flex items-center gap-2 font-display text-lg font-semibold">
          <svg viewBox="0 0 32 32" className="size-7" aria-hidden="true">
            <circle cx="16" cy="16" r="15" className="fill-ink" />
            <path d="M8 13 C 11 23, 21 23, 24 13" fill="none" strokeWidth="3.2" strokeLinecap="round" className="stroke-mint" />
          </svg>
          {SITE.clinic.name}
        </a>
        <nav className="hidden gap-7 text-sm font-medium text-mute md:flex" aria-label="Main">
          <a href="#treatments" className="hover:text-ink">Treatments</a>
          <a href="#team" className="hover:text-ink">Team</a>
          <a href="#visit" className="hover:text-ink">Visit</a>
        </nav>
        <a href="#book" className="rounded-full bg-ink px-4 py-2 text-sm font-semibold text-enamel">Book</a>
      </div>
    </header>
  )
}

export function Team() {
  const [ref, inView] = useInView()
  return (
    <section id="team" ref={ref} className="bg-white py-20">
      <div className="mx-auto max-w-6xl px-5">
        <h2 className="font-display text-4xl font-semibold tracking-tight md:text-5xl">The people in the white coats.</h2>
        <div className="mt-12 grid gap-8 sm:grid-cols-2">
          {SITE.team.map((p, i) => (
            <article key={p.name} className={`on-scroll flex items-center gap-6 ${inView ? 'in' : ''}`} style={{ '--delay': `${i * 150}ms` }}>
              <Photo name={p.photo} alt="" className="size-32 shrink-0 rounded-full" />
              <div>
                <h3 className="font-display text-2xl font-semibold">{p.name}</h3>
                <p className="mt-1 text-sm text-mute">{p.role}</p>
                <p className="mt-2 text-ink-2">{p.focus}</p>
              </div>
            </article>
          ))}
        </div>
        <Photo name="room" alt="Treatment room" className="mt-14 aspect-[21/9] w-full rounded-[28px]" />
      </div>
    </section>
  )
}

export function Visit() {
  return (
    <section id="visit" className="mx-auto grid max-w-6xl gap-14 px-5 py-20 md:grid-cols-2">
      <div>
        <h2 className="font-display text-3xl font-semibold tracking-tight">Find us</h2>
        <p className="mt-4 text-ink-2">{SITE.clinic.address}</p>
        <a href={SITE.clinic.mapsUrl} target="_blank" rel="noreferrer" className="mt-3 inline-block font-semibold underline decoration-mint decoration-2 underline-offset-4">
          Open in Google Maps
        </a>
        <dl className="mt-8 space-y-2">
          {SITE.hours.map((h) => (
            <div key={h.day} className="flex justify-between border-b border-line pb-2">
              <dt>{h.day}</dt>
              <dd className="text-ink-2">{h.time}</dd>
            </div>
          ))}
        </dl>
      </div>
      <div>
        <h2 className="font-display text-3xl font-semibold tracking-tight">Questions</h2>
        <div className="mt-4 divide-y divide-line border-y border-line">
          {SITE.faq.map((f) => (
            <details key={f.q} className="group py-4">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold">
                {f.q}
                <span className="text-xl text-mint-dark transition-transform group-open:rotate-45" aria-hidden="true">+</span>
              </summary>
              <p className="mt-3 leading-relaxed text-ink-2">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Footer() {
  return (
    <footer className="bg-ink text-enamel/75">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-5 py-10 text-sm md:flex-row md:justify-between">
        <p><span className="font-display font-semibold text-enamel">{SITE.clinic.name}</span> · {SITE.clinic.area}</p>
        <a href={`mailto:${SITE.email}`} className="hover:text-enamel">{SITE.email}</a>
      </div>
      {SITE.isDemo && (
        <p className="border-t border-white/10 px-5 py-4 text-center text-xs text-enamel/55">
          Demo website with example content. Clinic, team, prices and ratings are fictional. Photos from Unsplash.
        </p>
      )}
    </footer>
  )
}

export function WhatsAppFloat() {
  return (
    <a
      href={waLink(`Hi ${SITE.clinic.shortName}! I have a question.`)}
      target="_blank"
      rel="noreferrer"
      aria-label="Message us on WhatsApp"
      className="fixed bottom-5 right-5 z-40 grid size-14 place-items-center rounded-full bg-[#25d366] text-white shadow-lg transition-transform hover:scale-105"
    >
      <WhatsIcon className="size-7" />
    </a>
  )
}
