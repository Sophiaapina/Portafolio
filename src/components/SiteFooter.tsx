import { Link } from '@tanstack/react-router'
import { ArrowUp, CodeXml } from 'lucide-react'
import { site } from '../lib/site'

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <span className="footer-signature"><CodeXml size={19} aria-hidden="true" /> {site.name}</span>
        <span className="footer-note">Portafolio personal</span>
        <Link to="/" hash="inicio" className="back-to-top">
          Volver arriba <ArrowUp size={15} aria-hidden="true" />
        </Link>
      </div>
    </footer>
  )
}
