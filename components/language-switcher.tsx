'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { LOCALES, LOCALE_NAMES, localePath, stripLocale, type Locale } from '@/lib/locales'

/** Links to the same page in the other languages. */
export function LanguageSwitcher({ locale, label }: { locale: Locale; label: string }) {
  const path = stripLocale(usePathname())

  return (
    <nav aria-label={label} className="flex items-center rounded-full border border-white/10 bg-white/5 p-0.5 text-xs backdrop-blur-md">
      {LOCALES.map((item) => (
        <Link
          key={item}
          href={localePath(item, path)}
          hrefLang={item}
          lang={item}
          title={LOCALE_NAMES[item].full}
          aria-label={LOCALE_NAMES[item].full}
          aria-current={item === locale ? 'true' : undefined}
          className={`rounded-full px-2.5 py-1.5 font-medium transition-colors ${
            item === locale ? 'bg-yellow-300 text-black' : 'text-white/60 hover:text-white'
          }`}
        >
          {LOCALE_NAMES[item].short}
        </Link>
      ))}
    </nav>
  )
}
