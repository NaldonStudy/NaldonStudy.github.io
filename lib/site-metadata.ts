import type { Metadata } from 'next'
import { withBasePath } from '@/lib/utils'

// 사이트 메타데이터(제목, 설명, 공유 미리보기). (main)/[lang]과 (home) 레이아웃이 함께 쓴다.
export const SITE_URL = 'https://naldonstudy.github.io'

type MetaLang = 'ko' | 'en'

const META: Record<MetaLang, { title: string; description: string; siteName: string; locale: string; ogAlt: string }> = {
  ko: {
    title: '김도훈 | 개발자 포트폴리오',
    description: '변화가 빠를수록 소통의 가치를 믿는 백엔드 개발자 김도훈의 포트폴리오입니다.',
    siteName: '김도훈 포트폴리오',
    locale: 'ko_KR',
    ogAlt: '김도훈 포트폴리오. 변화가 빠를수록 소통의 가치를 믿는 개발자',
  },
  en: {
    title: 'Dohun Kim | Developer Portfolio',
    description:
      'Portfolio of Dohun Kim, a backend developer who believes communication matters more the faster things change.',
    siteName: 'Dohun Kim Portfolio',
    locale: 'en_US',
    ogAlt: 'Dohun Kim portfolio. A developer who believes communication matters more the faster things change',
  },
}

export function buildSiteMetadata(lang: MetaLang, path: string): Metadata {
  const m = META[lang]
  const ogImage = { url: withBasePath('/og.png'), width: 1200, height: 630, alt: m.ogAlt }
  return {
    metadataBase: new URL(SITE_URL),
    title: m.title,
    description: m.description,
    keywords: ['개발자', '포트폴리오', '백엔드', 'AI', 'Java', 'Spring', 'SSAFY', '김도훈'],
    authors: [{ name: '김도훈' }],
    openGraph: {
      title: m.title,
      description: m.description,
      type: 'website',
      url: withBasePath(path),
      siteName: m.siteName,
      locale: m.locale,
      images: [ogImage],
    },
    twitter: {
      card: 'summary_large_image',
      title: m.title,
      description: m.description,
      images: [ogImage],
    },
  }
}
