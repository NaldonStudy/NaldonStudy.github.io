import { Locale } from '@/lib/dictionaries/types'

export interface GalleryItem {
  id: string
  type: 'image' | 'youtube'
  title: string
  description?: string
  src: string
  thumbnail?: string
}

const baseGalleryData: Omit<GalleryItem, 'title' | 'description'>[] = [
  {
    id: 'yt-lunch-attack',
    type: 'youtube',
    src: 'https://www.youtube.com/embed/Mbz1TnP2Rj4',
    thumbnail: 'https://img.youtube.com/vi/Mbz1TnP2Rj4/hqdefault.jpg'
  },
  {
    id: 'yt-campus-tour',
    type: 'youtube',
    src: 'https://www.youtube.com/embed/SmNfX6bY8pk',
    thumbnail: 'https://img.youtube.com/vi/SmNfX6bY8pk/hqdefault.jpg'
  },
  {
    id: 'ssafy-daily-1',
    type: 'image',
    src: '/assets/gallery/ssafy-daily-01.webp'
  },
  {
    id: 'ssafy-daily-2',
    type: 'image',
    src: '/assets/gallery/ssafy-daily-02.webp'
  },
  {
    id: 'ssafy-meetup-1',
    type: 'image',
    src: '/assets/gallery/ssafy-meetup-01.webp'
  },
  {
    id: 'ssafy-meetup-2',
    type: 'image',
    src: '/assets/gallery/ssafy-meetup-02.webp'
  },
  {
    id: 'shorts-benefits',
    type: 'youtube',
    src: 'https://www.youtube.com/embed/mICS4itPI8U',
    thumbnail: 'https://img.youtube.com/vi/mICS4itPI8U/mqdefault.jpg'
  },
  {
    id: 'shorts-deer',
    type: 'youtube',
    src: 'https://www.youtube.com/embed/gpW1Gxc7jeI',
    thumbnail: 'https://img.youtube.com/vi/gpW1Gxc7jeI/mqdefault.jpg'
  },
  {
    id: 'shorts-daejeon',
    type: 'youtube',
    src: 'https://www.youtube.com/embed/ChO0Hc_Oq50',
    thumbnail: 'https://img.youtube.com/vi/ChO0Hc_Oq50/mqdefault.jpg'
  },
  {
    id: 'shorts-contest',
    type: 'youtube',
    src: 'https://www.youtube.com/embed/7zB-pFFXWq0',
    thumbnail: 'https://img.youtube.com/vi/7zB-pFFXWq0/mqdefault.jpg'
  },
  {
    id: 'lab-1',
    type: 'image',
    src: '/assets/gallery/lab-01.webp'
  },
  {
    id: 'lab-2',
    type: 'image',
    src: '/assets/gallery/lab-02.webp'
  },
  {
    id: 'ssafy-broadcast',
    type: 'image',
    src: '/assets/gallery/ssafy-broadcast.webp'
  },
  {
    id: 'ssafy-ddd',
    type: 'image',
    src: '/assets/gallery/ssafy-coach-tdd-ddd.webp'
  }
]

type GalleryTranslation = Pick<GalleryItem, 'title' | 'description'>

const koGalleryTranslations: Record<string, GalleryTranslation> = {
  'yt-lunch-attack': {
    title: 'SSAFY Lunch Attack 현장 기록',
    description: 'SSAFY 13기 서울 캠퍼스에서 진행된 생생한 런치 어택 이벤트 현장',
  },
  'yt-campus-tour': {
    title: 'SSAFY 캠퍼스 투어: 대전편',
    description: 'SSAFY 13기 대전 캠퍼스 탐방과 맛있는 먹부림 기록',
  },
  'ssafy-daily-1': {
    title: '데일리 콘텐츠: 기술 발표 #1',
    description: 'SSAFY 교육생들을 대상으로 동기/비동기, 블로킹/논블로킹 개념에 대해 발표',
  },
  'ssafy-daily-2': {
    title: '데일리 콘텐츠: 기술 발표 #2',
    description: '복잡한 CS 지식을 동료들에게 쉽게 전달하기 위한 데일리 콘텐츠 세션',
  },
  'ssafy-meetup-1': {
    title: 'SSAFY 밋업 인터뷰 #1',
    description: 'SSAFY 교육생 교류 현장에서 교육생 대표로 참여한 인터뷰',
  },
  'ssafy-meetup-2': {
    title: 'SSAFY 밋업 인터뷰 #2',
    description: '동료들의 이야기를 듣고 기록하며 네트워크를 넓힌 밋업 세션',
  },
  'shorts-benefits': {
    title: 'SSAFY 비밀 혜택 소개 (Shorts)',
    description: '삼성 SSAFY 교육생들만이 누리는 특별한 혜택 공유',
  },
  'shorts-deer': {
    title: 'SSAFY 대전 캠퍼스 고라니 소동 (Shorts)',
    description: '대전 캠퍼스의 전설적인 고라니 출몰 사건 현장',
  },
  'shorts-daejeon': {
    title: '대전 캠퍼스의 반전 매력 (Shorts)',
    description: '노잼 도시 대전에서의 유잼 라이프, SSAFY 라이프',
  },
  'shorts-contest': {
    title: 'SSAFYTV 공모전 안내 (Shorts)',
    description: 'SSAFYTV에서 진행된 공모전 관련 안내 및 소식 전달 콘텐츠',
  },
  'lab-1': {
    title: '연구실 동료들과의 추억 #1',
    description: '학부 연구실에서 함께 고생하며 즐겁게 지낸 동료들과 한 컷',
  },
  'lab-2': {
    title: '연구실 동료들과의 추억 #2',
    description: '연구와 프로젝트 사이사이 소중한 일상을 담은 연구실 단체 사진',
  },
  'ssafy-broadcast': {
    title: 'SSAFY 13기 자치회 활동',
    description: 'SSAFY 13기 자치회 방송 위원으로서 활약했던 기록',
  },
  'ssafy-ddd': {
    title: 'SSAFY 코치 세션 수강',
    description: 'TDD와 DDD에 대한 깊이 있는 이해를 위한 코치 세션 참여',
  }
}

const enGalleryTranslations: Record<string, GalleryTranslation> = {
  'yt-lunch-attack': {
    title: 'On the Scene at SSAFY Lunch Attack',
    description: 'Lively scenes from the 13th class Lunch Attack event at the SSAFY Seoul Campus',
  },
  'yt-campus-tour': {
    title: 'SSAFY Campus Tour: Daejeon',
    description: 'A 13th class tour of the SSAFY Daejeon Campus, with plenty of good food',
  },
  'ssafy-daily-1': {
    title: 'Daily Content: Tech Talk #1',
    description: 'Presented sync/async and blocking/non-blocking concepts to SSAFY trainees',
  },
  'ssafy-daily-2': {
    title: 'Daily Content: Tech Talk #2',
    description: 'A daily content session explaining complex CS topics to colleagues in simple terms',
  },
  'ssafy-meetup-1': {
    title: 'SSAFY Meetup Interview #1',
    description: 'Was interviewed as a trainee representative at a SSAFY networking session',
  },
  'ssafy-meetup-2': {
    title: 'SSAFY Meetup Interview #2',
    description: 'A meetup session spent listening to and recording colleagues\' stories and expanding my network',
  },
  'shorts-benefits': {
    title: 'Secret Benefits of SSAFY (Shorts)',
    description: 'Sharing special benefits available only to SSAFY trainees',
  },
  'shorts-deer': {
    title: 'SSAFY Daejeon Campus Water Deer Incident (Shorts)',
    description: 'The scene of the legendary water deer sighting at the Daejeon Campus',
  },
  'shorts-daejeon': {
    title: 'The Unexpected Charm of the Daejeon Campus (Shorts)',
    description: 'A fun life in Daejeon, the "no-fun city": SSAFY life',
  },
  'shorts-contest': {
    title: 'SSAFYTV Contest Notice (Shorts)',
    description: 'Information and news about a contest held on SSAFYTV',
  },
  'lab-1': {
    title: 'Memories with Lab Colleagues #1',
    description: 'A photo with the undergraduate lab colleagues I shared hard work and good times with',
  },
  'lab-2': {
    title: 'Memories with Lab Colleagues #2',
    description: 'A lab group photo capturing precious everyday moments between research and projects',
  },
  'ssafy-broadcast': {
    title: 'SSAFY 13th Student Council Activities',
    description: 'A record of my work as a broadcasting member of the SSAFY student council',
  },
  'ssafy-ddd': {
    title: 'SSAFY Coach Session',
    description: 'Attended a coach session to gain an in-depth understanding of TDD and DDD',
  }
}

export const getGalleryData = (lang: Locale): GalleryItem[] => {
  const translations = lang === 'ko' ? koGalleryTranslations : enGalleryTranslations
  
  return baseGalleryData.map(base => ({
    ...base,
    ...translations[base.id]
  }))
}
