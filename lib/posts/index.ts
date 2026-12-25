import { businessAutomation } from './business-automation'
import { fastBackendArchitecture } from './fast-backend-architecture'
import { launchWebService } from './launch-web-service'
import type { Locale } from '../locales'
import type { Post, PostText } from './types'

/** Blog articles in display order. The blog page and the sitemap are built from this list. */
export const posts: Post[] = [launchWebService, businessAutomation, fastBackendArchitecture]

export function getPost(slug: string) {
  return posts.find((post) => post.slug === slug)
}

export function postPath(slug: string) {
  return `/blog/${slug}`
}

const DATE_LOCALES: Record<Locale, string> = { ru: 'ru-RU', kk: 'kk-KZ', en: 'en-US' }

export function formatPostDate(date: string, locale: Locale) {
  return new Intl.DateTimeFormat(DATE_LOCALES[locale], { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(date))
}

const WORDS_PER_MINUTE = 180

export function readingMinutes({ intro, sections }: PostText) {
  const text = [...intro, ...sections.flatMap((s) => [s.heading, ...(s.paragraphs ?? []), ...(s.list ?? [])])].join(' ')
  return Math.max(1, Math.round(text.split(/\s+/).length / WORDS_PER_MINUTE))
}
