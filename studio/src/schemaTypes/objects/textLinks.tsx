import {defineArrayMember, defineType} from 'sanity'
import {linkHrefField} from './linkHref'

/**
 * Portable text with inline links.
 *
 * Usage:
 * {
 *    name: 'text',
 *    title: 'Text',
 *    type: 'textLinks',
 * }
 */

export default defineType({
  name: 'textLinks',
  title: 'Text + Links',
  type: 'array',
  of: [
    defineArrayMember({
      type: 'block',
      styles: [],
      lists: [],
      marks: {
        decorators: [],
        annotations: [
          {
            title: 'URL',
            name: 'link',
            type: 'object',
            fields: [linkHrefField],
          },
        ],
      },
    }),
  ],
})
