import { Link } from '@tanstack/react-router'

export function NotFoundPage() {
  return (
    <div className="container not-found">
      <p className="eyebrow">Error 404</p>
      <h1>Página no encontrada</h1>
      <p>La dirección que buscas no corresponde a una página del portafolio.</p>
      <Link to="/" className="button button-primary">
        Volver al portafolio
      </Link>
    </div>
  )
}
