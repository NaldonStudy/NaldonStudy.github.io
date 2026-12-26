'use client'

import { useEffect, useState } from 'react'

interface HeroTyping {
  displayedText: string
  isTypingComplete: boolean
}

/** 타이핑 시작 전 지연(LAND-3: 0.2초 이하). */
const START_DELAY = 150
/** 첫 문장을 다 친 뒤, 고쳐 쓰기 시작 전 멈춤. */
const REWRITE_PAUSE = 350
/** 고쳐 쓰는 중간 단계(같ㅇ, 같, 가 …) 하나가 보이는 시간. */
const REWRITE_STEP = 110
/** 마지막 중간 단계에서 이어 치기 전 멈춤. */
const RESUME_PAUSE = 250
/** 시작부터 마지막 글자가 찍힐 때까지의 목표 시간(LAND-3: 2.5초 이내). */
const TOTAL_BUDGET = 2400
/** 글자 간격의 범위. 문장이 짧으면 최대값, 길면 예산에 맞춰 줄어든다. */
const MAX_CHAR_DELAY = 45
const MIN_CHAR_DELAY = 20

interface Frame {
  text: string
  /** 이 프레임 뒤에 기다리는 시간. 'char'면 글자 간격을 쓴다. */
  wait: 'char' | number
}

/**
 * typingSequence를 화면에 찍을 프레임 목록으로 바꾼다.
 * - 0단계는 한 글자씩 친다.
 * - 1 ~ (마지막-1)단계는 문장을 한 번에 갈아 끼운다(고쳐 쓰는 연출).
 * - 마지막 단계는 앞 단계 글자에 이어서 한 글자씩 친다.
 *   앞 단계가 마지막 문장의 앞부분이 아니면 한 글자씩 지운 뒤 다시 친다.
 */
function buildFrames(sequence: string[]): Frame[] {
  const frames: Frame[] = []
  const lastStep = sequence.length - 1
  let current = ''

  sequence.forEach((target, step) => {
    if (step > 0 && frames.length > 0) {
      // 앞 단계를 다 보여 준 뒤의 멈춤
      frames[frames.length - 1].wait =
        step === 1 ? REWRITE_PAUSE : step < lastStep ? REWRITE_STEP : RESUME_PAUSE
    }
    if (step > 0 && step < lastStep) {
      if (current !== target) {
        current = target
        frames.push({ text: current, wait: 'char' })
      }
      return
    }
    while (current !== target) {
      current = target.startsWith(current)
        ? target.slice(0, current.length + 1)
        : current.slice(0, -1)
      frames.push({ text: current, wait: 'char' })
    }
  })

  return frames
}

/** 마지막 프레임까지의 총 시간이 예산 안에 들도록 글자 간격을 정한다. */
function charDelayFor(frames: Frame[]): number {
  const waits = frames.slice(0, -1)
  const fixed = START_DELAY + waits.reduce((sum, f) => sum + (f.wait === 'char' ? 0 : f.wait), 0)
  const charCount = waits.filter((f) => f.wait === 'char').length
  if (charCount === 0) return MAX_CHAR_DELAY
  const fit = Math.floor((TOTAL_BUDGET - fixed) / charCount)
  return Math.max(MIN_CHAR_DELAY, Math.min(MAX_CHAR_DELAY, fit))
}

/**
 * 히어로 제목의 타이핑 연출.
 * prefers-reduced-motion이면 타이핑 없이 마지막 문장을 바로 보여 준다.
 * enabled가 false인 동안은 시작하지 않고 기다린다(인트로가 걷히기 전, PERF-3).
 */
export function useHeroTyping(sequence: string[], enabled = true): HeroTyping {
  const [displayedText, setDisplayedText] = useState('')
  const [isTypingComplete, setIsTypingComplete] = useState(false)

  useEffect(() => {
    if (!enabled) return
    const finalText = sequence[sequence.length - 1] ?? ''
    let timeoutId: ReturnType<typeof setTimeout>

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const frames = buildFrames(sequence)

    if (prefersReducedMotion || frames.length === 0) {
      timeoutId = setTimeout(() => {
        setDisplayedText(finalText)
        setIsTypingComplete(true)
      }, 0)
      return () => clearTimeout(timeoutId)
    }

    const charDelay = charDelayFor(frames)
    let index = 0

    const tick = () => {
      const frame = frames[index]
      setDisplayedText(frame.text)
      if (index === frames.length - 1) {
        setIsTypingComplete(true)
        return
      }
      index++
      timeoutId = setTimeout(tick, frame.wait === 'char' ? charDelay : frame.wait)
    }

    timeoutId = setTimeout(tick, START_DELAY)
    return () => clearTimeout(timeoutId)
  }, [sequence, enabled])

  return { displayedText, isTypingComplete }
}
