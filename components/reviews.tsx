import { Quote } from 'lucide-react'
import { getDictionary } from '@/lib/i18n'
import type { Locale } from '@/lib/locales'
import { reviews } from '@/lib/reviews'
import { cn } from '@/lib/utils'

export function Reviews({ locale, className }: { locale: Locale; className?: string }) {
  if (!reviews.length) return null

  return (
    <section className={className}>
      <h2 className="font-display text-3xl font-bold tracking-tight text-balance text-white sm:text-4xl">
        {getDictionary(locale).reviewsTitle}
      </h2>
      <div className={cn('mt-8 grid gap-4', reviews.length > 1 && 'md:grid-cols-2', reviews.length > 2 && 'lg:grid-cols-3')}>
        {reviews.map(({ name, role, text, url }) => (
          <figure key={name} className="flex flex-col rounded-3xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur-sm sm:p-7">
            <Quote className="size-7 text-yellow-300" strokeWidth={1.5} aria-hidden="true" />
            <blockquote className="mt-5 mb-7 max-w-3xl leading-7 break-words text-white/80">{text[locale]}</blockquote>
            <figcaption className="mt-auto border-t border-white/10 pt-5">
              <p className="font-semibold text-white">{name}</p>
              <p className="mt-1 text-sm text-white/55">
                {url ? (
                  <a href={url} target="_blank" rel="noopener noreferrer" className="underline decoration-white/25 underline-offset-4 transition-colors hover:text-yellow-200">
                    {role[locale]}
                  </a>
                ) : (
                  role[locale]
                )}
              </p>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  )
}
