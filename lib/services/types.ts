import type { Locale } from '../locales'

export type ServiceText = {
  /** Short name for cards and breadcrumbs. */
  name: string
  title: string
  lead: string
  /** One or two sentences for the card. */
  summary: string
  seo: { title: string; description: string }
  suitsFor: string[]
  included: string[]
  /** What makes the work cheaper or more expensive. */
  priceFactors: string[]
  faq: { question: string; answer: string }[]
}

export type Service = {
  /** The same address in every language: /ru/services/<slug>. */
  slug: string
  /** Lowest price in tenge. The page shows "on request" until it is set. */
  priceFrom?: number
  /** `number` of a finished project from lib/projects.ts to show as an example. */
  exampleProject?: string
  text: Record<Locale, ServiceText>
}
