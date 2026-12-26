'use client'

import type { ReactNode } from 'react'
import { useI18n } from '@/hooks/use-i18n'
import { cn } from '@/lib/utils'
import type { Project } from '../projects-data'
import { ArchitectureFigure, Attachments } from './attachments'
import { ISSUE_WORDS } from './shared'

/** 본문의 한 구역. xl 이상에서는 구역 이름이 왼쪽 여백에 서고, 글은 읽기 좋은 폭의 한 줄로 선다. */
function IssueSection({ title, className, children }: { title: string; className?: string; children: ReactNode }) {
  return (
    <section
      className={cn(
        'grid gap-x-6 gap-y-3.5 border-t border-border py-8 md:py-10 xl:grid-cols-[7.5rem_minmax(0,1fr)]',
        className
      )}
    >
      <h3 className="text-lg leading-7 font-bold text-foreground xl:text-base xl:leading-7">{title}</h3>
      <div className="min-w-0">{children}</div>
    </section>
  )
}

function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="max-w-prose list-disc space-y-2.5 pl-4.5 text-[15px] leading-7 text-muted-foreground marker:text-foreground/35 text-pretty break-keep">
      {items.map((item) => (
        <li key={item} className="pl-1">
          {item}
        </li>
      ))}
    </ul>
  )
}

/** 문제 해결 한 건. 문제는 차분하게, 해결은 이어지는 답글로 들여 쓰고 색 선과 라벨로 도드라지게 한다. */
function CaseThread({ index, challenge }: { index: number; challenge: Project['details']['challenges'][number] }) {
  const { modal } = useI18n().dict.projects

  return (
    <li className="max-w-prose border-t border-border pt-7 first:border-t-0 first:pt-0">
      <p className="flex items-baseline gap-2 text-sm leading-7 font-semibold text-muted-foreground">
        <span className="text-foreground tabular-nums">{String(index + 1).padStart(2, '0')}</span>
        {modal.problem}
      </p>
      <p className="mt-0.5 text-[15px] leading-7 text-muted-foreground text-pretty break-keep">{challenge.problem}</p>
      <div className="mt-4 ml-1 border-l-2 border-primary pl-4 md:ml-6 md:pl-5">
        <p className="text-sm leading-6 font-bold text-primary">{modal.solution}</p>
        <p className="mt-1 text-base leading-7 font-medium text-foreground text-pretty break-keep">{challenge.solution}</p>
      </div>
    </li>
  )
}

/**
 * 이슈 본문. 문서 순서는 좁은 화면 기준(Description → Architecture → Activity → Features → Goals)이고,
 * Architecture는 어느 폭에서나 Description 바로 다음이다(DIAG-3).
 * lg 이상에서는 Goals와 Features가 Activity보다 앞에 온다. 옮겨지는 구역에는 초점 받는 요소가 없다.
 * Follow-up은 어느 폭에서나 Retrospective 다음, Attachments 앞이다.
 */
export function IssueBody({ project }: { project: Project }) {
  const { problem, followUp } = useI18n().dict.projects
  const { details } = project
  const { improvements, lessonsLearned } = details.retrospective

  return (
    <div className="flex flex-col">
      <IssueSection title={ISSUE_WORDS.description}>
        <p className="max-w-prose text-base leading-7 text-foreground/90 text-pretty break-keep md:leading-[1.8]">
          {details.fullDescription}
        </p>
      </IssueSection>

      {details.architecture && (
        <IssueSection title={ISSUE_WORDS.architecture}>
          <ArchitectureFigure diagram={details.architecture} />
        </IssueSection>
      )}

      {details.challenges.length > 0 && (
        <IssueSection title={ISSUE_WORDS.activity} className="lg:order-3">
          <ol className="space-y-7">
            {details.challenges.map((challenge, index) => (
              <CaseThread key={challenge.problem} index={index} challenge={challenge} />
            ))}
          </ol>
        </IssueSection>
      )}

      <IssueSection title={ISSUE_WORDS.features} className="lg:order-2">
        <BulletList items={details.features} />
      </IssueSection>

      <IssueSection title={ISSUE_WORDS.goals} className="lg:order-1">
        <BulletList items={details.goals} />
      </IssueSection>

      <IssueSection title={ISSUE_WORDS.retrospective} className="lg:order-4">
        <div className="space-y-7">
          {[
            { title: problem.improvements, items: improvements },
            { title: problem.lessons, items: lessonsLearned },
          ].map(({ title, items }) => (
            <div key={title}>
              <h4 className="mb-2.5 text-[15px] leading-7 font-semibold text-foreground">{title}</h4>
              <BulletList items={items} />
            </div>
          ))}
        </div>
      </IssueSection>

      {details.followUp && details.followUp.cases.length > 0 && (
        <IssueSection title={ISSUE_WORDS.followUp} className="lg:order-5">
          <p className="max-w-prose text-[15px] leading-7 text-muted-foreground text-pretty break-keep">{followUp.note}</p>
          <ol className="mt-7 space-y-7">
            {details.followUp.cases.map((item, index) => (
              <CaseThread key={item.problem} index={index} challenge={item} />
            ))}
          </ol>
        </IssueSection>
      )}

      {details.screenshots && details.screenshots.length > 0 && (
        <IssueSection title={ISSUE_WORDS.attachments} className="lg:order-6">
          <Attachments screenshots={details.screenshots} />
        </IssueSection>
      )}
    </div>
  )
}
