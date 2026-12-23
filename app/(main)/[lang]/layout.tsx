import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import { ThemeProvider } from '@/components/atoms/theme-provider'
import '../../globals.css'
import { Locale } from '@/lib/dictionaries/types'
import { getDictionary } from '@/lib/dictionaries/get-dictionary'
import { I18nProvider } from '@/components/atoms/i18n-provider'
import { buildSiteMetadata } from '@/lib/site-metadata'

const geistSans = Geist({
  subsets: ['latin'],
  variable: '--font-geist-sans',
})

const geistMono = Geist_Mono({
  subsets: ['latin'],
  variable: '--font-geist-mono',
})

export async function generateStaticParams() {
  return [{ lang: 'ko' }, { lang: 'en' }]
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>
}): Promise<Metadata> {
  const { lang } = await params
  const metaLang = lang === 'en' ? 'en' : 'ko'
  return buildSiteMetadata(metaLang, `/${metaLang}`)
}

export default async function RootLayout({
  children,
  params,
}: {
  children: React.ReactNode
  params: Promise<{ lang: string }>
}) {
  const { lang } = await params;
  const dict = getDictionary(lang as Locale);

  return (
    <html lang={lang} suppressHydrationWarning className="bg-background snap-y snap-proximity">
      <body
        className={`${geistSans.variable} ${geistMono.variable} font-sans antialiased`}
        suppressHydrationWarning
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <I18nProvider dict={dict} lang={lang as Locale}>
            {children}
          </I18nProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
