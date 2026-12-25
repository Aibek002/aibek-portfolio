import Link from 'next/link'
import { ArrowRight, Bot, Globe, ShoppingBag, type LucideIcon } from 'lucide-react'
import { getDictionary } from '@/lib/i18n'
import { localePath, type Locale } from '@/lib/locales'
import { servicePath } from '@/lib/services'
import type { Service } from '@/lib/services/types'

const ICONS: Record<string, LucideIcon> = {
  'online-store': ShoppingBag,
  'telegram-bot': Bot,
}

export function servicePrice({ priceFrom }: Service, locale: Locale) {
  const { services } = getDictionary(locale)
  if (!priceFrom) return services.priceOnRequest
  // Digits are grouped with non-breaking spaces, as is usual for tenge.
  const amount = String(priceFrom).replace(/\B(?=(\d{3})+$)/g, '\u00a0')
  return services.priceFrom.replace('{price}', `${amount}\u00a0₸`)
}

type ServiceCardProps = { service: Service; locale: Locale; heading?: 'h2' | 'h3' }

export function ServiceCard({ service, locale, heading: Heading = 'h2' }: ServiceCardProps) {
  const text = service.text[locale]
  const Icon = ICONS[service.slug] ?? Globe

  return (
    <article className="group relative flex flex-col rounded-3xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur-sm transition-all duration-500 focus-within:border-yellow-300/50 hover:-translate-y-1 hover:border-yellow-300/30 hover:bg-white/[0.07]">
      <Icon className="size-8 text-yellow-300" strokeWidth={1.5} aria-hidden="true" />
      <Heading className="mt-6 font-display text-2xl font-semibold leading-tight break-words text-white md:max-lg:text-xl">
        {/* The link covers the whole card */}
        <Link href={localePath(locale, servicePath(service.slug))} className="outline-none after:absolute after:inset-0 after:rounded-3xl">
          {text.name}
        </Link>
      </Heading>
      <p className="mt-3 mb-8 text-sm leading-relaxed text-white/60">{text.summary}</p>
      <div className="mt-auto flex items-center justify-between gap-3 text-sm">
        <span className="text-white/80">{servicePrice(service, locale)}</span>
        <span className="inline-flex shrink-0 items-center gap-1 text-yellow-300">
          {getDictionary(locale).services.more}
          <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
        </span>
      </div>
    </article>
  )
}
