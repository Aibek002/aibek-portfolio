import type { Metadata } from 'next'
import { getDictionary } from './i18n'
import { DEFAULT_LOCALE, LOCALES, localePath, type Locale } from './locales'
import { postPath } from './posts'
import type { Post } from './posts/types'
import { servicePath } from './services'
import type { Service } from './services/types'

export const SITE_URL = 'https://www.aswebtech.online'

/** Every public page, without the language prefix. */
export const PAGES = { home: '/', services: '/services', projects: '/projects', blog: '/blog', resume: '/resume' } as const
export type PageKey = keyof typeof PAGES

const OG_LOCALES: Record<Locale, string> = { ru: 'ru_KZ', kk: 'kk_KZ', en: 'en_US' }

export function absoluteUrl(locale: Locale, path: string) {
  return new URL(localePath(locale, path), SITE_URL).href
}

export function previewImage(locale: Locale) {
  return `${SITE_URL}/og-${locale}.png`
}

/** Addresses of one page in all languages; x-default is for everyone else. */
export function languageUrls(path: string) {
  return {
    ...Object.fromEntries(LOCALES.map((locale) => [locale, absoluteUrl(locale, path)])),
    'x-default': absoluteUrl(DEFAULT_LOCALE, path),
  }
}

type PageSeo = {
  path: string
  title: string
  description: string
  /** Set for articles only. */
  publishedTime?: string
}

/**
 * Search and link-preview tags for one page. `openGraph` is written out in full
 * because Next.js replaces it as a whole instead of merging it with the layout's.
 */
function buildMetadata(locale: Locale, { path, title, description, publishedTime }: PageSeo): Metadata {
  const { name, siteName, previewAlt } = getDictionary(locale)
  const url = absoluteUrl(locale, path)
  const images = [{ url: previewImage(locale), width: 1200, height: 630, alt: previewAlt }]
  return {
    title,
    description,
    alternates: { canonical: url, languages: languageUrls(path) },
    openGraph: {
      ...(publishedTime ? { type: 'article', publishedTime, authors: [name] } : { type: 'website' }),
      locale: OG_LOCALES[locale],
      alternateLocale: LOCALES.filter((other) => other !== locale).map((other) => OG_LOCALES[other]),
      siteName,
      url,
      title,
      description,
      images,
    },
    twitter: { card: 'summary_large_image', title, description, images },
  }
}

export function pageMetadata(locale: Locale, page: PageKey) {
  return buildMetadata(locale, { path: PAGES[page], ...getDictionary(locale).seo[page] })
}

export function postMetadata(locale: Locale, post: Post) {
  const { title, excerpt } = post.text[locale]
  return buildMetadata(locale, {
    path: postPath(post.slug),
    title: `${title} — ${getDictionary(locale).name}`,
    description: excerpt,
    publishedTime: post.date,
  })
}

export function serviceMetadata(locale: Locale, { slug, text }: Service) {
  return buildMetadata(locale, { path: servicePath(slug), ...text[locale].seo })
}
