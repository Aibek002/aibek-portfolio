import { HomePage } from '@/components/pages/home-page'
import type { Locale } from '@/lib/locales'
import { pageMetadata } from '@/lib/site'

type Props = { params: Promise<{ lang: string }> }

export async function generateMetadata({ params }: Props) {
  return pageMetadata((await params).lang as Locale, 'home')
}

export default async function Page({ params }: Props) {
  return <HomePage locale={(await params).lang as Locale} />
}
