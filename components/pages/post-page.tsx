import Link from 'next/link'
import { ArrowLeft, Clock3, Send } from 'lucide-react'
import { PostCard } from '@/components/post-card'
import { SpaceShell } from '@/components/space-shell'
import { Starfield } from '@/components/starfield'
import { PostStructuredData } from '@/components/structured-data'
import { getDictionary } from '@/lib/i18n'
import { localePath, type Locale } from '@/lib/locales'
import { formatPostDate, posts, readingMinutes } from '@/lib/posts'
import type { Post } from '@/lib/posts/types'

export function PostPage({ post, locale }: { post: Post; locale: Locale }) {
  const { blog, name } = getDictionary(locale)
  const text = post.text[locale]
  const others = posts.filter((other) => other.slug !== post.slug)

  return (
    <SpaceShell locale={locale}>
      <PostStructuredData post={post} locale={locale} />
      <Starfield />
      <div className="relative mx-auto max-w-6xl px-6 pb-24 pt-10 sm:pt-14">
        <article className="mx-auto max-w-3xl">
          <Link href={localePath(locale, '/blog')} className="inline-flex items-center gap-2 text-sm text-white/55 transition-colors hover:text-yellow-200">
            <ArrowLeft className="size-4" aria-hidden="true" /> {blog.allPosts}
          </Link>

          <header className="mt-8 border-b border-white/10 pb-8">
            <p className="text-sm font-semibold tracking-[0.2em] text-yellow-300 uppercase">{text.tag}</p>
            <h1 className="mt-4 font-display text-3xl font-bold leading-tight tracking-tight text-balance break-words text-white sm:text-5xl">{text.title}</h1>
            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-white/50">
              <span>{name}</span>
              <time dateTime={post.date}>{formatPostDate(post.date, locale)}</time>
              <span className="inline-flex items-center gap-1.5">
                <Clock3 className="size-4" aria-hidden="true" /> {readingMinutes(text)} {blog.minutes}
              </span>
            </div>
          </header>

          <div className="mt-8 flex flex-col gap-5 text-base leading-8 text-white/75 sm:text-lg sm:leading-9">
            {text.intro.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            {text.sections.map((section) => (
              <section key={section.heading} className="mt-6 flex flex-col gap-4">
                <h2 className="font-display text-2xl font-semibold leading-tight text-white sm:text-3xl">{section.heading}</h2>
                {section.paragraphs?.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
                {section.list && (
                  <ul className="flex list-disc flex-col gap-2 pl-6 marker:text-yellow-300">
                    {section.list.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>

          <aside className="mt-14 rounded-3xl border border-yellow-300/20 bg-yellow-300/[0.06] p-6 sm:p-8">
            <h2 className="font-display text-2xl font-semibold text-white">{blog.ctaTitle}</h2>
            <p className="mt-3 leading-7 text-white/65">{blog.ctaText}</p>
            <a
              href="https://t.me/aswebtech"
              target="_blank"
              rel="noreferrer"
              className="mt-6 inline-flex h-11 items-center gap-2 rounded-lg bg-yellow-400 px-5 text-sm font-medium text-black transition-colors hover:bg-yellow-300"
            >
              <Send className="size-4" aria-hidden="true" /> {blog.ctaButton}
            </a>
          </aside>
        </article>

        <section className="mx-auto mt-16 max-w-3xl">
          <h2 className="font-display text-2xl font-semibold text-white">{blog.morePosts}</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {others.map((other) => (
              <PostCard key={other.slug} post={other} locale={locale} />
            ))}
          </div>
        </section>
      </div>
    </SpaceShell>
  )
}
