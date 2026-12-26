'use client'

import { useState } from 'react'
import dynamic from 'next/dynamic'
import { SectionHeader } from '@/components/atoms/section-header'
import { SectionWrapper } from '@/components/atoms/section-wrapper'
import { ProjectCards } from './cards'
import { getProjectsData, Project } from './projects-data'
import { useI18n } from '@/hooks/use-i18n'

// 모달을 지연 로딩하여 초기 번들 크기 감소 및 오픈 시점 최적화
const ProjectDetailModal = dynamic(
  () => import('./modal').then((mod) => mod.ProjectModal),
  {
    loading: () => null, // 또는 간단한 스피너
    ssr: false
  }
)

export function ProjectsSection() {
  const { dict, lang } = useI18n()
  const projectsData = getProjectsData(lang)
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)

  return (
    <SectionWrapper id="projects" className="bg-secondary/30">
      <SectionHeader title={dict.projects.title} subtitle={dict.projects.subtitle} />

      <ProjectCards projects={projectsData} onOpen={setSelectedProject} />

      <ProjectDetailModal
        project={selectedProject}
        projects={projectsData}
        onSelect={setSelectedProject}
        isOpen={!!selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </SectionWrapper>
  )
}
