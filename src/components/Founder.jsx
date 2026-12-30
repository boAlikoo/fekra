import SmartImage from './SmartImage.jsx'
import Reveal from './Reveal.jsx'

const FOUNDER_NAME = 'Nora Mousa'
const FOUNDER_ROLE = 'Founder of Fekra'
const FOUNDER_DESCRIPTION = [
  'I am a Sociology graduate from the Lebanese University, English section, and I have worked with many NGOs in community and youth work.',
  'I founded Fekra with one belief: every change starts with an idea. Through Fekra, I create safe and inspiring spaces where children and youth can learn, create, and discover their potential through technology, robotics, arts, and recreational education.',
  'My background in sociology and NGO work helps me understand communities, listen to their needs, and turn ideas into real impact.',
]

export default function Founder() {
  return (
    <section id="founder" className="py-20 lg:py-28">
      <div className="mx-auto grid max-w-5xl grid-cols-1 items-center gap-10 px-5 sm:px-8 md:grid-cols-12 md:gap-14">
        <Reveal className="mx-auto w-full max-w-md md:col-span-5">
          <div className="relative mr-4 mb-8">
            <div className="frame absolute top-4 -right-4 -bottom-4 left-4 rounded-2xl bg-[#F4B400]" />
            <SmartImage
              src="/images/founder.jpg"
              alt={`Portrait of ${FOUNDER_NAME}, ${FOUNDER_ROLE}`}
              loading="lazy"
              className="relative aspect-[4/5] w-full rounded-2xl"
            />
          </div>
          <blockquote className="mt-4 text-center font-serif text-sm text-[#1B3B8C]/75 italic md:text-base">
            “Every change starts with an idea”
          </blockquote>
        </Reveal>

        <Reveal delay={150} className="text-left md:col-span-7">
          <p className="text-xs font-semibold tracking-[0.18em] text-[#1B3B8C] uppercase">
            Meet the founder
          </p>
          <h2 className="mt-2 text-3xl font-bold text-[#1B3B8C] md:text-4xl">{FOUNDER_NAME}</h2>
          <p className="mt-1 text-base font-medium text-[#1F2937]/70">{FOUNDER_ROLE}</p>
          <div className="line-grow my-6 h-1 w-14 rounded-full bg-[#F4B400]" />
          <div className="space-y-5 text-lg leading-[1.75] text-[#1F2937] md:text-[19px]">
            {FOUNDER_DESCRIPTION.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
