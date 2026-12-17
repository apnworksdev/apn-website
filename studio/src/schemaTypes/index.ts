import project from './documents/project'
import tag from './documents/tag'

import homepage from './singletons/homepage'
import services from './singletons/services'
import featuredCarousel from './singletons/featuredCarousel'

import hero from './modules/hero'
import tableOfWorks from './modules/tableOfWorks'
import textModule from './modules/text'
import contactModule from './modules/contact'
import dataBox from './modules/dataBox'
import featuredProject from './modules/featuredProject'
import caseStudyText from './modules/caseStudyText'
import caseStudyMedia from './modules/caseStudyMedia'
import caseStudyTextMedia from './modules/caseStudyTextMedia'
import caseStudyContentBlock from './modules/caseStudyContentBlock'
import caseStudySeparator from './modules/caseStudySeparator'
import caseStudyMediaGrid from './modules/caseStudyMediaGrid'
import servicesText from './modules/servicesText'
import servicesList from './modules/servicesList'
import service from './modules/service'
import servicesEnd from './modules/servicesEnd'

import blockContent from './objects/blockContent'
import mediaArray from './objects/mediaArray'
import caseStudyMediaArray from './objects/caseStudyMediaArray'
import textBlock from './objects/textBlock'
import textLinks from './objects/textLinks'

// Export an array of all the schema types.  This is used in the Sanity Studio configuration. https://www.sanity.io/docs/schema-types

export const schemaTypes = [
  // Documents
  project,
  tag,
  
  // Singletons
  homepage,
  services,
  featuredCarousel,

  // Modules
  hero,
  tableOfWorks,
  textModule,
  contactModule,
  dataBox,
  featuredProject,
  caseStudyText,
  caseStudyMedia,
  caseStudyTextMedia,
  caseStudyContentBlock,
  caseStudySeparator,
  caseStudyMediaGrid,
  servicesText,
  servicesList,
  service,
  servicesEnd,

  // Objects
  blockContent,
  mediaArray,
  caseStudyMediaArray,
  textBlock,
  textLinks,
]
