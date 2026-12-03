import { useRef, useState } from 'react'
import { SITE, waLink, bookLabel } from '../data/site.js'
import TreatmentsPanel from '../components/TreatmentsPanel.jsx'
// import ToothRow from '../components/ToothRow.jsx' // sorriso oculto por enquanto (componente continua na pasta)
import BeforeAfter from '../components/BeforeAfter.jsx'
import Booking from '../components/Booking.jsx'
import MapEmbed from '../components/MapEmbed.jsx'
import Photo from '../components/Photo.jsx'
import { goBook } from '../components/bookBus.js'
import { useInView } from '../components/useInView.js'

function Hero() {
  const [panel, setPanel] = useState(false)
  const d = SITE.dentist
  return (
    <section id="top" className="relative isolate flex min-h-[92vh] items-center overflow-hidden">
      {/* foto de fundo + azul de fundo do mar por cima */}
      <img src={SITE.photos.heroBg} alt="" className="slowzoom absolute inset-0 -z-20 size-full object-cover" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#020b1c]/95 via-[#05193d]/90 to-[#0a2c63]/75" />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-40 bg-gradient-to-t from-[#020b1c]/80 to-transparent" />

      <div className="mx-auto grid w-full max-w-6xl items-center gap-12 px-5 py-20 text-white lg:grid-cols-[1.4fr_1fr]">
        <div>
          <p className="enter text-sm font-semibold text-blue-soft" style={{ '--d': '100ms' }}>{SITE.hero.kicker}</p>
          <h1 className="enter mt-4 max-w-[15ch] font-display text-5xl font-semibold leading-[1.05] tracking-tight md:text-7xl" style={{ '--d': '220ms' }}>
            {SITE.hero.headline}
          </h1>
          <p className="enter mt-6 max-w-[48ch] text-lg leading-relaxed text-white/80" style={{ '--d': '380ms' }}>{SITE.hero.sub}</p>

          <div className="enter mt-9 flex flex-wrap items-center gap-3" style={{ '--d': '520ms' }}>
            <a href="#book" className="rounded-full bg-white px-6 py-3.5 font-semibold text-ink transition-transform hover:-translate-y-0.5">
              Book a visit
            </a>
            <button onClick={() => setPanel(true)} className="rounded-full border border-white/40 px-6 py-3.5 font-semibold hover:bg-white/10">
              See treatments
            </button>
          </div>
        </div>

        {/* card da dentista principal */}
        <aside className="enter rounded-[28px] bg-white/10 p-4 backdrop-blur-md" style={{ '--d': '650ms' }}>
          <Photo name={d.photo} alt={d.name} className="aspect-[4/3] w-full rounded-[20px]" />
          <div className="px-2 pb-2 pt-5">
            <p className="font-display text-xl font-semibold">{d.name}</p>
            <p className="text-sm text-white/65">{d.role}</p>
            <p className="mt-3 text-sm leading-relaxed text-white/85">{d.line}</p>
            <div className="mt-5 flex items-center gap-3 rounded-2xl bg-white/10 px-4 py-3">
              <span className="relative flex size-2.5">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-[#5ee0a8] opacity-75" />
                <span className="relative inline-flex size-2.5 rounded-full bg-[#5ee0a8]" />
              </span>
              <span className="text-sm font-semibold">{SITE.hero.next}</span>
            </div>
          </div>
        </aside>
      </div>

      <TreatmentsPanel open={panel} onClose={() => setPanel(false)} />
    </section>
  )
}

function Stats() {
  return (
    <div className="mx-auto -mt-12 max-w-6xl px-5">
      <div className="enter grid grid-cols-3 gap-4 rounded-[24px] bg-white p-5 shadow-[0_20px_50px_-30px_rgb(13_27_46_/_0.5)] md:p-7" style={{ '--d': '850ms' }}>
        {SITE.stats.map((s) => (
          <div key={s.label}>
            <p className="font-display text-2xl font-semibold md:text-4xl">{s.value}</p>
            <p className="mt-1 text-xs text-mute md:text-sm">{s.label}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

// uma fileira por categoria (uma embaixo da outra), com os tratamentos rolando na horizontal
function CategoryRow({ c, index }) {
  const track = useRef(null)
  const [ref, inView] = useInView({ threshold: 0.15 })
  const scroll = (dir) => {
    const el = track.current
    const card = el.querySelector('[data-card]')
    el.scrollBy({ left: dir * (card ? card.offsetWidth + 16 : 320), behavior: 'smooth' })
  }
  return (
    <div ref={ref} className="border-t border-line pt-8">
      <div className="mx-auto flex max-w-6xl items-end justify-between gap-6 px-5">
        <div>
          <h3 className="font-display text-2xl font-semibold md:text-3xl">{c.name}</h3>
          <p className="mt-1 text-ink-2">{c.blurb}</p>
        </div>
        {c.items.length > 3 && (
          <div className="hidden shrink-0 gap-2 md:flex">
            <button onClick={() => scroll(-1)} aria-label={`Previous in ${c.name}`} className="grid size-10 place-items-center rounded-full bg-sky hover:bg-blue hover:text-white">
              <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><path d="M15 6l-6 6 6 6" /></svg>
            </button>
            <button onClick={() => scroll(1)} aria-label={`Next in ${c.name}`} className="grid size-10 place-items-center rounded-full bg-sky hover:bg-blue hover:text-white">
              <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><path d="M9 6l6 6-6 6" /></svg>
            </button>
          </div>
        )}
      </div>

      {/* no celular: o 1º card inteiro e um pedaço do 2º */}
      <div
        ref={track}
        className="mt-5 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-5 px-5 pb-4 [scrollbar-width:none] md:scroll-px-[max(1.25rem,calc((100vw-72rem)/2+1.25rem))] md:px-[max(1.25rem,calc((100vw-72rem)/2+1.25rem))]"
      >
        {c.items.map((t, i) => (
          <article
            key={t.id}
            data-card
            className={`on-scroll group w-[80%] shrink-0 snap-start overflow-hidden rounded-[22px] bg-sky sm:w-[48%] md:w-[34%] lg:w-[30%] ${inView ? 'in' : ''}`}
            style={{ '--delay': `${index * 40 + i * 90}ms` }}
          >
            <div className="overflow-hidden">
              <Photo name={t.photo} alt="" className="aspect-[16/9] w-full transition-transform duration-700 group-hover:scale-105" />
            </div>
            <div className="p-5">
              <div className="flex items-baseline justify-between gap-3">
                <p className="font-display text-lg font-semibold">{t.name}</p>
                <span className="shrink-0 text-sm font-semibold text-blue">{t.price}</span>
              </div>
              <p className="mt-1.5 text-sm leading-relaxed text-ink-2">{t.desc}</p>
              <div className="mt-4 flex items-center justify-between">
                <span className="text-xs text-mute">{t.time}</span>
                <button onClick={() => goBook(t.id)} className="rounded-full bg-white px-4 py-2 text-sm font-semibold hover:bg-blue hover:text-white">
                  {bookLabel(t.name)}
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  )
}

function Treatments() {
  return (
    <section id="treatments" className="scroll-mt-20 overflow-hidden bg-white py-24">
      <div className="mx-auto max-w-6xl px-5">
        <h2 className="max-w-[18ch] font-display text-4xl font-semibold tracking-tight md:text-5xl">Pick what sounds like you.</h2>
        <p className="mt-4 max-w-[52ch] text-ink-2">Prices are where things usually start. You get the exact number for your case after the check-up, on paper.</p>
      </div>
      <div className="mt-12 space-y-10">
        {SITE.categories.map((c, i) => <CategoryRow key={c.id} c={c} index={i} />)}
      </div>
    </section>
  )
}

function Whitening() {
  return (
    <section className="mx-auto grid max-w-6xl gap-10 px-5 py-24 md:grid-cols-[1fr_1.3fr] md:items-center">
      <div>
        <h2 className="font-display text-4xl font-semibold tracking-tight md:text-5xl">About an hour. Several shades lighter.</h2>
        <p className="mt-5 max-w-[42ch] leading-relaxed text-ink-2">
          Drag the line. That’s the kind of change most people get from one in-chair session, and the take-home kit keeps it there.
        </p>
        <button onClick={() => goBook('whitening')} className="mt-7 inline-flex rounded-full bg-blue px-5 py-3 font-semibold text-white hover:bg-blue-dark">
          Book a whitening
        </button>
        <p className="mt-4 text-xs text-mute">Photos are illustrations. Results depend on your teeth.</p>
      </div>
      <BeforeAfter />
    </section>
  )
}

const LEVEL = {
  today: { dot: 'bg-[#e5484d]', card: 'bg-ink text-white', sub: 'text-white/70', cta: 'bg-white text-ink' },
  soon: { dot: 'bg-amber', card: 'bg-white', sub: 'text-ink-2', cta: 'bg-blue text-white' },
  checkup: { dot: 'bg-blue', card: 'bg-white', sub: 'text-ink-2', cta: 'bg-sky text-ink' },
}

function Symptoms() {
  const [ref, inView] = useInView({ threshold: 0.15 })
  return (
    <section id="symptoms" ref={ref} className="mx-auto max-w-6xl scroll-mt-20 px-5 py-24">
      <h2 className="max-w-[16ch] font-display text-4xl font-semibold tracking-tight md:text-5xl">Should I come in?</h2>
      <p className="mt-4 max-w-[54ch] text-ink-2">
        For the “is this worth a visit” moment. Still not sure? Message us and describe it, we’ll tell you honestly.
      </p>
      <div className="mt-12 grid gap-5 lg:grid-cols-3">
        {SITE.symptoms.map((g, i) => {
          const s = LEVEL[g.level]
          return (
            <div key={g.level} className={`on-scroll flex flex-col rounded-[26px] p-7 ${s.card} ${inView ? 'in' : ''}`} style={{ '--delay': `${i * 120}ms` }}>
              <div className="flex items-center gap-3">
                <span className={`size-3 rounded-full ${s.dot}`} aria-hidden="true" />
                <h3 className="font-display text-2xl font-semibold">{g.title}</h3>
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
                <button onClick={() => goBook('checkup')} className={`mt-8 rounded-full px-5 py-3 text-center font-semibold ${s.cta}`}>
                  Book a check-up
                </button>
              )}
            </div>
          )
        })}
      </div>
      <p className="mt-8 max-w-[70ch] text-sm text-mute">
        A guide, not a diagnosis. Trouble breathing or swallowing, or swelling spreading to your eye or neck? Go to the nearest emergency room.
      </p>
    </section>
  )
}

function Steps() {
  const [ref, inView] = useInView()
  return (
    <section ref={ref} className="bg-ink py-24 text-white">
      <div className="mx-auto max-w-6xl px-5">
        <h2 className="font-display text-4xl font-semibold tracking-tight md:text-5xl">First time here?</h2>
        <ol className="mt-12 grid gap-8 md:grid-cols-4">
          {SITE.steps.map((s, i) => (
            <li key={s.title} className={`on-scroll border-t border-white/20 pt-5 ${inView ? 'in' : ''}`} style={{ '--delay': `${i * 120}ms` }}>
              <span className="font-display text-sm text-blue-soft">{String(i + 1).padStart(2, '0')}</span>
              <h3 className="mt-2 font-display text-xl font-semibold">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/70">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

function Visit() {
  return (
    <section id="visit" className="mx-auto grid max-w-6xl scroll-mt-20 gap-10 px-5 py-24 md:grid-cols-[1.3fr_1fr]">
      <MapEmbed className="h-[380px]" />
      <div>
        <h2 className="font-display text-3xl font-semibold tracking-tight">Find us</h2>
        <p className="mt-3 text-ink-2">{SITE.clinic.address}</p>
        <dl className="mt-6 space-y-2">
          {SITE.hours.map((h) => (
            <div key={h.day} className="flex justify-between border-b border-line pb-2">
              <dt>{h.day}</dt>
              <dd className="text-ink-2">{h.time}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-8 divide-y divide-line border-y border-line">
          {SITE.faq.map((f) => (
            <details key={f.q} className="group py-4">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold">
                {f.q}
                <span className="text-xl text-blue transition-transform group-open:rotate-45" aria-hidden="true">+</span>
              </summary>
              <p className="mt-2 leading-relaxed text-ink-2">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}

export default function Home() {
  return (
    <>
      <Hero />
      <Stats />
      {/* <ToothRow /> */}
      <Treatments />
      <Whitening />
      <Symptoms />
      <Steps />
      <Booking />
      <Visit />
    </>
  )
}
