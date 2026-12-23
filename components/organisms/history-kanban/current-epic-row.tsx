'use client'

import { memo } from 'react'
import { motion } from 'framer-motion'
import { ListChecks } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent } from '@/components/ui/card'
import { HistoryColumn, HistoryCard as HistoryCardType } from './history-data'
import { HistoryCard } from './history-card'

interface CurrentEpicRowProps {
  column: HistoryColumn
  responsibilitiesLabel: string
  onSelect: (card: HistoryCardType) => void
}

// 진행 중인 epic을 3열 그리드 위에 전체 폭 한 줄로 보여 준다.
// 왼쪽: epic 머리말과 카드, 오른쪽: 카드의 details 목록
export const CurrentEpicRow = memo(({ column, responsibilitiesLabel, onSelect }: CurrentEpicRowProps) => {
  const details = column.cards.flatMap((card) =>
    (card.details ?? []).map((text, i) => ({ key: `${card.id}-${i}`, text })),
  )

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{ duration: 0.5 }}
      className="mb-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 bg-secondary/20 rounded-xl p-6 border border-border/50"
    >
      <div className="flex flex-col gap-4 min-w-0">
        <div className="px-2 py-1">
          <div className="flex items-center justify-between gap-3 mb-2">
            <div className="flex flex-col min-w-0">
              <span className="text-[10px] font-bold text-primary uppercase tracking-wider">Epic</span>
              <h3 className="font-bold text-foreground text-xl leading-tight break-keep">{column.epic}</h3>
            </div>
            <Badge variant="outline" className="text-[10px] font-mono h-5 shrink-0">
              {column.cards.length} ISSUES
            </Badge>
          </div>
          <p className="text-[10px] text-muted-foreground font-mono">{column.period}</p>
        </div>

        <div className="flex flex-col gap-4">
          {column.cards.map((card) => (
            <HistoryCard key={card.id} card={card} onClick={() => onSelect(card)} />
          ))}
        </div>
      </div>

      {details.length > 0 && (
        <Card className="lg:col-span-2 min-w-0 md:self-center py-0 border-border bg-card shadow-md dark:shadow-black/50">
          <CardContent className="p-5 md:p-6">
            <div className="flex items-center gap-2 text-xs font-bold text-foreground/70 uppercase tracking-wider mb-4">
              <ListChecks className="w-4 h-4 text-primary" />
              {responsibilitiesLabel}
            </div>
            <ul className="grid grid-cols-1 lg:grid-cols-2 gap-x-6 gap-y-3">
              {details.map((detail) => (
                <li key={detail.key} className="flex items-start gap-2.5 text-sm text-muted-foreground leading-relaxed break-keep">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary/60" />
                  <span className="min-w-0">{detail.text}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      )}
    </motion.div>
  )
})

CurrentEpicRow.displayName = 'CurrentEpicRow'
