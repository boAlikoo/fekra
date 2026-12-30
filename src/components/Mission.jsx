import Reveal from './Reveal.jsx'
import { Dots, Ring, Underline } from './Shapes.jsx'

export default function Mission() {
  return (
    <section id="mission" className="overflow-clip py-20 lg:py-28">
      <div className="wrap">
        <Reveal>
          <p className="max-w-4xl font-serif text-3xl leading-snug text-balance text-brand-dark sm:text-4xl lg:text-5xl lg:leading-tight">
            Together, we support, empower, and create opportunities for a{' '}
            <span className="relative inline-block whitespace-nowrap">
              better tomorrow.
              <Underline className="text-sun" />
            </span>
          </p>
        </Reveal>

        {/* Two joined blocks with opposite curved corners */}
        <div className="mt-12 grid lg:mt-16 lg:grid-cols-[5fr_7fr]">
          <Reveal
            from="left"
            className="relative overflow-hidden rounded-t-2xl rounded-tl-[6rem] bg-sun px-8 pt-16 pb-10 text-brand-dark sm:px-12 lg:rounded-tr-none lg:rounded-bl-2xl lg:pt-20 lg:pb-14"
          >
            <h2 className="text-3xl font-extrabold tracking-tight">Our Mission</h2>
            <p className="mt-4 text-lg leading-relaxed">
              Our mission was to create a space where every young person feels heard, valued, and
              free to express themselves.
            </p>
            <Dots className="absolute right-8 bottom-8 hidden w-16 text-white lg:block" />
          </Reveal>
          <Reveal
            from="right"
            className="relative overflow-hidden rounded-b-2xl rounded-br-[6rem] bg-brand px-8 pt-10 pb-16 text-white sm:px-12 lg:rounded-tr-2xl lg:rounded-bl-none lg:pt-20 lg:pb-20"
          >
            <Ring className="-top-24 -right-20 hidden size-56 border-[3rem] border-white/10 lg:block" />
            <h2 className="text-3xl font-extrabold tracking-tight">Our Vision</h2>
            <p className="mt-4 text-lg leading-relaxed">
              At Fekra, we believe that supporting one another is the foundation of meaningful
              change. Every act of kindness — from a helping hand to a generous donation — helps us
              reach more children and young people. Because together, we can do more.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
