'use client'

import { useRef, useState, type KeyboardEvent } from 'react'
import Image from 'next/image'
import { useInView } from 'framer-motion'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { Dialog, DialogClose, DialogContent, DialogTitle } from '@/components/ui/dialog'
import { useI18n } from '@/hooks/use-i18n'
import { cn, withBasePath } from '@/lib/utils'
import type { Screenshot } from '../projects-data'
import { focusRing } from './shared'

/**
 * 격자의 한 칸. 세로 화면은 한 칸(4:5)에 위쪽부터 채우고, 가로 화면은 두 칸(5:3)을 차지한다.
 * 두 칸 너비의 5:3은 한 칸의 4:5와 높이가 같아서, 둘이 섞여도 한 줄의 위아래가 맞는다.
 * 그린 그림(svg)은 가장자리까지 내용이라 자르지 않고 흰 바탕에 통째로 보여 준다(DIAG-4).
 */
function AttachmentTile({ screenshot, onOpen }: { screenshot: Screenshot; onOpen: () => void }) {
  const { modal } = useI18n().dict.projects
  const isDiagram = screenshot.src.endsWith('.svg')
  // svg 첨부는 모두 가로 그림이라 처음부터 두 칸으로 둔다. 로드 뒤에 뒤 칸들이 밀리지 않는다(DIAG-7).
  const [isWide, setIsWide] = useState(isDiagram)

  return (
    <li className={cn(isWide && 'col-span-2')}>
      <button
        type="button"
        onClick={onOpen}
        aria-label={`${screenshot.description}, ${modal.viewLarger}`}
        className={cn('group block w-full cursor-zoom-in rounded-md text-left', focusRing)}
      >
        <span
          className={cn(
            'relative block overflow-hidden rounded-md border border-border bg-secondary transition-colors group-hover:border-foreground/40',
            isWide ? 'aspect-[5/3]' : 'aspect-[4/5]'
          )}
        >
          <Image
            src={withBasePath(screenshot.src)}
            alt=""
            fill
            loading="lazy"
            sizes="(min-width: 768px) 340px, 100vw"
            onLoad={(event) => setIsWide(event.currentTarget.naturalWidth > event.currentTarget.naturalHeight)}
            className={isDiagram ? 'bg-white object-contain' : 'object-cover object-top'}
          />
        </span>
        <span className="mt-2 block text-[13px] leading-5 text-muted-foreground break-keep">
          {screenshot.description}
        </span>
      </button>
    </li>
  )
}

const viewerButton =
  'inline-flex size-10 shrink-0 items-center justify-center rounded-md text-white transition-colors hover:bg-white/15 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-white'

interface AttachmentViewerProps {
  screenshots: Screenshot[]
  /** 보고 있는 장. null이면 닫혀 있다. */
  index: number | null
  onChange: (index: number | null) => void
  /** 닫힌 뒤 초점을 돌려줄 때 부른다. */
  onClosed: () => void
}

/** 크게 보기. 모달 위에 겹친 창이라 Escape는 이 창만 닫는다. */
function AttachmentViewer({ screenshots, index, onChange, onClosed }: AttachmentViewerProps) {
  const { modal } = useI18n().dict.projects
  const contentRef = useRef<HTMLDivElement>(null)

  // 닫히는 동안에도 그림이 남아 있어야 페이드로 사라진다.
  const [lastIndex, setLastIndex] = useState(0)
  if (index !== null && index !== lastIndex) setLastIndex(index)
  const current = index ?? lastIndex
  const screenshot = screenshots[current]

  const step = (direction: -1 | 1) => {
    if (screenshots[current + direction]) onChange(current + direction)
  }

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return
    // React 이벤트는 바깥 모달까지 올라간다. 막지 않으면 프로젝트까지 함께 넘어간다.
    event.stopPropagation()
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return
    event.preventDefault()
    step(event.key === 'ArrowLeft' ? -1 : 1)
  }

  const renderStepButton = (direction: -1 | 1) => {
    const Icon = direction === -1 ? ChevronLeft : ChevronRight
    const isEnabled = Boolean(screenshots[current + direction])
    return (
      <button
        type="button"
        aria-disabled={!isEnabled}
        aria-label={direction === -1 ? modal.previousScreen : modal.nextScreen}
        onClick={() => step(direction)}
        className={cn(viewerButton, !isEnabled && 'cursor-default text-white/30 hover:bg-transparent')}
      >
        <Icon aria-hidden="true" className="size-5" />
      </button>
    )
  }

  return (
    <Dialog open={index !== null} onOpenChange={(open) => !open && onChange(null)}>
      <DialogContent
        ref={contentRef}
        aria-describedby={undefined}
        showCloseButton={false}
        onKeyDown={handleKeyDown}
        onOpenAutoFocus={(event) => {
          event.preventDefault()
          contentRef.current?.focus({ preventScroll: true })
        }}
        onCloseAutoFocus={(event) => {
          event.preventDefault()
          onClosed()
        }}
        className="inset-0 flex h-dvh w-full max-w-none translate-none flex-col gap-0 rounded-none border-0 bg-black/95 p-0 text-white shadow-none outline-none data-[state=closed]:zoom-out-100 data-[state=open]:zoom-in-100"
      >
        <div className="flex h-12 shrink-0 items-center justify-between px-1 md:px-2">
          {screenshots.length > 1 ? (
            <div className="flex items-center">
              {renderStepButton(-1)}
              <p aria-live="polite" className="min-w-12 text-center text-[13px] text-white/75 tabular-nums">
                {current + 1} / {screenshots.length}
              </p>
              {renderStepButton(1)}
            </div>
          ) : (
            <span />
          )}
          <DialogClose aria-label={modal.close} className={viewerButton}>
            <X aria-hidden="true" className="size-5" />
          </DialogClose>
        </div>

        {/* 그림이든 그 바깥이든 누르면 닫힌다. 그림은 pointer-events-none이라 클릭이 이 영역으로 온다. */}
        <div
          className="relative min-h-0 flex-1"
          onClick={(event) => {
            if (event.target === event.currentTarget) onChange(null)
          }}
        >
          <Image
            key={screenshot.src}
            src={withBasePath(screenshot.src)}
            alt=""
            fill
            sizes="100vw"
            className="pointer-events-none object-contain px-3 md:px-10"
          />
        </div>
        <DialogTitle className="mx-auto max-w-prose shrink-0 px-5 py-4 text-center text-sm leading-6 font-medium text-white/90 break-keep">
          {screenshot.description}
        </DialogTitle>
      </DialogContent>
    </Dialog>
  )
}

/** 구성도 한 장과 크게 보기(DIAG-3). 모달을 열면 바로 보이는 자리라 미루지 않고 받는다. */
export function ArchitectureFigure({ diagram }: { diagram: Screenshot }) {
  const { modal } = useI18n().dict.projects
  const buttonRef = useRef<HTMLButtonElement>(null)
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  return (
    <>
      <button
        ref={buttonRef}
        type="button"
        onClick={() => setOpenIndex(0)}
        aria-label={`${diagram.description}, ${modal.viewLarger}`}
        className={cn('group block w-full cursor-zoom-in rounded-md text-left', focusRing)}
      >
        <span className="relative block aspect-video overflow-hidden rounded-md border border-border bg-white transition-colors group-hover:border-foreground/40">
          <Image
            src={withBasePath(diagram.src)}
            alt=""
            fill
            loading="eager"
            sizes="(min-width: 1280px) 592px, (min-width: 1024px) calc(100vw - 480px), (min-width: 768px) calc(100vw - 144px), calc(100vw - 40px)"
            className="object-contain"
          />
        </span>
        <span className="mt-2 block text-[13px] leading-5 text-muted-foreground break-keep">{diagram.description}</span>
      </button>
      <AttachmentViewer
        screenshots={[diagram]}
        index={openIndex}
        onChange={setOpenIndex}
        onClosed={() => buttonRef.current?.focus()}
      />
    </>
  )
}

/** 스크린샷 격자와 크게 보기. 구역이 화면에 들어오기 전에는 이미지를 받지 않는다(MODAL-3). */
export function Attachments({ screenshots }: { screenshots: Screenshot[] }) {
  const listRef = useRef<HTMLUListElement>(null)
  const isInView = useInView(listRef, { once: true })
  const [openIndex, setOpenIndex] = useState<number | null>(null)
  const lastOpenIndex = useRef(0)

  const handleChange = (index: number | null) => {
    if (index !== null) lastOpenIndex.current = index
    setOpenIndex(index)
  }

  return (
    <>
      <ul
        ref={listRef}
        className={cn(
          // 두 칸짜리 때문에 생기는 빈칸은 뒤의 한 칸짜리로 채운다(grid-flow-dense).
          'grid min-h-60 grid-flow-dense items-start',
          // 한 장뿐이면 글자가 읽히는 크기로 둔다.
          screenshots.length === 1 ? 'max-w-md' : 'grid-cols-2 gap-x-3 gap-y-6 md:grid-cols-3 md:gap-x-4'
        )}
      >
        {isInView &&
          screenshots.map((screenshot, index) => (
            <AttachmentTile key={screenshot.src} screenshot={screenshot} onOpen={() => handleChange(index)} />
          ))}
      </ul>
      <AttachmentViewer
        screenshots={screenshots}
        index={openIndex}
        onChange={handleChange}
        // 마지막으로 본 그림의 칸으로 초점을 돌려준다.
        onClosed={() => listRef.current?.querySelectorAll('button')[lastOpenIndex.current]?.focus()}
      />
    </>
  )
}
