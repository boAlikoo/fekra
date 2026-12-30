import { useEffect, useRef } from 'react'
import SmartImage from './SmartImage.jsx'

// Uses the browser's own <dialog>, which handles Escape and keyboard focus.
export default function ProjectModal({ project, onClose }) {
  const ref = useRef(null)

  useEffect(() => {
    const dialog = ref.current
    if (!dialog.open) dialog.showModal()
    document.documentElement.style.overflow = 'hidden'
    return () => {
      document.documentElement.style.overflow = ''
    }
  }, [])

  const close = () => ref.current.close()

  return (
    <dialog
      ref={ref}
      aria-labelledby="project-title"
      onClose={onClose}
      onClick={(e) => e.target === ref.current && close()}
      className="m-auto max-h-[90dvh] w-[calc(100%-2rem)] max-w-2xl overflow-y-auto overscroll-contain rounded-2xl bg-paper text-ink"
    >
      <div>
        <div className="sticky top-0 z-10 h-0 text-right">
          <button
            type="button"
            onClick={close}
            aria-label="Close"
            className="mt-3 mr-3 inline-flex size-11 items-center justify-center rounded-full border border-line bg-paper text-brand hover:bg-tint"
          >
            <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>
        <SmartImage src={project.image} alt={project.imageAlt} className="aspect-[3/2] w-full object-top" />
        <div className="p-6 sm:p-10">
          <p className="text-sm font-semibold text-gray-600">{project.tag}</p>
          <h2 id="project-title" className="mt-2 text-2xl leading-snug font-bold text-brand sm:text-3xl">
            {project.title}
          </h2>
          <p className="mt-5 text-lg leading-relaxed">{project.body}</p>
          {project.quote && (
            <blockquote className="mt-8 rounded-2xl rounded-br-[4rem] bg-sun p-6 pr-10 font-serif text-xl leading-relaxed text-brand-dark sm:p-8 sm:pr-14 sm:text-2xl">
              “{project.quote}”
            </blockquote>
          )}
        </div>
      </div>
    </dialog>
  )
}
