import { SITE } from '../data/site.js'

export default function Marquee() {
  // lista duplicada: a animação anda 50% e recomeça sem "pulo"
  const items = [...SITE.marquee, ...SITE.marquee]
  return (
    <div className="overflow-hidden border-y border-ink bg-ink py-5 text-enamel" aria-label="Treatments">
      <div className="marquee flex w-max gap-10 whitespace-nowrap font-display text-3xl font-semibold md:text-5xl">
        {items.map((t, i) => (
          <span key={i} className="flex items-center gap-10">
            {t}
            <svg viewBox="0 0 40 16" className="w-10" aria-hidden="true">
              <path d="M2 3 C 12 16, 28 16, 38 3" fill="none" strokeWidth="4" strokeLinecap="round" className="stroke-mint" />
            </svg>
          </span>
        ))}
      </div>
    </div>
  )
}
