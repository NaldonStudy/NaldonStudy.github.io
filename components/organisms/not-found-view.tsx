'use client'

import { useEffect, useSyncExternalStore } from 'react'
import Image from 'next/image'
import { Button } from '@/components/ui/button'
import { withBasePath } from '@/lib/utils'

// 404는 언어 경로 밖에서 그려지므로 사전(dict) 대신 두 언어 문구를 여기에 둔다.
const TEXT = {
  ko: {
    message: '찾으시는 페이지가 없습니다. 날돈이 홈까지 안내해 드릴게요.',
    home: '홈으로',
    alt: '날개 달린 돼지 캐릭터 날돈',
  },
  en: {
    message: "This page doesn't exist. Naldon will take you home.",
    home: 'Back to home',
    alt: 'Naldon, a flying pig character',
  },
} as const

const subscribe = () => () => {}
// 정적 404.html은 없는 주소 그대로 열리므로 브라우저 주소로 언어를 고른다.
const getPathname = () => {
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH || ''
  const path = window.location.pathname
  return basePath && path.startsWith(basePath) ? path.slice(basePath.length) || '/' : path
}
const getServerPathname = () => '/'

export function NotFoundView() {
  const pathname = useSyncExternalStore(subscribe, getPathname, getServerPathname)
  const lang = pathname === '/en' || pathname.startsWith('/en/') ? 'en' : 'ko'
  const t = TEXT[lang]

  useEffect(() => {
    document.documentElement.lang = lang
  }, [lang])

  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-6 py-16 text-center">
      <Image
        src={withBasePath('/assets/brand/naldon.webp')}
        alt={t.alt}
        width={800}
        height={663}
        priority
        className="naldon-float h-auto w-56 sm:w-72"
      />
      <h1 className="mt-10 font-mono text-7xl font-bold tracking-tight sm:text-8xl">404</h1>
      <p className="mt-4 max-w-lg text-balance break-keep text-base text-muted-foreground sm:text-lg">{t.message}</p>
      <Button asChild size="lg" className="mt-8">
        <a href={withBasePath(`/${lang}`)}>{t.home}</a>
      </Button>
    </main>
  )
}
