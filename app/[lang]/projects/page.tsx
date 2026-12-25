import { ProjectsPage } from '@/components/pages/projects-page'
import type { Locale } from '@/lib/locales'
import { pageMetadata } from '@/lib/site'

type Props = { params: Promise<{ lang: string }> }

export async function generateMetadata({ params }: Props) {
  return pageMetadata((await params).lang as Locale, 'projects')
}

export default async function Page({ params }: Props) {
  return <ProjectsPage locale={(await params).lang as Locale} />
}
