import type { Locale } from './locales'

export type Review = {
  /** The client's name, published with their consent. */
  name: string
  /** Who the client is, such as a role and a company. */
  role: Record<Locale, string>
  text: Record<Locale, string>
  /** The client's website, if it can be shown. */
  url?: string
}

/** Real client reviews only. The block stays off the site while this list is empty. */
export const reviews: Review[] = []
