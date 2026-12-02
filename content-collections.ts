import { defineCollection, defineConfig } from '@content-collections/core'
import { projectSchema, renderMarkdown } from './src/lib/content'

const projects = defineCollection({
  name: 'projects',
  directory: 'content/projects',
  include: '**/*.md',
  schema: projectSchema,
  transform: (doc) => ({
    ...doc,
    image:
      doc.image && !doc.image.startsWith('/')
        ? `/${doc.image}`
        : doc.image,
    html: renderMarkdown(doc.content),
  }),
})

export default defineConfig({ content: [projects] })
