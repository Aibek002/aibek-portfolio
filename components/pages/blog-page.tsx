import Link from 'next/link'
import { Starfield } from '@/components/starfield'
import { SpaceShell } from '@/components/space-shell'
import { getDictionary } from '@/lib/i18n'
import { localePath, type Locale } from '@/lib/locales'
import { posts } from '@/lib/posts'
import { PostCard } from '@/components/post-card'

export function BlogPage({ locale }: { locale: Locale }) {
  const { blog, backHome } = getDictionary(locale)

  return (
    <SpaceShell locale={locale}>
      <Starfield />
      <section className="mx-auto max-w-6xl px-6 pb-24 pt-14 sm:pt-20">
        <div className="max-w-2xl">
          <p className="mb-4 text-sm font-semibold tracking-[0.2em] text-yellow-300 uppercase">{blog.eyebrow}</p>
          <h1 className="font-display text-4xl font-bold tracking-tight text-white sm:text-6xl">{blog.title}</h1>
          <p className="mt-6 text-lg leading-relaxed text-white/55">{blog.lead}</p>
        </div>
        <div className="mt-14 grid gap-4 md:grid-cols-3">
          {posts.map((post) => (
            <PostCard key={post.slug} post={post} locale={locale} />
          ))}
        </div>
        <Link href={localePath(locale, '/')} className="mt-10 inline-flex text-sm text-white/55 transition-colors hover:text-white">← {backHome}</Link>
      </section>
    </SpaceShell>
  )
}
