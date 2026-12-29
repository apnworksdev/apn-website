import type { PortableTextBlock } from "@portabletext/types";
import type { Image, ImageAsset, Slug } from "@sanity/types";
import groq from "groq";
import { sanityClient } from "./sanityClient";

const mediaProjection = `{
  _type,
  _key,
  _type == "image" => {
    alt,
    asset,
    crop,
    hotspot,
    grayscale,
    border,
    "dimensions": asset->metadata.dimensions
  },
  _type == "file" => {
    grayscale,
    border,
    "asset": asset->{
      _id,
      url,
      originalFilename,
      mimeType,
      size
    },
    poster{
      "asset": asset->,
      alt
    }
  }
}`;

const caseStudyModulesProjection = `modules[]{
  _key,
  _type,
  _type == "caseStudyContentBlock" => {
    items[]{
      _key,
      _type,
      _type == "caseStudyText" => {
        text
      },
      _type == "caseStudyMedia" => {
        fit,
        caption,
        media[]${mediaProjection}
      },
      _type == "caseStudyTextMedia" => {
        mediaPosition,
        outsidePosition,
        text,
        media[]${mediaProjection},
        outsideMedia[]${mediaProjection}
      },
      _type == "caseStudyMediaGrid" => {
        columns,
        media[]${mediaProjection}
      }
    }
  },
  _type == "caseStudySeparator" => {
    media[]${mediaProjection}
  }
}`;

export async function getProject(slug: string): Promise<Project | null> {
  return await sanityClient.fetch(
    groq`*[_type == "project" && slug.current == $slug][0]{
      _id,
      title,
      layout,
      listOnly,
      slug,
      thumbnail,
      excerpt,
      description,
      year,
      client,
      location,
      typeface,
      animationBy,
      techStack,
      services,
      customCredits[]{
        credit,
        text
      },
      links,
      status,
      designedBy,
      "media": coalesce(regularMedia, extendedMedia)[]${mediaProjection},
      ${caseStudyModulesProjection}
    }`,
    { slug }
  );
}

export async function getFeaturedCarousel(): Promise<FeaturedCarousel | null> {
  return await sanityClient.fetch(
    groq`*[_type == "featuredCarousel"][0]{
      _id,
      modules[]{
        _key,
        project->{
          _id,
          title,
          slug,
          listOnly
        },
        label,
        media[]{
          _type,
          _key,
          _type == "image" => {
            asset,
            alt,
            "dimensions": asset->metadata.dimensions
          },
          _type == "file" => {
            asset->{
              _id,
              url,
              originalFilename,
              mimeType,
              size
            },
            poster{
              asset->,
              alt
            }
          }
        },
        rotation
      }
    }`
  );
}

export async function getFavicon(): Promise<{ url: string; mimeType?: string } | null> {
  return await sanityClient.fetch(
    groq`*[_type == "homepage"][0].favicon.asset->{ url, mimeType }`
  );
}

export async function getServices(): Promise<ServicesPage | null> {
  return await sanityClient.fetch(
    groq`*[_type == "services"][0]{
      _id,
      title,
      description,
      modules[]{
        _key,
        _type,
        _type == "servicesText" => {
          text
        },
        _type == "servicesList" => {
          services[]{
            _key,
            title,
            text
          }
        },
        _type == "servicesEnd" => {
          text
        },
        _type == "service" => {
          capitular,
          intro,
          clients[]{
            _key,
            name,
            current
          },
          exampleProject->{
            _id,
            title,
            slug,
            listOnly
          },
          exampleCaption,
          exampleMedia[]${mediaProjection},
          caption,
          media[]${mediaProjection},
          phases
        }
      }
    }`
  );
}

export async function getHomepage(): Promise<Homepage | null> {
  return await sanityClient.fetch(
    groq`*[_type == "homepage"][0]{
      _id,
      credits,
      stamps[]{
        _key,
        image,
        size,
        top,
        side,
        sideOffset
      },
      modules[]{
        _type,
        _key,
        menuLink,
        ...,
        _type == "hero" => {
          image,
          text,
          disclaimer
        },
        _type == "tableOfWorks" => {
          filters[]->{
            _id,
            title
          },
          projects[]->{
            _id,
            title,
            slug,
            listOnly,
            thumbnail[]${mediaProjection},
            excerpt,
            description,
            year,
            client,
            location,
            status,
            tags[]->{
              _id,
              title
            }
          }
        },
        _type == "textModule" => {
          text[]{
            content
          },
          alignment
        },
        _type == "contactModule" => {
          contacts[]{
            title,
            url,
            text
          }
        },
        _type == "dataBox" => {
          items[]{
            title,
            text,
            columns
          }
        },
        _type == "featuredProject" => {
          project->{
            _id,
            title,
            slug,
            listOnly,
            thumbnail,
            description,
            designedBy
          },
          label,
          showDesignedBy,
          text,
          media[]{
            _type,
            _key,
            _type == "image" => {
              asset->,
              alt
            },
            _type == "file" => {
              asset->{
                _id,
                url,
                originalFilename,
                mimeType,
                size
              },
              poster{
                asset->,
                alt
              }
            }
          }
        }
      }
    }`
  );
}

export interface Homepage {
  _id: string;
  modules?: HomepageModule[];
  credits?: PortableTextBlock[];
  stamps?: HomepageStamp[];
}

export interface ServicesPage {
  _id: string;
  title?: string;
  description?: string;
  modules?: ServicesPageModule[];
}

export interface ServicesTextModule {
  _type: "servicesText";
  _key: string;
  text?: PortableTextBlock[];
}

export interface ServicesListItem {
  _key: string;
  title?: string;
  text?: PortableTextBlock[];
}

export interface ServicesListModule {
  _type: "servicesList";
  _key: string;
  services?: ServicesListItem[];
}

export interface ServicesEndModule {
  _type: "servicesEnd";
  _key: string;
  text?: PortableTextBlock[];
}

export interface ServiceClient {
  _key: string;
  name?: string;
  current?: boolean;
}

export interface ServiceProject {
  _id: string;
  title?: string;
  slug?: Slug;
  listOnly?: boolean;
}

export interface ServiceModule {
  _type: "service";
  _key: string;
  capitular?: Image & { alt?: string };
  intro?: PortableTextBlock[];
  clients?: ServiceClient[];
  exampleProject?: ServiceProject;
  exampleCaption?: string;
  exampleMedia?: MediaItem[];
  caption?: string;
  media?: MediaItem[];
  phases?: PortableTextBlock[];
}

export type ServicesPageModule =
  | ServicesTextModule
  | ServicesListModule
  | ServicesEndModule
  | ServiceModule;

export interface HomepageStamp {
  _key: string;
  image?: ImageAsset & { alt?: string };
  size?: "small" | "medium" | "large";
  top?: number;
  side?: "left" | "right";
  sideOffset?: number;
}

export type HomepageModule =
  | HeroModule
  | TableOfWorksModule
  | TextModule
  | ContactModule
  | DataBoxModule
  | FeaturedProjectModule;

export interface HeroModule {
  _type: "hero";
  _key: string;
  menuLink?: string;
  image?: ImageAsset & { alt?: string };
  text?: PortableTextBlock[];
  disclaimer?: PortableTextBlock[];
}

export interface ProjectTag {
  _id: string;
  title?: string;
}

export interface TableOfWorksModule {
  _type: "tableOfWorks";
  _key: string;
  menuLink?: string;
  filters?: ProjectTag[];
  projects?: Project[];
}

export interface TextBlock {
  _type: "textBlock";
  _key: string;
  content?: PortableTextBlock[];
}

export interface TextModule {
  _type: "textModule";
  _key: string;
  menuLink?: string;
  text?: TextBlock[];
  columns?: number;
  alignment?: "justify" | "center";
}

export interface ContactModule {
  _type: "contactModule";
  _key: string;
  menuLink?: string;
  contacts?: Contact[];
}

export interface Contact {
  title?: string;
  url?: string;
  text?: string;
}

export interface DataBoxModule {
  _type: "dataBox";
  _key: string;
  menuLink?: string;
  items?: DataBoxItem[];
}

export interface DataBoxItem {
  title?: string;
  text?: PortableTextBlock[];
  columns?: number;
}

export interface FeaturedProjectModule {
  _type: "featuredProject";
  _key: string;
  menuLink?: string;
  label?: string;
  showDesignedBy?: boolean;
  project?: Project;
  text?: PortableTextBlock[];
  media?: MediaItem[];
}

export interface CustomCredit {
  credit?: string;
  text?: PortableTextBlock[];
}

export type CaseStudyMediaFit = "inner" | "outer";

export interface CaseStudyTextItem {
  _key: string;
  _type: "caseStudyText";
  text?: PortableTextBlock[];
}

export interface CaseStudyMediaItem {
  _key: string;
  _type: "caseStudyMedia";
  fit?: CaseStudyMediaFit;
  caption?: string;
  media?: MediaItem[];
}

export interface CaseStudyTextMediaItem {
  _key: string;
  _type: "caseStudyTextMedia";
  mediaPosition?: "left" | "right";
  outsidePosition?: "left" | "right";
  text?: PortableTextBlock[];
  media?: MediaItem[];
  outsideMedia?: MediaItem[];
}

export interface CaseStudyMediaGridItem {
  _key: string;
  _type: "caseStudyMediaGrid";
  columns?: 2 | 3 | 4;
  media?: MediaItem[];
}

export type CaseStudyBlockItem =
  | CaseStudyTextItem
  | CaseStudyMediaItem
  | CaseStudyTextMediaItem
  | CaseStudyMediaGridItem;

export interface CaseStudyContentBlock {
  _key: string;
  _type: "caseStudyContentBlock";
  items?: CaseStudyBlockItem[];
}

export interface CaseStudySeparator {
  _key: string;
  _type: "caseStudySeparator";
  media?: MediaItem[];
}

export type CaseStudyModule = CaseStudyContentBlock | CaseStudySeparator;

export interface Project {
  _id: string;
  title?: string;
  layout?: "standard" | "caseStudy";
  listOnly?: boolean;
  tags?: ProjectTag[];
  slug?: Slug;
  thumbnail?: MediaItem[];
  excerpt?: string;
  description?: string;
  year?: number;
  client?: string;
  location?: string;
  typeface?: string;
  animationBy?: string;
  status?: string;
  designedBy?: string;
  services?: string;
  techStack?: string;
  customCredits?: CustomCredit[];
  links?: PortableTextBlock[];
  media?: MediaItem[];
  modules?: CaseStudyModule[];
}

export interface FileAsset {
  _id: string;
  url: string;
  originalFilename?: string;
  mimeType?: string;
  size?: number;
}

export interface MediaItem {
  _type: "image" | "file";
  _key?: string;
  asset?: ImageAsset | FileAsset;
  alt?: string;
  grayscale?: boolean;
  border?: boolean;
  dimensions?: {
    width?: number;
    height?: number;
  };
  poster?: {
    asset: ImageAsset;
    alt?: string;
  };
}

export interface FeaturedCarousel {
  _id: string;
  modules?: FeaturedCarouselModule[];
}

export interface FeaturedCarouselModule {
  _key: string;
  project?: Pick<Project, "_id" | "title" | "slug" | "listOnly">;
  label?: PortableTextBlock[];
  media?: MediaItem[];
  rotation?: string;
}
