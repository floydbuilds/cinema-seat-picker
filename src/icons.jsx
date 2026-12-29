// Drawings used on the page. They are decoration, so screen readers skip them.

export function BackIcon() {
  return (
    <svg className="icon-back" viewBox="0 0 20 20" aria-hidden="true">
      <path d="M12.5 4 6.5 10l6 6" />
    </svg>
  )
}

export function TickIcon() {
  return (
    <svg className="icon icon-tick" viewBox="0 0 12 12" aria-hidden="true">
      <path d="M2 6.5 4.8 9 10 3" />
    </svg>
  )
}

export function CrossIcon() {
  return (
    <svg className="icon" viewBox="0 0 12 12" aria-hidden="true">
      <path d="M2 2l8 8M10 2l-8 8" />
    </svg>
  )
}

export function Rain() {
  return (
    <svg className="rain" viewBox="0 0 76 92" aria-hidden="true">
      <path d="M30 6l-11 30M52 0l-8 22M70 14l-12 34M44 44l-10 28M68 58l-9 26M24 62l-6 18M58 30l-5 14" />
    </svg>
  )
}

export function CinemaScreen() {
  return (
    <svg
      className="cinema-screen-drawing"
      viewBox="0 0 330 64"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="glow" x1="0" y1="0" x2="0" y2="1">
          <stop className="glow-stop" offset="0" />
          <stop className="glow-stop" offset="1" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d="M4 18 Q165 -6 326 18 L330 64 L0 64 Z" fill="url(#glow)" />
      <path className="cinema-screen-edge" d="M4 18 Q165 -6 326 18" />
    </svg>
  )
}
