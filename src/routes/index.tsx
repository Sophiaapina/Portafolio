import { createFileRoute } from '@tanstack/react-router'
import { useEffect, useMemo, useState } from 'react'
import { allProjects } from 'content-collections'
import { ArrowDown, ArrowUpRight, AtSign, CodeXml, Globe, Mail, Phone } from 'lucide-react'
import { imageUrl, site } from '../lib/site'

export const Route = createFileRoute('/')({ component: PortfolioHome })


type GitHubRepo = {
  id: number
  name: string
  html_url: string
  default_branch: string
  description: string | null
  language: string | null
  topics?: string[]
  homepage: string | null
  fork: boolean
  archived: boolean
  isCollaborative?: boolean
  deploymentUrl?: string
}

const collaborativeRepos: GitHubRepo[] = [
  {
    id: -1,
    name: 'SG1_Team1',
    html_url: 'https://github.com/sarreolam/SG1_Team1',
    default_branch: 'main',
    description: 'Proyecto colaborativo desarrollado en equipo.',
    language: null,
    topics: ['colaborativo'],
    homepage: null,
    fork: false,
    archived: false,
    isCollaborative: true,
    deploymentUrl: 'https://github.com/sarreolam/SG1_Team1/deployments/github-pages',
  },
  {
    id: -2,
    name: 'ACG_Shaders_ShowRoom',
    html_url: 'https://github.com/Santos-OK/ACG_Shaders_ShowRoom',
    default_branch: 'main',
    description: 'Proyecto colaborativo en Unity enfocado en shaders y gráficos computacionales.',
    language: 'ShaderLab',
    topics: ['colaborativo', 'unity', 'shaders', 'gráficos 3D'],
    homepage: null,
    fork: false,
    archived: false,
    isCollaborative: true,
  },
]
type ProjectCategory = 'all' | 'web' | 'games' | 'graphics' | 'programming'

function getRepoCategory(repo: GitHubRepo): ProjectCategory {
  const info = [repo.name, repo.description ?? '', repo.language ?? '', ...(repo.topics ?? [])].join(' ').toLowerCase()
  if (/ray.?trac|shader|render|3d|opengl|graphics|grafic/.test(info)) return 'graphics'
  if (/game|juego|unity|godot|starfall|unreal|videojuego/.test(info)) return 'games'
  if (/web|shopify|ecommerce|portfolio|portafolio|website|sitio|landing|react|vite|html|css/.test(info)) return 'web'
  return 'programming'
}


const heroArt = '/img/codigo-editorial.png'

const profiles = [
  { title: 'Correo electrónico', detail: site.email, href: `mailto:${site.email}`, icon: Mail },
  { title: 'Teléfono', detail: site.phone.label, href: site.phone.href, icon: Phone },
  { title: 'LinkedIn', detail: 'Sophia Alessandra Frías Piña', href: site.linkedin, icon: AtSign },
  { title: 'GitHub', detail: '@Sophiaapina', href: site.github, icon: CodeXml },
]

function PortfolioHome() {
  return (
    <div className="container">
      <nav className="portfolio-nav" aria-label="Navegación principal">
        <a className="portfolio-nav-link" href="#github-projects">Proyectos</a>
        <a
          className="portfolio-nav-link portfolio-nav-work"
          href="https://joyeriaalesspina.com/"
          target="_blank"
          rel="noopener noreferrer"
        >
          Trabajo <span aria-hidden="true">↗</span>
        </a>
      </nav>
      <Hero />
      <Projects />
      <About />
      <Contact />
    </div>
  )
}

function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-copy">
        <p className="hero-kicker eyebrow"><span className="status-dot" /> Portafolio personal</p>
        <h1 id="hero-title" className="hero-title">Sophia <em>Frías<span>.</span></em></h1>
        <p className="hero-role">{site.role}</p>
        <p className="hero-summary">{site.summary}</p>
        <div className="hero-actions">
          <a className="button button-primary" href="#proyectos">Ver proyectos <ArrowDown size={17} aria-hidden="true" /></a>
          <a className="text-link" href="#contacto">Contacto <ArrowUpRight size={16} aria-hidden="true" /></a>
        </div>
      </div>
      <figure className="hero-visual">
        <img
          src={imageUrl(heroArt, 1000)}
          srcSet={import.meta.env.DEV ? undefined : `${imageUrl(heroArt, 560)} 560w, ${imageUrl(heroArt, 1000)} 1000w`}
          sizes="(max-width: 740px) calc(100vw - 40px), (max-width: 1100px) 44vw, 505px"
          width="1024"
          height="1024"
          alt=""
          fetchPriority="high"
        />
        <figcaption className="visual-label eyebrow"><span>Fig. 01</span><span>De la idea al código</span></figcaption>
        <span className="visual-cross" aria-hidden="true">+</span>
      </figure>
    </section>
  )
}


const repoCoverPaths: Record<string, string> = {
  '-Golang-Gin-API': 'local:img/projects/golang-api.svg',
  'GeneraQR': 'local:img/projects/generaqr.svg',
  'Multimedios': 'Classwork/Classwork01/Drawing.png',
  'Paralelo': 'local:img/projects/paralelo.svg',
  'Portafolio': 'public/img/codigo-editorial.png',
  'Raytracer': 'src/up/isgc/edu/progress/cinematic_render_4k.png',
  'Simulacion-Grafica': 'Basics/Results.png',
  'Starfall': 'local:img/projects/starfall.svg',
  'wb-container-SophiaFrias': 'design/desktop-design.jpg',
  'SG1_Team1': 'local:img/projects/colaborativo.svg',
  'ACG_Shaders_ShowRoom': 'local:img/projects/shaders-showroom.svg',
}

const repoLiveUrls: Record<string, string> = {
  Starfall: 'https://sophiaapina.github.io/Starfall/',
  Portafolio: 'https://sophiaapina.github.io/Portafolio/',
  'wb-container-SophiaFrias': 'https://sophiaapina.github.io/wb-container-SophiaFrias/',
}

function repoLiveUrl(repo: GitHubRepo): string | undefined {
  return repo.homepage || repoLiveUrls[repo.name]
}

function repoCoverUrl(repo: GitHubRepo): string {
  const path = repoCoverPaths[repo.name]
  if (!path) return ''
  if (path.startsWith('local:')) {
    return `${import.meta.env.BASE_URL}${path.slice(6)}`
  }
  const owner = repo.name === 'ACG_Shaders_ShowRoom' ? 'Santos-OK' :
    repo.name === 'SG1_Team1' ? 'sarreolam' : 'Sophiaapina'
  return `https://raw.githubusercontent.com/${owner}/${repo.name}/${repo.default_branch}/${path}`
}
function Projects() {
  const manualProjects = [...allProjects].sort(
    (a, b) => a.order - b.order || a.title.localeCompare(b.title, 'es')
  )
  const [repos, setRepos] = useState<GitHubRepo[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)
  const [category, setCategory] = useState<ProjectCategory>('all')
  const [search, setSearch] = useState('')

  useEffect(() => {
    let active = true
    fetch('https://api.github.com/users/Sophiaapina/repos?per_page=100&sort=updated&type=owner', {
      headers: { Accept: 'application/vnd.github+json' },
    })
      .then((response) => {
        if (!response.ok) throw new Error('GitHub API error')
        return response.json()
      })
      .then((data: GitHubRepo[]) => {
        if (active) setRepos([...data, ...collaborativeRepos])
      })
      .catch(() => {
        if (active) setError(true)
      })
      .finally(() => {
        if (active) setLoading(false)
      })
    return () => { active = false }
  }, [])

  const filteredRepos = useMemo(() => repos.filter((repo) => {
    const matchesCategory = category === 'all' || getRepoCategory(repo) === category
    const searchable = [repo.name, repo.description ?? '', repo.language ?? '', ...(repo.topics ?? [])].join(' ').toLowerCase()
    return matchesCategory && searchable.includes(search.toLowerCase())
  }), [repos, category, search])

  const filters: { label: string; value: ProjectCategory }[] = [
    { label: 'Todos', value: 'all' },
    { label: 'Desarrollo web', value: 'web' },
    { label: 'Videojuegos', value: 'games' },
    { label: 'Gráficos 3D', value: 'graphics' },
    { label: 'Programación', value: 'programming' },
  ]

  return (
    <section className="section projects" id="proyectos" aria-labelledby="projects-title">
      <div className="section-heading">
        <div>
          <p className="eyebrow section-index"><span>01</span> / Mi trabajo</p>
          <h2 id="projects-title">Mis proyectos<span className="title-dot">.</span></h2>
        </div>
        <p className="section-aside">Desarrollo web, videojuegos, gráficos y programación.</p>
      </div>

      {manualProjects.map((project, index) => (
        <article className="project-card" key={project._meta.path}>
          <figure className="project-visual">
            <div className="project-browser">
              <div className="browser-bar">
                <span className="browser-dots"><i /><i /><i /></span>
                <span className="browser-domain"><Globe size={12} /> {project.title}</span>
              </div>
              {project.image ? (
                <img className="project-image" src={imageUrl(project.image, 980)} alt={project.imageAlt ?? ''} loading="lazy" />
              ) : (
                <div className="project-image project-image-empty"><CodeXml size={56} /></div>
              )}
            </div>
            {project.imageCaption && <figcaption className="image-caption eyebrow">{project.imageCaption}</figcaption>}
          </figure>
          <div className="project-details">
            <p className="eyebrow project-index">Proyecto destacado {String(index + 1).padStart(2, '0')}</p>
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            {!!project.tags.length && <ul className="tag-list">{project.tags.map((tag) => <li key={tag}>{tag}</li>)}</ul>}
            <div className="project-links">
              {project.liveUrl && <a className="project-link" href={project.liveUrl} target="_blank" rel="noopener noreferrer">Visitar sitio web <ArrowUpRight size={18} /></a>}
              {project.github && <a className="project-link" href={project.github} target="_blank" rel="noopener noreferrer">Ver código <ArrowUpRight size={18} /></a>}
            </div>
          </div>
        </article>
      ))}

      <div className="github-projects" id="github-projects">
        <div className="github-projects-heading">
          <div>
            <p className="eyebrow project-index">Repositorio personal</p>
            <h3>Explora mi GitHub<span className="title-dot">.</span></h3>
          </div>
          <a className="project-link" href="https://github.com/Sophiaapina" target="_blank" rel="noopener noreferrer">Ver perfil completo <ArrowUpRight size={17} /></a>
        </div>

        <input className="repo-search" type="search" placeholder="Buscar proyectos por nombre, lenguaje o tecnología..." value={search} onChange={(event) => setSearch(event.target.value)} aria-label="Buscar proyectos" />

        <div className="repo-filters" aria-label="Filtrar proyectos">
          {filters.map((filter) => (
            <button key={filter.value} type="button" className={category === filter.value ? 'repo-filter active' : 'repo-filter'} aria-pressed={category === filter.value} onClick={() => setCategory(filter.value)}>
              {filter.label}
            </button>
          ))}
        </div>

        {loading && <p className="project-empty">Cargando mis proyectos de GitHub...</p>}
        {error && <p className="project-empty">No se pudieron cargar los repositorios. Consulta mi <a href="https://github.com/Sophiaapina" target="_blank" rel="noopener noreferrer">perfil de GitHub</a>.</p>}

        {!loading && !error && (
          <>
            <p className="repo-count">{filteredRepos.length} proyectos encontrados</p>
            {filteredRepos.length ? (
              <div className="repo-grid">
                {filteredRepos.map((repo) => (
                  <article className="repo-card" key={repo.id}>
                  <a
                    className="repo-cover-link"
                    href={repoLiveUrl(repo) || repo.html_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Abrir proyecto ${repo.name}`}
                  >
                    <img
                    className="repo-cover"
                    src={repoCoverUrl(repo)}
                    alt={`Vista previa de ${repo.name}`}
                    loading="lazy"
                    onError={(event) => {
                      event.currentTarget.style.display = 'none'
                    }}
                  />
                  </a>
                    <div className="repo-card-top">
                      <CodeXml size={23} />
                      <span className="repo-category">{filters.find((f) => f.value === getRepoCategory(repo))?.label}</span>
                      {repo.isCollaborative && <span className="repo-collab-label">Colaborativo</span>}
                    </div>
                    <h4>{repo.name.replace(/[-_]/g, ' ')}</h4>
                    <p className="repo-description">{repo.description || 'Proyecto de desarrollo disponible en GitHub.'}</p>
                    <div className="repo-tags">
                      {repo.language && <span>{repo.language}</span>}
                      {(repo.topics ?? []).slice(0, 3).map((topic) => <span key={topic}>{topic}</span>)}
                      {repo.fork && <span>Fork</span>}
                      {repo.archived && <span>Archivado</span>}
                    </div>
                    <div className="repo-links">
                      <a href={repo.html_url} target="_blank" rel="noopener noreferrer">Ver repositorio <ArrowUpRight size={16} /></a>
                      {repoLiveUrl(repo) && (
                        <a href={repoLiveUrl(repo)} target="_blank" rel="noopener noreferrer">
                          {repo.name === 'Starfall' ? 'Jugar proyecto' : 'Ver proyecto'} <Globe size={15} />
                        </a>
                      )}
                      {repo.deploymentUrl && (
                        <a href={repo.deploymentUrl} target="_blank" rel="noopener noreferrer">
                          Ver despliegue <Globe size={15} />
                        </a>
                      )}
                    </div>
                  </article>
                ))}
              </div>
            ) : <p className="project-empty">No encontramos proyectos con esos filtros.</p>}
          </>
        )}
      </div>
    </section>
  )
}

function About() {
  return (
    <section className="section about" id="sobre-mi" aria-labelledby="about-title">
      <div className="about-intro">
        <p className="eyebrow section-index"><span>02</span> / Sobre mí</p>
        <h2 id="about-title">Hola, soy <em>Sophia<span className="title-dot">.</span></em></h2>
        <p>Soy estudiante de Ingeniería en Sistemas y Gráficas Computacionales. Me apasiona explorar distintas áreas de la tecnología y transformar ideas en proyectos funcionales.</p>
        <p>He trabajado en proyectos de desarrollo web, programación, videojuegos, simulación y gráficos computacionales. Me gusta aprender nuevas herramientas, experimentar con diferentes tecnologías y encontrar soluciones creativas a distintos retos.</p>
        <p>Este portafolio reúne algunos de mis proyectos personales y académicos, mostrando mi experiencia y evolución en distintas áreas del desarrollo tecnológico.</p>
      </div>
      <div className="about-card">
        <div className="about-card-header">
          <span className="about-icon"><CodeXml size={23} aria-hidden="true" /></span>
          <p className="eyebrow">Perfil profesional</p>
        </div>
        <dl className="about-facts">
          <div><dt>Formación</dt><dd>Ingeniería en Sistemas y Gráficas Computacionales</dd></div>
          <div><dt>Áreas</dt><dd>Desarrollo web, programación y videojuegos</dd></div>
          <div><dt>Intereses</dt><dd>Simulación, gráficos y experiencias interactivas</dd></div>
        </dl>
      </div>
    </section>
  )
}

function Contact() {
  return (
    <section className="contact" id="contacto" aria-labelledby="contact-title">
      <div className="contact-intro">
        <p className="eyebrow section-index"><span>03</span> / Contacto</p>
        <h2 id="contact-title">Hablemos<span>.</span></h2>
        <p>¿Tienes una idea, un proyecto o una oportunidad de colaboración? Me gustaría conocerla. Puedes contactarme por correo electrónico o encontrarme en mis perfiles profesionales.</p>
      </div>
      <ul className="contact-list">
        {profiles.map(({ title, detail, href, icon: Icon }) => {
          const external = href.startsWith('https://')
          return (
            <li key={title}>
              <a className="contact-link" href={href} target={external ? '_blank' : undefined} rel={external ? 'noopener noreferrer' : undefined}>
                <Icon size={20} className="contact-icon" aria-hidden="true" />
                <span className="contact-text"><strong>{title}</strong><span>{detail}</span></span>
                <ArrowUpRight size={17} className="contact-arrow" aria-hidden="true" />
              </a>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
