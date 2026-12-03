import { useEffect, useState } from 'react'
import { SITE } from '../data/site.js'
import { useInView } from './useInView.js'

function Count({ value, decimals, suffix, run }) {
  const [n, setN] = useState(0)
  useEffect(() => {
    if (!run) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) return setN(value)
    let raf
    const start = performance.now()
    const tick = (t) => {
      const p = Math.min((t - start) / 1400, 1)
      const eased = 1 - Math.pow(1 - p, 3)
      setN(value * eased)
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [run, value])
  return (
    <>
      {n.toLocaleString('en-US', { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}
      {suffix}
    </>
  )
}

export default function Stats() {
  const [ref, inView] = useInView({ threshold: 0.4 })
  return (
    <section ref={ref} className="mx-auto grid max-w-6xl grid-cols-3 gap-6 px-5 py-16">
      {SITE.stats.map((s) => (
        <div key={s.label} className="border-l-2 border-mint pl-4">
          <p className="font-display text-3xl font-semibold tabular-nums md:text-5xl">
            <Count {...s} run={inView} />
          </p>
          <p className="mt-1 text-sm text-mute">{s.label}</p>
        </div>
      ))}
    </section>
  )
}
