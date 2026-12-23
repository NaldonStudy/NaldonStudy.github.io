'use client'

import type { ReactNode } from 'react'
import Image from 'next/image'
import { ExternalLink, Github, Trophy, User } from 'lucide-react'
import { IssueStatusBadge, IssueTypeIcon } from '@/components/atoms/issue-marks'
import { useI18n } from '@/hooks/use-i18n'
import { cn, withBasePath } from '@/lib/utils'
import { formatTeamSize } from '../format-team-size'
import type { Project } from '../projects-data'

/** 이슈 번호(PRJ-n)를 전체 목록의 순서로 계산하므로 목록 전체를 받는다. */
export interface ProjectCardsProps {
  /** 화면에 놓이는 순서의 전체 목록. */
  projects: Project[]
  onOpen: (project: Project) => void
}

/**
 * 카드의 바깥. 제목 버튼의 ::after가 이 상자를 덮어 카드 전체가 눌린다.
 * 버튼에 키보드 초점이 오면 카드 전체에 테두리를 그린다.
 */
export function CardShell({
  project,
  className,
  children,
}: {
  project: Project
  className?: string
  children: ReactNode
}) {
  return (
    <article
      aria-labelledby={`${project.id}-title`}
      aria-describedby={`${project.id}-summary`}
      className={cn(
        'group relative outline-none has-[[data-card-open]:focus-visible]:ring-2 has-[[data-card-open]:focus-visible]:ring-ring has-[[data-card-open]:focus-visible]:ring-offset-2 has-[[data-card-open]:focus-visible]:ring-offset-background',
        className
      )}
    >
      {children}
    </article>
  )
}

/** 모달을 여는 제목. 스크린리더에는 "제목, 한 줄 설명"으로 읽힌다. */
export function CardTitle({
  project,
  onOpen,
  className,
}: {
  project: Project
  onOpen: (project: Project) => void
  className?: string
}) {
  return (
    <h3 className={cn('font-bold leading-snug tracking-tight text-foreground', className)}>
      <button
        type="button"
        data-card-open=""
        id={`${project.id}-title`}
        aria-describedby={`${project.id}-summary`}
        aria-haspopup="dialog"
        onClick={() => onOpen(project)}
        className="cursor-pointer whitespace-pre-line break-keep text-left text-pretty outline-none transition-colors duration-150 after:absolute after:inset-0 group-hover:text-primary"
      >
        {project.title}
      </button>
    </h3>
  )
}

export function CardSummary({ project, className }: { project: Project; className?: string }) {
  return (
    <p id={`${project.id}-summary`} className={cn('text-sm leading-6 text-muted-foreground break-keep', className)}>
      {project.shortDescription}
    </p>
  )
}

/** 썸네일. 이름은 제목이 전하므로 장식 이미지로 둔다. 안쪽의 가는 선이 밝은 그림과 어두운 그림의 가장자리를 맞춘다. */
export function Thumbnail({ project, sizes, className }: { project: Project; sizes: string; className?: string }) {
  return (
    <div className={cn('relative overflow-hidden bg-secondary', className)}>
      {project.thumbnail && (
        <Image
          src={withBasePath(project.thumbnail)}
          alt=""
          fill
          loading="lazy"
          sizes={sizes}
          className="object-cover"
          style={{ objectPosition: project.thumbnailPosition ?? 'center' }}
        />
      )}
    </div>
  )
}

/** 종류 아이콘과 이슈 번호, 상태. History 카드, 상세 모달과 같은 표시다. */
export function IssueLine({ issueKey, className }: { issueKey: string; className?: string }) {
  return (
    <div className={cn('flex items-center gap-2', className)}>
      <IssueTypeIcon type="Story" />
      <span className="font-mono text-xs text-muted-foreground">{issueKey}</span>
      <IssueStatusBadge status="Done" className="ml-auto" />
    </div>
  )
}

/** 강조(CARD-3). 수상은 옅은 primary 바탕, 1인 개발은 바탕 없는 테두리로 한 단계 낮춘다. 둘 다 아니면 그리지 않는다. */
export function Highlights({ project, className }: { project: Project; className?: string }) {
  const { dict } = useI18n()
  const isSolo = project.teamSize === 1
  if (!project.award && !isSolo) return null

  return (
    <div className={cn('flex flex-wrap gap-2 text-[13px] font-semibold leading-5 text-foreground', className)}>
      {project.award && (
        <p className="flex gap-2 rounded-md border border-transparent bg-primary/10 dark:bg-primary/20 px-2.5 py-1 text-balance break-keep">
          <Trophy aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-primary" />
          {project.award}
        </p>
      )}
      {isSolo && (
        <p className="flex gap-2 rounded-md border border-foreground/20 px-2.5 py-1">
          <User aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-primary" />
          {dict.projects.cards.solo}
        </p>
      )}
    </div>
  )
}

/** 카드에서는 괄호 속 부연과 버전을 뺀 이름만 쓴다(칩이 한 줄에 들어간다). 전체 표기는 모달의 Labels에 있다. */
function shortTechName(tech: string): string {
  return tech.replace(/\s*\(.*\)$/, '').replace(/\s+\d[\d.]*$/, '')
}

/** 기술 스택 칩. 모달의 Labels와 같은 모양을 한 단계 작게 쓴다. 남은 개수는 마지막 칩에 붙여 혼자 다음 줄로 떨어지지 않게 한다. */
export function TechChips({ project, max, className }: { project: Project; max: number; className?: string }) {
  const shown = project.techStack.slice(0, max)
  const rest = project.techStack.length - shown.length

  return (
    <ul className={cn('flex flex-wrap gap-1.5 text-xs leading-5', className)}>
      {shown.map((tech, index) => (
        <li key={tech} className="flex items-center gap-1.5">
          <span className="rounded-sm border border-foreground/15 px-1.5 text-foreground/85">{shortTechName(tech)}</span>
          {rest > 0 && index === shown.length - 1 && <span className="text-muted-foreground">+{rest}</span>}
        </li>
      ))}
    </ul>
  )
}

/** 기간과 팀 인원. 혼자 한 프로젝트의 인원은 강조(Highlights)가 대신한다. */
export function PeriodAndTeam({ project, className }: { project: Project; className?: string }) {
  const { dict } = useI18n()
  return (
    <p className={cn('flex flex-wrap gap-x-3 text-xs leading-5 text-muted-foreground tabular-nums', className)}>
      <span className="whitespace-nowrap">{project.period}</span>
      {project.teamSize > 1 && (
        <span className="whitespace-nowrap">{formatTeamSize(project.teamSize, dict.projects.teamSize)}</span>
      )}
    </p>
  )
}

/** GitHub와 데모 링크. 카드를 덮은 버튼보다 위에 있어 따로 눌린다. 링크가 없으면 그리지 않는다. */
export function CardLinks({ project, className }: { project: Project; className?: string }) {
  const { dict } = useI18n()
  const { cards } = dict.projects
  const links = [
    { href: project.links?.github, label: cards.github, Icon: Github },
    { href: project.links?.demo, label: cards.demo, Icon: ExternalLink },
  ]
  if (!links.some(({ href }) => href)) return null

  return (
    <div className={cn('relative z-10 flex shrink-0 gap-1', className)}>
      {links.map(
        ({ href, label, Icon }) =>
          href && (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              className="inline-flex size-8 items-center justify-center rounded-md text-muted-foreground transition-colors duration-150 hover:bg-secondary hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <Icon aria-hidden="true" className="size-4" />
            </a>
          )
      )}
    </div>
  )
}
