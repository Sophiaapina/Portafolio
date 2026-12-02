import { marked } from 'marked'
import sanitizeHtml from 'sanitize-html'
import { z } from 'zod'

const text = z.string().trim().min(1)
const url = z.url({ protocol: /^https?$/ })

export const projectSchema = z.object({
  title: text,
  description: text,
  order: z.number().int().nonnegative().default(1000),
  tags: z.array(text).default([]),
  github: url.optional(),
  liveUrl: url.optional(),
  image: text
    .refine(
      (value) => !value.includes(':') && !value.startsWith('//') && !value.includes('\\'),
      'Use a local public image path',
    )
    .optional(),
  imageAlt: text.optional(),
  imageCaption: text.optional(),
  content: z.string(),
})

export function renderMarkdown(content: string) {
  return sanitizeHtml(marked.parse(content, { async: false }), {
    allowedAttributes: {
      ...sanitizeHtml.defaults.allowedAttributes,
      code: ['class'],
    },
    allowedSchemes: ['http', 'https', 'mailto'],
    allowProtocolRelative: false,
  })
}
