import { useState } from 'react'
import { ArrowUpRight, Plus, Minus } from 'lucide-react'
import Cover from '../../Cover'
import { projects } from '../../data/projects'

const featured = projects.filter((p) => p.featured)
const archive = projects.filter((p) => !p.featured)
export function Projects({ github }: { github: string }) {
  const [expanded, setExpanded] = useState(false)
  return (
    <section id="projects">
      <div className="heading">
        <h2>Selected work</h2>
        <a href={github}>
          GitHub <ArrowUpRight size={17} />
        </a>
      </div>
      <div className="grid">
        {featured.map((project) => {
          const id = project.id
          return (
            <a className="project" key={id} href={project.github}>
              <Cover id={id} />
              <h3>
                {project.title}
                <ArrowUpRight />
              </h3>
              <p>{project.description}</p>
              <small>{project.technologies.slice(0, 3).join('  /  ')}</small>
            </a>
          )
        })}
      </div>
      <button
        className="expand"
        aria-expanded={expanded}
        aria-controls="more"
        onClick={() => setExpanded(!expanded)}
      >
        {expanded
          ? 'Hide project archive'
          : 'View ' + archive.length + ' more projects'}{' '}
        {expanded ? <Minus /> : <Plus />}
      </button>
      <div id="more" hidden={!expanded}>
        {archive.map((p) => (
          <article key={p.id}>
            <h3>
              {p.github ? (
                <a href={p.github}>
                  {p.title}
                  <ArrowUpRight size={18} />
                </a>
              ) : (
                p.title
              )}
            </h3>
            <div>
              <p>{p.description}</p>
              <small>{p.technologies.join(' / ')}</small>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
