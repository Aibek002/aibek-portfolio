import { RootDocument, rootMetadata, rootViewport } from '@/components/root-document'
import { PREFIXED_LOCALES, type Locale } from '@/lib/locales'

export const metadata = rootMetadata
export const viewport = rootViewport

/** Only /kk and /en exist; any other first segment is a 404. */
export const dynamicParams = false

export function generateStaticParams() {
  return PREFIXED_LOCALES.map((lang) => ({ lang }))
}

type Props = { children: React.ReactNode; params: Promise<{ lang: string }> }

export default async function RootLayout({ children, params }: Props) {
  return <RootDocument locale={(await params).lang as Locale}>{children}</RootDocument>
}
