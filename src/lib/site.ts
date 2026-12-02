export const site = {
  name: 'Sophia Frías',
  role: 'Ingeniera en Sistemas',
  description:
    'Portafolio de Sophia Frías, ingeniera en sistemas. Conoce sus proyectos web y las formas de ponerte en contacto.',
  summary:
    'Creo sitios web para dar forma a ideas y convertirlas en experiencias digitales.',
  age: 26,
  birthday: '19 de agosto',
  email: 'sophialess6@live.com.mx',
  phone: { label: '667 329 2962', href: 'tel:6673292962' },
  github: 'https://github.com/Sophiaapina',
  linkedin: 'https://www.linkedin.com/in/sophia-alessandra-frias-pi%C3%B1a-5a7383232/',
}

export function imageUrl(path: string, _width: number) {
  // GitHub Pages serves the original public asset; no Netlify image proxy is used.
  return path
}
