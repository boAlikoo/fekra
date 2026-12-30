import { useState } from 'react'
import { projects } from '../data/projects.js'
import SmartImage from './SmartImage.jsx'
import Reveal from './Reveal.jsx'
import ProjectModal from './ProjectModal.jsx'
import { Dots } from './Shapes.jsx'

const colors = {
  blue: { card: 'bg-brand text-white', title: '', line: 'decoration-sun' },
  yellow: { card: 'bg-sun text-brand-dark', title: '', line: 'decoration-brand' },
  white: { card: 'bg-white', title: 'text-brand', line: 'decoration-sun' },
}

// Colors of the smaller cards, in order.
const cardColors = ['white', 'yellow', 'blue', 'white']

function ProjectCard({ project, color, lead = false, onOpen }) {
  const c = colors[color]
  return (
    <article
      className={`group relative flex h-full flex-col overflow-hidden rounded-2xl transition duration-300 hover:-translate-y-1 ${c.card} ${
        lead ? 'rounded-br-[6rem] lg:grid lg:grid-cols-[7fr_5fr]' : ''
      }`}
    >
      <div className={`overflow-hidden aspect-[16/10] ${lead ? 'lg:h-full' : ''}`}>
        <SmartImage
          src={project.image}
          alt={project.imageAlt}
          loading="lazy"
          className="size-full object-center transition-transform duration-700 ease-out group-hover:scale-105"
        />
      </div>
      <div className={`flex flex-1 flex-col p-6 sm:p-8 ${lead ? 'pb-12 lg:p-10' : ''}`}>
        <p className="text-sm font-semibold">{project.tag}</p>
        <h3
          className={`mt-2 leading-tight font-extrabold tracking-tight ${c.title} ${lead ? 'text-3xl sm:text-4xl' : 'text-2xl'}`}
        >
          {project.title}
        </h3>
        <p className={`mt-4 mb-6 leading-relaxed ${lead ? 'line-clamp-4' : 'line-clamp-3'}`}>
          {project.body}
        </p>
        {/* The ::after layer makes the whole card clickable */}
        <button
          type="button"
          onClick={onOpen}
          aria-label={`Read the full story: ${project.title}`}
          className={`mt-auto inline-flex items-center gap-2 self-start font-bold after:absolute after:inset-0 ${c.title}`}
        >
          <span className={`underline decoration-3 underline-offset-6 ${c.line}`}>
            Read the full story
          </span>
          <span
            aria-hidden="true"
            className="transition-transform duration-300 group-hover:translate-x-1.5"
          >
            →
          </span>
        </button>
      </div>
    </article>
  )
}

export default function Projects() {
  const [selected, setSelected] = useState(null)
  const [lead, ...others] = projects

  return (
    <section id="projects" className="bg-tint py-20 lg:py-28">
      <div className="wrap">
        <Reveal className="flex items-center gap-5">
          <h2 className="text-4xl font-extrabold tracking-tight text-brand sm:text-5xl">Projects</h2>
          <Dots className="w-14 text-sun" />
        </Reveal>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <Reveal className="md:col-span-2">
            <ProjectCard project={lead} color="blue" lead onOpen={() => setSelected(lead)} />
          </Reveal>
          {others.map((project, i) => (
            <Reveal key={project.id} delay={(i % 2) * 120}>
              <ProjectCard
                project={project}
                color={cardColors[i % cardColors.length]}
                onOpen={() => setSelected(project)}
              />
            </Reveal>
          ))}
        </div>
      </div>

      {selected && <ProjectModal project={selected} onClose={() => setSelected(null)} />}
    </section>
  )
}
