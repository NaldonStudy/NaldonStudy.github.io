import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import { ThemeProvider } from '@/components/atoms/theme-provider'
import { NotFoundView } from '@/components/organisms/not-found-view'
import './globals.css'

const geistSans = Geist({
  subsets: ['latin'],
  variable: '--font-geist-sans',
})

const geistMono = Geist_Mono({
  subsets: ['latin'],
  variable: '--font-geist-mono',
})

export const metadata: Metadata = {
  title: '404 | 김도훈 포트폴리오',
}

// 정적 HTML은 한국어로 나가고, /en 주소면 NotFoundView가 브라우저에서 lang을 바꾼다.
export default function GlobalNotFound() {
  return (
    <html lang="ko" suppressHydrationWarning>
      <body>
        <div className={`${geistSans.variable} ${geistMono.variable} min-h-screen bg-background font-sans text-foreground antialiased`}>
          <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
            <NotFoundView />
          </ThemeProvider>
        </div>
      </body>
    </html>
  )
}
