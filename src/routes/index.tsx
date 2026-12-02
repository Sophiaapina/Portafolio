import { createFileRoute } from '@tanstack/react-router'
import { allProjects } from 'content-collections'
import { ArrowDown, ArrowUpRight, AtSign, CodeXml, Globe, Mail, Phone } from 'lucide-react'
import { imageUrl, site } from '../lib/site'

export const Route = createFileRoute('/')({ component: PortfolioHome })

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

function Projects() {
  const projects = [...allProjects].sort((first, second) => first.order - second.order || first.title.localeCompare(second.title, 'es'))

  return (
    <section className="section projects" id="proyectos" aria-labelledby="projects-title">
      <div className="section-heading">
        <div>
          <p className="eyebrow section-index"><span>01</span> / Mi trabajo</p>
          <h2 id="projects-title">Proyectos web<span className="title-dot">.</span></h2>
        </div>
        <p className="section-aside">Una selección de los sitios que he creado.</p>
      </div>
      {projects.length ? (
        <div className="project-list">
          {projects.map((project, index) => (
            <article className="project-card" key={project._meta.path}>
              <figure className="project-visual">
                <div className="project-browser">
                  <div className="browser-bar" aria-hidden="true">
                    <span className="browser-dots"><i /><i /><i /></span>
                    <span className="browser-domain"><Globe size={12} /> {project.liveUrl ? new URL(project.liveUrl).hostname : project.title}</span>
                  </div>
                  {project.image ? (
                    <img
                      className="project-image"
                      src={imageUrl(project.image, 980)}
                      srcSet={import.meta.env.DEV ? undefined : `${imageUrl(project.image, 560)} 560w, ${imageUrl(project.image, 980)} 980w`}
                      sizes="(max-width: 740px) calc(100vw - 68px), 590px"
                      alt={project.imageAlt ?? ''}
                      width="1376"
                      height="768"
                      loading="lazy"
                      decoding="async"
                    />
                  ) : <div className="project-image project-image-empty" aria-hidden="true"><CodeXml size={56} /></div>}
                </div>
                {project.imageCaption && <figcaption className="image-caption eyebrow">{project.imageCaption}</figcaption>}
              </figure>
              <div className="project-details">
                <p className="eyebrow project-index">Proyecto {String(index + 1).padStart(2, '0')}</p>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                {project.html && <div className="project-notes" dangerouslySetInnerHTML={{ __html: project.html }} />}
                {!!project.tags.length && (
                  <ul className="tag-list" aria-label="Categorías">
                    {project.tags.map((tag) => <li key={tag}>{tag}</li>)}
                  </ul>
                )}
                <div className="project-links">
                  {project.liveUrl && (
                    <a className="project-link" href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                      Visitar sitio web <ArrowUpRight size={18} aria-hidden="true" />
                    </a>
                  )}
                  {project.github && (
                    <a className="project-link" href={project.github} target="_blank" rel="noopener noreferrer">
                      Ver código <ArrowUpRight size={18} aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      ) : <p className="project-empty">Todavía no hay proyectos publicados.</p>}
    </section>
  )
}

function About() {
  return (
    <section className="section about" id="sobre-mi" aria-labelledby="about-title">
      <div className="about-intro">
        <p className="eyebrow section-index"><span>02</span> / Sobre mí</p>
        <h2 id="about-title">Hola, soy <em>Sophia<span className="title-dot">.</span></em></h2>
        <p>Soy ingeniera en sistemas y me gusta llevar ideas a la web. Este portafolio reúne las páginas que he creado y me permite compartir lo que hago a través de cada proyecto.</p>
      </div>
      <div className="about-card">
        <div className="about-card-header">
          <span className="about-icon"><CodeXml size={23} aria-hidden="true" /></span>
          <p className="eyebrow">Ficha personal</p>
        </div>
        <dl className="about-facts">
          <div><dt>Profesión</dt><dd>{site.role}</dd></div>
          <div><dt>Edad</dt><dd>{site.age} años</dd></div>
          <div><dt>Cumpleaños</dt><dd>{site.birthday}</dd></div>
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
        <p>Si tienes un proyecto en mente o quieres conocer más sobre mi trabajo, puedes escribirme o encontrarme en mis perfiles.</p>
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
