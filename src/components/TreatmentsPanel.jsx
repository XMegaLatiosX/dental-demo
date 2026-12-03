import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { goBook } from './bookBus.js'
import { SITE, bookLabel } from '../data/site.js'

// Painel que abre por cima do hero ("See treatments"), pra ver tudo sem rolar a página.
export default function TreatmentsPanel({ open, onClose }) {
  const [cat, setCat] = useState(SITE.categories[0].id)

  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [open, onClose])

  if (!open) return null
  const current = SITE.categories.find((c) => c.id === cat)

  // portal: renderiza direto no <body>, acima do header fixo
  return createPortal(
    <div className="fixed inset-0 z-50 flex justify-end" role="dialog" aria-modal="true" aria-label="Treatments">
      <button className="fade-in absolute inset-0 bg-ink/40 backdrop-blur-sm" onClick={onClose} aria-label="Close" />
      <div className="sheet-in relative flex h-full w-full max-w-2xl flex-col bg-sky">
        <div className="flex items-center justify-between border-b border-line px-6 py-4">
          <p className="font-display text-xl font-semibold">What we do</p>
          <button onClick={onClose} className="grid size-10 place-items-center rounded-full hover:bg-sky-2" aria-label="Close">
            <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M6 6l12 12M18 6 6 18" /></svg>
          </button>
        </div>

        <div className="flex gap-2 overflow-x-auto px-6 py-4">
          {SITE.categories.map((c) => (
            <button
              key={c.id}
              onClick={() => setCat(c.id)}
              aria-pressed={cat === c.id}
              className={`shrink-0 rounded-full px-4 py-2 text-sm font-semibold transition-colors ${cat === c.id ? 'bg-blue text-white' : 'bg-white hover:bg-blue-soft'}`}
            >
              {c.name}
            </button>
          ))}
        </div>

        <div key={cat} className="flex-1 overflow-y-auto px-6 pb-10">
          <p className="fade-in text-ink-2">{current.blurb}</p>
          <ul className="mt-5 space-y-3">
            {current.items.map((t, i) => (
              <li key={t.id} className="enter rounded-2xl bg-white p-5" style={{ '--d': `${i * 70}ms` }}>
                <div className="flex items-baseline justify-between gap-4">
                  <p className="font-display text-lg font-semibold">{t.name}</p>
                  <p className="shrink-0 text-sm font-semibold text-blue">{t.price}</p>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-ink-2">{t.desc}</p>
                <div className="mt-4 flex items-center justify-between">
                  <span className="text-xs text-mute">{t.time}</span>
                  <button onClick={() => { onClose(); setTimeout(() => goBook(t.id), 50) }} className="text-sm font-semibold text-blue hover:underline">
                    {bookLabel(t.name)} →
                  </button>
                </div>
              </li>
            ))}
          </ul>
          <button
            onClick={() => { onClose(); setTimeout(() => document.getElementById('treatments')?.scrollIntoView({ behavior: 'smooth' }), 50) }}
            className="mt-6 inline-block text-sm font-semibold underline underline-offset-4"
          >
            See everything with photos
          </button>
        </div>
      </div>
    </div>,
    document.body,
  )
}
