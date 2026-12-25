import { en } from './dictionaries/en'
import { kk } from './dictionaries/kk'
import { ru } from './dictionaries/ru'
import type { Dictionary } from './dictionaries/ru'
import { DEFAULT_LOCALE, type Locale } from './locales'

const dictionaries: Record<Locale, Dictionary> = { ru, kk, en }

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale] ?? dictionaries[DEFAULT_LOCALE]
}
