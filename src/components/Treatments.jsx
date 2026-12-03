import { SITE, waLink } from '../data/site.js'
import Photo from './Photo.jsx'
import { useInView } from './useInView.js'

function Card({ t, i }) {
  const [ref, inView] = useInView({ threshold: 0.15 })
  return (
    <article
      ref={ref}
      className={`on-scroll group overflow-hidden rounded-[24px] bg-white ${inView ? 'in' : ''}`}
      style={{ '--delay': `${(i % 3) * 120}ms` }}
    >
      <div className="overflow-hidden">
        <Photo name={t.photo} alt="" className="aspect-[16/10] w-full transition-transform duration-700 group-hover:scale-105" />
      </div>
      <div className="p-6">
        <div className="flex items-baseline justify-between gap-4">
          <h3 className="font-display text-xl font-semibold">{t.name}</h3>
          <span className="shrink-0 text-sm font-semibold text-mint-dark">{t.price}</span>
        </div>
        <p className="mt-3 leading-relaxed text-ink-2">{t.desc}</p>
        <a
          href={waLink(`Hi ${SITE.clinic.shortName}! I'd like to ask about ${t.name.toLowerCase()}.`)}
          target="_blank"
          rel="noreferrer"
          className="mt-5 inline-flex items-center gap-2 font-semibold"
        >
          Ask about this
          <span className="transition-transform group-hover:translate-x-1" aria-hidden="true">›</span>
        </a>
      </div>
    </article>
  )
}

export default function Treatments() {
  return (
    <section id="treatments" className="mx-auto max-w-6xl px-5 py-20">
      <h2 className="max-w-[16ch] font-display text-4xl font-semibold tracking-tight md:text-5xl">Everything your teeth need, in one place.</h2>
      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {SITE.treatments.map((t, i) => <Card key={t.id} t={t} i={i} />)}
      </div>
    </section>
  )
}
