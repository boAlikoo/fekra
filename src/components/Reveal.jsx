import { useEffect, useRef, useState } from 'react'

// Fades its children in the first time they scroll into view.
// from: "below" (default), "left" or "right". delay: milliseconds.
export default function Reveal({ children, className = '', from = 'below', delay = 0 }) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.1 },
    )
    observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      style={{ '--delay': `${delay}ms` }}
      className={`reveal reveal-${from} ${visible ? 'is-visible' : ''} ${className}`}
    >
      {children}
    </div>
  )
}
