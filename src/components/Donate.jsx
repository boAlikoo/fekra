import { useState } from 'react'
import Reveal from './Reveal.jsx'
import { Ring } from './Shapes.jsx'

// TODO: replace with Fekra's real Whish number and payment link.
const WHISH_PHONE = '+961 XX XXX XXX'
const WHISH_PAYMENT_LINK = 'https://www.whish.money/'

// The Copy button stays off until the X's above are replaced with digits.
const phoneIsReady = !/x/i.test(WHISH_PHONE)

export default function Donate() {
  const [status, setStatus] = useState('idle') // idle | copied | failed

  async function copyNumber() {
    try {
      await navigator.clipboard.writeText(WHISH_PHONE)
      setStatus('copied')
    } catch {
      setStatus('failed')
    }
    setTimeout(() => setStatus('idle'), 2500)
  }

  const copyLabel = { idle: 'Copy Number', copied: 'Copied!', failed: 'Please copy by hand' }[status]

  return (
    <section id="donate" className="relative overflow-clip bg-sun py-20 text-brand-dark lg:py-28">
      <Ring className="-top-24 -right-24 hidden size-80 border-[4.5rem] border-white/45 lg:block" />
      <div className="wrap relative grid items-center gap-12 lg:grid-cols-[6fr_5fr] lg:gap-20">
        <Reveal>
          <h2 className="text-[2.75rem] leading-[1.05] font-extrabold tracking-tight sm:text-6xl">
            Be Part of the Change
          </h2>
          <p className="mt-6 max-w-xl text-lg leading-relaxed">
            Your support can help us create more learning opportunities and meaningful experiences for
            children and young people.
          </p>
          <p className="mt-8 font-serif text-2xl leading-snug sm:text-3xl">
            Support Fekra. Every Contribution Matters.
          </p>
          <p className="mt-4 text-lg font-bold">Donate • Volunteer • Collaborate.</p>
        </Reveal>

        <Reveal delay={150}>
          <div className="rounded-2xl rounded-tl-[6rem] bg-white p-7 pt-14 text-ink sm:p-10 sm:pt-16">
            <h3 className="text-2xl font-extrabold text-brand">Donate with Whish Money</h3>

            <p className="mt-6 text-sm font-semibold text-gray-600">Our Whish number</p>
            <p dir="ltr" className="mt-1 text-2xl font-bold tracking-wide tabular-nums select-all sm:text-3xl">
              {WHISH_PHONE}
            </p>

            <button
              type="button"
              onClick={copyNumber}
              disabled={!phoneIsReady}
              className="btn mt-5 w-full border border-brand text-brand enabled:hover:bg-tint disabled:cursor-not-allowed disabled:border-line disabled:text-gray-600"
            >
              <span aria-live="polite">{phoneIsReady ? copyLabel : 'Number coming soon'}</span>
            </button>
            <a
              href={WHISH_PAYMENT_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="btn mt-3 w-full bg-brand text-center text-white hover:-translate-y-0.5 hover:bg-brand-dark"
            >
              Donate via Whish Money
            </a>

            <p className="mt-6 border-t border-line pt-5 leading-relaxed">
              Open the Whish Money app, choose Whish to Whish, and enter our number — or tap the
              Donate button to open Whish directly.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
