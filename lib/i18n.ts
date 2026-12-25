import { en } from './dictionaries/en'
import { kk } from './dictionaries/kk'
import { ru } from './dictionaries/ru'
import type { Dictionary } from './dictionaries/ru'
import { DEFAULT_LOCALE, type Locale } from './locales'
import { services } from './services'

const dictionaries: Record<Locale, Dictionary> = { ru, kk, en }

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale] ?? dictionaries[DEFAULT_LOCALE]
}

/** Everything the site header shows, including the order form it opens. */
export function getNavText(locale: Locale) {
  const { nav, order } = getDictionary(locale)
  return {
    nav,
    order: { ...order, services: services.map(({ slug, text }) => ({ slug, name: text[locale].name })) },
  }
}

export type NavText = ReturnType<typeof getNavText>
