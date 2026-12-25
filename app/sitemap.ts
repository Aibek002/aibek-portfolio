import type { MetadataRoute } from 'next'
import { LOCALES } from '@/lib/locales'
import { PAGES, absoluteUrl, languageUrls } from '@/lib/site'

export default function sitemap(): MetadataRoute.Sitemap {
  return Object.values(PAGES).flatMap((path) =>
    LOCALES.map((locale) => ({
      url: absoluteUrl(locale, path),
      alternates: { languages: languageUrls(path) },
    })),
  )
}
