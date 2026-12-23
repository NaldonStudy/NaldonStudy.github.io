import type { Project } from './projects-data'

/** 이슈 번호. 목록에 놓인 순서대로 PRJ-1, PRJ-2, … 카드와 상세 모달이 함께 쓴다(CARD-1). */
export function getProjectKey(projects: Pick<Project, 'id'>[], id: string): string {
  return `PRJ-${projects.findIndex((project) => project.id === id) + 1}`
}
