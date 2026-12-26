'use client'

import { useState, useEffect, useCallback } from 'react'
import dynamic from 'next/dynamic'
import { AnimatePresence } from 'framer-motion'
import { Camera } from 'lucide-react'
import Autoplay from 'embla-carousel-autoplay'
import {
  Empty,
  EmptyHeader,
  EmptyTitle,
  EmptyDescription,
  EmptyMedia,
} from '@/components/ui/empty'

import { SectionHeader } from '@/components/atoms/section-header'
import { SectionWrapper } from '@/components/atoms/section-wrapper'
import { GalleryCard } from './gallery-card'
import { getGalleryData, GalleryItem } from './gallery-data'
import { useI18n } from '@/hooks/use-i18n'
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from '@/components/ui/carousel'

// LightboxModal을 지연 로딩하여 초기 번들 크기 감소
const LightboxModal = dynamic(
  () => import('./lightbox-modal').then((mod) => mod.LightboxModal),
  {
    loading: () => null,
    ssr: false
  }
)

export function GallerySection() {
  const { dict, lang } = useI18n()
  const galleryData = getGalleryData(lang)
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null)
  const [api, setApi] = useState<CarouselApi>()
  const [current, setCurrent] = useState(0)

  const onSelect = useCallback((api: CarouselApi) => {
    if (!api) return
    setCurrent(api.selectedScrollSnap())
  }, [])

  useEffect(() => {
    if (!api) return
    onSelect(api)
    api.on("select", onSelect)
    api.on("reInit", onSelect)

    return () => {
      api.off("select", onSelect)
      api.off("reInit", onSelect)
    }
  }, [api, onSelect])

  return (
    <SectionWrapper id="gallery">
      <SectionHeader title={dict.gallery.title} subtitle={dict.gallery.subtitle} />

      {galleryData.length > 0 ? (
        <div className="px-12 relative group">
          <Carousel
            setApi={setApi}
            opts={{
              align: "start",
              loop: true,
            }}
            plugins={[
              Autoplay({
                delay: 4000,
                stopOnInteraction: true,
              }),
            ]}
            className="w-full"
          >
            <CarouselContent className="-ml-4 flex items-stretch">
              {galleryData.map((item, index) => (
                <CarouselItem key={item.id} className="pl-4 md:basis-1/2 lg:basis-1/3 flex h-full items-stretch py-1">
                  <GalleryCard
                    item={item}
                    index={index}
                    onClick={() => setSelectedItem(item)}
                  />
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="opacity-0 group-hover:opacity-100 transition-opacity" />
            <CarouselNext className="opacity-0 group-hover:opacity-100 transition-opacity" />
          </Carousel>

          {/* 점 버튼. 점은 작아도 누르는 영역은 24px이다(RESP-2). 좁은 폭에서 자리가 나도록 좌우 여백까지 쓴다. */}
          <div className="-mx-12 -mb-2 mt-6 flex flex-wrap justify-center">
            {galleryData.map((_, index) => (
              <button
                key={index}
                onClick={() => api?.scrollTo(index)}
                className="group/dot inline-flex size-6 items-center justify-center rounded-full"
                aria-label={`Go to slide ${index + 1}`}
              >
                <span
                  aria-hidden="true"
                  className={`h-2 rounded-full transition-all duration-300 ${
                    index === current
                      ? "bg-primary w-6"
                      : "bg-primary/20 w-2 group-hover/dot:bg-primary/40"
                  }`}
                />
              </button>
            ))}
          </div>
        </div>
      ) : (
        <Empty className="border-border/40 bg-card/20 py-20">
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <Camera className="w-8 h-8" />
            </EmptyMedia>
            <EmptyTitle>{dict.gallery.emptyTitle}</EmptyTitle>
            <EmptyDescription>
              {dict.gallery.emptyDescription}
            </EmptyDescription>
          </EmptyHeader>
        </Empty>
      )}

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedItem && (
          <LightboxModal item={selectedItem} onClose={() => setSelectedItem(null)} />
        )}
      </AnimatePresence>
    </SectionWrapper>
  )
}
