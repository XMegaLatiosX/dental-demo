import { useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { SITE, bookLabel } from '../data/site.js'
import Photo from '../components/Photo.jsx'
import { useInView } from '../components/useInView.js'

function Category({ c }) {
  const [ref, inView] = useInView({ threshold: 0.1 })
  return (
    <section id={c.id} ref={ref} className="scroll-mt-28 border-t border-line py-14">
      <div className="grid gap-4 md:grid-cols-[1fr_2fr]">
        <div className="md:sticky md:top-28 md:self-start">
          <h2 className="font-display text-3xl font-semibold tracking-tight">{c.name}</h2>
          <p className="mt-2 max-w-[30ch] text-ink-2">{c.blurb}</p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {c.items.map((t, i) => (
            <article key={t.id} className={`on-scroll group overflow-hidden rounded-[22px] bg-white ${inView ? 'in' : ''}`} style={{ '--delay': `${i * 90}ms` }}>
              <div className="overflow-hidden">
                <Photo name={t.photo} alt="" className="aspect-[16/9] w-full transition-transform duration-700 group-hover:scale-105" />
              </div>
              <div className="p-5">
                <div className="flex items-baseline justify-between gap-3">
                  <h3 className="font-display text-lg font-semibold">{t.name}</h3>
                  <span className="shrink-0 text-sm font-semibold text-blue">{t.price}</span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-ink-2">{t.desc}</p>
                <div className="mt-4 flex items-center justify-between">
                  <span className="text-xs text-mute">{t.time}</span>
                  <Link to={`/book?t=${t.id}`} className="rounded-full bg-sky px-4 py-2 text-sm font-semibold hover:bg-blue hover:text-white">
                    {bookLabel(t.name)}
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default function Treatments() {
  const { hash } = useLocation()
  useEffect(() => {
    if (hash) document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth' })
  }, [hash])

  return (
    <div className="mx-auto max-w-6xl px-5 pb-24 pt-14">
      <h1 className="enter font-display text-5xl font-semibold tracking-tight md:text-6xl">Treatments & prices</h1>
      <p className="enter mt-4 max-w-[52ch] text-lg text-ink-2" style={{ '--d': '120ms' }}>
        Prices are where things usually start. You get the exact number for your case after the check-up, written down.
      </p>
      <nav className="enter mt-8 flex flex-wrap gap-2" style={{ '--d': '220ms' }} aria-label="Categories">
        {SITE.categories.map((c) => (
          <a key={c.id} href={`#${c.id}`} className="rounded-full bg-white px-4 py-2 text-sm font-semibold hover:bg-blue hover:text-white">
            {c.name}
          </a>
        ))}
      </nav>
      <div className="mt-10">
        {SITE.categories.map((c) => <Category key={c.id} c={c} />)}
      </div>
    </div>
  )
}
