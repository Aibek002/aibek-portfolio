import { BlogPage } from '@/components/pages/blog-page'
import { pageMetadata } from '@/lib/site'

export const metadata = pageMetadata('ru', 'blog')

export default function Page() {
  return <BlogPage locale="ru" />
}
