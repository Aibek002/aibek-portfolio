import type { MetadataRoute } from 'next'
import { LOCALES } from '@/lib/locales'
import { postPath, posts } from '@/lib/posts'
import { servicePath, services } from '@/lib/services'
import { PAGES, absoluteUrl, languageUrls } from '@/lib/site'

export default function sitemap(): MetadataRoute.Sitemap {
  const entries = [
    ...Object.values(PAGES).map((path) => ({ path, lastModified: undefined })),
    ...services.map((service) => ({ path: servicePath(service.slug), lastModified: undefined })),
    ...posts.map((post) => ({ path: postPath(post.slug), lastModified: post.date })),
  ]
  return entries.flatMap(({ path, lastModified }) =>
    LOCALES.map((locale) => ({
      url: absoluteUrl(locale, path),
      lastModified,
      alternates: { languages: languageUrls(path) },
    })),
  )
}
