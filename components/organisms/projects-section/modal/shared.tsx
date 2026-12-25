import type { ReactNode } from 'react'

export const focusRing =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-card'

/** 이슈 트래커 낱말. History의 Epic, ISSUES처럼 두 언어 모두 영어로 둔다(MODAL-5e). */
export const ISSUE_WORDS = {
  board: 'Projects',
  description: 'Description',
  architecture: 'Architecture',
  goals: 'Goals',
  features: 'Features',
  activity: 'Activity',
  retrospective: 'Retrospective',
  followUp: 'Follow-up',
  attachments: 'Attachments',
  details: 'Details',
  status: 'Status',
  assignee: 'Assignee',
  role: 'Role',
  period: 'Period',
  team: 'Team',
  award: 'Award',
  labels: 'Labels',
  links: 'Links',
} as const

/** 보조 글자 단계(13px). 정보 목록의 이름에 쓴다. */
export function DetailLabel({ children }: { children: ReactNode }) {
  return <dt className="text-[13px] leading-6 text-muted-foreground">{children}</dt>
}
