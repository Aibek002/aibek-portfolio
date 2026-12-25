import { ResumePage } from '@/components/pages/resume-page'
import { pageMetadata } from '@/lib/site'

export const metadata = pageMetadata('ru', 'resume')

export default function Page() {
  return <ResumePage locale="ru" />
}
