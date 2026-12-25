import { onlineStore } from './online-store'
import { telegramBot } from './telegram-bot'
import type { Service } from './types'
import { website } from './website'

/** Services in display order. The services page, home page and sitemap are built from this list. */
export const services: Service[] = [website, onlineStore, telegramBot]

export function getService(slug: string) {
  return services.find((service) => service.slug === slug)
}

export function servicePath(slug: string) {
  return `/services/${slug}`
}
