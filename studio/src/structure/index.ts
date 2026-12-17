import type {StructureResolver} from 'sanity/structure'
import {HomeIcon, FolderIcon, IceCreamIcon, DocumentsIcon, TagsIcon} from '@sanity/icons'

/**
 * Studio Structure Configuration
 * Customizes the left sidebar menu in Sanity Studio
 * Learn more: https://www.sanity.io/docs/structure
 */

export const structure: StructureResolver = (S) =>
  S.list()
    .title('Content')
    .items([
      // Projects
      S.listItem()
        .title('Projects')
        .icon(FolderIcon)
        .child(
          S.documentTypeList('project')
            .title('Projects')
            .filter('_type == "project"')
        ),

      S.listItem()
        .title('Tags')
        .icon(TagsIcon)
        .child(S.documentTypeList('tag').title('Tags')),

      S.divider(),

      // Homepage
      S.listItem()
        .title('Homepage')
        .icon(HomeIcon)
        .child(
          S.document()
            .schemaType('homepage')
            .documentId('homepage')
        ),

      // Services
      S.listItem()
        .title('Services')
        .icon(DocumentsIcon)
        .child(
          S.document()
            .schemaType('services')
            .documentId('services')
        ),

      // Featured Carousel
      S.listItem()
        .title('Featured Carousel')
        .icon(IceCreamIcon)
        .child(
          S.document()
            .schemaType('featuredCarousel')
            .documentId('featuredCarousel')
        ),

      S.divider(),

      // All other document types
      ...S.documentTypeListItems().filter(
        (listItem) =>
          !['project', 'tag', 'homepage', 'services', 'featuredCarousel'].includes(
            listItem.getId() as string
          )
      ),
    ])
