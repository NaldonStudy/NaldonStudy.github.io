'use client'

import { motion } from 'framer-motion'
import { SectionHeader } from '@/components/atoms/section-header'
import { SectionWrapper } from '@/components/atoms/section-wrapper'
import { useI18n } from '@/hooks/use-i18n'

/**
 * AI와 일하는 방식(AI-5). 머리말 문단 아래에 메모를 놓는다.
 * 가는 선은 메모마다 위에 긋는다. 메모 개수가 바뀌어 줄이 나뉘어도 모양이 같다.
 */
export function AiNotesSection() {
  const { dict } = useI18n()
  const { title, subtitle, lead, notes } = dict.ai

  return (
    <SectionWrapper id="ai" className="bg-secondary/30">
      <SectionHeader title={title} subtitle={subtitle} />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="mx-auto max-w-prose space-y-5 break-keep"
      >
        {lead.map((paragraph, index) => (
          <p key={index} className="text-base md:text-lg text-foreground/90 leading-relaxed">
            {paragraph}
          </p>
        ))}
      </motion.div>

      <ol className="mt-16 grid gap-10 md:grid-cols-3 md:gap-x-8 md:gap-y-12">
        {notes.map((note, noteIndex) => {
          const number = String(noteIndex + 1).padStart(2, '0')
          return (
            <motion.li
              key={`${number}-${note.title}`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: (noteIndex % 3) * 0.1 }}
              className="min-w-0 border-t border-border pt-6 break-keep"
            >
              <span aria-hidden="true" className="font-mono text-sm text-primary">{number}</span>
              <h3 className="mt-2 text-lg md:text-xl font-semibold text-foreground">{note.title}</h3>
              <div className="mt-4 space-y-4 max-w-prose">
                {note.body.map((paragraph, paragraphIndex) => (
                  <p key={paragraphIndex} className="text-base text-muted-foreground leading-relaxed">
                    {paragraph}
                  </p>
                ))}
              </div>
            </motion.li>
          )
        })}
      </ol>
    </SectionWrapper>
  )
}
