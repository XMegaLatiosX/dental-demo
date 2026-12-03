import { SITE } from '../data/site.js'

// Google Maps embutido (não precisa de chave de API). Troca o mapsQuery no site.js pelo endereço real.
export default function MapEmbed({ className = '' }) {
  const q = encodeURIComponent(SITE.clinic.mapsQuery)
  return (
    <div className={`overflow-hidden rounded-[28px] bg-sky-2 ${className}`}>
      <iframe
        title={`Map to ${SITE.clinic.name}`}
        src={`https://maps.google.com/maps?q=${q}&z=15&output=embed`}
        className="size-full min-h-[320px] border-0 grayscale-[30%]"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />
    </div>
  )
}
