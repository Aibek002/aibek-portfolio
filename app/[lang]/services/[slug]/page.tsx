import { notFound } from 'next/navigation'
import { ServicePage } from '@/components/pages/service-page'
import type { Locale } from '@/lib/locales'
import { getService, services } from '@/lib/services'
import { serviceMetadata } from '@/lib/site'

type Props = { params: Promise<{ lang: string; slug: string }> }

export const dynamicParams = false

export function generateStaticParams() {
  return services.map(({ slug }) => ({ slug }))
}

async function resolve(params: Props['params']) {
  const { lang, slug } = await params
  const service = getService(slug)
  if (!service) notFound()
  return { locale: lang as Locale, service }
}

export async function generateMetadata({ params }: Props) {
  const { locale, service } = await resolve(params)
  return serviceMetadata(locale, service)
}

export default async function Page({ params }: Props) {
  return <ServicePage {...await resolve(params)} />
}
