import { getDictionary } from '@/lib/i18n'
import type { Locale } from '@/lib/locales'
import { postPath } from '@/lib/posts'
import type { Post } from '@/lib/posts/types'
import { SITE_URL, absoluteUrl, previewImage } from '@/lib/site'

const personId = `${SITE_URL}/#person`

function buildData(locale: Locale) {
  const text = getDictionary(locale)
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#website`,
        url: absoluteUrl(locale, '/'),
        name: text.siteName,
        inLanguage: locale,
        publisher: { '@id': personId },
      },
      {
        '@type': 'Person',
        '@id': personId,
        name: text.name,
        alternateName: ['Айбек Сейтжан', 'Aibek Seitzhan'],
        jobTitle: text.jobTitle,
        url: absoluteUrl(locale, '/'),
        sameAs: [
          'https://t.me/aswebtech',
          'https://linkedin.com/in/aibek-seitzhan',
          'https://instagram.com/asweb.tech',
          'https://tiktok.com/@asweb.tech',
        ],
      },
      {
        '@type': 'ProfessionalService',
        '@id': `${SITE_URL}/#service`,
        name: text.siteName,
        url: absoluteUrl(locale, '/'),
        image: previewImage(locale),
        telephone: '+77075924653',
        founder: { '@id': personId },
        address: { '@type': 'PostalAddress', addressLocality: text.city, addressCountry: 'KZ' },
        areaServed: { '@type': 'Country', name: text.country },
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: text.servicesTitle,
          itemListElement: text.services.map((name) => ({
            '@type': 'Offer',
            itemOffered: { '@type': 'Service', name },
          })),
        },
      },
    ],
  }
}

function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }}
    />
  )
}

/** Tells search engines who runs the site and which services are offered. */
export function StructuredData({ locale }: { locale: Locale }) {
  return <JsonLd data={buildData(locale)} />
}

/** Describes one article: its author, date and place in the blog. */
export function PostStructuredData({ post, locale }: { post: Post; locale: Locale }) {
  const { name, nav } = getDictionary(locale)
  const { title, excerpt } = post.text[locale]
  const url = absoluteUrl(locale, postPath(post.slug))
  const crumbs = [
    { name: nav.home, item: absoluteUrl(locale, '/') },
    { name: nav.blog, item: absoluteUrl(locale, '/blog') },
    { name: title, item: url },
  ]
  return (
    <JsonLd
      data={{
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'BlogPosting',
            headline: title,
            description: excerpt,
            datePublished: post.date,
            inLanguage: locale,
            mainEntityOfPage: url,
            image: previewImage(locale),
            author: { '@type': 'Person', '@id': personId, name, url: absoluteUrl(locale, '/') },
          },
          {
            '@type': 'BreadcrumbList',
            itemListElement: crumbs.map((crumb, i) => ({ '@type': 'ListItem', position: i + 1, ...crumb })),
          },
        ],
      }}
    />
  )
}
