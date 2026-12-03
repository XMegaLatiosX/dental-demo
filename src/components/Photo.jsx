import { useState } from 'react'
import { SITE } from '../data/site.js'

// Foto com fallback: se a imagem não carregar, mostra um bloco de cor (a demo nunca fica com buraco).
export default function Photo({ name, alt = '', className = '', style }) {
  const [failed, setFailed] = useState(false)
  const src = SITE.photos[name] || name
  if (!src || failed) {
    return <div className={`bg-gradient-to-br from-enamel-2 to-line ${className}`} style={style} aria-hidden="true" />
  }
  return <img src={src} alt={alt} loading="lazy" onError={() => setFailed(true)} className={`object-cover ${className}`} style={style} />
}
