import { useEffect, useState } from 'react'
import './App.css'

const projects = [
  {
    number: '01',
    title: 'Fintech Dashboard',
    tags: ['Product Design', 'React', 'TypeScript'],
    image: '/images/fintech.svg',
  },
  {
    number: '02',
    title: 'Travel Explorer',
    tags: ['Development', 'UX/UI', 'Motion'],
    image: '/images/travel.svg',
  },
  {
    number: '03',
    title: 'AI Creative Studio',
    tags: ['Full-stack', 'AI', 'Next.js'],
    image: '/images/creative.svg',
  },
]

function App() {
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    document.documentElement.style.scrollBehavior = 'smooth'
  }, [])

  return (
    <div className="site-shell">
      <header className="nav">
        <a className="brand" href="#top" aria-label="Go to top">
          DEV<span>/</span>PORT
        </a>
        <button
          className="menu-button"
          type="button"
          aria-expanded={menuOpen}
          aria-label="Toggle navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
        </button>
        <nav className={menuOpen ? 'nav-links is-open' : 'nav-links'} aria-label="Main navigation">
          <a href="#work" onClick={() => setMenuOpen(false)}>Work</a>
          <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
          <a href="mailto:hello@example.com" onClick={() => setMenuOpen(false)}>Contact</a>
        </nav>
      </header>

      <main id="top">
        <section className="hero-section">
          <p className="eyebrow"><span /> Independent developer — 2026</p>
          <h1>
            <span>I build</span>
            <span>digital <em>products.</em></span>
          </h1>
          <div className="hero-footer">
            <p>Design-minded developer creating focused<br />experiences for the web.</p>
            <a className="circle-link" href="#work" aria-label="View selected work">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 4v16M5 13l7 7 7-7" />
              </svg>
            </a>
          </div>
        </section>

        <section className="work-section" id="work">
          <div className="section-heading">
            <p>Selected work</p>
            <p>(03)</p>
          </div>
          <div className="project-list">
            {projects.map((project) => (
              <article className="project" key={project.number}>
                <a href="#" aria-label={`View ${project.title}`}>
                  <div className="project-image">
                    <img src={project.image} alt="" />
                    <span className="view-project">View project ↗</span>
                  </div>
                  <div className="project-info">
                    <p className="project-number">{project.number}</p>
                    <h2>{project.title}</h2>
                    <div className="tags">
                      {project.tags.map((tag) => <span key={tag}>{tag}</span>)}
                    </div>
                  </div>
                </a>
              </article>
            ))}
          </div>
        </section>

        <section className="about-section" id="about">
          <p className="section-label">About</p>
          <div className="about-copy">
            <h2>Turning complex ideas into simple, memorable experiences.</h2>
            <p>
              I’m a full-stack developer focused on thoughtful interfaces,
              strong visual systems, and products that feel effortless to use.
            </p>
          </div>
        </section>
      </main>

      <footer>
        <p>Have a project in mind?</p>
        <a href="mailto:hello@example.com">Let’s talk <span>↗</span></a>
        <div className="footer-meta">
          <p>© 2026</p>
          <div>
            <a href="https://github.com/" target="_blank" rel="noreferrer">GitHub</a>
            <a href="https://linkedin.com/" target="_blank" rel="noreferrer">LinkedIn</a>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
