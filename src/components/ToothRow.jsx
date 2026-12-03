import { useState } from 'react'
import { goBook } from './bookBus.js'
import { useInView } from './useInView.js'

// Sorriso vetorial (flat): dentes de cima e de baixo, brancos e alinhados.
// Clicar num dente leva o espelho de dentista até ele e solta um brilhinho.

// ---------- geometria ----------
const L = { x: 90, y: 150 } // canto esquerdo da boca
const R = { x: 610, y: 150 } // canto direito
const CX = 350

// borda de cima da abertura (quase reta, desce um pouco no meio)
const upperEdge = (x) => {
  const t = (x - L.x) / (R.x - L.x)
  return L.y + 50 * t * (1 - t)
}

// borda de baixo: bézier cúbica (a curva do sorriso), amostrada pra achar y a partir de x
const LOW = [L, { x: 200, y: 340 }, { x: 500, y: 340 }, R]
const lowSamples = Array.from({ length: 201 }, (_, i) => {
  const t = i / 200
  const u = 1 - t
  const b = (k) => u * u * u * LOW[0][k] + 3 * u * u * t * LOW[1][k] + 3 * u * t * t * LOW[2][k] + t * t * t * LOW[3][k]
  return { x: b('x'), y: b('y') }
})
const lowerEdge = (x) => {
  for (let i = 1; i < lowSamples.length; i++) {
    const a = lowSamples[i - 1]
    const c = lowSamples[i]
    if (x >= a.x && x <= c.x) return a.y + ((x - a.x) / (c.x - a.x)) * (c.y - a.y)
  }
  return L.y
}

const OPENING = `M ${L.x} ${L.y} Q ${CX} 175 ${R.x} ${R.y} C 500 340 200 340 ${L.x} ${L.y} Z`
const UPPER_LIP = `M ${L.x} ${L.y} C 190 100 290 84 ${CX} 104 C 410 84 510 100 ${R.x} ${R.y} Q ${CX} 175 ${L.x} ${L.y} Z`
const LOWER_LIP = `M ${L.x} ${L.y} C 200 340 500 340 ${R.x} ${R.y} C 540 385 160 385 ${L.x} ${L.y} Z`

function upperTooth(w, h) {
  const r = w * 0.38
  return `M 0 0 H ${w} V ${h - r} Q ${w} ${h} ${w - r} ${h} H ${r} Q 0 ${h} 0 ${h - r} Z`
}
function lowerTooth(w, h) {
  const r = w * 0.38
  return `M 0 ${h} H ${w} V ${r} Q ${w} 0 ${w - r} 0 H ${r} Q 0 0 0 ${r} Z`
}

// dentes encostados uns nos outros (sem espaço), maiores no meio
const UP_W = [36, 42, 48, 54, 60, 60, 54, 48, 42, 36]
const LOW_W = [36, 42, 46, 56, 56, 46, 42, 36]

const TEETH = []
{
  let x = CX - UP_W.reduce((a, b) => a + b, 0) / 2
  UP_W.forEach((w) => {
    const xc = x + w / 2
    const d = (xc - CX) / (R.x - CX)
    const visible = 82 - 46 * d * d
    TEETH.push({ kind: 'up', x, y: upperEdge(xc) + 6, w, h: visible })
    x += w
  })
  x = CX - LOW_W.reduce((a, b) => a + b, 0) / 2
  LOW_W.forEach((w) => {
    const xc = x + w / 2
    const d = (xc - CX) / (R.x - CX)
    const visible = 44 - 18 * d * d
    const bottom = lowerEdge(xc) + 30
    TEETH.push({ kind: 'low', x, y: bottom - (30 + visible), w, h: 30 + visible })
    x += w
  })
}

const C = {
  lip: '#f7849e',
  lipLow: '#f27893',
  inside: '#e94a63',
  band: '#ff6b80',
  dark: '#c22f4a',
  gum: '#ffb1c1',
  gumTop: '#ff8ea2',
  tooth: '#ffffff',
  edge: '#e7edf3',
}

function Mirror({ x, y }) {
  return (
    <g style={{ transform: `translate(${x}px, ${y}px)`, transition: 'transform 450ms cubic-bezier(0.34, 1.4, 0.5, 1)' }} className="pointer-events-none">
      <line x1="14" y1="14" x2="66" y2="100" stroke="#8f9cad" strokeWidth="7" strokeLinecap="round" />
      <line x1="14" y1="14" x2="66" y2="100" stroke="#dbe3ec" strokeWidth="2.5" strokeLinecap="round" />
      <circle r="20" fill="#c4cfdb" />
      <circle r="15.5" fill="#e6f1fd" />
      <path d="M -9 -6 A 11 11 0 0 1 4 -11" stroke="white" strokeWidth="3.5" fill="none" strokeLinecap="round" />
    </g>
  )
}

export default function ToothRow() {
  const [mirror, setMirror] = useState(4)
  const [sparkle, setSparkle] = useState(null)
  const [ref, inView] = useInView({ threshold: 0.35 })

  const tap = (i) => {
    setMirror(i)
    setSparkle({ i, k: Date.now() })
  }

  const m = TEETH[mirror]
  const spotY = (t) => (t.kind === 'up' ? t.y + t.h - 26 : t.y + 22)

  return (
    <section ref={ref} className="mx-auto grid max-w-6xl gap-10 px-5 py-24 md:grid-cols-[1.4fr_1fr] md:items-center">
      <div className="rounded-[28px] bg-white px-3 py-6 md:px-8">
        {inView && (
          <svg viewBox="60 40 580 400" className="w-full select-none" role="group" aria-label="Smile">
            <defs>
              <clipPath id="mouth">
                <path d={OPENING} />
              </clipPath>
            </defs>

            {/* interior da boca */}
            <path d={OPENING} fill={C.inside} />
            <g clipPath="url(#mouth)">
              {/* gengiva de cima aparecendo um pouquinho */}
              <path d={`M ${L.x} ${L.y} Q ${CX} 175 ${R.x} ${R.y} L ${R.x} ${R.y + 22} Q ${CX} 197 ${L.x} ${L.y + 22} Z`} fill={C.gumTop} />
              {/* faixa de gengiva entre as fileiras e cantos mais escuros */}
              <path d={`M ${L.x} 235 Q ${CX} 275 ${R.x} 235 L ${R.x} 300 L ${L.x} 300 Z`} fill={C.band} />
              <ellipse cx={L.x + 6} cy={L.y + 18} rx="58" ry="58" fill={C.dark} />
              <ellipse cx={R.x - 6} cy={R.y + 18} rx="58" ry="58" fill={C.dark} />

              {/* os de baixo primeiro, os de cima por cima */}
              {[...TEETH.keys()]
                .sort((a, b) => (TEETH[a].kind === TEETH[b].kind ? a - b : TEETH[a].kind === 'low' ? -1 : 1))
                .map((i) => {
                  const t = TEETH[i]
                  return (
                    <g
                      key={i}
                      transform={`translate(${t.x} ${t.y})`}
                      className="cursor-pointer outline-none"
                      onClick={() => tap(i)}
                      onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), tap(i))}
                      onFocus={() => setMirror(i)}
                      tabIndex={0}
                      role="button"
                      aria-label={`${t.kind === 'up' ? 'Upper' : 'Lower'} tooth`}
                    >
                      <path
                        d={t.kind === 'up' ? upperTooth(t.w, t.h) : lowerTooth(t.w, t.h)}
                        fill={C.tooth}
                        className="tooth-pop"
                        style={{ animationDelay: `${(t.kind === 'up' ? Math.abs(i - 4.5) : Math.abs(i - 13.5) + 2) * 60}ms` }}
                      />
                    </g>
                  )
                })}

              {/* pontinhas de gengiva entre os dentes de cima */}
              {TEETH.filter((t) => t.kind === 'up').slice(0, -1).map((t, i) => {
                const gx = t.x + t.w
                const gy = upperEdge(gx) + 4
                return <path key={i} d={`M ${gx - 8} ${gy} L ${gx + 8} ${gy} L ${gx} ${gy + 13} Z`} fill={C.gum} className="pointer-events-none" />
              })}
            </g>

            {/* lábios */}
            <path d={UPPER_LIP} fill={C.lip} className="pointer-events-none" />
            <path d={LOWER_LIP} fill={C.lipLow} className="pointer-events-none" />

            {sparkle && (
              <g key={sparkle.k} transform={`translate(${TEETH[sparkle.i].x + TEETH[sparkle.i].w / 2} ${spotY(TEETH[sparkle.i])})`} className="pointer-events-none">
                <path d="M0 -15 L3.5 -3.5 L15 0 L3.5 3.5 L0 15 L-3.5 3.5 L-15 0 L-3.5 -3.5 Z" fill="#fff6c9" className="sparkle" />
              </g>
            )}

            <Mirror x={m.x + m.w / 2 + 16} y={spotY(m)} />
          </svg>
        )}
      </div>

      <div className="rounded-[28px] bg-ink p-8 text-white">
        <h2 className="font-display text-3xl font-semibold tracking-tight">Healthy teeth look boring. In the best way.</h2>
        <p className="mt-4 text-white/75">
          White, lined up, nothing hurting. That’s the whole goal. Poke around the smile if you like, then book the bit that gets you there.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <button onClick={() => goBook('checkup')} className="rounded-full bg-white px-5 py-3 font-semibold text-ink hover:bg-blue-soft">
            Book a check-up
          </button>
          <button onClick={() => goBook('whitening')} className="rounded-full border border-white/30 px-5 py-3 font-semibold hover:bg-white/10">
            Book a whitening
          </button>
        </div>
      </div>
    </section>
  )
}
