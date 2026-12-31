import Reveal from './Reveal.jsx'

const EMAIL = 'Fekrafekra598@gmail.com'
const INSTAGRAM = 'fekra.fekra123'

const iconLink =
  'inline-flex size-20 items-center justify-center rounded-2xl bg-brand text-white transition duration-200 hover:-translate-y-1 hover:bg-brand-dark active:scale-[0.98]'

const iconProps = {
  viewBox: '0 0 24 24',
  className: 'size-9',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.8,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
}

export default function Contact() {
  return (
    <section id="contact" className="py-20 lg:py-28">
      <Reveal className="wrap text-center">
        <h2 className="text-4xl font-extrabold tracking-tight text-brand sm:text-5xl">Contact Us</h2>
        <div className="mt-10 flex justify-center gap-6">
          <a href={`mailto:${EMAIL}`} aria-label="Email Fekra" className={iconLink}>
            <svg {...iconProps}>
              <rect x="3" y="5" width="18" height="14" rx="2.5" />
              <path d="m3.5 7.5 8.5 6 8.5-6" />
            </svg>
          </a>
          <a
            href={`https://www.instagram.com/${INSTAGRAM}/`}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Fekra on Instagram (opens in a new tab)"
            className={iconLink}
          >
            <svg {...iconProps}>
              <rect x="3" y="3" width="18" height="18" rx="5" />
              <circle cx="12" cy="12" r="4" />
              <circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none" />
            </svg>
          </a>
        </div>
      </Reveal>
    </section>
  )
}
