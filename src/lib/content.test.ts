import { describe, expect, it } from 'vitest'
import { projectSchema, renderMarkdown } from './content'

describe('portfolio content', () => {
  it('renders Markdown and strips unsafe HTML', () => {
    const html = renderMarkdown('## Detalles\n\n- Diseño\n\n[Contacto](#contacto)\n\n<script>alert(1)</script><a href="javascript:alert(1)">Bad link</a>')
    expect(html).toContain('<h2>Detalles</h2>')
    expect(html).toContain('<ul>')
    expect(html).toContain('href="#contacto"')
    expect(html).not.toMatch(/<script|javascript:/)
  })

  it('accepts local images and defaults display order and tags', () => {
    const project = projectSchema.parse({
      title: 'Proyecto',
      description: 'Descripción',
      image: '/img/proyecto.png',
      content: '',
    })
    expect(project.order).toBe(1000)
    expect(project.tags).toEqual([])
    expect(project.image).toBe('/img/proyecto.png')
  })

  it('rejects remote images and non-HTTP project links', () => {
    const project = { title: 'Proyecto', description: 'Descripción', content: '' }
    for (const image of ['https://example.com/image.png', '//example.com/image.png', 'data:image/svg+xml,x']) {
      expect(projectSchema.safeParse({ ...project, image }).success).toBe(false)
    }
    expect(projectSchema.safeParse({ ...project, liveUrl: 'javascript:alert(1)' }).success).toBe(false)
  })
})
