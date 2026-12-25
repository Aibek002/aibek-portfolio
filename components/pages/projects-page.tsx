import Link from 'next/link'
import { ArrowUpRight, CheckCircle2 } from 'lucide-react'
import { Starfield } from '@/components/starfield'
import { SpaceShell } from '@/components/space-shell'
import { projects } from '@/lib/projects'
import { getDictionary } from '@/lib/i18n'
import { localePath, type Locale } from '@/lib/locales'

export function ProjectsPage({ locale }: { locale: Locale }) {
  const { projects: text, home, backHome } = getDictionary(locale)

  return (
    <SpaceShell locale={locale}>
      <Starfield />
      <section className="mx-auto max-w-6xl px-6 pb-24 pt-14 sm:pt-20">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div className="max-w-2xl"><p className="mb-4 text-sm font-semibold tracking-[0.2em] text-yellow-300 uppercase">{text.eyebrow}</p><h1 className="font-display text-4xl font-bold tracking-tight text-white sm:text-6xl">{text.title}</h1></div>
          <p className="max-w-xs text-sm leading-relaxed text-white/45">{text.lead}</p>
        </div>
        <div className="mt-14 flex flex-col gap-5">
          {projects.map((project) => {
            const Card = project.url ? 'a' : 'article'
            const linkProps = project.url ? { href: project.url, target: '_blank', rel: 'noopener noreferrer', 'aria-label': `${project.title} — ${home.openSite}` } : {}
            return (
            <Card key={project.title} {...linkProps} className="group grid gap-6 rounded-3xl border border-white/10 bg-white/[0.04] p-6 transition-all duration-500 hover:border-blue-300/30 hover:bg-white/[0.07] md:grid-cols-[80px_1fr_1fr_auto] md:items-center md:p-8">
              <span className="font-display text-3xl text-white/20">{project.number}</span>
              <div><p className="text-xs font-medium tracking-wider text-yellow-300 uppercase">{project.text[locale].type}</p><h2 className="mt-2 font-display text-2xl font-semibold text-white sm:text-3xl">{project.title}</h2></div>
              <div><p className="text-sm leading-relaxed text-white/50">{project.text[locale].description}</p><div className="mt-4 flex flex-wrap gap-2">{project.stack.map((item) => <span key={item} className="rounded-full border border-white/10 px-3 py-1 text-xs text-white/55">{item}</span>)}</div></div>
              <div className="flex items-center gap-2 text-sm text-white/55 md:flex-col md:items-end"><CheckCircle2 className="size-4 text-emerald-300" aria-hidden="true" />{project.text[locale].result}<ArrowUpRight className="size-4 text-yellow-300 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" aria-hidden="true" /></div>
            </Card>
            )
          })}
        </div>
        <Link href={localePath(locale, '/')} className="mt-10 inline-flex text-sm text-white/55 transition-colors hover:text-white">← {backHome}</Link>
      </section>
    </SpaceShell>
  )
}
