import { Link } from '@tanstack/react-router'
import { ArrowUpRight, CodeXml } from 'lucide-react'
import { site } from '../lib/site'

const sections = [
  { id: 'proyectos', label: 'Proyectos' },
  { id: 'sobre-mi', label: 'Sobre mí' },
  { id: 'contacto', label: 'Contacto' },
]

export function SiteHeader() {
  return (
    <header className="site-header" id="inicio">
      <div className="container header-inner">
        <Link to="/" className="brand" aria-label="Sophia Frías, inicio">
          <span className="brand-mark"><CodeXml aria-hidden="true" /></span>
          <span>{site.name}<span className="brand-period">.</span></span>
        </Link>
        <nav aria-label="Navegación principal" className="main-nav">
          {sections.map(({ id, label }) => (
            <Link key={id} to="/" hash={id}>{label}</Link>
          ))}
        </nav>
        <a className="header-social" href={site.github} target="_blank" rel="noopener noreferrer">
          GitHub <ArrowUpRight size={15} aria-hidden="true" />
        </a>
      </div>
    </header>
  )
}
