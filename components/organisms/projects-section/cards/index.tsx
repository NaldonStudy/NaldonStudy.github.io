'use client'

import { motion } from 'framer-motion'
import type { ProjectCardsProps } from './card-parts'
import { RowCards } from './card-row'

/** 프로젝트 카드의 진입점. 이슈 목록(CARD-6)을 줄마다 따로 움직이지 않고 묶음 전체로 한 번 짧게 나타나게 한다(CARD-4). */
export function ProjectCards({ projects, onOpen }: ProjectCardsProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.3, ease: 'easeOut' }}
    >
      <RowCards projects={projects} onOpen={onOpen} />
    </motion.div>
  )
}
