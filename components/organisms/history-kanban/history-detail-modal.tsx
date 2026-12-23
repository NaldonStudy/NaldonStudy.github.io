'use client'

import type { ReactNode } from 'react'
import Image from 'next/image'
import { X } from 'lucide-react'
import { IssueLabels, IssueStatusBadge, IssueTypeIcon } from '@/components/atoms/issue-marks'
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog'
import { useI18n } from '@/hooks/use-i18n'
import { cn, withBasePath } from '@/lib/utils'
import { HistoryCard as HistoryCardType } from './history-data'

interface HistoryDetailModalProps {
  card: HistoryCardType | null
  isOpen: boolean
  onClose: () => void
}

const focusRing =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-card'

function DetailRow({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="grid grid-cols-[5rem_minmax(0,1fr)] gap-x-3 border-t border-border py-3">
      <dt className="text-[13px] leading-6 text-muted-foreground">{label}</dt>
      <dd className="min-w-0 text-sm leading-6 text-foreground">{children}</dd>
    </div>
  )
}

/** 이력 카드의 상세. 프로젝트 상세 모달과 같은 이슈 상세 계열이다(MODAL-6). */
export function HistoryDetailModal({ card, isOpen, onClose }: HistoryDetailModalProps) {
  const { dict } = useI18n()
  if (!card) return null

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent
        showCloseButton={false}
        className="flex max-h-[88dvh] flex-col gap-0 overflow-hidden border-border bg-card p-0 text-card-foreground shadow-none data-[state=closed]:zoom-out-100 data-[state=open]:zoom-in-100 sm:max-w-[35rem]"
      >
        <div className="flex h-12 shrink-0 items-center gap-2 border-b border-border pr-1 pl-5 sm:pl-7">
          <IssueTypeIcon type={card.type} />
          <span className="font-mono text-[13px] font-medium text-foreground">{card.id}</span>
          <IssueStatusBadge status={card.status} className="ml-1.5" />
          <DialogClose
            aria-label={dict.projects.modal.close}
            className={cn(
              'ml-auto inline-flex size-10 shrink-0 items-center justify-center rounded-md text-muted-foreground transition-colors hover:text-foreground',
              focusRing
            )}
          >
            <X aria-hidden="true" className="size-5" />
          </DialogClose>
        </div>

        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 pt-6 pb-2 sm:px-7">
          <div className="flex items-start justify-between gap-5">
            <div className="min-w-0">
              <DialogTitle className="text-2xl leading-[1.3] font-bold tracking-tight whitespace-pre-line text-foreground break-keep">
                {card.title}
              </DialogTitle>
              <DialogDescription className="mt-1.5 text-sm leading-6 text-pretty break-keep">{card.subtitle}</DialogDescription>
            </div>
            {card.logo && (
              <div className="flex size-14 shrink-0 items-center justify-center overflow-hidden rounded-md border border-border bg-white p-1.5">
                <Image
                  src={withBasePath(card.logo)}
                  alt=""
                  width={56}
                  height={56}
                  className="size-full object-contain"
                />
              </div>
            )}
          </div>

          <section className="mt-6 border-t border-border py-6">
            <h3 className="text-base font-bold text-foreground">Description</h3>
            <p className="mt-2 text-[15px] leading-7 text-pretty text-muted-foreground break-keep">{card.content}</p>
          </section>

          {card.details && card.details.length > 0 && (
            <section className="border-t border-border py-6">
              <h3 className="text-base font-bold text-foreground">Key Activities</h3>
              <ul className="mt-2 list-disc space-y-2 pl-4.5 text-[15px] leading-7 text-muted-foreground marker:text-foreground/35 break-keep">
                {card.details.map((detail) => (
                  <li key={detail} className="pl-1">
                    {detail}
                  </li>
                ))}
              </ul>
            </section>
          )}

          <dl>
            <DetailRow label="Period">
              <span className="tabular-nums">{card.period}</span>
            </DetailRow>
            {card.tags && card.tags.length > 0 && (
              <DetailRow label="Labels">
                <IssueLabels labels={card.tags} />
              </DetailRow>
            )}
          </dl>
        </div>

        <div className="flex shrink-0 justify-end border-t border-border px-5 py-3 sm:px-7">
          <button
            type="button"
            onClick={onClose}
            className={cn(
              'inline-flex h-9 items-center rounded-md border border-foreground/25 px-4 text-sm font-semibold text-foreground transition-colors hover:border-foreground/50 hover:bg-secondary',
              focusRing
            )}
          >
            Close Ticket
          </button>
        </div>
      </DialogContent>
    </Dialog>
  )
}
