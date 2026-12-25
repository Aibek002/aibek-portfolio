import type { Locale } from '../locales'

export type PostSection = {
  heading: string
  paragraphs?: string[]
  /** Shown after the paragraphs. */
  list?: string[]
}

export type PostText = {
  tag: string
  title: string
  /** Shown on the card and used as the search description. */
  excerpt: string
  intro: string[]
  sections: PostSection[]
}

export type Post = {
  /** The same address in every language: /ru/blog/<slug>. */
  slug: string
  /** Publication date, YYYY-MM-DD. */
  date: string
  text: Record<Locale, PostText>
}
