import { FlyingCode } from '@/components/flying-code'
import { SiteNav } from '@/components/site-nav'
import { getDictionary } from '@/lib/i18n'
import type { Locale } from '@/lib/locales'

export function SpaceShell({ locale, children }: { locale: Locale; children: React.ReactNode }) {
  return (
    <main className="relative min-h-svh overflow-hidden bg-[#020205] text-white">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(1000px_500px_at_80%_10%,rgba(37,99,235,0.12),transparent_60%),radial-gradient(800px_500px_at_10%_90%,rgba(147,51,234,0.1),transparent_60%)]" />
      <FlyingCode />
      <SiteNav locale={locale} nav={getDictionary(locale).nav} />
      <div className="relative z-10">{children}</div>
    </main>
  )
}
