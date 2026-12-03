import { useRef, useState } from 'react'
import { SITE } from '../data/site.js'

// Antes/depois arrastável, com duas fotos (SITE.photos.before / after).
// As imagens não são arrastáveis nem selecionáveis, pra o mouse mover só a divisória.
function Img({ src, alt }) {
  const [failed, setFailed] = useState(false)
  if (failed) return <div className="absolute inset-0 bg-sky-2" aria-hidden="true" />
  return (
    <img
      src={src}
      alt={alt}
      draggable="false"
      onDragStart={(e) => e.preventDefault()}
      onError={() => setFailed(true)}
      className="pointer-events-none absolute inset-0 size-full select-none object-cover"
    />
  )
}

export default function BeforeAfter() {
  const [pos, setPos] = useState(50)
  const box = useRef(null)
  const dragging = useRef(false)

  const move = (clientX) => {
    const r = box.current.getBoundingClientRect()
    setPos(Math.max(0, Math.min(100, ((clientX - r.left) / r.width) * 100)))
  }

  return (
    <div
      ref={box}
      className="relative aspect-[4/3] cursor-ew-resize touch-none select-none overflow-hidden rounded-[28px] bg-sky-2"
      onPointerDown={(e) => {
        e.preventDefault()
        dragging.current = true
        e.currentTarget.setPointerCapture(e.pointerId)
        move(e.clientX)
      }}
      onPointerMove={(e) => dragging.current && move(e.clientX)}
      onPointerUp={() => (dragging.current = false)}
      onPointerCancel={() => (dragging.current = false)}
    >
      <Img src={SITE.photos.after} alt="After whitening" />
      <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
        <Img src={SITE.photos.before} alt="Before whitening" />
      </div>
      <span className="pointer-events-none absolute left-4 top-4 rounded-full bg-ink/70 px-3 py-1 text-xs font-semibold text-white">Before</span>
      <span className="pointer-events-none absolute right-4 top-4 rounded-full bg-white px-3 py-1 text-xs font-semibold text-ink">After</span>
      <div className="pointer-events-none absolute inset-y-0 w-0.5 bg-white" style={{ left: `${pos}%` }}>
        <div className="absolute top-1/2 grid size-11 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white text-ink shadow-lg">
          <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><path d="M9 6 3 12l6 6M15 6l6 6-6 6" /></svg>
        </div>
      </div>
      <input type="range" min="0" max="100" value={Math.round(pos)} onChange={(e) => setPos(+e.target.value)} aria-label="Compare before and after" className="sr-only" />
    </div>
  )
}
