'use client'

import { useState, useEffect, Fragment } from 'react'
import Image from 'next/image'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'

import { SectionHeader } from '@/components/atoms/section-header'
import { SectionWrapper } from '@/components/atoms/section-wrapper'
import { cn, withBasePath } from '@/lib/utils'
import { useI18n } from '@/hooks/use-i18n'
import { siteConfig } from '@/config/site'

const SLIDE_INTERVAL_MS = 5000

const focusRing =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background'

/** 정보 목록 한 줄. 라벨은 작고 흐리게, 값은 본문 크기. 링크인 값은 밑줄로 구분하고, 메일 주소가 아니면 새 창으로 연다. */
function InfoRow({ label, value, href }: { label: string; value: string; href?: string }) {
  return (
    <div className="grid grid-cols-[5.5rem_minmax(0,1fr)] sm:grid-cols-[7rem_minmax(0,1fr)] items-baseline gap-x-4 border-b border-border py-3">
      <dt className="text-sm text-muted-foreground">{label}</dt>
      <dd className="min-w-0 text-base text-foreground [overflow-wrap:anywhere]">
        {href ? (
          <a
            href={href}
            {...(href.startsWith('mailto:') ? {} : { target: '_blank', rel: 'noopener noreferrer' })}
            className={cn(
              'inline-block rounded-sm underline decoration-foreground/30 underline-offset-4 transition-colors hover:text-primary hover:decoration-primary',
              focusRing
            )}
          >
            {value}
          </a>
        ) : (
          value
        )}
      </dd>
    </div>
  )
}

/**
 * 사진 슬라이더(TONE-1). 둥근 모서리와 가는 테두리만 두고, 전환은 opacity 페이드만 한다.
 * 5초마다 넘기되 prefers-reduced-motion이면 자동 넘김을 멈춘다. 점을 누르면 그 사진부터 다시 센다.
 */
function PhotoSlider() {
  const { dict } = useI18n()
  const photos = siteConfig.profile.slider
  const [current, setCurrent] = useState(0)
  const prefersReducedMotion = useReducedMotion()

  useEffect(() => {
    if (prefersReducedMotion || photos.length < 2) return
    const timer = setTimeout(() => {
      setCurrent((prev) => (prev + 1) % photos.length)
    }, SLIDE_INTERVAL_MS)
    return () => clearTimeout(timer)
  }, [current, prefersReducedMotion, photos.length])

  return (
    <div className="mx-auto w-full max-w-xs sm:max-w-sm md:mx-0 md:max-w-none">
      <div className="relative aspect-square w-full overflow-hidden rounded-2xl border border-border bg-secondary">
        <AnimatePresence initial={false}>
          <motion.div
            key={current}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.6, ease: 'easeInOut' }}
            className="absolute inset-0"
          >
            <Image
              src={withBasePath(photos[current])}
              alt={`${dict.about.profileAlt} ${current + 1}`}
              fill
              sizes="(min-width: 768px) 40vw, 384px"
              className="object-cover"
            />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* 점 버튼. 점은 작아도 누르는 영역은 24px이다. */}
      <div className="mt-3 flex justify-center gap-1">
        {photos.map((photo, index) => {
          const isCurrent = index === current
          return (
            <button
              key={photo}
              type="button"
              onClick={() => setCurrent(index)}
              aria-label={`${dict.about.photoLabel} ${index + 1}`}
              aria-current={isCurrent ? 'true' : undefined}
              className={cn('group inline-flex size-6 items-center justify-center rounded-full', focusRing)}
            >
              <span
                aria-hidden="true"
                className={cn(
                  'size-2 rounded-full transition-colors',
                  isCurrent ? 'bg-primary' : 'bg-foreground/25 group-hover:bg-foreground/50'
                )}
              />
            </button>
          )
        })}
      </div>
    </div>
  )
}

/**
 * About(TONE-1, TONE-2). md 이상에서 왼쪽 사진, 오른쪽 글. 그 미만에서는 사진이 위로 온다.
 * 글은 카드 없이 이름과 역할 → 이야기 두 문단 → 정보 목록(dl) → 키워드 한 줄 순으로 흐른다.
 * 등장은 섹션 내용 전체에 한 번의 짧은 페이드만 준다.
 */
export function AboutSection() {
  const { dict } = useI18n()
  const { about } = dict

  return (
    <SectionWrapper id="about" className="snap-start">
      <SectionHeader title={about.title} subtitle={about.subtitle} />

      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4, ease: 'easeOut' }}
        className="grid items-start gap-10 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-16"
      >
        <PhotoSlider />

        <div className="min-w-0">
          <h3 className="text-2xl md:text-3xl font-bold tracking-tight text-foreground">{about.name}</h3>
          <p className="mt-1.5 text-sm font-medium text-primary">{siteConfig.roles.join(' · ')}</p>

          <div className="mt-6 max-w-prose space-y-4 text-base md:text-lg leading-7 md:leading-8 text-muted-foreground break-keep">
            {about.story.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <dl className="mt-8 border-t border-border">
            <InfoRow label={about.email} value={siteConfig.email} href={`mailto:${siteConfig.email}`} />
            <InfoRow label={about.location} value={about.locationValue} />
            <InfoRow label={about.education} value={about.educationValue} />
            <InfoRow label={about.academic} value={about.academicValue} />
            <InfoRow
              label={about.github}
              value={siteConfig.links.github.replace('https://', '')}
              href={siteConfig.links.github}
            />
            <InfoRow label={about.linkedin} value={siteConfig.englishName} href={siteConfig.links.linkedin} />
            <InfoRow
              label={about.velog}
              value={siteConfig.links.velog.replace('https://', '')}
              href={siteConfig.links.velog}
            />
          </dl>

          <div className="mt-8">
            <p className="text-sm font-medium text-foreground">{about.coreKeywords}</p>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              {about.keywords.map((keyword, index) => (
                <Fragment key={keyword}>
                  {index > 0 && ' · '}
                  <span className="whitespace-nowrap">{keyword}</span>
                </Fragment>
              ))}
            </p>
          </div>
        </div>
      </motion.div>
    </SectionWrapper>
  )
}
