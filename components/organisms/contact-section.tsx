'use client'

import { motion } from 'framer-motion'
import { BookOpen, Github, Linkedin, type LucideIcon } from 'lucide-react'
import { Button } from '@/components/ui/button'

import { SectionHeader } from '@/components/atoms/section-header'
import { SectionWrapper } from '@/components/atoms/section-wrapper'
import { cn } from '@/lib/utils'
import { useI18n } from '@/hooks/use-i18n'
import { siteConfig } from '@/config/site'

interface ContactLink {
  label: string
  href: string
  icon: LucideIcon
}

const focusRing =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background'

/** 모든 링크가 같은 방식(밑줄 색과 글자 색이 primary로)으로 반응한다(TONE-4). */
const linkStyle =
  'rounded-sm underline decoration-foreground/30 transition-colors hover:text-primary hover:decoration-primary'

/**
 * Contact(TONE-4). 카드 없이 가운데 정렬된 글.
 * 큰 문장 → 설명 → 메일 주소 링크 → 주 버튼 → GitHub·LinkedIn·Velog 링크 한 줄(아이콘과 글자, TONE-6).
 * 메일과 링크는 siteConfig에서 가져온다.
 */
export function ContactSection() {
  const { dict } = useI18n()
  const { contact, about } = dict
  const mailto = `mailto:${siteConfig.email}`

  const links: ContactLink[] = [
    { label: about.github, href: siteConfig.links.github, icon: Github },
    { label: about.linkedin, href: siteConfig.links.linkedin, icon: Linkedin },
    { label: about.velog, href: siteConfig.links.velog, icon: BookOpen },
  ]

  return (
    <SectionWrapper id="contact" className="bg-secondary/20">
      <SectionHeader title={contact.title} subtitle={contact.subtitle} />

      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4, ease: 'easeOut' }}
        className="mx-auto max-w-2xl text-center"
      >
        <h3 className="text-2xl md:text-4xl font-bold leading-tight tracking-tight text-foreground break-keep text-balance">
          {contact.motto}
        </h3>
        <p className="mx-auto mt-4 max-w-prose text-base md:text-lg leading-7 md:leading-8 text-muted-foreground whitespace-pre-line break-keep">
          {contact.description}
        </p>

        <p className="mt-10">
          <a
            href={mailto}
            className={cn(
              'text-xl min-[390px]:text-2xl md:text-3xl font-semibold text-foreground underline-offset-8 [overflow-wrap:anywhere]',
              linkStyle,
              focusRing
            )}
          >
            {siteConfig.email}
          </a>
        </p>

        <div className="mt-8">
          <Button asChild size="lg" className={cn('h-11 px-6 font-semibold', focusRing)}>
            <a href={mailto}>{contact.sendEmail}</a>
          </Button>
        </div>

        <ul className="mt-10 flex flex-wrap justify-center gap-x-8 gap-y-3 text-sm font-medium text-muted-foreground">
          {links.map(({ label, href, icon: Icon }) => (
            <li key={label}>
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                // 밑줄은 글자에만 그려진다. 아이콘과 간격(gap)에는 글자가 없어 생기지 않는다(TONE-6).
                className={cn('-my-1 inline-flex items-center gap-2 py-1 underline-offset-4', linkStyle, focusRing)}
              >
                <Icon aria-hidden="true" className="size-4" />
                {label}
              </a>
            </li>
          ))}
        </ul>
      </motion.div>
    </SectionWrapper>
  )
}
