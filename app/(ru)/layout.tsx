import { RootDocument, rootMetadata, rootViewport } from '@/components/root-document'

export const metadata = rootMetadata
export const viewport = rootViewport

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <RootDocument locale="ru">{children}</RootDocument>
}
