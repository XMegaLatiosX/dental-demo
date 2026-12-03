import { Link } from 'react-router-dom'
import { SITE, waLink } from '../data/site.js'

const STYLE = {
  today: { dot: 'bg-[#e5484d]', card: 'bg-ink text-white', sub: 'text-white/70', cta: 'bg-white text-ink' },
  soon: { dot: 'bg-amber', card: 'bg-white', sub: 'text-ink-2', cta: 'bg-blue text-white' },
  checkup: { dot: 'bg-blue', card: 'bg-white', sub: 'text-ink-2', cta: 'bg-sky text-ink' },
}

export default function Symptoms() {
  return (
    <div className="mx-auto max-w-6xl px-5 pb-24 pt-14">
      <h1 className="enter max-w-[16ch] font-display text-5xl font-semibold tracking-tight md:text-6xl">Should I come in?</h1>
      <p className="enter mt-4 max-w-[54ch] text-lg text-ink-2" style={{ '--d': '120ms' }}>
        Quick guide for the “is this worth a visit” moment. If you’re still not sure, send us a message and describe it. We’ll tell you honestly.
      </p>

      <div className="mt-12 grid gap-5 lg:grid-cols-3">
        {SITE.symptoms.map((g, i) => {
          const s = STYLE[g.level]
          return (
            <section key={g.level} className={`enter flex flex-col rounded-[26px] p-7 ${s.card}`} style={{ '--d': `${250 + i * 120}ms` }}>
              <div className="flex items-center gap-3">
                <span className={`size-3 rounded-full ${s.dot}`} aria-hidden="true" />
                <h2 className="font-display text-2xl font-semibold">{g.title}</h2>
              </div>
              <p className={`mt-2 ${s.sub}`}>{g.text}</p>
              <ul className="mt-6 flex-1 space-y-3">
                {g.items.map((it) => (
                  <li key={it} className="flex gap-3 leading-snug">
                    <span className={`mt-2 h-1.5 w-1.5 shrink-0 rounded-full ${s.dot}`} aria-hidden="true" />
                    {it}
                  </li>
                ))}
              </ul>
              {g.level === 'today' ? (
                <a href={waLink(`Hi ${SITE.clinic.shortName}, I need an emergency visit today. What's going on:`)} target="_blank" rel="noreferrer" className={`mt-8 rounded-full px-5 py-3 text-center font-semibold ${s.cta}`}>
                  Message us now
                </a>
              ) : (
                <Link to={`/book?t=${g.level === 'soon' ? 'checkup' : 'checkup'}`} className={`mt-8 rounded-full px-5 py-3 text-center font-semibold ${s.cta}`}>
                  Book a check-up
                </Link>
              )}
            </section>
          )
        })}
      </div>

      <p className="mt-10 max-w-[70ch] text-sm text-mute">
        This page is a guide, not a diagnosis. If you have trouble breathing or swallowing, or swelling spreading to your eye or neck, go to the nearest emergency room.
      </p>
    </div>
  )
}
