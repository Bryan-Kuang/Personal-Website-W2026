import { Projects } from './components/sections/Projects'
import {
  ArrowUpRight,
  ArrowUp,
  ArrowDown,
  Github,
  FileDown,
} from 'lucide-react'
import Knot from './Knot'
import { experience } from './data/experience'

const github = 'https://github.com/Bryan-Kuang'
export default function App() {
  return (
    <div className="wrap" id="home">
      <header>
        <a href="#home" className="mark" aria-label="Bryan Kuang home">
          BK<span>.</span>
        </a>
        <nav>
          <a href="#projects">Work</a>
          <a href="#experience">Experience</a>
          <a href="#contact">
            Contact <ArrowUpRight size={16} />
          </a>
        </nav>
      </header>
      <main>
        <section id="about">
          <div className="intro">
            <div className="label">
              <i />
              Waterloo, Ontario
            </div>
            <h1>
              Bryan Kuang<span>.</span>
            </h1>
            <p>
              I study Computer Engineering at the{' '}
              <strong>University of Waterloo</strong>. I’m interested in AI
              agents and cloud services. Repairbot turns bug reports into
              reviewed pull requests.
            </p>
            <div className="actions">
              <a href="#projects">
                View work <ArrowDown size={17} />
              </a>
              <a href={github}>
                <Github size={18} /> GitHub
              </a>
            </div>
          </div>
          <Knot />
        </section>
        <Projects github={github} />
        <section id="experience">
          <h2>Experience</h2>
          {experience.map(({ company, role, duration: date, description }) => (
            <article key={company}>
              <div>
                <h3>{company}</h3>
                <small>{date}</small>
              </div>
              <div>
                <strong>{role}</strong>
                <p>{description}</p>
              </div>
            </article>
          ))}
          <div className="resumes">
            <a href="./resume/Software.pdf" download>
              <FileDown size={18} />
              Software résumé
            </a>
            <a href="./resume/Embedded_System.pdf" download>
              <FileDown size={18} />
              Embedded résumé
            </a>
          </div>
        </section>
      </main>
      <footer id="contact">
        <div className="label">
          <i />
          Get in touch
        </div>
        <a className="email" href="mailto:BryanKuang@outlook.com">
          BryanKuang@outlook.com <ArrowUpRight />
        </a>
        <div className="heading">
          <small>© {new Date().getFullYear()} Bryan Kuang</small>
          <a href="#home">
            Back to top <ArrowUp size={16} />
          </a>
        </div>
      </footer>
    </div>
  )
}
