import SmartImage from './SmartImage.jsx'
import Reveal from './Reveal.jsx'
import { Dots, Ring } from './Shapes.jsx'

export default function Hero() {
  return (
    <section id="about" className="relative overflow-clip bg-brand text-white">
      <div className="wrap lg:flex lg:min-h-[40rem] lg:items-center">
        <div className="py-14 sm:py-20 lg:w-[45%]">
          <Reveal>
            <Dots className="mb-6 w-16 text-sun" />
            <h1 className="text-[2.75rem] leading-[1.05] font-extrabold tracking-tight sm:text-6xl">
              A Space for Ideas and Growth
            </h1>
          </Reveal>
          <Reveal delay={120}>
            <p className="mt-6 max-w-xl text-lg leading-relaxed">
              Our Fekra initiative creates a welcoming and inspiring space where young people can
              learn, connect, and grow. Through creative activities and interactive sessions, we
              encourage participants to explore their potential, share ideas, build confidence, and
              become active members of their community. Every great change starts with an idea!
            </p>
          </Reveal>
          <Reveal delay={240}>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#donate"
                className="btn bg-sun text-brand-dark hover:-translate-y-0.5 hover:bg-white"
              >
                Support Fekra
              </a>
              <a
                href="#projects"
                className="btn border-2 border-white hover:-translate-y-0.5 hover:bg-white hover:text-brand"
              >
                Explore Projects
              </a>
            </div>
          </Reveal>
        </div>
      </div>

      {/* The photo runs to the edge of the screen, with one big curve like the logo's */}
      <div className="relative ml-5 h-80 sm:ml-8 sm:h-[28rem] lg:absolute lg:top-14 lg:right-0 lg:bottom-0 lg:ml-0 lg:h-auto lg:w-[47%]">
        <Ring className="hero-ring -top-8 -left-10 size-44 border-[2.25rem] border-sun sm:size-64 sm:border-[3.25rem]" />
        <div className="hero-photo relative size-full overflow-hidden rounded-tl-[8rem] sm:rounded-tl-[14rem]">
          <SmartImage
            src="/images/hero.jpg"
            alt="A Fekra facilitator helping children with drawing and English worksheets"
            className="size-full"
          />
        </div>
      </div>
    </section>
  )
}
