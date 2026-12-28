import { Locale } from '@/lib/dictionaries/types'

export interface HistoryCard {
  id: string
  type: 'Story' | 'Task'
  title: string
  subtitle: string
  content?: string
  details?: string[]
  tags?: string[]
  status: 'Done' | 'In Progress' | 'To Do'
  period: string
  logo?: string
}

export interface HistoryColumn {
  epic: string
  period: string
  current?: boolean
  cards: HistoryCard[]
}

const baseHistoryData: {
  epicId: string
  period: string
  current?: boolean
  cards: {
    id: string
    type: 'Story' | 'Task'
    status: 'Done' | 'In Progress' | 'To Do'
    period: string
    logo?: string
  }[]
}[] = [
  {
    epicId: 'core-engineering',
    period: '2019.03 ~ 2024.12',
    cards: [
      { id: 'DH-101', type: 'Story', status: 'Done', period: '2019.03 ~ 2025.02', logo: '/assets/history/korea-univ.webp' },
      { id: 'DH-102', type: 'Task', status: 'Done', period: '2023.03 ~ 2024.02' },
      { id: 'DH-103', type: 'Task', status: 'Done', period: '2024.01 ~ 2024.08', logo: '/assets/history/korea-univ.webp' },
      { id: 'DH-104', type: 'Task', status: 'Done', period: '2024.09 ~ 2024.12' },
    ],
  },
  {
    epicId: 'advanced-architecture',
    period: '2025.01 ~ 2025.12',
    cards: [
      { id: 'DH-201', type: 'Story', status: 'Done', period: '2025.01 ~ 2025.12', logo: '/assets/history/ssafy-blue.jpg' },
    ],
  },
  {
    epicId: 'mentoring-scale-out',
    period: '2025.12 ~ 2026.12',
    cards: [
      { id: 'DH-302', type: 'Story', status: 'Done', period: '2026.06 ~ 2026.12', logo: '/assets/history/ssafy-blue.jpg' },
      { id: 'DH-301', type: 'Story', status: 'Done', period: '2025.12 ~ 2026.06', logo: '/assets/history/ssafy-blue.jpg' },
    ],
  },
  {
    epicId: 'platform-research',
    period: '2026.12 ~ Present',
    current: true,
    cards: [
      { id: 'DH-401', type: 'Story', status: 'In Progress', period: '2026.12 ~ Present', logo: '/assets/history/ssafy-blue.jpg' },
    ],
  },
]

interface HistoryTranslation {
  epics: Record<string, string>
  cards: Record<string, Pick<HistoryCard, 'title' | 'subtitle' | 'content' | 'details' | 'tags'>>
}

const koHistoryTranslation: HistoryTranslation = {
  epics: {
    'core-engineering': 'Core Engineering',
    'advanced-architecture': 'Advanced Architecture',
    'mentoring-scale-out': 'Mentoring & Scale-out',
    'platform-research': 'Platform & Research',
  },
  cards: {
    'DH-101': {
      title: '고려대학교 세종캠퍼스',
      subtitle: '전자및정보공학과 (2019.03 ~ 2025.02)',
      content: '전자공학 전공을 통해 하드웨어와 소프트웨어의 통합적 엔지니어링 기반 구축',
      details: [
        'HW뿐만 아니라 AI, 컴퓨터 아키텍처 등 SW 수업 수강',
        '디지털 논리 회로 및 임베디드 시스템 설계 역량 확보',
        'C, Python 등 다양한 프로그래밍 언어 및 알고리즘 학습'
      ],
      tags: ['CS기초', '전자정보공학', 'Academic'],
    },
    'DH-102': {
      title: '유나이티드 (United) 학회원',
      subtitle: '교내 메타버스 학회 (2023.03 ~ 2024.02)',
      content: '교내 메타버스 학회 활동을 통한 SW 능력 향상',
      details: [
        'C#, Unity, Unreal Engine, Blender 등 다양한 메타버스 관련 학습',
        '외부 강사 초빙을 통한 SW 지식 향상',
        '학회 내 스터디 진행 및 지식 공유'
      ],
      tags: ['Metaverse', 'C#', 'Unity', 'Collaboration'],
    },
    'DH-103': {
      title: '고려대학교 AIVS 연구실 학부연구생',
      subtitle: '인공지능 비전시스템 연구실 (2024.01 ~ 2024.08)',
      content: '인공지능 및 컴퓨터 비전 시스템 연구 실무 경험',
      details: [
        '논문 리뷰 및 구현을 통한 인공지능 지식 학습',
        '최신 AI 논문 리뷰 및 연구실 정기 세미나 참여',
        '연구실 내부 프로젝트 관리 및 기술 지원',
        '연구실 구성원들과의 스터디를 통한 지식 공유'
      ],
      tags: ['AI', 'ComputerVision', 'PyTorch'],
    },
    'DH-104': {
      title: '4IR EDU 인턴',
      subtitle: '대학교 현장실습 (2024.09 ~ 2024.12)',
      content: '4차 산업혁명 교육 전문 기업에서의 실무 프로세스 경험',
      details: [
        '실무 환경에서의 개발을 통한 기초 능력 향상',
        '교육용 IT 콘텐츠 개발 보조 및 기술 지원',
        '비즈니스 커뮤니케이션 및 팀 협업 역량 강화',
        '각종 문서화 작업에 대한 경험 및 학습'
      ],
      tags: ['Internship', 'Business'],
    },
    'DH-201': {
      title: '삼성 청년 SW·AI 아카데미 13기 \nJava 트랙 수료',
      subtitle: '우수 수료 (2025.01 ~ 2025.12)',
      content: '백엔드 및 인프라 심화 역량을 갖춘 개발자로 성장 및 커뮤니케이션(협업) 능력 향상',
      details: [
        'SSAFY 공통 프로젝트 및 특화 프로젝트 연속 우수상 수상',
        'Docker, AWS 기반의 CI/CD 파이프라인 구축 및 운영',
        'Java/Spring Boot 기반 고성능 서버 아키텍처 설계',
        'CA(부반장) 활동 및 지역 간담회, 내부 축제 무대 등에 적극적으로 참여',
      ],
      tags: ['Java', 'SpringBoot', 'MySQL', 'Docker', 'AWS'],
    },
    'DH-301': {
      title: '삼성 청년 SW·AI 아카데미 14기 \n실습코치',
      subtitle: 'SW Practice Coach (2025.12 ~ 2026.06)',
      content: '공통·특화·자율 프로젝트 누적 32팀을 맡아 아키텍처 설계 멘토링과 코드 리뷰 진행',
      details: [
        '공통 11팀, 특화 10팀, 자율 11팀, 세 프로젝트 누적 32팀 담당',
        '교육생의 기술적 문제 해결(Troubleshooting) 지원, 코드 리뷰와 기술 멘토링 수행',
        'Git Flow 브랜치 전략과 Jira 기반 협업 프로세스를 함께 점검하고 전파',
        '실습 과제 설계 보조 및 기술적 가이드라인 제공',
        '교육생을 거친 코치의 입장에서 커리큘럼과 학습 관리 방식의 개선점을 운영진에 꾸준히 건의',
        '기술 발표를 통한 지식 공유와 교육생 멘탈 케어',
      ],
      tags: ['Mentoring', 'CodeReview', 'Leadership', 'Architecture'],
    },
    'DH-302': {
      title: '삼성 청년 SW·AI 아카데미 15기 \n실습코치',
      subtitle: 'SW Practice Coach (2026.06 ~ 2026.12)',
      content: '15기 실습코치로 세 프로젝트 누적 32팀을 지원하고, SSAFY 공식 유튜브 MC와 AI 음성 대화 피규어 개발을 함께 수행',
      details: [
        '14기에 이어 공통 7팀, 특화 17팀, 자율 8팀, 세 프로젝트 누적 32팀 담당(두 기수 누적 64팀), 코드 리뷰와 아키텍처 멘토링 수행',
        'SSAFY 공식 유튜브 촬영용 AI 음성 대화 피규어 「스타티」 프로토타입 개발 (2026.07 ~ 2026.11)',
        '기존 코칭 업무와 더불어 SSAFY 공식 유튜브 채널 MC 역할을 새롭게 맡아 주요 행사, 인터뷰 및 자치회 방송 콘텐츠 진행',
        '교육생의 실습과 기술적 문제 해결(Troubleshooting) 지원, 협업 프로세스 전파와 기술 세미나, 멘탈 케어와 커리어 가이드 수행',
        '신규 실습코치 온보딩 교육을 주도하고, 운영진과 코치진 사이에서 의견을 전달하고 조율',
        'AI 특강 등 새 과정을 먼저 테스트해 개선안을 제출하고, 커리큘럼과 SSAFY가 나아갈 방향에 꾸준히 의견을 내며 교육 과정 개선에 기여',
        '업무를 단순화하는 AX 작업을 직접 진행하고, 기존 AX 과제의 개선을 건의',
      ],
      tags: ['Mentoring', 'CodeReview', 'YouTubeMC', 'AIoT', 'Leadership'],
    },
    'DH-401': {
      title: 'SSAFY 연구팀 \n플랫폼 개발',
      subtitle: '멀티캠퍼스 · SSAFY 연구팀 (2026.12 ~ 현재)',
      content: 'SSAFY 연구팀에서 SSAFY 시스템과 플랫폼의 고도화, 신규 개발, 유지보수를 담당하고, 대외 방송 진행도 이어서 맡고 있음',
      details: [
        'SSAFY 시스템 및 플랫폼 고도화',
        'SSAFY 시스템 및 플랫폼 신규 기능 개발과 유지보수',
        '프로젝트 개발 관련 자료 리서치와 문서화, 월 단위 수행 내용 정리',
        'SSAFY 공식 유튜브 채널 등 대외 방송 진행을 계속 담당',
      ],
      tags: ['Platform', 'Research', 'YouTubeMC', 'Maintenance', 'Documentation'],
    },
  },
}

const enHistoryTranslation: HistoryTranslation = {
  epics: {
    'core-engineering': 'Core Engineering',
    'advanced-architecture': 'Advanced Architecture',
    'mentoring-scale-out': 'Mentoring & Scale-out',
    'platform-research': 'Platform & Research',
  },
  cards: {
    'DH-101': {
      title: 'Korea University (Sejong)',
      subtitle: 'Electronic and Information Engineering (2019.03 ~ 2025.02)',
      content: 'Built a foundation in integrated hardware and software engineering through an Electronic Engineering major.',
      details: [
        'Took software courses such as AI and Computer Architecture in addition to hardware courses',
        'Built skills in digital logic circuit and embedded system design',
        'Studied algorithms and various programming languages, including C and Python'
      ],
      tags: ['CS Basic', 'Electronic Info Engineering', 'Academic'],
    },
    'DH-102': {
      title: 'United Society Member',
      subtitle: 'Campus Metaverse Society (2023.03 ~ 2024.02)',
      content: 'Improved software skills through campus metaverse society activities.',
      details: [
        'Studied a range of metaverse-related topics, including C#, Unity, Unreal Engine, and Blender',
        'Improved software knowledge through lectures by invited external speakers',
        'Ran study groups and shared knowledge within the society'
      ],
      tags: ['Metaverse', 'C#', 'Unity', 'Collaboration'],
    },
    'DH-103': {
      title: 'Korea University AIVS Lab Undergraduate Researcher',
      subtitle: 'AI Vision System Lab (2024.01 ~ 2024.08)',
      content: 'Gained practical research experience in artificial intelligence and computer vision systems.',
      details: [
        'Learned about AI by reviewing and implementing papers',
        'Reviewed recent AI papers and took part in regular lab seminars',
        'Managed internal lab projects and provided technical support',
        'Shared knowledge through study groups with lab members'
      ],
      tags: ['AI', 'ComputerVision', 'PyTorch'],
    },
    'DH-104': {
      title: '4IR EDU Intern',
      subtitle: 'University Field Placement (2024.09 ~ 2024.12)',
      content: 'Experienced day-to-day work processes at a company specializing in 4th Industrial Revolution education.',
      details: [
        'Improved basic skills through development in a real work environment',
        'Assisted in developing educational IT content and provided technical support',
        'Strengthened business communication and team collaboration skills',
        'Gained experience with and learned from various documentation tasks'
      ],
      tags: ['Internship', 'Business'],
    },
    'DH-201': {
      title: 'SSAFY 13th Class Java Track',
      subtitle: 'Completed with Honors (2025.01 ~ 2025.12)',
      content: 'Grew into a developer with advanced backend and infrastructure skills and improved communication (collaboration) skills.',
      details: [
        'Won consecutive Excellence Awards in the SSAFY Common and Specialized projects',
        'Built and operated CI/CD pipelines with Docker and AWS',
        'Designed high-performance server architecture with Java/Spring Boot',
        'Served as class vice president (CA) and was active in regional meetings and on stage at an internal festival',
      ],
      tags: ['Java', 'SpringBoot', 'MySQL', 'Docker', 'AWS'],
    },
    'DH-301': {
      title: 'SSAFY 14th Class Practice Coach',
      subtitle: 'SW Practice Coach (2025.12 ~ 2026.06)',
      content: 'Coached a cumulative total of 32 project teams, mentoring on architecture design and conducting code reviews.',
      details: [
        'Coached a cumulative total of 32 teams across three projects: 11 Common, 10 Specialized, and 11 Autonomous',
        'Supported trainees in solving technical problems (Troubleshooting), with code reviews and technical mentoring',
        'Reviewed and shared collaboration processes based on Git Flow branching and Jira',
        'Assisted in designing practice assignments and provided technical guidelines',
        'As a former trainee turned coach, regularly suggested to the operations staff how to improve the curriculum and the way learning is managed',
        'Shared knowledge through technical presentations and offered trainees emotional support',
      ],
      tags: ['Mentoring', 'CodeReview', 'Leadership', 'Architecture'],
    },
    'DH-302': {
      title: 'SSAFY 15th Class Practice Coach',
      subtitle: 'SW Practice Coach (2026.06 ~ 2026.12)',
      content: 'As Practice Coach for the 15th class, coached a cumulative total of 32 project teams while serving as an official SSAFY YouTube MC and developing an AI voice chat figure.',
      details: [
        'Continued from the 14th class, coaching a cumulative total of 32 teams across three projects (7 Common, 17 Specialized, 8 Autonomous; a cumulative total of 64 across both classes) with code reviews and architecture mentoring',
        'Developed a prototype of "Starty", an AI voice chat figure for filming the official SSAFY YouTube channel (2026.07 ~ 2026.11)',
        'Took on a new role as an official SSAFY YouTube MC alongside existing coaching duties, hosting major events, interviews, and student council broadcasts',
        'Supported trainees in practice and in solving technical problems (Troubleshooting), shared collaboration processes, held technical seminars, and offered emotional support and career guidance',
        'Led onboarding training for new practice coaches and served as a liaison between the operations staff and the coaches',
        'Tested new courses such as special AI lectures ahead of rollout and submitted improvement proposals, contributing to better courses with regular input on the curriculum and the direction of SSAFY',
        'Carried out AX (AI transformation) work that simplifies routine tasks, and proposed improvements to existing AX assignments',
      ],
      tags: ['Mentoring', 'CodeReview', 'YouTubeMC', 'AIoT', 'Leadership'],
    },
    'DH-401': {
      title: 'SSAFY Research Team \nPlatform Development',
      subtitle: 'Multicampus · SSAFY Research Team (2026.12 ~ Present)',
      content: 'Responsible for enhancements, new development, and maintenance of SSAFY systems and platforms at the SSAFY Research Team, while continuing to host public broadcasts.',
      details: [
        'Enhancing SSAFY systems and platforms',
        'Developing new features for SSAFY systems and platforms, and maintaining them',
        'Researching and documenting project development materials, and compiling monthly work records',
        'Continuing to host public broadcasts, including the official SSAFY YouTube channel',
      ],
      tags: ['Platform', 'Research', 'YouTubeMC', 'Maintenance', 'Documentation'],
    },
  },
}

export const getHistoryData = (lang: Locale): HistoryColumn[] => {
  const translation = lang === 'ko' ? koHistoryTranslation : enHistoryTranslation
  
  return baseHistoryData.map(epic => ({
    epic: translation.epics[epic.epicId],
    period: epic.period,
    current: epic.current,
    cards: epic.cards.map(card => ({
      ...card,
      ...translation.cards[card.id]
    }))
  }))
}
