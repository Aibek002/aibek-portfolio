import { ProjectsPage } from '@/components/pages/projects-page'
import { pageMetadata } from '@/lib/site'

export const metadata = pageMetadata('ru', 'projects')

export default function Page() {
  return <ProjectsPage locale="ru" />
}
