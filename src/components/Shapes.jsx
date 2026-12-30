// Decorative shapes taken from Fekra's logo and banners.
// Set size, color and position with className.

export function Ring({ className = '' }) {
  return <div aria-hidden="true" className={`pointer-events-none absolute rounded-full ${className}`} />
}

// The two dots of the letter ة in the logo
export function Dots({ className = '' }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 126 84" fill="currentColor" className={`pointer-events-none ${className}`}>
      <circle className="dot" cx="27" cy="27" r="27" />
      <circle className="dot" cx="99" cy="57" r="27" />
    </svg>
  )
}

// Hand-drawn stroke that sits under a word. The parent needs `relative`.
export function Underline({ className = '' }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 300 16"
      preserveAspectRatio="none"
      fill="none"
      className={`pointer-events-none absolute inset-x-0 top-full h-3 w-full ${className}`}
    >
      <path className="draw" pathLength="1" d="M4 11C70 4 190 2 296 7" stroke="currentColor" strokeWidth="6" strokeLinecap="round" />
    </svg>
  )
}
