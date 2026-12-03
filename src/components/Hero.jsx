import { SITE } from '../data/site.js'
import Photo from './Photo.jsx'

// curva do sorriso (path) — o comprimento vai pro CSS pra animação de "desenhar"
const SMILE = 'M4 10 C 40 46, 120 46, 156 10'

export default function Hero() {
  const words = SITE.hero.headline
  return (
    <section id="top" className="mx-auto grid max-w-6xl gap-12 px-5 pb-16 pt-12 md:grid-cols-[1.1fr_1fr] md:items-center md:pb-24 md:pt-20">
      <div>
        <p className="text-sm font-semibold text-mint-dark">{SITE.clinic.area}</p>
        <h1 className="mt-4 font-display text-5xl font-semibold leading-[1.02] tracking-tight md:text-7xl">
          {words.map((w, i) => {
            const last = i === words.length - 1
            return (
              <span key={i} className="relative mr-[0.22em] inline-block overflow-hidden pb-[0.12em] align-bottom">
                <span className="rise-word" style={{ animationDelay: `${120 + i * 90}ms` }}>{w}</span>
                {last && (
                  <svg viewBox="0 0 160 50" className="pointer-events-none absolute -bottom-3 left-0 w-full" aria-hidden="true">
                    <path
                      d={SMILE}
                      fill="none"
                      strokeWidth="7"
                      strokeLinecap="round"
                      className="draw stroke-mint"
                      style={{ '--len': 200, animationDelay: `${300 + words.length * 90}ms` }}
                    />
                  </svg>
                )}
              </span>
            )
          })}
        </h1>
        <p className="mt-8 max-w-[46ch] text-lg leading-relaxed text-ink-2">{SITE.hero.sub}</p>
        <div className="mt-8 flex flex-wrap items-center gap-4">
          <a href="#book" className="rounded-full bg-ink px-6 py-3.5 font-semibold text-enamel transition-transform hover:-translate-y-0.5">
            {SITE.hero.cta}
          </a>
          <a href="#treatments" className="font-semibold underline decoration-mint decoration-2 underline-offset-4">
            See treatments
          </a>
        </div>
      </div>

      <div className="relative">
        <Photo name="hero" alt="Patient smiling" className="reveal aspect-[4/5] w-full rounded-[32px]" style={{ animationDelay: '200ms' }} />
        <div className="float absolute -left-4 bottom-8 flex items-center gap-3 rounded-2xl bg-white px-4 py-3 shadow-[0_18px_40px_-18px_rgb(14_23_38_/_0.45)] md:-left-10">
          <span className="relative flex size-3">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-mint opacity-70" />
            <span className="relative inline-flex size-3 rounded-full bg-mint" />
          </span>
          <span className="text-sm font-semibold">{SITE.hero.next}</span>
        </div>
      </div>
    </section>
  )
}
