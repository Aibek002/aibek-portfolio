import { HomePage } from '@/components/pages/home-page'
import { pageMetadata } from '@/lib/site'

export const metadata = pageMetadata('ru', 'home')

export default function Page() {
  return <HomePage locale="ru" />
}
