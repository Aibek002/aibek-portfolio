import { notFound } from 'next/navigation'
import { PostPage } from '@/components/pages/post-page'
import type { Locale } from '@/lib/locales'
import { getPost, posts } from '@/lib/posts'
import { postMetadata } from '@/lib/site'

type Props = { params: Promise<{ lang: string; slug: string }> }

export const dynamicParams = false

export function generateStaticParams() {
  return posts.map(({ slug }) => ({ slug }))
}

async function resolve(params: Props['params']) {
  const { lang, slug } = await params
  const post = getPost(slug)
  if (!post) notFound()
  return { locale: lang as Locale, post }
}

export async function generateMetadata({ params }: Props) {
  const { locale, post } = await resolve(params)
  return postMetadata(locale, post)
}

export default async function Page({ params }: Props) {
  return <PostPage {...await resolve(params)} />
}
