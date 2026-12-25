export const LOCALES = ['kk', 'ru', 'en'] as const
export type Locale = (typeof LOCALES)[number]

/** Addresses without a language prefix redirect here, see next.config.mjs. */
export const DEFAULT_LOCALE = 'ru' satisfies Locale

export const LOCALE_NAMES: Record<Locale, { short: string; full: string }> = {
  kk: { short: 'Қаз', full: 'Қазақша' },
  ru: { short: 'Рус', full: 'Русский' },
  en: { short: 'Eng', full: 'English' },
}

export function localePath(locale: Locale, path: string) {
  return path === '/' ? `/${locale}` : `/${locale}${path}`
}

/** The page path without its language prefix. */
export function stripLocale(pathname: string) {
  for (const locale of LOCALES) {
    if (pathname === `/${locale}`) return '/'
    if (pathname.startsWith(`/${locale}/`)) return pathname.slice(locale.length + 1)
  }
  return pathname
}
