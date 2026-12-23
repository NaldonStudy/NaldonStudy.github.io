'use client'

import { useEffect, useRef, useState, type KeyboardEvent } from 'react'
import { ChevronLeft, ChevronRight, Trophy, X } from 'lucide-react'
import { IssueTypeIcon } from '@/components/atoms/issue-marks'
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog'
import { useI18n } from '@/hooks/use-i18n'
import { cn } from '@/lib/utils'
import { getProjectKey } from '../project-key'
import type { Project } from '../projects-data'
import { DetailsAside, DetailsRest, DetailsSummary } from './details'
import { IssueBody } from './issue-body'
import { ISSUE_WORDS, focusRing } from './shared'

interface ProjectModalProps {
  project: Project | null
  /** 화면에 놓인 순서의 전체 목록. 이슈 번호, 위치 표시, 넘기기에 쓴다. */
  projects: Project[]
  onSelect: (project: Project) => void
  isOpen: boolean
  onClose: () => void
}

const barButton = 'inline-flex size-10 shrink-0 items-center justify-center rounded-md transition-colors'

/**
 * 프로젝트 상세 모달(MODAL-6). History의 보드 컨셉을 잇는 이슈 상세 화면이다.
 * 맨 위 고정 줄에 경로, 이전·다음 넘기기, 닫기가 있고 그 아래만 스크롤된다.
 * md 미만에서는 화면을 꽉 채우고, 그 이상에서는 가운데 뜨는 창이다.
 */
export function ProjectModal({ project: selected, projects, onSelect, isOpen, onClose }: ProjectModalProps) {
  const { dict } = useI18n()
  const { modal } = dict.projects

  // 닫히는 동안에도 내용이 남아 있어야 페이드로 사라진다.
  const [lastProject, setLastProject] = useState(selected)
  if (selected && selected !== lastProject) setLastProject(selected)
  const project = selected ?? lastProject

  const barRef = useRef<HTMLDivElement>(null)
  const scrollRef = useRef<HTMLDivElement>(null)
  const openerRef = useRef<Element | null>(null)
  const hasStepped = useRef(false)

  // 넘기면 본문이 새로 그려져 스크롤은 맨 위로 돌아간다. 초점이 본문에 있었다면 새 본문으로 옮기고,
  // 고정 줄의 버튼에 있었다면 그대로 둔다.
  useEffect(() => {
    if (!hasStepped.current) return
    hasStepped.current = false
    if (!barRef.current?.contains(document.activeElement)) scrollRef.current?.focus({ preventScroll: true })
  }, [project?.id])

  if (!project) return null

  const position = projects.findIndex((item) => item.id === project.id)

  const step = (direction: -1 | 1) => {
    const next = projects[position + direction]
    if (!next) return
    hasStepped.current = true
    onSelect(next)
  }

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return
    // Alt+방향키는 브라우저의 뒤로·앞으로 가기다.
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return
    event.preventDefault()
    step(event.key === 'ArrowLeft' ? -1 : 1)
  }

  const renderStepButton = (direction: -1 | 1) => {
    const Icon = direction === -1 ? ChevronLeft : ChevronRight
    const isEnabled = Boolean(projects[position + direction])
    return (
      // disabled를 쓰면 끝에 닿는 순간 초점이 사라지므로 aria-disabled로 둔다.
      <button
        type="button"
        aria-disabled={!isEnabled}
        aria-label={direction === -1 ? modal.previousProject : modal.nextProject}
        onClick={() => step(direction)}
        className={cn(
          barButton,
          'md:size-8',
          isEnabled ? 'text-foreground hover:bg-secondary' : 'cursor-default text-foreground/25',
          focusRing
        )}
      >
        <Icon aria-hidden="true" className="size-4.5" />
      </button>
    )
  }

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent
        showCloseButton={false}
        onKeyDown={handleKeyDown}
        onOpenAutoFocus={(event) => {
          // 닫기 버튼 대신 본문에 초점을 둔다. 제목부터 읽히고, 방향키로 바로 내려 읽을 수 있다.
          event.preventDefault()
          openerRef.current = document.activeElement
          scrollRef.current?.focus({ preventScroll: true })
        }}
        onCloseAutoFocus={(event) => {
          event.preventDefault()
          if (openerRef.current instanceof HTMLElement) openerRef.current.focus({ preventScroll: true })
        }}
        className={cn(
          'inset-0 m-auto flex h-dvh max-w-none translate-none flex-col gap-0 overflow-hidden rounded-none border-0 bg-card p-0 text-card-foreground shadow-none outline-none',
          'data-[state=open]:zoom-in-100 data-[state=closed]:zoom-out-100',
          '[--issue-height:min(88dvh,56rem)] md:h-(--issue-height) md:max-w-[min(72rem,calc(100%-4rem))] md:rounded-lg md:border md:border-border'
        )}
      >
        <div
          ref={barRef}
          className="flex h-12 shrink-0 items-center border-b border-border pr-1 pl-5 md:pr-2 md:pl-10"
        >
          <p className="flex items-center gap-2 font-mono text-[13px] text-muted-foreground">
            <IssueTypeIcon type="Story" />
            <span className="max-[359px]:hidden">{ISSUE_WORDS.board}</span>
            <span aria-hidden="true" className="text-foreground/30 max-[359px]:hidden">
              /
            </span>
            <span className="font-medium text-foreground">{getProjectKey(projects, project.id)}</span>
          </p>
          <div className="ml-auto flex items-center md:ml-5 md:border-l md:border-border md:pl-3">
            {renderStepButton(-1)}
            <p
              aria-live="polite"
              className="min-w-9 text-center text-[13px] whitespace-nowrap text-muted-foreground tabular-nums"
            >
              {position + 1} / {projects.length}
              <span className="sr-only">, {project.title}</span>
            </p>
            {renderStepButton(1)}
          </div>
          <DialogClose
            aria-label={modal.close}
            className={cn(barButton, 'ml-1 text-muted-foreground hover:text-foreground md:ml-auto', focusRing)}
          >
            <X aria-hidden="true" className="size-5" />
          </DialogClose>
        </div>

        <div
          key={project.id}
          ref={scrollRef}
          tabIndex={-1}
          className="min-h-0 flex-1 overflow-y-auto overscroll-contain outline-none lg:grid lg:grid-cols-[minmax(0,1fr)_21rem]"
        >
          <div className="min-w-0 px-5 pb-10 md:px-10 md:pb-14">
            <header className="pt-7 pb-7 md:pt-10 md:pb-9">
              <div className="flex flex-wrap items-center gap-x-3.5 gap-y-2">
                <DialogTitle className="text-[1.75rem] leading-[1.2] font-bold tracking-tight text-balance whitespace-pre-line text-foreground break-keep md:text-4xl md:leading-[1.15]">
                  {project.title}
                </DialogTitle>
                {project.award && (
                  <span className="inline-flex h-6 items-center gap-1.5 rounded-full bg-primary/10 dark:bg-primary/20 px-2.5 text-[13px] font-semibold text-primary">
                    <Trophy aria-hidden="true" className="size-3.5" />
                    {modal.award}
                  </span>
                )}
              </div>
              <DialogDescription className="mt-3 max-w-prose text-base leading-7 text-pretty break-keep">
                {project.shortDescription}
              </DialogDescription>
            </header>

            <DetailsSummary project={project} className="lg:hidden" />
            <IssueBody project={project} />
            <DetailsRest project={project} className="lg:hidden" />
          </div>

          {/* 스크롤해도 오른쪽에 붙어 있고, 창보다 길면 그 안에서 따로 스크롤된다. */}
          <aside className="hidden border-l border-border lg:block">
            <div className="sticky top-0 max-h-[calc(var(--issue-height)-3rem-2px)] overflow-y-auto px-6 pt-8 pb-10 [scrollbar-color:transparent_transparent] [scrollbar-width:thin] hover:[scrollbar-color:var(--border)_transparent]">
              <DetailsAside project={project} />
            </div>
          </aside>
        </div>
      </DialogContent>
    </Dialog>
  )
}
