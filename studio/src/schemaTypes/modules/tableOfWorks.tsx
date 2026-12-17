import {defineArrayMember, defineField, defineType} from 'sanity'
import { OlistIcon } from '@sanity/icons'

/**
 * Table of Works module schema
 * Displays a list/table of selected projects
 */
export default defineType({
  name: 'tableOfWorks',
  title: 'Table of Works',
  type: 'object',
  icon: OlistIcon,
  fields: [
    defineField({
      name: 'menuLink',
      title: 'Menu',
      type: 'string',
    }),
    defineField({
      name: 'filters',
      title: 'Filters',
      description:
        'Tags to offer as filters. A tag is shown on the site only when at least one project in this list uses it.',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'reference',
          to: [{type: 'tag'}],
        }),
      ],
      validation: (Rule) => Rule.unique(),
    }),
    defineField({
      name: 'projects',
      title: 'Projects',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'reference',
          to: [{type: 'project'}],
        }),
      ],
      validation: (Rule) => Rule.required().min(1),
    }),
  ],
  preview: {
    select: {
      title: 'title',
      projectCount: 'projects',
      filterCount: 'filters',
    },
    prepare({title, projectCount, filterCount}) {
      const count = projectCount?.length || 0
      const filters = filterCount?.length || 0
      const projectsLabel = `${count} project${count !== 1 ? 's' : ''}`
      const filtersLabel = filters ? ` · ${filters} filter${filters !== 1 ? 's' : ''}` : ''
      return {
        title: title || 'Table of Works',
        subtitle: `${projectsLabel}${filtersLabel}`,
      }
    },
  },
})
