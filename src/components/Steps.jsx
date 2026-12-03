import { useEffect, useRef, useState } from 'react'
import { SITE } from '../data/site.js'

// Título fixo à esquerda; à direita as etapas, com uma linha que enche conforme a rolagem.
export default function Steps() {
  const list = useRef(null)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const onScroll = () => {
      const el = list.current
      if (!el) return
      const r = el.getBoundingClientRect()
      const mid = window.innerHeight * 0.6
      setProgress(Math.max(0, Math.min(1, (mid - r.top) / r.height)))
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <section className="bg-ink text-enamel">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-24 md:grid-cols-[1fr_1.2fr]">
        <div className="md:sticky md:top-28 md:self-start">
          <h2 className="font-display text-4xl font-semibold tracking-tight md:text-5xl">Your first visit, step by step.</h2>
          <p className="mt-5 max-w-[38ch] text-enamel/70">No guesswork about what happens or what it costs.</p>
        </div>

        <ol ref={list} className="relative space-y-14 pl-10">
          <span className="absolute left-[11px] top-2 h-[calc(100%-1rem)] w-0.5 bg-white/15" aria-hidden="true" />
          <span
            className="absolute left-[11px] top-2 w-0.5 origin-top bg-mint"
            style={{ height: 'calc(100% - 1rem)', transform: `scaleY(${progress})` }}
            aria-hidden="true"
          />
          {SITE.steps.map((s, i) => {
            const active = progress >= i / SITE.steps.length
            return (
              <li key={s.title} className="relative">
                <span
                  className={`absolute -left-10 top-0.5 grid size-6 place-items-center rounded-full text-xs font-bold transition-colors duration-500 ${
                    active ? 'bg-mint text-ink' : 'bg-white/15 text-enamel/60'
                  }`}
                >
                  {i + 1}
                </span>
                <h3 className={`font-display text-2xl font-semibold transition-opacity duration-500 ${active ? 'opacity-100' : 'opacity-40'}`}>{s.title}</h3>
                <p className={`mt-3 max-w-[48ch] leading-relaxed text-enamel/75 transition-opacity duration-500 ${active ? 'opacity-100' : 'opacity-40'}`}>{s.text}</p>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}
