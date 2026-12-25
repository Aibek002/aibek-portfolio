import { ServicesPage } from '@/components/pages/services-page'
import type { Locale } from '@/lib/locales'
import { pageMetadata } from '@/lib/site'

type Props = { params: Promise<{ lang: string }> }

export async function generateMetadata({ params }: Props) {
  return pageMetadata((await params).lang as Locale, 'services')
}

export default async function Page({ params }: Props) {
  return <ServicesPage locale={(await params).lang as Locale} />
}
