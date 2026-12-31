import { useState } from 'react'
import Reveal from './Reveal.jsx'
import { Ring } from './Shapes.jsx'

const WHISH_NUMBER = '71353699'
const WHISH_NUMBER_DISPLAY = '71 353 699'
// The same link that is encoded in /images/whish-qr.png. Change both together.
const WHISH_PAYMENT_LINK = 'https://whish.money/app/pay/WbAcnva1ZnF'

export default function Donate() {
  const [status, setStatus] = useState('idle') // idle | copied | failed

  async function copyNumber() {
    try {
      await navigator.clipboard.writeText(WHISH_NUMBER)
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

            <div className="mt-6 text-center">
              <h4 className="text-lg font-bold">Scan the QR code</h4>
              <img
                src="/images/whish-qr.png"
                alt="QR code to donate to Fekra with Whish Money"
                width="795"
                height="795"
                className="mx-auto mt-3 w-full max-w-60 rounded-xl border border-line"
              />
              <p className="mt-3 leading-relaxed">
                Scan it with your phone to pay with Whish. Already on your phone? Tap the button
                below.
              </p>
              <a
                href={WHISH_PAYMENT_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="btn mt-4 w-full bg-brand text-center text-white hover:-translate-y-0.5 hover:bg-brand-dark"
              >
                Open in Whish Money
              </a>
            </div>

            <div className="my-7 flex items-center gap-4 text-sm font-semibold text-gray-600">
              <span className="h-px flex-1 bg-line" />
              or
              <span className="h-px flex-1 bg-line" />
            </div>

            <div className="text-center">
              <h4 className="text-lg font-bold">Copy our Whish number</h4>
              <p
                dir="ltr"
                className="mt-2 text-2xl font-bold tracking-wide tabular-nums select-all sm:text-3xl"
              >
                {WHISH_NUMBER_DISPLAY}
              </p>
              <button
                type="button"
                onClick={copyNumber}
                className="btn mt-4 w-full border border-brand text-brand hover:bg-tint"
              >
                <span aria-live="polite">{copyLabel}</span>
              </button>
              <p className="mt-3 leading-relaxed">
                Open the Whish Money app, choose Whish to Whish, and paste the number.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
