import Link from 'next/link'
import { ArrowUpRight, Clock3 } from 'lucide-react'
import { getDictionary } from '@/lib/i18n'
import { localePath, type Locale } from '@/lib/locales'
import { formatPostDate, postPath, readingMinutes } from '@/lib/posts'
import type { Post } from '@/lib/posts/types'

export function PostCard({ post, locale }: { post: Post; locale: Locale }) {
  const text = post.text[locale]

  return (
    <article className="group relative flex min-h-72 flex-col rounded-3xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur-sm transition-all duration-500 focus-within:border-yellow-300/50 hover:-translate-y-1 hover:border-yellow-300/30 hover:bg-white/[0.07]">
      <div className="flex items-center justify-between gap-3 text-xs text-white/40">
        <span className="text-yellow-200">{text.tag}</span>
        <time dateTime={post.date} className="text-right">{formatPostDate(post.date, locale)}</time>
      </div>
      <h2 className="mt-10 font-display text-2xl font-semibold leading-tight break-words text-white md:max-lg:text-xl">
        {/* The link covers the whole card */}
        <Link href={localePath(locale, postPath(post.slug))} className="outline-none after:absolute after:inset-0 after:rounded-3xl">
          {text.title}
        </Link>
      </h2>
      <p className="mt-4 text-sm leading-relaxed text-white/50">{text.excerpt}</p>
      <div className="mt-auto flex items-center gap-2 pt-8 text-xs text-white/40">
        <Clock3 className="size-4" aria-hidden="true" /> {readingMinutes(text)} {getDictionary(locale).blog.minutes}
        <ArrowUpRight className="ml-auto size-4 text-yellow-300 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" aria-hidden="true" />
      </div>
    </article>
  )
}
