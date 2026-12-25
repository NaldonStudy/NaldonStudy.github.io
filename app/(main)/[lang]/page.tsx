'use client'

import { useCallback, useEffect, useState } from 'react'
import { Navigation } from '@/components/organisms/navigation'
import { HeroSection } from '@/components/organisms/hero-section'
import { AboutSection } from '@/components/organisms/about-section'
import { HistoryKanbanSection } from '@/components/organisms/history-kanban'
import { AiNotesSection } from '@/components/organisms/ai-notes-section'
import { SkillsSection } from '@/components/organisms/skills-section'
import { ProjectsSection } from '@/components/organisms/projects-section'
import { GallerySection } from '@/components/organisms/gallery-section'
import { ContactSection } from '@/components/organisms/contact-section'
import { Footer } from '@/components/organisms/footer'
import { IdeLoadingScreen } from '@/components/organisms/ide-loading-screen'

/** playing: 인트로 재생 중, revealing: 인트로가 걷히는 중(페이드아웃), done: 인트로가 내려감. */
type IntroPhase = 'playing' | 'revealing' | 'done'

/** 인트로가 덮고 있는 동안 뒤의 본문이 스크롤되지 않게 한다. 스크롤바 자리는 남겨 걷힐 때 화면이 옆으로 밀리지 않는다. */
const SCROLL_LOCK_CSS = 'html{overflow:hidden;scrollbar-gutter:stable}'

/**
 * 본문을 처음부터 그리고(정적 HTML에도 들어간다), 인트로는 그 위를 덮는다(PERF-3).
 * 인트로가 떠 있는 동안 본문은 inert이고 스크롤되지 않는다.
 * 랜딩의 타이핑과 페이드는 인트로가 걷히기 시작할 때(또는 건너뛰기를 누를 때) 시작한다.
 */
export default function Home() {
  const [phase, setPhase] = useState<IntroPhase>('playing')
  const handleRevealStart = useCallback(() => {
    setPhase((prev) => (prev === 'playing' ? 'revealing' : prev))
  }, [])
  const handleComplete = useCallback(() => setPhase('done'), [])
  const isIntroVisible = phase !== 'done'
  const isIntroPlaying = phase === 'playing'

  // 시작 위치(PERF-6). 해시가 없으면 맨 위, 있으면 그 섹션이다. 브라우저의 위치 복원은 끈다.
  // 인트로가 화면을 덮고 있는 처음에 옮기고, 그 사이 높이가 달라졌을 수 있어 걷히기 시작할 때 한 번 더 맞춘다.
  useEffect(() => {
    window.history.scrollRestoration = 'manual'
    const target = document.getElementById(window.location.hash.slice(1))
    if (target) target.scrollIntoView({ behavior: 'instant' })
    else window.scrollTo({ top: 0, behavior: 'instant' })
  }, [isIntroPlaying])

  return (
    <>
      {isIntroVisible && <style>{SCROLL_LOCK_CSS}</style>}
      <main className="min-h-screen overflow-x-hidden scroll-smooth" inert={isIntroVisible}>
        <Navigation />
        <HeroSection ready={phase !== 'playing'} />
        <AboutSection />
        <HistoryKanbanSection />
        <AiNotesSection />
        <SkillsSection />
        <ProjectsSection />
        <GallerySection />
        <ContactSection />
        <Footer />
      </main>
      {isIntroVisible && (
        <IdeLoadingScreen onRevealStart={handleRevealStart} onComplete={handleComplete} />
      )}
    </>
  )
}
