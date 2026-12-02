export const site = {
  name: 'Sophia Frías',
  role: 'Desarrolladora de software y proyectos digitales',
  description:
    'Portafolio de Sophia Frías, estudiante de Ingeniería en Sistemas y Gráficas Computacionales. Explora sus proyectos de software, desarrollo web, videojuegos y gráficos computacionales.',
  summary:
    'Creo soluciones digitales combinando programación, creatividad y tecnología. Desarrollo proyectos web, aplicaciones, videojuegos y experiencias gráficas interactivas.',
  age: 26,
  birthday: '19 de agosto',
  email: 'sophialess6@live.com.mx',
  phone: { label: '667 329 2962', href: 'tel:6673292962' },
  github: 'https://github.com/Sophiaapina',
  linkedin: 'https://www.linkedin.com/in/sophia-alessandra-frias-pi%C3%B1a-5a7383232/',
}
export function imageUrl(path: string, _width: number) {
  if (/^https?:\/\//i.test(path)) return path

  const cleanPath = path.replace(/^\/+/, '')
  return `${import.meta.env.BASE_URL}${cleanPath}`
}
