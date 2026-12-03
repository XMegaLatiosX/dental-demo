import { useEffect, useRef, useState } from 'react'
import Photo from './Photo.jsx'
import { useInView } from './useInView.js'

// Antes/depois arrastável. O "antes" é a MESMA foto com filtro amarelado (ilustração, não caso real).
// Ao entrar na tela, a divisória faz uma "varrida" sozinha: fica ótimo gravado pro Reels.
export default function Whitening() {
  const [pos, setPos] = useState(50)
  const [ref, inView] = useInView({ threshold: 0.5 })
  const box = useRef(null)
  const swept = useRef(false)

  useEffect(() => {
    if (!inView || swept.current) return
    swept.current = true
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let raf
    const start = performance.now()
    const tick = (t) => {
      const p = Math.min((t - start) / 2200, 1)
      // vai até 85, volta até 15 e termina em 50
      const v = p < 0.35 ? 50 + 35 * (p / 0.35) : p < 0.75 ? 85 - 70 * ((p - 0.35) / 0.4) : 15 + 35 * ((p - 0.75) / 0.25)
      setPos(v)
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [inView])

  const move = (clientX) => {
    const r = box.current.getBoundingClientRect()
    setPos(Math.max(0, Math.min(100, ((clientX - r.left) / r.width) * 100)))
  }

  return (
    <section ref={ref} className="bg-white py-20">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 md:grid-cols-[1fr_1.3fr] md:items-center">
        <div>
          <h2 className="font-display text-4xl font-semibold tracking-tight md:text-5xl">Several shades lighter in one visit.</h2>
          <p className="mt-5 max-w-[42ch] leading-relaxed text-ink-2">
            Drag the line to compare. Professional whitening is safe for enamel and done in about an hour, with a take-home kit to keep it that way.
          </p>
          <p className="mt-4 text-xs text-mute">Illustration only. Results vary per patient.</p>
        </div>

        <div
          ref={box}
          className="relative aspect-[4/3] cursor-ew-resize touch-none select-none overflow-hidden rounded-[28px]"
          onPointerDown={(e) => { e.currentTarget.setPointerCapture(e.pointerId); move(e.clientX) }}
          onPointerMove={(e) => e.buttons === 1 && move(e.clientX)}
        >
          <Photo name="smile" alt="Smile after whitening" className="absolute inset-0 size-full" />
          <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
            <Photo name="smile" alt="" className="absolute inset-0 size-full" style={{ filter: 'sepia(0.55) saturate(1.4) brightness(0.92)' }} />
          </div>
          <span className="absolute left-4 top-4 rounded-full bg-ink/70 px-3 py-1 text-xs font-semibold text-white">Before</span>
          <span className="absolute right-4 top-4 rounded-full bg-mint px-3 py-1 text-xs font-semibold text-ink">After</span>
          <div className="pointer-events-none absolute inset-y-0 w-0.5 bg-white" style={{ left: `${pos}%` }}>
            <div className="absolute top-1/2 grid size-11 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white shadow-lg">
              <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><path d="M9 6 3 12l6 6M15 6l6 6-6 6" /></svg>
            </div>
          </div>
          <input
            type="range"
            min="0"
            max="100"
            value={Math.round(pos)}
            onChange={(e) => setPos(+e.target.value)}
            aria-label="Compare before and after"
            className="sr-only"
          />
        </div>
      </div>
    </section>
  )
}
