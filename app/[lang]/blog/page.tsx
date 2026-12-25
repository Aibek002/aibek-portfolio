import { BlogPage } from '@/components/pages/blog-page'
import type { Locale } from '@/lib/locales'
import { pageMetadata } from '@/lib/site'

type Props = { params: Promise<{ lang: string }> }

export async function generateMetadata({ params }: Props) {
  return pageMetadata((await params).lang as Locale, 'blog')
}

export default async function Page({ params }: Props) {
  return <BlogPage locale={(await params).lang as Locale} />
}
