import { useEffect, useMemo, useState } from 'react'
import { SITE, ALL_TREATMENTS, waLink } from '../data/site.js'
import WhatsIcon from '../components/WhatsIcon.jsx'

// "ocupado" simbólico: hash da data + horário. Dias mais próximos ficam mais cheios, pra parecer agenda real.
function hash(str) {
  let h = 0
  for (let i = 0; i < str.length; i++) h = (h * 31 + str.charCodeAt(i)) >>> 0
  return h % 100
}

function buildDays() {
  const days = []
  const d = new Date()
  d.setHours(0, 0, 0, 0)
  for (let i = 1; i <= SITE.schedule.daysAhead; i++) {
    const day = new Date(d)
    day.setDate(d.getDate() + i)
    const dow = day.getDay()
    const key = day.toISOString().slice(0, 10)
    const base = dow === 0 ? [] : dow === 6 ? SITE.schedule.saturday : SITE.schedule.weekday
    const busy = i <= 3 ? 70 : i <= 10 ? 50 : 30
    const slots = base.map((time) => ({ time, taken: hash(key + time) < busy }))
    days.push({ date: day, key, closed: dow === 0, slots, free: slots.filter((s) => !s.taken).length })
  }
  return days
}

const fmt = (d, opts) => d.toLocaleDateString('en-ZA', opts)

export default function Booking() {
  const days = useMemo(buildDays, [])
  const firstOpen = days.findIndex((d) => d.free > 0)

  const [treat, setTreat] = useState('checkup')

  // botões "Book a ..." de outras seções escolhem o tratamento aqui
  useEffect(() => {
    const on = (e) => ALL_TREATMENTS.some((t) => t.id === e.detail) && setTreat(e.detail)
    window.addEventListener('book-treatment', on)
    return () => window.removeEventListener('book-treatment', on)
  }, [])
  const [dayIdx, setDayIdx] = useState(firstOpen)
  const firstFree = (i) => days[i].slots.find((s) => !s.taken)?.time ?? null
  const [time, setTime] = useState(firstFree(firstOpen))
  const [name, setName] = useState('')

  const day = days[dayIdx]
  const t = ALL_TREATMENTS.find((x) => x.id === treat)

  const pickDay = (i) => {
    setDayIdx(i)
    setTime(firstFree(i)) // já seleciona o primeiro horário livre do dia
  }

  const dayLabel = fmt(day.date, { weekday: 'long', day: 'numeric', month: 'long' })
  const message = `Hi ${SITE.clinic.shortName}! I'd like to book ${t.name.toLowerCase()} on ${dayLabel} at ${time}.${name.trim() ? ` My name is ${name.trim()}.` : ''}`

  // agrupa por semana pra mostrar os rótulos
  const weeks = []
  days.forEach((d, i) => {
    if (i === 0 || d.date.getDay() === 1) weeks.push([])
    weeks[weeks.length - 1].push({ ...d, i })
  })

  return (
    <section id="book" className="mx-auto max-w-6xl scroll-mt-20 px-5 py-24">
      <h2 className="font-display text-4xl font-semibold tracking-tight md:text-5xl">Book a visit</h2>
      <p className="mt-4 max-w-[50ch] text-lg text-ink-2">
        Grey slots are taken. Pick a free one and we’ll confirm it on WhatsApp, usually within the hour.
      </p>

      <div className="mt-12 grid gap-8 lg:grid-cols-[1.6fr_1fr]">
        <div className="space-y-8">
          {/* 1. tratamento */}
          <section className="rounded-[26px] bg-white p-6 md:p-8">
            <h3 className="font-display text-lg font-semibold">What’s it for?</h3>
            <label className="sr-only" htmlFor="treat">Treatment</label>
            <select
              id="treat"
              value={treat}
              onChange={(e) => setTreat(e.target.value)}
              className="mt-3 w-full rounded-xl border border-line bg-sky px-4 py-3 font-semibold outline-none focus:border-blue"
            >
              {SITE.categories.map((c) => (
                <optgroup key={c.id} label={c.name}>
                  {c.items.map((x) => <option key={x.id} value={x.id}>{x.name} · {x.price}</option>)}
                </optgroup>
              ))}
            </select>
          </section>

          {/* 2. dia */}
          <section className="rounded-[26px] bg-white p-6 md:p-8">
            <h3 className="font-display text-lg font-semibold">Day</h3>
            <div className="mt-4 space-y-5">
              {weeks.map((w, wi) => (
                <div key={wi}>
                  <p className="text-xs font-semibold text-mute">
                    {wi === 0 ? 'This week' : `Week of ${fmt(w[0].date, { day: 'numeric', month: 'short' })}`}
                  </p>
                  <div className="mt-2 grid grid-cols-4 gap-2 sm:grid-cols-7">
                    {w.map((d) => {
                      const on = d.i === dayIdx
                      const disabled = d.closed || d.free === 0
                      return (
                        <button
                          key={d.key}
                          type="button"
                          disabled={disabled}
                          aria-pressed={on}
                          onClick={() => pickDay(d.i)}
                          className={`flex flex-col items-center rounded-xl border px-2 py-2.5 transition-all ${
                            on
                              ? 'scale-[1.04] border-blue bg-blue text-white'
                              : disabled
                                ? 'cursor-not-allowed border-transparent bg-sky text-mute/60 line-through'
                                : 'border-line hover:-translate-y-0.5 hover:border-blue'
                          }`}
                        >
                          <span className="text-[11px] font-medium opacity-75">{fmt(d.date, { weekday: 'short' })}</span>
                          <span className="font-display text-lg font-semibold">{d.date.getDate()}</span>
                          <span className={`text-[10px] ${on ? 'text-white/80' : 'text-mute'}`}>
                            {d.closed ? 'closed' : d.free === 0 ? 'full' : `${d.free} free`}
                          </span>
                        </button>
                      )
                    })}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* 3. horário */}
          <section className="rounded-[26px] bg-white p-6 md:p-8">
            <h3 className="font-display text-lg font-semibold">Time on {fmt(day.date, { weekday: 'long', day: 'numeric' })}</h3>
            <div key={day.key} className="fade-in mt-4 grid grid-cols-3 gap-2 sm:grid-cols-6">
              {day.slots.map((s) => {
                const on = s.time === time
                return (
                  <button
                    key={s.time}
                    type="button"
                    disabled={s.taken}
                    aria-pressed={on}
                    onClick={() => setTime(s.time)}
                    className={`rounded-xl border py-2.5 text-sm font-semibold transition-all ${
                      on ? 'border-blue bg-blue text-white' : s.taken ? 'cursor-not-allowed border-transparent bg-sky text-mute/50 line-through' : 'border-line hover:border-blue'
                    }`}
                  >
                    {s.time}
                  </button>
                )
              })}
            </div>
          </section>
        </div>

        {/* resumo */}
        <aside className="lg:sticky lg:top-24 lg:self-start">
          <div className="rounded-[26px] bg-ink p-7 text-white">
            <p className="text-sm text-white/60">Your visit</p>
            <p className="mt-2 font-display text-2xl font-semibold">{t.name}</p>
            <p className="mt-1 text-white/70">{t.price} · {t.time}</p>
            <div className="my-6 h-px bg-white/15" />
            <p className="font-display text-xl font-semibold">{dayLabel}</p>
            <p className="mt-1 text-3xl font-semibold text-blue-soft">{time}</p>

            <label htmlFor="name" className="mt-6 block text-sm text-white/70">Your name (optional)</label>
            <input
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Lindiwe"
              className="mt-2 w-full rounded-xl border border-white/20 bg-white/5 px-4 py-3 outline-none placeholder:text-white/40 focus:border-white/60"
            />

            <a
              href={waLink(message)}
              target="_blank"
              rel="noreferrer"
              className="mt-6 flex items-center justify-center gap-2 rounded-2xl bg-[#25d366] px-5 py-4 font-semibold text-ink transition-transform hover:-translate-y-0.5"
            >
              <WhatsIcon />
              Send on WhatsApp
            </a>
            <p className="mt-3 text-center text-xs text-white/50">Nothing is booked until we reply.</p>
          </div>
        </aside>
      </div>
    </section>
  )
}
