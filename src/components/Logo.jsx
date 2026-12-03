// marca: um dente simples num círculo azul
export default function Logo({ className = 'size-7' }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <circle cx="16" cy="16" r="15" className="fill-blue" />
      <path
        d="M10.5 9.5c1.6-1 3.2-.4 5.5.4 2.3-.8 3.9-1.4 5.5-.4 1.9 1.2 1.6 4.4.9 6.6-.6 1.9-.9 3.6-1.2 5.4-.2 1.3-1.9 1.4-2.3.1l-1-3.3c-.4-1.2-1.4-1.2-1.8 0l-1 3.3c-.4 1.3-2.1 1.2-2.3-.1-.3-1.8-.6-3.5-1.2-5.4-.7-2.2-1-5.4.9-6.6Z"
        className="fill-white"
      />
    </svg>
  )
}
