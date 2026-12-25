import type { Metadata } from 'next'
import { RootDocument } from '@/components/root-document'
import { LOCALES, localePath } from '@/lib/locales'
import { getDictionary } from '@/lib/i18n'

export const metadata: Metadata = { title: '404 — aswebtech.online' }

export default function GlobalNotFound() {
  return (
    <RootDocument locale="ru">
      <main className="flex min-h-svh flex-col items-center justify-center gap-8 px-6 text-center text-white">
        <h1 className="font-display text-7xl font-bold text-yellow-300">404</h1>
        <ul className="flex flex-col gap-3 text-white/70">
          {LOCALES.map((locale) => (
            <li key={locale} lang={locale}>
              <a href={localePath(locale, '/')} className="underline-offset-4 hover:text-white hover:underline">
                {getDictionary(locale).backHome}
              </a>
            </li>
          ))}
        </ul>
      </main>
    </RootDocument>
  )
}
