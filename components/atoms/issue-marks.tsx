import { CheckCircle2, Layers } from 'lucide-react'
import { cn } from '@/lib/utils'

/**
 * 이슈 트래커 컨셉의 공통 표시. History와 Projects가 한 시스템으로 읽히도록 같은 모양을 쓴다(MODAL-6).
 * 색 규칙은 History 카드와 같다.
 */

export type IssueType = 'Story' | 'Task'
export type IssueStatus = 'Done' | 'In Progress' | 'To Do'

export const statusColor: Record<IssueStatus, string> = {
  Done: 'bg-green-500/10 text-green-800 dark:text-green-400 border-green-500/20',
  'In Progress': 'bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/20',
  'To Do': 'bg-slate-500/10 text-slate-600 dark:text-slate-400 border-slate-500/20',
}

/** 종류 아이콘. Story는 큰 이벤트, Task는 활동. */
export function IssueTypeIcon({ type, className }: { type: IssueType; className?: string }) {
  const Icon = type === 'Story' ? Layers : CheckCircle2
  return (
    <Icon
      aria-hidden="true"
      className={cn('size-3.5 shrink-0', type === 'Story' ? 'text-green-500' : 'text-blue-400', className)}
    />
  )
}

export function IssueStatusBadge({ status, className }: { status: IssueStatus; className?: string }) {
  return (
    <span
      className={cn(
        'inline-flex h-5 items-center rounded-sm border px-1.5 text-[11px] leading-none font-bold tracking-wider whitespace-nowrap uppercase',
        statusColor[status],
        className
      )}
    >
      {status}
    </span>
  )
}

/** 라벨 칩 묶음. 테두리만 있는 작은 글자. */
export function IssueLabels({ labels, className }: { labels: string[]; className?: string }) {
  return (
    <ul className={cn('flex flex-wrap gap-1.5', className)}>
      {labels.map((label) => (
        <li
          key={label}
          className="rounded-sm border border-foreground/15 px-2 py-0.5 text-[13px] leading-5 text-foreground/85"
        >
          {label}
        </li>
      ))}
    </ul>
  )
}
