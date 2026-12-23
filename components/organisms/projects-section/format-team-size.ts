import type { Dictionary } from '@/lib/dictionaries/types'

type TeamSizeForms = Dictionary['projects']['teamSize']

/** 인원 수를 사전의 표기에 맞춰 쓴다. ko: 1명·4명, en: 1 member·4 members. */
export function formatTeamSize(count: number, forms: TeamSizeForms): string {
  const template = count === 1 ? forms.one : forms.other
  return template.replace('{count}', String(count))
}
