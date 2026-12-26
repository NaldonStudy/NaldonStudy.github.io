'use client'

import type { ReactNode } from 'react'
import Image from 'next/image'
import { ExternalLink, Github, Trophy } from 'lucide-react'
import { IssueLabels, IssueStatusBadge } from '@/components/atoms/issue-marks'
import { siteConfig } from '@/config/site'
import { useI18n } from '@/hooks/use-i18n'
import { cn, withBasePath } from '@/lib/utils'
import { formatTeamSize } from '../format-team-size'
import type { Project } from '../projects-data'
import { DetailLabel, ISSUE_WORDS, focusRing } from './shared'

interface DetailsProps {
  project: Project
  className?: string
}

function hasLinks({ links }: Project): boolean {
  return Boolean(links?.github || links?.demo || links?.video)
}

/** 프로젝트 표지. 썸네일이 없으면 그리지 않는다. */
function Cover({ project, sizes, className }: DetailsProps & { sizes: string }) {
  if (!project.thumbnail) return null
  return (
    <div
      className={cn('relative aspect-video overflow-hidden rounded-md border border-border bg-secondary', className)}
    >
      <Image
        src={withBasePath(project.thumbnail)}
        alt=""
        fill
        sizes={sizes}
        className="object-cover"
        style={{ objectPosition: project.thumbnailPosition ?? 'center' }}
      />
    </div>
  )
}

function Assignee({ project }: DetailsProps) {
  const { lang } = useI18n()
  return (
    <div className="flex items-center gap-2.5">
      <Image
        src={withBasePath(siteConfig.profile.avatar)}
        alt=""
        width={32}
        height={32}
        className="size-8 shrink-0 rounded-full object-cover"
      />
      <div className="min-w-0 leading-5">
        <p className="text-sm font-medium text-foreground">{lang === 'ko' ? siteConfig.name : siteConfig.englishName}</p>
        {project.role && <p className="text-[13px] text-muted-foreground">{project.role}</p>}
      </div>
    </div>
  )
}

/** 팀 구성. 본인 줄만 굵게 하고 표시를 붙인다. 구성원 정보가 없으면 전체 인원만 적는다. */
function Team({ project }: DetailsProps) {
  const { dict } = useI18n()
  const forms = dict.projects.teamSize

  if (!project.teamMembers?.length) {
    return <p className="text-sm leading-6 text-foreground">{formatTeamSize(project.teamSize, forms)}</p>
  }

  return (
    <ul className="space-y-1 text-sm leading-6 text-muted-foreground">
      {project.teamMembers.map((member) => (
        <li key={member.role} className="flex items-baseline justify-between gap-4">
          <span className="min-w-0">
            <span className={cn(member.isMe && 'font-semibold text-foreground')}>{member.role}</span>
            {member.isMe && (
              <span className="ml-2 inline-block rounded-sm bg-primary/10 dark:bg-primary/20 px-1.5 text-xs leading-5 font-semibold text-primary">
                {dict.projects.modal.me}
              </span>
            )}
            {member.description && <span className="block text-[13px]">{member.description}</span>}
          </span>
          <span className={cn('shrink-0 tabular-nums', member.isMe && 'text-foreground')}>
            {formatTeamSize(member.count, forms)}
          </span>
        </li>
      ))}
    </ul>
  )
}

function LinkButtons({ project }: DetailsProps) {
  const { modal } = useI18n().dict.projects
  const links = [
    { label: 'GitHub', href: project.links?.github, Icon: Github },
    { label: modal.demo, href: project.links?.demo, Icon: ExternalLink },
    { label: modal.video, href: project.links?.video, Icon: ExternalLink },
  ]

  return (
    <ul className="flex flex-wrap gap-2">
      {links.map(
        ({ label, href, Icon }) =>
          href && (
            <li key={label}>
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  'inline-flex h-10 items-center gap-2 rounded-md border border-foreground/25 px-4 text-sm font-semibold text-foreground transition-colors hover:border-foreground/50 hover:bg-secondary',
                  focusRing
                )}
              >
                <Icon aria-hidden="true" className="size-4" />
                {label}
              </a>
            </li>
          )
      )}
    </ul>
  )
}

/** 짧은 값은 이름 옆에, 긴 값(isStacked)은 이름 아래에 둔다. */
function DetailRow({ label, isStacked, children }: { label: string; isStacked?: boolean; children: ReactNode }) {
  return (
    <div
      className={cn(
        'border-t border-border',
        isStacked ? 'space-y-2 py-4' : 'grid grid-cols-[5rem_minmax(0,1fr)] items-center gap-x-3 py-3'
      )}
    >
      <DetailLabel>{label}</DetailLabel>
      <dd className="min-w-0 text-sm leading-6 text-foreground break-keep">{children}</dd>
    </div>
  )
}

/** 팀, 라벨, 링크. 넓은 화면에서는 오른쪽 열의 아래쪽, 좁은 화면에서는 본문 뒤에 온다. */
function LongRows({ project }: DetailsProps) {
  return (
    <>
      <DetailRow label={ISSUE_WORDS.team} isStacked>
        <Team project={project} />
      </DetailRow>
      <DetailRow label={ISSUE_WORDS.labels} isStacked>
        <IssueLabels labels={project.techStack} />
      </DetailRow>
      {hasLinks(project) && (
        <DetailRow label={ISSUE_WORDS.links} isStacked>
          <LinkButtons project={project} />
        </DetailRow>
      )}
    </>
  )
}

/** lg 이상의 오른쪽 열. 표지와 정보 목록 전체. */
export function DetailsAside({ project }: DetailsProps) {
  return (
    <>
      <h3 className="text-base font-bold text-foreground">{ISSUE_WORDS.details}</h3>
      <Cover project={project} sizes="290px" className="mt-4" />
      <dl className="mt-4">
        {project.award && (
          <div className="mb-4 flex gap-3 rounded-md bg-primary/10 dark:bg-primary/20 px-3.5 py-3">
            <Trophy aria-hidden="true" className="mt-0.5 size-4.5 shrink-0 text-primary" />
            <div className="min-w-0">
              <dt className="text-[13px] leading-5 font-semibold text-primary">{ISSUE_WORDS.award}</dt>
              <dd className="mt-0.5 text-sm leading-6 font-semibold text-foreground break-keep">{project.award}</dd>
            </div>
          </div>
        )}
        <DetailRow label={ISSUE_WORDS.status}>
          <IssueStatusBadge status="Done" className="align-middle" />
        </DetailRow>
        <DetailRow label={ISSUE_WORDS.assignee}>
          <Assignee project={project} />
        </DetailRow>
        <DetailRow label={ISSUE_WORDS.period}>
          <span className="tabular-nums">{project.period}</span>
        </DetailRow>
        <LongRows project={project} />
      </dl>
    </>
  )
}

/** lg 미만에서 제목 아래에 오는 표지와 핵심 요약. md에서는 표지와 요약이 나란히 놓인다. */
export function DetailsSummary({ project, className }: DetailsProps) {
  const cell = 'min-w-0 bg-card px-3.5 py-2.5'

  return (
    <div className={cn('grid gap-4 pb-8 md:grid-cols-[4fr_5fr] md:gap-5 md:pb-10', className)}>
      {/* md에서는 표지가 옆 요약의 높이를 따라가 아래쪽이 맞는다. */}
      <Cover project={project} sizes="(min-width: 768px) 320px, 100vw" className="md:aspect-auto" />
      {/* 칸 사이의 1px 틈으로 바탕(선 색)이 비쳐 보이게 한다. */}
      <dl className="grid grid-cols-[2fr_3fr] gap-px overflow-hidden rounded-md border border-border bg-border text-sm leading-6 text-foreground break-keep">
        <div className={cell}>
          <DetailLabel>{ISSUE_WORDS.status}</DetailLabel>
          <dd>
            <IssueStatusBadge status="Done" className="align-middle" />
          </dd>
        </div>
        <div className={cell}>
          <DetailLabel>{ISSUE_WORDS.period}</DetailLabel>
          <dd className="tabular-nums">{project.period}</dd>
        </div>
        {project.role && (
          <div className={cn(cell, !project.award && 'col-span-2')}>
            <DetailLabel>{ISSUE_WORDS.role}</DetailLabel>
            <dd>{project.role}</dd>
          </div>
        )}
        {project.award && (
          <div
            className={cn(
              'min-w-0 bg-[color-mix(in_oklab,var(--primary)_10%,var(--card))] dark:bg-[color-mix(in_oklab,var(--primary)_20%,var(--card))] px-3.5 py-2.5',
              !project.role && 'col-span-2'
            )}
          >
            <dt className="flex items-center gap-1.5 text-[13px] leading-6 font-semibold text-primary">
              <Trophy aria-hidden="true" className="size-3.5" />
              {ISSUE_WORDS.award}
            </dt>
            <dd className="font-semibold">{project.award}</dd>
          </div>
        )}
      </dl>
    </div>
  )
}

/** lg 미만에서 본문 뒤에 오는 나머지 정보. */
export function DetailsRest({ project, className }: DetailsProps) {
  return (
    <section className={cn('border-t border-border pt-8', className)}>
      <h3 className="text-lg font-bold text-foreground">{ISSUE_WORDS.details}</h3>
      <dl className="mt-4">
        <DetailRow label={ISSUE_WORDS.assignee}>
          <Assignee project={project} />
        </DetailRow>
        <LongRows project={project} />
      </dl>
    </section>
  )
}
