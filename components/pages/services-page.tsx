import { Reviews } from '@/components/reviews'
import { ServiceCard } from '@/components/service-card'
import { ServiceProcess } from '@/components/service-process'
import { SpaceShell } from '@/components/space-shell'
import { Starfield } from '@/components/starfield'
import { TelegramCta } from '@/components/telegram-cta'
import { getDictionary } from '@/lib/i18n'
import type { Locale } from '@/lib/locales'
import { services } from '@/lib/services'

export function ServicesPage({ locale }: { locale: Locale }) {
  const { services: text } = getDictionary(locale)

  return (
    <SpaceShell locale={locale}>
      <Starfield />
      <div className="relative mx-auto max-w-6xl px-6 pb-24 pt-14 sm:pt-20">
        <div className="max-w-3xl">
          <p className="mb-4 text-sm font-semibold tracking-[0.2em] text-yellow-300 uppercase">{text.eyebrow}</p>
          <h1 className="font-display text-4xl font-bold tracking-tight text-balance text-white sm:text-6xl">{text.title}</h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/60">{text.lead}</p>
        </div>
        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {services.map((service) => (
            <ServiceCard key={service.slug} service={service} locale={locale} />
          ))}
        </div>
        <ServiceProcess text={text} />
        <Reviews locale={locale} className="mt-16" />
        <TelegramCta title={text.ctaTitle} text={text.ctaText} button={text.order} />
      </div>
    </SpaceShell>
  )
}
