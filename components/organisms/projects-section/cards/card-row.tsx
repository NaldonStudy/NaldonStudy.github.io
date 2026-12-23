'use client'

import { getProjectKey } from '../project-key'
import {
  CardLinks,
  CardShell,
  CardSummary,
  CardTitle,
  Highlights,
  IssueLine,
  PeriodAndTeam,
  TechChips,
  Thumbnail,
  type ProjectCardsProps,
} from './card-parts'

/** 이슈 목록(CARD-5b, CARD-6).한 줄에 한 프로젝트, 줄 사이는 가는 선 하나다. */
export function RowCards({ projects, onOpen }: ProjectCardsProps) {
  return (
    <div className="divide-y divide-border border-y border-border">
      {projects.map((project) => (
        <CardShell
          key={project.id}
          project={project}
          className="grid gap-x-6 gap-y-5 py-7 transition-colors duration-150 hover:bg-card md:grid-cols-[11rem_minmax(0,1fr)_11rem] md:px-4 md:py-6 lg:grid-cols-[13rem_minmax(0,1fr)_16rem] lg:gap-x-8"
        >
          <Thumbnail
            project={project}
            sizes="(min-width: 768px) 208px, 100vw"
            className="aspect-video self-start rounded-lg border border-border"
          />
          <div className="min-w-0">
            <IssueLine issueKey={getProjectKey(projects, project.id)} className="[&>:last-child]:ml-1" />
            <CardTitle project={project} onOpen={onOpen} className="mt-2 text-xl" />
            <CardSummary project={project} className="mt-1.5 max-w-prose" />
            <TechChips project={project} max={5} className="mt-4" />
          </div>
          {/* 좁은 화면에서는 강조가 맨 아래로 밀리지 않게 역할보다 먼저 둔다. */}
          <div className="flex min-w-0 flex-col gap-3">
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <p className="text-sm font-medium leading-5 text-foreground">{project.role}</p>
                <PeriodAndTeam project={project} className="mt-1" />
              </div>
              <CardLinks project={project} className="-mt-1.5 -mr-2" />
            </div>
            <Highlights project={project} className="max-md:order-first" />
          </div>
        </CardShell>
      ))}
    </div>
  )
}
