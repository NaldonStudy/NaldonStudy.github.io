import type { Metadata } from 'next'
import { buildSiteMetadata } from '@/lib/site-metadata'

// 루트 주소는 언어를 감지해 이동만 하지만, 메신저에 붙인 주소의 미리보기는 이 페이지에서 나온다.
export const metadata: Metadata = buildSiteMetadata('ko', '/')

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  )
}
