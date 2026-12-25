import Link from 'next/link'
import { ArrowLeft, ArrowUpRight, Check } from 'lucide-react'
import { ServiceCard, servicePrice } from '@/components/service-card'
import { ServiceProcess } from '@/components/service-process'
import { SpaceShell } from '@/components/space-shell'
import { Starfield } from '@/components/starfield'
import { ServiceStructuredData } from '@/components/structured-data'
import { TelegramButton, TelegramCta } from '@/components/telegram-cta'
import { getDictionary } from '@/lib/i18n'
import { localePath, type Locale } from '@/lib/locales'
import { projects } from '@/lib/projects'
import { services } from '@/lib/services'
import type { Service } from '@/lib/services/types'

const HEADING = 'font-display text-2xl font-semibold text-white sm:text-3xl'

function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="mt-5 flex list-disc flex-col gap-2.5 pl-5 leading-7 text-white/70 marker:text-yellow-300">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  )
}

export function ServicePage({ service, locale }: { service: Service; locale: Locale }) {
  const { services: common } = getDictionary(locale)
  const text = service.text[locale]
  const example = projects.find((project) => project.number === service.exampleProject)
  const others = services.filter((other) => other.slug !== service.slug)

  return (
    <SpaceShell locale={locale}>
      <ServiceStructuredData service={service} locale={locale} />
      <Starfield />
      <div className="relative mx-auto max-w-5xl px-6 pb-24 pt-10 sm:pt-14">
        <Link href={localePath(locale, '/services')} className="inline-flex items-center gap-2 text-sm text-white/55 transition-colors hover:text-yellow-200">
          <ArrowLeft className="size-4" aria-hidden="true" /> {common.all}
        </Link>

        <header className="mt-8 max-w-3xl">
          <h1 className="font-display text-4xl font-bold leading-tight tracking-tight text-balance break-words text-white sm:text-6xl sm:leading-[1.05]">{text.title}</h1>
          <p className="mt-6 text-lg leading-relaxed text-white/65">{text.lead}</p>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
            <TelegramButton>{common.order}</TelegramButton>
            <span className="text-lg font-medium text-white">{servicePrice(service, locale)}</span>
          </div>
        </header>

        <section className="mt-16 rounded-3xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur-sm sm:p-8">
          <h2 className={HEADING}>{common.included}</h2>
          <ul className="mt-6 grid gap-x-8 gap-y-4 sm:grid-cols-2">
            {text.included.map((item) => (
              <li key={item} className="flex gap-3 leading-7 text-white/75">
                <Check className="mt-1 size-5 shrink-0 text-emerald-300" aria-hidden="true" /> {item}
              </li>
            ))}
          </ul>
        </section>

        <div className="mt-16 grid gap-12 md:grid-cols-2">
          <section>
            <h2 className={HEADING}>{common.suitsFor}</h2>
            <BulletList items={text.suitsFor} />
          </section>
          <section>
            <h2 className={HEADING}>{common.priceTitle}</h2>
            <BulletList items={text.priceFactors} />
            <p className="mt-5 leading-7 text-white/70">{common.priceNote}</p>
          </section>
        </div>

        <ServiceProcess text={common} />

        {example && (
          <section className="mt-16">
            <h2 className={HEADING}>{common.exampleTitle}</h2>
            <a
              href={example.url ?? localePath(locale, '/projects')}
              {...(example.url && { target: '_blank', rel: 'noopener noreferrer' })}
              className="group mt-6 flex items-start justify-between gap-6 rounded-3xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur-sm transition-colors hover:border-yellow-300/30 hover:bg-white/[0.07] sm:p-8"
            >
              <div>
                <h3 className="font-display text-xl font-semibold text-white">{example.title}</h3>
                <p className="mt-2 leading-7 text-white/60">{example.text[locale].description}</p>
              </div>
              <ArrowUpRight className="size-6 shrink-0 text-yellow-300 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" aria-hidden="true" />
            </a>
          </section>
        )}

        <section className="mt-16">
          <h2 className={HEADING}>{common.faqTitle}</h2>
          <dl className="mt-6 flex flex-col gap-6">
            {text.faq.map(({ question, answer }) => (
              <div key={question} className="border-t border-white/10 pt-5">
                <dt className="text-lg font-semibold text-white">{question}</dt>
                <dd className="mt-2 max-w-3xl leading-7 text-white/65">{answer}</dd>
              </div>
            ))}
          </dl>
        </section>

        <TelegramCta title={common.ctaTitle} text={common.ctaText} button={common.order} />

        <section className="mt-16">
          <h2 className={HEADING}>{common.otherTitle}</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {others.map((other) => (
              <ServiceCard key={other.slug} service={other} locale={locale} heading="h3" />
            ))}
          </div>
        </section>
      </div>
    </SpaceShell>
  )
}
