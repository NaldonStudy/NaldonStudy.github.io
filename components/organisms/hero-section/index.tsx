'use client'

import type { ReactNode } from 'react'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { cn, withBasePath } from '@/lib/utils'
import { useI18n } from '@/hooks/use-i18n'
import { useHeroTyping } from '@/hooks/use-hero-typing'
import { siteConfig } from '@/config/site'

/** 상단 내비게이션 높이만큼 띄워 부드럽게 스크롤한다(기존 히어로 버튼과 같은 방식). */
function scrollToSection(selector: string) {
  const element = document.querySelector(selector)
  if (!element) return
  const offset = 80
  const elementPosition = element.getBoundingClientRect().top
  const offsetPosition = elementPosition + window.pageYOffset - offset
  window.scrollTo({ top: offsetPosition, behavior: 'smooth' })
}

/**
 * 화면이 뜰 때 한 번만 0.3초 페이드로 나타나는 영역(LAND-3). 타이핑을 기다리지 않는다.
 * opacity만 바뀌므로 자리는 처음부터 잡혀 있다.
 * show가 true가 될 때(인트로가 걷히기 시작할 때, PERF-3) 나타난다.
 */
function FadeIn({ show, className, children }: { show: boolean; className?: string; children: ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: show ? 1 : 0 }}
      transition={{ duration: 0.3, ease: 'easeOut' }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

/**
 * 히어로 제목(h1).
 * 타이핑 중: 마지막 문장을 보이지 않게 깔아 높이를 미리 잡고, 그 위에 타이핑 중인 글자를 겹쳐 그린다.
 *   스크린 리더에는 sr-only의 마지막 문장만 읽힌다.
 * 타이핑 후: 같은 칸에 마지막 문장 하나만 그린다. 예약 칸과 크기가 같아 글자 위치가 바뀌지 않는다.
 */
function HeroTitle({
  finalText,
  displayedText,
  isTypingComplete,
  className,
}: {
  finalText: string
  displayedText: string
  isTypingComplete: boolean
  className?: string
}) {
  return (
    <h1 className={cn('relative grid whitespace-pre-line break-keep text-balance', className)}>
      {isTypingComplete ? (
        <span className="col-start-1 row-start-1">{finalText}</span>
      ) : (
        <>
          <span className="sr-only">{finalText}</span>
          <span aria-hidden="true" className="invisible col-start-1 row-start-1">
            {finalText}
          </span>
          <span aria-hidden="true" className="col-start-1 row-start-1">
            {displayedText}
            <span className="typing-cursor text-primary">|</span>
          </span>
        </>
      )}
    </h1>
  )
}

const focusRing =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background'

/**
 * 히어로(LAND-5, 타이포 중심). 왼쪽 정렬.
 * 한 줄 머리 → 큰 제목(타이핑) → lead 두 문단 → 맺는 문장(closing, LAND-8) → 버튼 두 개 → 근거 세 칸.
 * 제목을 뺀 나머지는 타이핑을 기다리지 않고 화면이 뜰 때 한 번 페이드로 나타난다.
 * ready: 타이핑과 페이드를 시작해도 되는지. 인트로가 덮고 있는 동안은 false로 두어 뒤에서 미리 끝나지 않게 한다(PERF-3).
 */
export function HeroSection({ ready = true }: { ready?: boolean }) {
  const { dict } = useI18n()
  const { hero } = dict
  const { displayedText, isTypingComplete } = useHeroTyping(hero.typingSequence, ready)
  const finalText = hero.typingSequence[hero.typingSequence.length - 1] ?? ''

  return (
    <section className="min-h-screen flex items-center px-4 pt-24 pb-12 snap-start">
      <div className="mx-auto w-full max-w-6xl">
        {/* 한 줄 머리. 한 줄에 들어가면 구직 상태가 오른쪽 끝, 줄이 바뀌면 왼쪽 시작선에 붙는다
            (justify-between은 한 줄에 항목이 하나뿐이면 시작 쪽에 둔다). */}
        <FadeIn show={ready} className="flex flex-wrap items-center justify-between gap-x-4 gap-y-3 border-b border-border pb-5">
          <div className="flex min-w-0 items-center gap-4">
            <div className="relative size-12 md:size-14 shrink-0 overflow-hidden rounded-full bg-secondary">
              <Image
                src={withBasePath(siteConfig.profile.avatar)}
                alt={hero.profileAlt}
                fill
                priority
                sizes="56px"
                className="object-cover"
              />
            </div>
            <p className="text-sm md:text-base font-medium text-muted-foreground">{hero.eyebrow}</p>
          </div>
          <p className="inline-flex items-center gap-2 text-sm font-medium text-foreground">
            <span aria-hidden="true" className="size-2 shrink-0 rounded-full bg-green-500" />
            {hero.profileBadge}
          </p>
        </FadeIn>

        {/* 제목 */}
        <HeroTitle
          finalText={finalText}
          displayedText={displayedText}
          isTypingComplete={isTypingComplete}
          className="mt-8 md:mt-10 text-[1.75rem] min-[390px]:text-3xl md:text-5xl lg:text-[3.5rem] xl:text-6xl font-bold leading-[1.15] tracking-tight text-foreground"
        />

        <FadeIn show={ready}>
          <div className="mt-6 max-w-2xl lg:max-w-3xl space-y-4 text-base md:text-lg leading-7 md:leading-8 text-muted-foreground break-keep">
            {hero.lead.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          {/* 맺는 문장(LAND-8). lead보다 한 단계 크고 굵게, 장식 없이 둔다. */}
          <p className="mt-6 lg:mt-5 max-w-2xl lg:max-w-3xl text-lg md:text-xl font-semibold leading-snug text-foreground break-keep">
            {hero.closing}
          </p>
          {/* 버튼 두 개: 프로젝트 보기(#projects), 연락하기(#contact) */}
          <div className="mt-8 lg:mt-4 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => scrollToSection('#projects')}
              className={cn(
                'inline-flex h-11 items-center rounded-md bg-primary px-6 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90',
                focusRing
              )}
            >
              {hero.viewProjects}
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('#contact')}
              className={cn(
                'inline-flex h-11 items-center rounded-md border border-foreground/45 dark:border-foreground/35 bg-background px-6 text-sm font-semibold text-foreground transition-colors hover:bg-secondary',
                focusRing
              )}
            >
              {hero.contact}
            </button>
          </div>
        </FadeIn>

        {/* 근거 세 칸 */}
        <FadeIn show={ready} className="mt-12 lg:mt-5 border-t border-border">
          <dl className="grid gap-8 pt-6 lg:pt-4 md:grid-cols-3 md:gap-10">
            {hero.proof.map((item) => (
              <div key={item.label} className="flex flex-col">
                <dt className="text-sm font-medium text-primary">{item.label}</dt>
                <dd className="mt-2 text-lg font-semibold leading-snug text-foreground break-keep">
                  {item.value}
                </dd>
                <dd className="mt-1.5 text-sm leading-relaxed text-muted-foreground break-keep">
                  {item.detail}
                </dd>
              </div>
            ))}
          </dl>
        </FadeIn>
      </div>
    </section>
  )
}
