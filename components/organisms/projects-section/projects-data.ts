import { Locale } from '@/lib/dictionaries/types'

export interface Screenshot {
  src: string
  description: string
}

export interface TeamMember {
  role: string
  count: number
  description?: string
  isMe?: boolean
}

export interface Project {
  id: string
  title: string
  shortDescription: string
  award?: string
  period: string
  teamSize: number
  teamMembers?: TeamMember[]
  techStack: string[]
  thumbnail?: string
  thumbnailPosition?: string
  role?: string
  links?: {
    github?: string
    demo?: string
    video?: string
  }
  details: {
    fullDescription: string
    features: string[]
    challenges: {
      problem: string
      solution: string
    }[]
    goals: string[]
    retrospective: {
      improvements: string[]
      lessonsLearned: string[]
    }
    /** 프로젝트가 끝난 뒤 다시 점검하며 고친 내용(FOLLOW-1). 없으면 구역을 그리지 않는다. */
    followUp?: {
      cases: {
        problem: string
        solution: string
      }[]
    }
    /** 시스템 구성도 한 장. Description 바로 아래에 보여 준다(DIAG-3). 없으면 구역을 그리지 않는다. */
    architecture?: Screenshot
    screenshots?: Screenshot[]
  }
}

// 언어와 무관한 공통 데이터
const baseProjectsData: Omit<Project, 'title' | 'shortDescription' | 'award' | 'role' | 'details'>[] = [
  {
    id: 'starty-aiot',
    period: '2026.07.16 - 2026.11.21',
    teamSize: 1,
    teamMembers: [
      { role: 'AI Pipeline / Embedded', count: 1, isMe: true },
    ],
    techStack: [
      'Python',
      'gRPC (Bidirectional Streaming)',
      'Raspberry Pi 4',
      'openWakeWord (ONNX)',
      'Claude Haiku (SSE)',
      'GPT-SoVITS',
      'MeloTTS',
      'PyTorch',
      'Protocol Buffers',
    ],
    thumbnail: '/assets/projects/starty/starty-cover.svg',
  },
  {
    id: 'answer-with-song',
    period: '2025.12.15 - 2026.05.15',
    teamSize: 4,
    teamMembers: [
      { role: 'Project Manager', count: 1 },
      { role: 'Frontend', count: 1 },
      { role: 'Backend', count: 1 },
      { role: 'Infra / Backend', count: 1, isMe: true },
    ],
    techStack: [
      'Java 21',
      'Spring Boot 3.4.1',
      'MySQL',
      'Redis',
      'AWS (EC2, S3, CodeDeploy)',
      'Docker',
      'Flyway',
      'Nginx',
    ],
    links: {
      github: 'https://github.com/SongDap/songdap_backend',
    },
    thumbnail: '/assets/projects/nodap/landing-card.webp',
  },
  {
    id: 'dollar-insight',
    period: '2025.10.10 - 2025.11.20',
    teamSize: 6,
    teamMembers: [
      { role: 'Backend', count: 1, isMe: true },
      { role: 'Frontend', count: 2 },
      { role: 'Data', count: 1 },
      { role: 'Infra', count: 1 },
      { role: 'AI', count: 1 },
    ],
    techStack: [
      'Java 21',
      'Spring Boot 3.5.7',
      'FastAPI',
      'PostgreSQL 16',
      'MongoDB',
      'ChromaDB',
      'Flyway',
      'Docker',
      'Flutter',
    ],
    links: {
      github: 'https://github.com/NaldonStudy/DollarInsight',
    },
    thumbnail: '/assets/projects/dollarinsight/dollarinsight-intro.webp',
    thumbnailPosition: 'top',
  },
  {
    id: 'wallet-slot',
    period: '2025.08.25 - 2025.09.29',
    teamSize: 6,
    teamMembers: [
      { role: 'Backend', count: 1, isMe: true },
      { role: 'Frontend', count: 3 },
      { role: 'Backend / Infra', count: 1 },
      { role: 'Data', count: 1 },
    ],
    techStack: [
      'Java 21',
      'Spring Boot 3.5.5',
      'Spring Security',
      'AWS KMS',
      'MySQL 8.0',
      'OpenAI API',
      'Naver CLOVA OCR',
      'Firebase (FCM)',
      'WebFlux',
      'Docker',
    ],
    links: {
      github: 'https://github.com/NaldonStudy/WalletSlot',
    },
    thumbnail: '/assets/projects/walletslot/walletslot-intro.webp',
    thumbnailPosition: 'top',
  },
  {
    id: 'promise-now',
    period: '2025.07.07 - 2025.08.18',
    teamSize: 5,
    teamMembers: [
      { role: 'Team Lead / Backend', count: 1, isMe: true },
      { role: 'Backend', count: 1 },
      { role: 'Frontend', count: 2 },
      { role: 'Backend / Infra', count: 1 },
    ],
    techStack: [
      'Java 21',
      'Spring Boot 3.5.3',
      'MySQL 8.0',
      'Redis 7.2',
      'QueryDSL',
      'WebSocket (STOMP)',
      'Mediasoup (SFU)',
      'Spring Security',
      'Docker',
    ],
    links: {
      github: 'https://github.com/NaldonStudy/PromiseNow',
    },
    thumbnail: '/assets/projects/promisenow/promisenow-intro.webp',
    thumbnailPosition: 'top',
  },
  {
    id: 'personal-portfolio',
    period: '2026.05.15 - 2026.05.20',
    teamSize: 1,
    teamMembers: [
      { role: 'Frontend / Design', count: 1, isMe: true },
    ],
    techStack: [
      'Next.js 16',
      'React 19',
      'TypeScript 5',
      'Tailwind CSS 4',
      'Framer Motion',
      'sharp',
      'Node.js',
    ],
    links: {
      github: 'https://github.com/NaldonStudy/NaldonStudy.github.io',
    },
    thumbnail: '/assets/projects/portfolio/portfolio-intro.webp',
  },
]

type ProjectTranslation = Pick<Project, 'title' | 'shortDescription' | 'award' | 'role' | 'details'>

const koProjectTranslations: Record<string, ProjectTranslation> = {
  'starty-aiot': {
    title: 'AI MC 스타티',
    shortDescription: '부르면 3~4초 만에 커스텀 보이스로 답하는 3D 프린팅 AI 음성 대화 피규어 / SSAFY 공식 유튜브 촬영용 프로토타입',
    role: 'AI Pipeline / Embedded',
    details: {
      fullDescription: 'SSAFY 공식 유튜브 채널 촬영에 쓰기 위해 만든 대화형 AI 마스코트 피규어 「스타티」의 프로토타입입니다. 15기 실습코치로 일하며 하드웨어 사양 선정부터 AI 파이프라인 구현, 성능 최적화, 인수인계 문서화까지 혼자 개발했습니다. 3D 프린팅 피규어 안의 라즈베리파이 4는 호출어 감지와 음성 입출력만 맡고, 음성 인식(STT), 대화 생성(LLM), 음성 합성(TTS)은 gRPC 양방향 스트리밍으로 연결된 GPU 탑재 로컬 PC 서버가 처리합니다.',
      features: [
        'gRPC 양방향 스트리밍(HTTP/2)으로 라즈베리파이 클라이언트와 로컬 AI 서버가 16kHz PCM 음성을 실시간 송수신',
        'openWakeWord 기반 한국어 호출어("스타티") 모델을 직접 학습해 300KB대 단일 ONNX로 온디바이스 탑재',
        'LLM 응답과 음성 합성을 문장 단위로 스트리밍해, 발화 종료 후 첫 음성 전송까지 1.85~3.36초(서버 기준) 달성',
        '사내 LLM 게이트웨이를 통한 Claude Haiku SSE 스트리밍, 캐릭터 페르소나와 6가지 감정 태그, 키워드 지식 주입 프롬프트 설계',
        '400문장 녹음 데이터로 GPT-SoVITS 커스텀 보이스를 파인튜닝하고 MeloTTS, Edge-TTS 등 다단계 폴백 구성',
        'ReSpeaker 4마이크 어레이의 빔포밍 채널 추출, RMS 기반 무음 감지(VAD), 하울링 방지 쿨다운 구현',
        'UPS 배터리 기반 무선 구동 하드웨어 구성, 원클릭 자가진단 도구 구현, 실행 가이드 문서화',
      ],
      challenges: [
        {
          problem: '질문이 끝난 뒤 답변까지 18~20초가 걸려 대화가 끊김. 구간별 타임스탬프 로그를 보니 LLM과 TTS는 정상이고 음성 인식(STT)에서만 16.5초가 소모됨. 멀티모달 LLM에 오디오를 넘겨 받아쓰게 한 구조가 원인',
          solution: '음성 인식 전용 ASR 엔진을 1순위로 두고 PCM을 메모리에서 바로 처리, 실패할 때만 기존 방식으로 폴백하도록 바꿔 STT를 0.92초로 94.4% 단축',
        },
        {
          problem: '직접 학습한 호출어 모델이 한국어 "스타티"를 거의 인식하지 못함(검증셋 Recall 0%). 173개뿐인 긍정 샘플이 오인식 벌점 가중치에 눌려 모델이 모든 입력에 0을 출력하도록 수렴',
          solution: '호출어만 남긴 한국어 다화자 합성 데이터를 증강 포함 4,000개로 23배 늘리고(병렬 합성으로 15분 이상 걸리던 생성을 1분 34초로 단축), 벌점 가중치를 낮추고 검증 Recall이 가장 높은 체크포인트를 고르도록 학습 코드를 고쳐 검증셋 Recall 40%(극한 노이즈셋), 일반 실내 발화 80% 이상 인식 확보',
        },
        {
          problem: '커스텀 보이스(GPT-SoVITS) 합성에 답변 한 번당 8.5~11.82초가 걸려 전체 대기가 11.6~14.2초에 달함. GPU 성능이 아니라, 디코더가 토큰 하나를 만들 때마다 작은 CUDA 커널 수백 개를 따로 호출하는 런치 오버헤드가 원인',
          solution: '디코딩 한 스텝을 CUDAGraph 한 번 호출로 묶고 KV 캐시를 고정 버퍼로 바꿔 300스텝 예측을 11.12초에서 0.58초로 단축. 감정별 참조 음성 캐싱과 문장 단위 스트리밍을 더해 문장당 합성 0.93~2.12초, 발화 종료 후 첫 음성 전송까지 1.85~3.36초(서버 기준)로 줄임',
        },
        {
          problem: '스피커로 답변이 나오자마자 부르지 않았는데도 호출어가 다시 감지되어 대화가 무한 반복됨. 재생이 끝나기 전에 마이크가 다시 열려 자기 목소리가 유입된 것이 원인',
          solution: '전송한 PCM 바이트 수로 실제 재생 시간을 계산해 끝날 때까지 기다리고, 마이크를 다시 열 때 버퍼를 비우고 1.2초 쿨다운을 두어 자체 호출을 차단',
        },
      ],
      goals: [
        '부르고 몇 초 안에 답이 돌아오는 자연스러운 음성 대화 경험',
        '피규어의 부피, 발열, 배터리 제약 안에서 동작하는 단말과 서버의 역할 분리',
        '다음 담당자가 이어받아 발전시킬 수 있는 문서와 재현 가능한 실행 환경',
      ],
      retrospective: {
        improvements: [
          '이전 대화를 기억하지 못하는 단일 턴 구조라 멀티턴 문맥 기억이 필요',
          '지식 주입이 키워드 수동 등록 방식이라 RAG나 검색 연동으로 확장이 필요',
          'UPS 배터리 잔량 모니터링이 아직 실측 연동되지 않아 I2C 기반 측정 구현이 필요',
        ],
        lessonsLearned: [
          '체감 지연의 원인은 예상과 다른 구간에 있었고, 구간별 타임스탬프 로그를 남겨야 병목을 찾을 수 있다는 것을 확인',
          '전체 응답 완료 시간보다 첫 음성까지의 시간이 대화의 자연스러움을 좌우하며, 이를 위해 파이프라인 전체를 스트리밍으로 설계해야 함',
          'LLM과 TTS를 느슨하게 결합하고 다단계 폴백을 두면 모델이나 게이트웨이가 바뀌어도 서비스가 유지됨',
          '비개발자를 위한 기안서부터 인수인계서까지, 문서가 프로젝트의 일부라는 것을 경험',
        ],
      },
      architecture: { src: '/assets/projects/starty/starty-architecture.svg', description: '단말과 로컬 AI 서버를 잇는 음성 대화 파이프라인 구조' },
      screenshots: [
        { src: '/assets/projects/starty/hardware-board.webp', description: '피규어 안에 들어가는 라즈베리파이 4와 UPS 배터리 보드' },
        { src: '/assets/projects/starty/hardware-mic-array.webp', description: '음성 입력을 맡는 ReSpeaker 4마이크 어레이 기판' },
        { src: '/assets/projects/starty/hardware-audio.webp', description: '라즈베리파이에 연결하는 마이크 어레이와 스피커' },
      ],
    },
  },
  'answer-with-song': {
    title: '노래로 답해줘',
    shortDescription: '당신의 기분을 사람들과 노래로 공유하는 감성 소통 플랫폼',
    role: 'Backend / Infra',
    details: {
      fullDescription: '사용자의 현재 기분에 어울리는 노래를 추천하고 공유하며 소통하는 서비스입니다. PM 1명, FE 1명, BE 1명, Infra+BE 1명으로 구성된 팀에서 백엔드 아키텍처 설계와 CI/CD 파이프라인 구축, 클라우드 인프라 운영을 담당했습니다. 도메인 주도 설계(DDD)를 지향하며, 데이터 무결성과 보안을 최우선으로 고려하여 개발했습니다. 특히 크로스 오리진 환경에서의 안전한 쿠키 기반 인증 체계를 구축하는 데 집중했습니다.',
      features: [
        'Spring Security + JWT 기반의 안전한 HttpOnly/Secure 쿠키 인증 체계 구축',
        'SameSite=None 설정을 통한 크로스 오리진(CORS) 환경에서의 인증 유지 문제 해결',
        'Flyway를 활용한 데이터베이스 스키마 버전 관리 및 마이그레이션 자동화',
        'GitHub Actions와 AWS CodeDeploy를 활용한 무중단 배포 환경 구축',
        'Nginx 리버스 프록시 설정을 통한 대용량 이미지 업로드 처리 최적화',
      ],
      challenges: [
        {
          problem: '인프라 운영 중 하드코딩된 AWS Access Key 노출 위험 및 관리의 번거로움 발생',
          solution: 'EC2 인스턴스에 IAM Role(Instance Profile)을 부여하고, DefaultCredentialsProvider 폴백 로직을 구현하여 소스 코드 내 민감 정보 완전 제거 및 보안성 강화',
        },
        {
          problem: 'jjwt 라이브러리 사용 중 시크릿 키가 보안 규격에 미달(256-bit 미만)할 때 WeakKeyException 발생으로 서버 기동 실패',
          solution: 'openssl을 활용한 32바이트(256-bit) base64 시크릿 생성 자동화 및 안전한 환경 변수 주입 방식으로 교체하여 보안 수준 상향',
        },
        {
          problem: '프론트엔드에서 고해상도 이미지 업로드 시 Nginx 기본 제한(1MB)으로 인한 413 Request Entity Too Large 에러 발생',
          solution: 'Nginx의 client_max_body_size 조정 및 Spring Boot multipart 설정 동기화를 통해 10MB 수준의 안정적인 파일 업로드 환경 구축',
        },
      ],
      goals: [
        '음악을 통한 사용자 간의 정서적 교감 증진 및 안정적인 소통 채널 확보',
        '테스트 코드를 통한 도메인 로직의 신뢰성 확보 및 지속 가능한 아키텍처 구축',
        '최소 권한 원칙(PoLP)에 기반한 클라우드 리소스 관리 체계 확립',
      ],
      retrospective: {
        improvements: [
          'AWS 프리티어 기간 만료로 서비스 종료, 비용 효율적인 대체 인프라(On-premise 또는 타 클라우드) 이전 검토 필요',
          '사용자 행동 로그 분석을 위한 ELK 스택 또는 CloudWatch Logs 도입 필요',
          '추천 엔진의 성능 향상을 위한 데이터 파이프라인 비동기화 및 캐싱 전략 강화',
        ],
        lessonsLearned: [
          '클라우드 자원 운영 시 프리티어 등 비용 제약 사항을 고려한 인프라 설계 및 단계적 확장 전략의 중요성 습득',
          '하드코딩된 자격 증명의 위험성을 깨닫고 IAM Role 기반의 현대적인 클라우드 보안 모델을 깊이 이해',
          '인프라(Nginx, AWS)와 애플리케이션(Spring) 간의 설정 정렬이 사용자 경험에 미치는 영향을 수치로 확인',
          'Flyway를 통한 DB 버전 관리로 협업 시 데이터베이스 동기화 문제를 효율적으로 해결하는 경험 확보',
        ],
      },
      architecture: { src: '/assets/projects/nodap/nodap-architecture.svg', description: '시스템 구성도' },
      screenshots: [
        { src: '/assets/projects/nodap/landing.webp', description: '서비스 메인 랜딩 페이지' },
        { src: '/assets/projects/nodap/album.webp', description: '사용자별 감성 앨범 리스트' },
        { src: '/assets/projects/nodap/inside-album.webp', description: '앨범 상세 수록곡 뷰' },
        { src: '/assets/projects/nodap/create-album.webp', description: '새로운 감성 앨범 생성' },
        { src: '/assets/projects/nodap/create-cover.webp', description: '앨범 커버 이미지 설정' },
        { src: '/assets/projects/nodap/create-category.webp', description: '감성 카테고리 분류' },
        { src: '/assets/projects/nodap/add-song.webp', description: '앨범 내 노래 추가 및 관리' },
      ],
    },
  },
  'dollar-insight': {
    title: 'Dollar Insight',
    shortDescription: 'AI와 함께 미국 주식을 스마트하게 / 삼성 청년 SW·AI 아카데미 자율 프로젝트',
    role: 'Backend',
    details: {
      fullDescription: '미국 주식을 처음 시작하는 사람들을 위한 가이드를 제공하고, 여러 페르소나의 AI 어시스턴트와 대화하며 투자 인사이트를 얻을 수 있는 서비스입니다. 삼성 청년 SW·AI 아카데미 자율 프로젝트로 진행되었으며, 백엔드 아키텍처 설계와 AI 스트리밍 브리지 구축을 담당했습니다. 대용량 정형/비정형 데이터 처리를 위해 다중 데이터베이스 환경을 구축했습니다.',
      features: [
        'Flutter - Spring - FastAPI를 잇는 3계층 SSE(Server-Sent Events) 스트리밍 브리지 구축',
        '여러 페르소나의 AI(유명 투자자 등)와 실시간 그룹 채팅 및 토론 기능',
        'MongoDB를 활용한 대용량 채팅 메시지 및 뉴스 데이터의 효율적 관리',
        '뉴스와 Reddit 게시글을 임베딩해 ChromaDB(Vector DB)에 저장하고, 유사도 검색 결과를 기업·뉴스 분석의 근거 자료로 활용',
        'Flyway를 활용한 안정적인 데이터베이스 마이그레이션 관리',
        'Kakao/Google OAuth를 통한 간편 로그인 및 JWT 보안 체계 수립',
      ],
      challenges: [
        {
          problem: '초기 WebSocket 구현 시, 단방향 소통 위주의 AI 응답 흐름에서 불필요한 리소스(메모리, 스레드) 소모 및 보안 설정의 복잡성 발생',
          solution: 'SSE(Server-Sent Events)로 전환하여 가벼운 단방향 스트리밍 구현. 서버에 Last-Event-ID 기반 누락 메시지 재전송을 구현하고, HTTP 표준 보안 헤더 처리를 간소화',
        },
        {
          problem: 'BFF 구조에서 FastAPI의 AI 응답을 Spring이 중계할 때, 메시지 저장 로직이 스트리밍 전송을 블로킹하여 지연 발생',
          solution: 'WebClient(WebFlux)로 /stream을 구독하고 SseEmitter로 즉시 중계하는 브리지 구현. AI 메시지 저장 및 세션 갱신을 CompletableFuture로 비동기 처리하여 스트림 전송 성능 최적화',
        },
        {
          problem: '주가 정보(정형)와 채팅/뉴스(비정형) 데이터를 단일 DB에서 처리 시 성능 및 확장성 한계',
          solution: 'PostgreSQL(사용자/종목)과 MongoDB(채팅/뉴스)를 분리하여 데이터 특성에 최적화된 저장소 아키텍처 설계 및 처리 속도 향상',
        },
      ],
      goals: [
        '팀원들의 Java 역량 향상을 위해 DDD(도메인 주도 설계)를 적용한 모범적인 코드 구조 제시',
        '테스트 코드 기반의 안정적인 개발 및 Setter 사용 지양을 통한 데이터 무결성 확보',
        'Swagger를 활용한 상세한 API 문서화로 팀 내 협업 효율 극대화',
      ],
      retrospective: {
        improvements: [
          '무상태성(Stateless) JWT 기반 인증 시스템의 보안 강화를 위한 Redis Blacklist 기반 로그아웃 무효화 전략 검토 중',
          'MSA 구조의 안정성 확보를 위한 서킷 브레이커(Resilience4j 등) 도입과 AI 서비스 장애 전파(Cascading Failure) 방지 설계 필요',
          'DDD 구조 적용 시 도메인 서비스가 인프라 계층에 직접 의존하게 된 경계 침범 이슈 발견 및 아키텍처 개선 필요',
        ],
        lessonsLearned: [
          'SSE와 비동기 처리를 결합한 효율적인 스트리밍 데이터 중계 아키텍처 설계 경험',
          'Polyglot Persistence(PostgreSQL, MongoDB, ChromaDB) 환경에서의 데이터 정합성 관리 역량 습득',
          '동료들에게 기술적 가이드를 제공하며 아키텍처 설계와 코드 품질 관리의 중요성을 깊이 체감',
        ],
      },
      followUp: {
        cases: [
          {
            problem: '채팅 요청이 트랜잭션 안에서 AI 서비스 응답을 기다려, 응답이 오거나 제한 시간(10분)이 지날 때까지 DB 커넥션을 쥐고 있었습니다. AI 서비스가 느려지면 커넥션 풀이 바닥날 수 있는 구조였습니다.',
            solution: 'DB 작업을 짧은 트랜잭션으로 나누고 외부 호출을 트랜잭션 밖으로 옮겼습니다. 일반 호출의 제한 시간은 스트림용과 분리했습니다(20초). 풀 크기 1인 테스트에서 고치기 전에는 다른 조회가 커넥션을 얻지 못했고, 고친 뒤에는 대기 중 점유 커넥션이 0입니다.',
          },
          {
            problem: '토론을 다시 시작하면 이전 스레드가 오지 않을 입력을 기다리며 남았고, 비동기 함수 안의 블로킹 대기가 이벤트 루프를 막았습니다.',
            solution: '토론 실행 하나의 상태를 묶어 종료 신호를 보내도록 하고 블로킹 대기를 없앴습니다. 응답 없는 스트림 5개를 연 테스트에서 이벤트 루프 지연(중앙값)이 약 4초에서 약 0.01초로 줄었습니다.',
          },
          {
            problem: '최종 코드에서 AI 토론의 검색(RAG)은 실행되지만 결과가 라이브러리가 무시하는 인자로 넘어가 모델 요청에 포함되지 않았습니다.',
            solution: '검색 결과를 요청 단위 메시지로 붙여 대화 기록에는 쌓이지 않게 고치고, 모델 호출 직전의 요청을 검사하는 테스트로 확인했습니다.',
          },
          {
            problem: '모델이 만든 SQL을 검사 없이 실행했습니다.',
            solution: '처음에는 토큰 단위로 검사했지만 별도 에이전트의 검토에서 우회가 두 차례 발견되어, PostgreSQL 파서의 구문 트리로 허용한 테이블과 함수의 단일 조회만 실행하도록 다시 썼습니다. 이 검사는 피해 범위를 줄이는 장치입니다. 근본 방어는 읽기 전용 DB 계정이며, 그 설정은 이번 변경에 포함하지 않았습니다.',
          },
        ],
      },
      architecture: { src: '/assets/projects/dollarinsight/dollarinsight-architecture.svg', description: '시스템 구성도' },
      screenshots: [
        { src: '/assets/projects/dollarinsight/dollarinsight-sequence.svg', description: 'SSE로 이어지는 페르소나 토론 흐름' },
        { src: '/assets/projects/dollarinsight/splash.webp', description: '실시간 데이터 기반의 지능형 기업 분석 메인 화면' },
        { src: '/assets/projects/dollarinsight/stock-chart.webp', description: '다양한 보조지표와 함께 제공되는 상세 주가 차트' },
        { src: '/assets/projects/dollarinsight/chat-room.webp', description: '투자 전문가 페르소나 AI와의 실시간 상담 및 토론' },
        { src: '/assets/projects/dollarinsight/prediction.webp', description: 'AI 모델을 활용한 향후 주가 변동성 예측 정보' },
        { src: '/assets/projects/dollarinsight/news-detail.webp', description: '사용자 맞춤형 정밀 뉴스 큐레이션 및 상세 내용' },
        { src: '/assets/projects/dollarinsight/persona-1.webp', description: '다양한 투자 성향을 가진 AI 페르소나 라인업' },
        { src: '/assets/projects/dollarinsight/change-ai-friend.webp', description: '나의 투자 성향에 맞는 AI 어시스턴트 자유 설정' },
      ],
    },
  },
  'wallet-slot': {
    title: 'Wallet Slot',
    shortDescription: '빈틈 Zero 금융 생활을 위한 스마트 자산 관리 서비스 / 삼성 청년 SW·AI 아카데미 특화 프로젝트',
    award: '삼성 청년 SW·AI 아카데미 특화 프로젝트 우수상',
    role: 'Backend',
    details: {
      fullDescription: '자신의 소비 지출에 무뎌진 사람들을 위해 슬롯(계좌 분할)을 자동 및 수동으로 관리해 주는 자산 관리 플랫폼입니다. 삼성 청년 SW·AI 아카데미 특화 프로젝트이며, 백엔드 1명, 프론트엔드 3명, 백엔드+인프라 1명, 데이터 1명 등 총 6인 팀으로 진행되었습니다. 백엔드 개발자로서 전체 아키텍처와 보안 설계를 담당했습니다. SSAFY 내부 금융망과 연동하여 실제 금융 환경과 유사한 경험을 제공하며, AI 기반 소비 리포트를 통해 계획적인 소비 습관 형성을 돕습니다.',
      features: [
        '마이데이터 기반 계좌 연동 및 60초 주기 거래 내역 동기화 (SSAFY 금융망 API)',
        'AWS KMS 및 AES-256을 활용한 계좌 정보 암호화 및 PIN/OTP 기반의 다중 보안 체계 구축',
        'AI 기반 소비 패턴 분석 및 월간 소비 리포트 자동 생성 파이프라인 (OpenAI API)',
        '영수증 OCR 인식을 통한 자동 가계부 입력 및 거래 분류 기능 (Naver CLOVA OCR)',
        'Nimbus JOSE/JWT를 활용한 디바이스 바인딩 인증 및 Refresh Token 회전(RTR) 구현',
        'Firebase Cloud Messaging(FCM)을 활용한 예산 초과 및 거래 발생 푸시 알림 (WebClient 비동기 호출로 발송)',
      ],
      challenges: [
        {
          problem: '단일 앱/DB 환경에서 실제 금융사의 물리적 계층 분리를 구현하기 어려운 한계',
          solution: '계정계 수준 보호를 위해 논리적 통제 적용 (AES 암호화, JWT 디바이스 바인딩, PIN pepper+BCrypt, KMS 기반 키 관리, OTP HMAC, Refresh Token JTI 관리)',
        },
        {
          problem: '베타 버전 피드백에서 단순 금액 정보만으로는 사용자 행동 변화를 이끌어내기 부족하다는 지적',
          solution: '구간별 거래를 집계하여 과지출 횟수, 자주 쓰는 분야, 개선 방안 등을 제시하는 AI 소비 리포트 파이프라인 구축 (JSON 강제 파싱 및 재시도 로직으로 안정화)',
        },
      ],
      goals: [
        '실제 금융 서비스 수준의 보안 및 운영 방식 구현',
        '개인정보 보호를 위한 강화된 인증/인가 및 암호화 체계 구축',
        '물리적 분리가 불가능한 환경에서 최선의 논리적 보안 대안 제시',
      ],
      retrospective: {
        improvements: [
          '대량의 카드 내역 로딩 속도 개선을 위한 폴링 최적화 및 비동기 구성 고도화 필요',
          '향후 게이트웨이, 서킷 브레이커, 읽기/쓰기 DB 분리 등 물리 분리 환경 고려 필요',
        ],
        lessonsLearned: [
          '금융 데이터 보안 아키텍처의 실제 설계 및 구현 경험 확보',
          'AI 모델 응답의 안정성을 높이기 위한 파이프라인 고도화 기법 습득',
          'WebClient(WebFlux)로 외부 API를 호출하며 비동기 논블로킹 통신 방식을 경험',
          '복잡한 비즈니스 로직(슬롯 관리, 거래 분류)의 도메인 모델링 경험',
        ],
      },
      followUp: {
        cases: [
          {
            problem: '60초 거래 동기화가 전체 사용자의 계좌를 트랜잭션 하나로 차례로 처리해, 금융망과 GPT 응답을 기다리는 동안 DB 커넥션과 행 잠금을 쥐고 있었습니다. 프로젝트 중에는 격리 수준을 낮춰 락 문제를 완화했지만 원인은 남아 있었고, 계좌 하나의 오류로 전체가 롤백되는 구조였습니다.',
            solution: '외부 호출을 트랜잭션 밖으로 옮기고, 계좌 단위의 짧은 트랜잭션과 동시 실행 상한(8)을 둔 병렬 처리로 바꿨습니다. 가짜 금융망 서버 기준(응답 100ms 가정, 계좌 40개)으로 동기화 1회가 약 5.1초에서 약 0.6초로 줄었고, 한 계좌의 실패가 다른 계좌를 막지 않는 것을 테스트로 고정했습니다.',
          },
          {
            problem: '거래 두 건을 서로 반대 방향의 슬롯으로 동시에 옮기면 두 요청이 슬롯 행을 반대 순서로 잠가 교착될 수 있었고, 동시에 수정하면 지출금액이 덮어써질 수 있었습니다. 서로 다른 사용자가 슬롯을 반대 순서로 편성할 때도, 모든 사용자가 함께 쓰는 슬롯 종류 행에서 같은 일이 생길 수 있었습니다.',
            solution: '두 스레드의 실행 순서를 통제한 테스트로 교착과 갱신 유실을 먼저 재현했습니다. 계좌 안의 변경은 계좌 행을 먼저 잠가 직렬화하고, 함께 쓰는 행은 원자적 UPDATE와 일정한 잠금 순서로 바꿨습니다. 내장 DB(H2) 기준이며 MySQL로는 검증하지 않았습니다.',
          },
          {
            problem: '계좌의 주인만 확인하고 함께 넘어온 거래와 슬롯이 그 계좌 것인지는 확인하지 않아 다른 계좌의 데이터에 접근할 수 있었고, PIN 실패 횟수는 예외와 함께 롤백되어 PIN 잠금이 걸리지 않았습니다.',
            solution: '대상의 소속까지 확인하도록 고치고, 실패 기록이 롤백되지 않게 했습니다. 각각 고치기 전에는 실패하는 테스트로 고정했습니다.',
          },
        ],
      },
      architecture: { src: '/assets/projects/walletslot/walletslot-architecture.svg', description: '시스템 구성도' },
      screenshots: [
        { src: '/assets/projects/walletslot/walletslot-sequence.svg', description: '거래 동기화와 푸시 알림 흐름' },
        { src: '/assets/projects/walletslot/dashboard-overview.webp', description: '소비 현황을 한눈에 파악하는 메인 대시보드' },
        { src: '/assets/projects/walletslot/dashboard-detailed-view.webp', description: '슬롯별 상세 예산 및 지출 내역' },
        { src: '/assets/projects/walletslot/divide-amount.webp', description: 'AI를 활용한 복합 결제 내역 금액 분할' },
        { src: '/assets/projects/walletslot/slot-detail.webp', description: '개별 슬롯의 소비 패턴 및 잔여 예산 확인' },
        { src: '/assets/projects/walletslot/spending-report-index.webp', description: 'AI 기반 월간 소비 리포트 분석 결과' },
        { src: '/assets/projects/walletslot/recommendation-result.webp', description: '사용자 소비 패턴 분석을 통한 맞춤형 슬롯 추천' },
        { src: '/assets/projects/walletslot/wishlist-main.webp', description: '목표 달성을 위한 위시리스트 및 저축 관리' },
        { src: '/assets/projects/walletslot/mydata-connect-complete.webp', description: '마이데이터 연동을 통한 전 금융권 자산 통합' },
        { src: '/assets/projects/walletslot/transaction-history.webp', description: '주기적으로 동기화되는 상세 거래 내역' },
        { src: '/assets/projects/walletslot/signup-complete.webp', description: '간편한 본인 인증 및 회원가입 프로세스 완료' },
      ],
    },
  },
  'promise-now': {
    title: 'Promise Now',
    shortDescription: '약속부터 만남까지 한 화면에서 함께하는 즐거움, 실시간 약속 관리 플랫폼 / 삼성 청년 SW·AI 아카데미 공통 프로젝트',
    award: '삼성 청년 SW·AI 아카데미 공통 프로젝트 우수상',
    role: 'Team Lead / Backend',
    details: {
      fullDescription: '약속 시간 조율부터 실제 만남까지의 모든 과정을 하나의 서비스에서 관리할 수 있는 실시간 협업 플랫폼입니다. 삼성 청년 SW·AI 아카데미 공통 프로젝트로 진행되었습니다. 백엔드 팀장으로서 실시간 위치 공유 리더보드, 비트마스크 기반 일정 조율 알고리즘, STOMP 기반 채팅 시스템 등 핵심 도메인 로직 설계를 주도했습니다. 특히 대규모 실시간 데이터 처리를 위해 Redis와 SFU 기반 WebRTC 아키텍처를 도입하여 성능을 최적화했습니다.',
      features: [
        'When2Meet 스타일의 30분 단위 비트마스크 기반 실시간 일정 조율 알고리즘 구현',
        'Redis Sorted Set과 Haversine 공식을 활용한 실시간 위치 공유 및 도착 리더보드 구축',
        'STOMP(WebSocket) 기반의 저지연 실시간 채팅 및 상태 업데이트 시스템',
        'Mediasoup(SFU) 기반의 고성능 다자간 화상 통화 서버 구축 및 연동',
        'Spring Security + OAuth2 기반의 소셜 로그인 및 JWT 보안 체계 수립',
        'QueryDSL을 활용한 타입 안정성이 보장된 동적 쿼리 최적화',
      ],
      challenges: [
        {
          problem: 'OpenVidu v2(Kurento 기반 SFU) 사용 시 4인 이상 화상 통화에서 서버 CPU 사용량이 크게 늘어 과부하 발생',
          solution: 'Mediasoup 기반 SFU로 전환하여 6인 동시 통화 기준 CPU 사용량을 49% 절감하고 평균 지연 시간을 50% 단축, 메모리 사용량도 7% 감소',
        },
        {
          problem: '실시간 위치 공유 시 참여자마다 10초 주기로 계속 올라오는 위치 데이터를 DB에 직접 저장할 경우 병목 발생 우려',
          solution: '위치와 진행률을 MySQL 대신 Redis(Hash, Sorted Set)에 저장하여 위치 갱신에 따른 DB 쓰기를 없애고 실시간 응답성(Sub-second) 확보',
        },
        {
          problem: '복잡한 다대다 일정 조율 로직 구현 시 수많은 날짜와 시간 데이터를 효율적으로 처리할 방법 필요',
          solution: '30분 단위의 시간 슬롯을 비트마스크(TimeData) 문자열로 관리하고, 이를 비트 연산 기반으로 누적 합산하는 Processor를 개발하여 연산 속도 및 저장 효율 극대화',
        },
      ],
      goals: [
        '약속의 전 과정을 끊김 없이 지원하는 실시간성 중심의 사용자 경험 제공',
        '실시간 통신 환경에서의 백엔드 부하 최적화 및 확장 가능한 아키텍처 구축',
        '팀장으로서 기술적 난제 해결 가이드라인 제시 및 일관된 코드 품질 유지',
      ],
      retrospective: {
        improvements: [
          '위치 공유 데이터의 휘발성을 고려한 Redis TTL 정밀 튜닝 및 장애 복구 시나리오 고도화 예정',
          '추후 마이크로서비스 아키텍처(MSA) 전환을 고려한 도메인 간 결합도 완화 필요',
        ],
        lessonsLearned: [
          'Redis 자료구조(Hash, Sorted Set, Strings)로 위치와 순위, 접속 상태를 저장하며 실시간 데이터 처리 방식을 경험',
          '비트마스크 기법을 활용하여 복잡한 비즈니스 로직(일정 조율)을 데이터 친화적으로 단순화하는 통찰력 확보',
          '같은 SFU라도 미디어 서버(Kurento, Mediasoup)에 따라 달라지는 성능을 지표로 직접 검증하며 시스템 아키텍처 결정이 성능에 미치는 영향을 깊이 이해',
        ],
      },
      followUp: {
        cases: [
          {
            problem: '순위를 Redis Sorted Set에 저장하고도 읽을 때 순서 없는 집합에 담아 순서가 사라졌고, 조회 방향은 점수 기준과 반대였으며, 화면에서는 순위와 참가자 이름이 어긋나 있었습니다.',
            solution: '순서를 보존해 읽도록 바꾸고 점수 규칙을 한곳에 모았습니다. 도착자는 도착한 순서대로 맨 위에, 이동 중인 참가자는 진행률 순으로 둡니다. 이동 중 기준은 남은 거리와 진행률 중 진행률을 유지했습니다. 남은 거리로 줄을 세우면 멀리서 출발한 사람이 계속 아래에 머물기 때문입니다. 화면은 서버가 준 순서로 순위를 매기고 이름은 참가자 번호로 찾습니다. 백엔드 변경은 Redis 없이 도는 단위 테스트로 검증했습니다.',
          },
          {
            problem: '방을 나가도 순위 데이터를 지우지 않아 나간 참가자가 순위에 계속 남았고, 참가할 때의 Redis 반영과 순위 전송은 DB 커밋 전에 실행됐습니다.',
            solution: '퇴장과 방 삭제 때 순위 데이터를 정리하고, Redis 반영과 전송을 커밋 뒤로 옮겨 커밋이 실패했는데 순위만 바뀌는 일이 없게 했습니다. 순위 변경과 합쳐 단위 테스트 30개로 검증했습니다.',
          },
        ],
      },
      architecture: { src: '/assets/projects/promisenow/promisenow-architecture.svg', description: '시스템 구성도' },
      screenshots: [
        { src: '/assets/projects/promisenow/promisenow-sequence.svg', description: '화상 통화에 참여하는 흐름' },
        { src: '/assets/projects/promisenow/landing.webp', description: '서비스 메인 랜딩 페이지' },
        { src: '/assets/projects/promisenow/room-selection.webp', description: '약속 방 선택 및 관리' },
        { src: '/assets/projects/promisenow/schedule-monthly.webp', description: '약속 일정 확인 및 조율' },
        { src: '/assets/projects/promisenow/schedule-weekly.webp', description: '주간 단위 상세 일정 조율' },
        { src: '/assets/projects/promisenow/schedule-modal.webp', description: '확정 일정 생성 및 수정' },
        { src: '/assets/projects/promisenow/map-view.webp', description: '실시간 위치 공유 및 지도 확인' },
        { src: '/assets/projects/promisenow/video-call-4p.webp', description: 'SFU 기반 고성능 다자간 화상 통화' },
        { src: '/assets/projects/promisenow/video-call-chat.webp', description: '화상 통화 중 실시간 채팅' },
        { src: '/assets/projects/promisenow/roulette.webp', description: '메뉴 선정을 위한 미니 게임(룰렛)' },
        { src: '/assets/projects/promisenow/settings.webp', description: '개인 및 약속 환경 설정' },
      ],
    },
  },
  'personal-portfolio': {
    title: '개인 포트폴리오 제작 & 웹 성능 극대화',
    shortDescription: 'Next.js 16과 Tailwind 4를 사용한 포트폴리오 구축 및 대용량 갤러리 이미지 성능 극대화',
    role: 'Frontend Developer / UI Designer',
    details: {
      fullDescription: '기존의 개인 포트폴리오 사이트를 React 19 및 Next.js 16 신규 스택으로 마이그레이션하고 GitHub Pages 정적 배포 환경에 맞추어 최적화했습니다. 초기 개발 이후 발생한 상세 팝업 오픈 시의 미세한 버벅임(Stuttering)을 해결하기 위해, 단순한 코드 수정을 넘어 프로젝트 전체의 아키텍처를 DDD/FSD 기반의 도메인 중심 구조로 전면 리팩토링했습니다. 또한 무거운 UI 요소에 지연 로딩을 적용하고, 이미지 경로와 ko/en 문구 짝을 검사하는 스크립트를 만들어 배포 전에 돌리도록 했습니다.',
      features: [
        'Next.js 16 App Router 기반 정적 페이지 빌드 및 GitHub Pages 배포 환경 구축 (output: export)',
        '도메인 중심 아키텍처(DDD/FSD) 도입을 통한 대규모 컴포넌트(Projects, History 등)의 관심사 분리 및 구조화',
        'next/dynamic을 활용한 헤비 UI(상세 모달, 갤러리 라이트박스) 지연 로딩(Lazy Loading) 구현으로 인터랙션 속도 개선',
        '이미지 경로와 ko/en 문구 짝을 검사하는 스크립트를 작성하고 배포 워크플로의 빌드 전 단계에서 실행',
        'Node.js 및 sharp 라이브러리를 연동한 이미지 -> WebP 일괄 변환/축소 자동화 스크립트 설계 및 구동',
      ],
      challenges: [
        {
          problem: '대용량 데이터(JSON)와 복잡한 UI 로직이 단일 파일에 밀집되어, 상세 정보 오픈 시 수천 개의 DOM 노드가 동시에 계산되며 발생하는 메인 스레드 병목 현상',
          solution: '컴포넌트 파편화 전략을 통해 데이터를 *-data.ts로 격리하고, UI를 기능 단위로 쪼개어 React.memo와 지연 로딩을 적용함으로써 렌더링 부하를 50% 이상 분산 및 제거',
        },
        {
          problem: 'Figma 디자인 도구에서 고해상도로 빌드된 개당 4MB~11MB 수준의 복잡한 SVG 스크린샷 자원들이 브라우저 렌더링 엔진에 치명적인 블로킹 효과 유발',
          solution: 'sharp를 사용한 일괄 변환 스크립트를 만들어 스크린샷을 13~64KB의 WebP로 바꾸고, 쓰지 않는 원본을 정리해 이미지 폴더 전체를 약 182MB에서 약 2.3MB로 줄여(98% 이상 절감) 해결',
        },
      ],
      goals: [
        '최신 프론트엔드 최적화 베스트 프랙티스를 적용하여 Lighthouse 성능 점수 극대화',
        '정적 배포 제약을 철저히 준수하면서도 React 최신 기능 및 동적인 UI 모션을 안정적으로 지원',
        '아키텍처 설계와 성능 튜닝을 아우르는 풀스택적 엔지니어링 역량 증명',
      ],
      retrospective: {
        improvements: [
          '리팩토링된 도메인 구조를 바탕으로 향후 추가되는 섹션에 대해서도 일관된 최적화 규칙 자동 적용 체계 유지',
          '검사 스크립트가 이미지 경로와 문구 짝만 확인하므로, 화면 깨짐과 접근성까지 자동으로 검사하도록 확장',
        ],
        lessonsLearned: [
          '단순한 기능 구현보다 중요한 것은 사용자가 체감하는 "부드러움"이며, 이를 위해 아키텍처 수준에서의 구조적 설계가 필수적임을 체감',
          '성능 문제는 감이 아닌 수치와 분석(Diagnosis)을 통해 접근해야 함을 깨닫고, 이를 해결하기 위한 자동화 도구 제작의 가치를 이해',
          '비대해진 코드를 쪼개고 지연 로딩을 적용하는 과정에서 React의 렌더링 메커니즘과 번들 최적화에 대한 깊이 있는 통찰 확보',
        ],
      },
    },
  },
}

const enProjectTranslations: Record<string, ProjectTranslation> = {
  'starty-aiot': {
    title: 'AI MC Starty',
    shortDescription: 'A 3D-printed AI voice chat figure that answers in a custom voice 3-4 seconds after being called / Prototype for official SSAFY YouTube shoots',
    role: 'AI Pipeline / Embedded',
    details: {
      fullDescription: 'A prototype of "Starty", a conversational AI mascot figure built for filming on the official SSAFY YouTube channel. I developed it on my own while working as a Practice Coach for the 15th class, from hardware selection through AI pipeline implementation, performance optimization, and handover documentation. The Raspberry Pi 4 inside the 3D-printed figure only handles wake word detection and audio input/output, while speech recognition (STT), response generation (LLM), and speech synthesis (TTS) run on a local PC server with a GPU, connected through gRPC bidirectional streaming.',
      features: [
        'Streamed 16kHz PCM audio in real time between the Raspberry Pi client and the local AI server over gRPC bidirectional streaming (HTTP/2)',
        'Trained a Korean wake word ("Starty") model based on openWakeWord and deployed it on-device as a single ONNX file in the 300KB range',
        'Streamed LLM responses and speech synthesis sentence by sentence, reaching 1.85-3.36 seconds from the end of speech to the start of the first audio transmission (server side)',
        'Streamed Claude Haiku over SSE through an internal LLM gateway, and designed prompts for the character persona, 6 emotion tags, and keyword-based knowledge injection',
        'Fine-tuned a GPT-SoVITS custom voice on 400 recorded sentences and set up multi-stage fallbacks such as MeloTTS and Edge-TTS',
        'Implemented beamforming channel extraction from the ReSpeaker 4-mic array, RMS-based silence detection (VAD), and a cooldown to prevent acoustic feedback',
        'Set up wireless hardware powered by a UPS battery, implemented a one-click self-diagnosis tool, and documented the run guide',
      ],
      challenges: [
        {
          problem: 'It took 18-20 seconds from the end of a question to the answer, which broke the flow of conversation. Per-stage timestamp logs showed the LLM and TTS were fine, but speech recognition (STT) alone took 16.5 seconds. The cause was having a multimodal LLM transcribe the audio',
          solution: 'Made a dedicated ASR engine the first choice, processed PCM directly in memory, and fell back to the previous method only on failure, cutting STT time by 94.4% to 0.92 seconds',
        },
        {
          problem: 'The wake word model I trained barely recognized the Korean word "Starty" (0% recall on the validation set). The false-positive penalty weight overwhelmed the mere 173 positive samples, so the model converged to outputting 0 for every input',
          solution: 'Expanded the Korean multi-speaker synthetic data, limited to the wake word alone, 23x to 4,000 samples including augmentation (parallel synthesis cut generation from over 15 minutes to 1 minute 34 seconds). Lowered the penalty weight and changed the training code to pick the checkpoint with the highest validation recall, reaching 40% recall on the validation set (extreme noise set) and at least 80% recognition of ordinary indoor speech',
        },
        {
          problem: 'Synthesizing the custom voice (GPT-SoVITS) took 8.5-11.82 seconds per answer, bringing the total wait to 11.6-14.2 seconds. The cause was not GPU performance but launch overhead: the decoder called hundreds of small CUDA kernels separately for every token',
          solution: 'Bundled each decoding step into a single CUDAGraph call and replaced the KV cache with fixed buffers, cutting a 300-step prediction from 11.12 to 0.58 seconds. Adding per-emotion reference audio caching and sentence-level streaming brought synthesis to 0.93-2.12 seconds per sentence, and the time from the end of speech to the start of the first audio transmission to 1.85-3.36 seconds (server side)',
        },
        {
          problem: 'Right after an answer played through the speaker, the wake word was detected again without anyone calling, causing an endless conversation loop. The cause was the microphone reopening before playback finished and picking up the figure\'s own voice',
          solution: 'Calculated the actual playback time from the number of PCM bytes sent and waited until it finished, then flushed the buffer when reopening the microphone and added a 1.2-second cooldown to block self-triggering',
        },
      ],
      goals: [
        'A natural voice conversation where the answer comes back within a few seconds of calling',
        'A split of roles between the device and the server that works within the figure\'s size, heat, and battery limits',
        'Documentation and a reproducible run environment that the next person in charge can take over and build on',
      ],
      retrospective: {
        improvements: [
          'The single-turn structure cannot remember earlier exchanges, so multi-turn context memory is needed',
          'Knowledge injection relies on manually registered keywords, so it needs to be extended with RAG or search',
          'UPS battery level monitoring is not yet connected to real measurements, so I2C-based measurement needs to be implemented',
        ],
        lessonsLearned: [
          'The cause of the perceived latency was in a different stage than expected, which confirmed that per-stage timestamp logs are needed to find bottlenecks',
          'Time to first audio matters more for natural conversation than total response time, which requires designing the whole pipeline around streaming',
          'Loosely coupling the LLM and TTS with multi-stage fallbacks keeps the service running even when a model or gateway changes',
          'From the proposal for non-developers to the handover document, I learned that documentation is part of the project',
        ],
      },
      architecture: { src: '/assets/projects/starty/starty-architecture-en.svg', description: 'Voice conversation pipeline connecting the device and the local AI server' },
      screenshots: [
        { src: '/assets/projects/starty/hardware-board.webp', description: 'Raspberry Pi 4 and UPS battery board that go inside the figure' },
        { src: '/assets/projects/starty/hardware-mic-array.webp', description: 'ReSpeaker 4-mic array board that handles voice input' },
        { src: '/assets/projects/starty/hardware-audio.webp', description: 'Mic array and speaker that connect to the Raspberry Pi' },
      ],
    },
  },
  'answer-with-song': {
    title: 'Answer with Song',
    shortDescription: 'A platform for emotional connection, sharing your mood with others through songs',
    role: 'Backend / Infra',
    details: {
      fullDescription: 'A service that recommends songs matching the user\'s current mood and lets users share them and connect with each other. On a team of 1 PM, 1 FE, 1 BE, and 1 Infra+BE, I was responsible for designing the backend architecture, building the CI/CD pipeline, and operating the cloud infrastructure. I aimed for Domain-Driven Design (DDD) and made data integrity and security the top priorities. In particular, I focused on building secure cookie-based authentication for a cross-origin environment.',
      features: [
        'Built secure HttpOnly/Secure cookie authentication with Spring Security and JWT',
        'Fix for keeping users authenticated across origins (CORS) with SameSite=None',
        'Database schema versioning and migration automation with Flyway',
        'Set up zero-downtime deployment with GitHub Actions and AWS CodeDeploy',
        'Large image upload optimization through Nginx reverse proxy settings',
      ],
      challenges: [
        {
          problem: 'While operating the infrastructure, hardcoded AWS Access Keys were at risk of exposure and cumbersome to manage',
          solution: 'Assigned an IAM Role (Instance Profile) to the EC2 instance and implemented DefaultCredentialsProvider fallback logic, completely removing sensitive information from the source code and strengthening security',
        },
        {
          problem: 'With the jjwt library, the server failed to start with a WeakKeyException when the secret key fell short of the security standard (less than 256-bit)',
          solution: 'Automated 32-byte (256-bit) base64 secret generation with openssl and switched to secure environment variable injection, raising the level of security',
        },
        {
          problem: 'Uploading high-resolution images from the frontend failed with a 413 Request Entity Too Large error because of the default Nginx limit (1MB)',
          solution: 'Adjusted client_max_body_size in Nginx and matched the Spring Boot multipart settings to support stable file uploads of around 10MB',
        },
      ],
      goals: [
        'Strengthen the emotional connection between users through music and provide a stable channel for communication',
        'Ensure the reliability of domain logic with test code and build a sustainable architecture',
        'Establish cloud resource management based on the Principle of Least Privilege (PoLP)',
      ],
      retrospective: {
        improvements: [
          'Shut the service down when the AWS Free Tier expired; migrating to cost-effective alternative infrastructure (on-premise or another cloud) still needs review',
          'Need to add user behavior log analysis with the ELK stack or CloudWatch Logs',
          'Make the data pipeline asynchronous and strengthen the caching strategy to improve recommendation engine performance',
        ],
        lessonsLearned: [
          'Learned the importance of designing infrastructure and expanding it in phases with cost constraints such as the Free Tier in mind',
          'Realized the danger of hardcoded credentials and gained a deep understanding of the modern cloud security model based on IAM Roles',
          'Confirmed in numbers how aligning settings between the infrastructure (Nginx, AWS) and the application (Spring) affects user experience',
          'Gained experience in efficiently resolving database synchronization issues in collaboration by versioning the database with Flyway',
        ],
      },
      architecture: { src: '/assets/projects/nodap/nodap-architecture-en.svg', description: 'System architecture' },
      screenshots: [
        { src: '/assets/projects/nodap/landing.webp', description: 'Main landing page' },
        { src: '/assets/projects/nodap/album.webp', description: 'List of mood albums for each user' },
        { src: '/assets/projects/nodap/inside-album.webp', description: 'Track list in the album detail view' },
        { src: '/assets/projects/nodap/create-album.webp', description: 'Creating a new mood album' },
        { src: '/assets/projects/nodap/create-cover.webp', description: 'Setting the album cover image' },
        { src: '/assets/projects/nodap/create-category.webp', description: 'Sorting by mood category' },
        { src: '/assets/projects/nodap/add-song.webp', description: 'Adding and managing songs in an album' },
      ],
    },
  },
  'dollar-insight': {
    title: 'Dollar Insight',
    shortDescription: 'Smart U.S. stock investing with AI / SSAFY Autonomous Project',
    role: 'Backend',
    details: {
      fullDescription: 'A service that offers a guide for people new to U.S. stocks and lets them gain investment insights by talking with AI assistants that have different personas. It was a SSAFY autonomous project, and I was responsible for designing the backend architecture and building the AI streaming bridge. I set up a multi-database environment to process large volumes of structured and unstructured data.',
      features: [
        'Built a 3-tier SSE (Server-Sent Events) streaming bridge across Flutter, Spring, and FastAPI',
        'Real-time group chat and debate with multiple AI personas (famous investors, etc.)',
        'Efficient management of large volumes of chat messages and news data in MongoDB',
        'News articles and Reddit posts embedded and stored in ChromaDB (Vector DB), with similarity search results used as supporting data for company and news analysis',
        'Reliable database migration management with Flyway',
        'Set up simple login through Kakao/Google OAuth and JWT-based security',
      ],
      challenges: [
        {
          problem: 'AI responses flow mostly one way, so the initial WebSocket implementation consumed unnecessary resources (memory, threads) and complicated the security settings',
          solution: 'Switched to SSE (Server-Sent Events) for lightweight one-way streaming. Implemented Last-Event-ID based replay of missed messages on the server, and simplified standard HTTP security header handling',
        },
        {
          problem: 'When Spring relayed AI responses from FastAPI in the BFF structure, the message-saving logic blocked streaming and caused delays',
          solution: 'Implemented a bridge that subscribes to /stream with WebClient (WebFlux) and relays it immediately with SseEmitter. Optimized streaming performance by saving AI messages and updating sessions asynchronously with CompletableFuture',
        },
        {
          problem: 'Handling stock price data (structured) and chat/news data (unstructured) in a single DB limited performance and scalability',
          solution: 'Designed a storage architecture optimized for each type of data by separating PostgreSQL (users/stocks) and MongoDB (chat/news), and improved processing speed',
        },
      ],
      goals: [
        'Present an exemplary code structure based on DDD (Domain-Driven Design) to help teammates improve their Java skills',
        'Ensure data integrity through stable, test-based development and by avoiding Setters',
        'Maximize team collaboration efficiency with detailed API documentation in Swagger',
      ],
      retrospective: {
        improvements: [
          'Reviewing a Redis Blacklist-based logout invalidation strategy to strengthen the security of the stateless JWT authentication system',
          'Need to introduce circuit breakers (such as Resilience4j) for the stability of the microservices architecture and design against cascading failures from the AI service',
          'Found a boundary violation where domain services came to depend directly on the infrastructure layer while applying DDD, so the architecture needs improvement',
        ],
        lessonsLearned: [
          'Gained experience designing an efficient streaming data relay architecture that combines SSE and asynchronous processing',
          'Learned to manage data consistency in a Polyglot Persistence environment (PostgreSQL, MongoDB, ChromaDB)',
          'Came to deeply appreciate the importance of architecture design and code quality management while giving colleagues technical guidance',
        ],
      },
      followUp: {
        cases: [
          {
            problem: 'Chat requests waited for the AI service inside a transaction, holding a DB connection until the response arrived or the 10-minute timeout passed. If the AI service slowed down, the connection pool could run dry.',
            solution: 'The DB work was split into short transactions and the external call moved outside them. Regular calls now have their own timeout (20s), separate from the stream. In a test with a pool of one, other queries could not get a connection before the fix; after it, no connection is held while waiting.',
          },
          {
            problem: 'Restarting a debate left the previous thread waiting for input that would never come, and a blocking wait inside an async function stalled the event loop.',
            solution: 'Each debate run now keeps its state together so it can be signaled to stop, and the blocking wait was removed. In a test with five idle streams open, the median event-loop delay dropped from about 4s to about 0.01s.',
          },
          {
            problem: "In the final code the debate flow's retrieval (RAG) step ran, but its results were passed in an argument the library ignores, so they never reached the model request.",
            solution: 'The results are now attached as a per-request message so they do not pile up in the conversation history, confirmed by a test that inspects the request right before the model call.',
          },
          {
            problem: 'SQL generated by the model was executed without any check.',
            solution: 'It started as a token-level check, but a separate agent\'s review found bypasses twice, so it was rewritten on top of the PostgreSQL parser\'s syntax tree: only a single query over allowed tables and functions runs. This check limits the damage. The real defense is a read-only DB account, which is not part of this change.',
          },
        ],
      },
      architecture: { src: '/assets/projects/dollarinsight/dollarinsight-architecture.svg', description: 'System architecture' },
      screenshots: [
        { src: '/assets/projects/dollarinsight/dollarinsight-sequence.svg', description: 'Sequence: persona debate over SSE' },
        { src: '/assets/projects/dollarinsight/splash.webp', description: 'Main screen for intelligent company analysis based on real-time data' },
        { src: '/assets/projects/dollarinsight/stock-chart.webp', description: 'Detailed stock price chart with various technical indicators' },
        { src: '/assets/projects/dollarinsight/chat-room.webp', description: 'Real-time consultation and debate with AI investment expert personas' },
        { src: '/assets/projects/dollarinsight/prediction.webp', description: 'Stock price volatility forecast using an AI model' },
        { src: '/assets/projects/dollarinsight/news-detail.webp', description: 'Precise, personalized news curation and article details' },
        { src: '/assets/projects/dollarinsight/persona-1.webp', description: 'Lineup of AI personas with different investment styles' },
        { src: '/assets/projects/dollarinsight/change-ai-friend.webp', description: 'Freely choosing the AI assistants that match my investment style' },
      ],
    },
  },
  'wallet-slot': {
    title: 'Wallet Slot',
    shortDescription: 'Smart asset management service for a gap-free financial life / SSAFY Specialized Project',
    award: 'SSAFY Specialized Project Excellence Award',
    role: 'Backend',
    details: {
      fullDescription: 'An asset management platform that manages slots (divisions of an account) automatically and manually for people who have grown numb to their own spending. It was a SSAFY specialized project built by a team of 6: 1 BE, 3 FE, 1 BE+Infra, and 1 Data. As a backend developer, I was responsible for the overall architecture and security design. The platform connects to the SSAFY internal financial network to provide an experience similar to a real financial environment, and its AI-based spending reports help users form planned spending habits.',
      features: [
        'MyData-based account linking and transaction history sync every 60 seconds (SSAFY financial network API)',
        'Encrypted account information with AWS KMS and AES-256 and built multi-layered security based on PIN/OTP',
        'AI-based spending pattern analysis and an automated monthly spending report pipeline (OpenAI API)',
        'Automatic household ledger entry and transaction classification from receipt OCR (Naver CLOVA OCR)',
        'Implemented device-binding authentication and Refresh Token Rotation (RTR) with Nimbus JOSE/JWT',
        'Push notifications for budget overruns and transactions via Firebase Cloud Messaging (FCM), sent with asynchronous WebClient calls',
      ],
      challenges: [
        {
          problem: 'A single app/DB environment made it difficult to implement the physical layer separation of real financial companies',
          solution: 'Applied logical controls for protection at the level of a core banking system (AES encryption, JWT device binding, PIN pepper+BCrypt, KMS-based key management, OTP HMAC, Refresh Token JTI management)',
        },
        {
          problem: 'Feedback on the beta version pointed out that amounts alone were not enough to change user behavior',
          solution: 'Built an AI spending report pipeline that aggregates transactions by interval and presents the number of overspending instances, frequent spending areas, and suggestions for improvement (stabilized with forced JSON parsing and retry logic)',
        },
      ],
      goals: [
        'Implement security and operations at the level of real financial services',
        'Build stronger authentication/authorization and encryption to protect personal information',
        'Present the best logical security alternative in an environment where physical separation is not possible',
      ],
      retrospective: {
        improvements: [
          'Need to optimize polling and refine the asynchronous setup to load large card histories faster',
          'Need to consider a physically separated environment in the future, including a gateway, circuit breakers, and read/write DB separation',
        ],
        lessonsLearned: [
          'Gained hands-on experience designing and implementing a financial data security architecture',
          'Learned techniques for refining the pipeline to make AI model responses more stable',
          'Learned how asynchronous non-blocking communication works by calling external APIs with WebClient (WebFlux)',
          'Gained experience in domain modeling for complex business logic (slot management, transaction classification)',
        ],
      },
      followUp: {
        cases: [
          {
            problem: 'The 60-second transaction sync processed every user\'s accounts one by one inside a single transaction, holding a DB connection and row locks while it waited for the financial network and GPT. During the project the lock issue was eased by lowering the isolation level, but the cause remained, and one failing account would roll back the whole run.',
            solution: 'External calls were moved outside the transaction, and the sync now runs short per-account transactions in parallel with a concurrency cap of 8. Against a fake financial-network server (assuming 100ms responses, 40 accounts), one sync went from about 5.1s to about 0.6s, and tests pin that one account\'s failure no longer blocks the others.',
          },
          {
            problem: 'Moving two transactions to each other\'s slots at the same time could make the two requests lock the slot rows in opposite order and deadlock, and concurrent edits could overwrite the spent amount. The same could happen on the slot-type rows shared by all users when two users set up slots in opposite order.',
            solution: 'The deadlock and the lost updates were first reproduced with tests that control the order of two threads. Changes within an account now lock the account row first so they run one at a time, and the shared rows use atomic UPDATEs with a consistent lock order. This was verified on an embedded DB (H2), not on MySQL.',
          },
          {
            problem: 'Only the account\'s owner was checked, not whether the transaction or slot passed along belonged to that account, so data in another account could be reached. PIN failure counts were rolled back together with the exception, so the PIN lockout never triggered.',
            solution: 'The target rows are now checked to belong to the account, and the failure record survives the rollback. Each fix is pinned by a test that fails on the old code.',
          },
        ],
      },
      architecture: { src: '/assets/projects/walletslot/walletslot-architecture.svg', description: 'System architecture' },
      screenshots: [
        { src: '/assets/projects/walletslot/walletslot-sequence.svg', description: 'Sequence: transaction sync and push' },
        { src: '/assets/projects/walletslot/dashboard-overview.webp', description: 'Main dashboard showing spending status at a glance' },
        { src: '/assets/projects/walletslot/dashboard-detailed-view.webp', description: 'Detailed budget and spending history by slot' },
        { src: '/assets/projects/walletslot/divide-amount.webp', description: 'Splitting the amount of a combined payment using AI' },
        { src: '/assets/projects/walletslot/slot-detail.webp', description: 'Spending patterns and remaining budget of an individual slot' },
        { src: '/assets/projects/walletslot/spending-report-index.webp', description: 'Results of the AI-based monthly spending report' },
        { src: '/assets/projects/walletslot/recommendation-result.webp', description: 'Personalized slot recommendations based on spending pattern analysis' },
        { src: '/assets/projects/walletslot/wishlist-main.webp', description: 'Wishlist and savings management for reaching goals' },
        { src: '/assets/projects/walletslot/mydata-connect-complete.webp', description: 'Assets across all financial sectors brought together through MyData' },
        { src: '/assets/projects/walletslot/transaction-history.webp', description: 'Detailed transaction history synchronized periodically' },
        { src: '/assets/projects/walletslot/signup-complete.webp', description: 'Simple identity verification and sign-up completed' },
      ],
    },
  },
  'promise-now': {
    title: 'Promise Now',
    shortDescription: 'The joy of making plans and meeting up on one screen, a real-time meetup management platform / SSAFY Common Project',
    award: 'SSAFY Common Project Excellence Award',
    role: 'Team Lead / Backend',
    details: {
      fullDescription: 'A real-time collaboration platform where the whole process, from agreeing on a time to actually meeting, can be managed in one service. It was a SSAFY common project. As the backend team lead, I led the design of core domain logic, including the real-time location sharing leaderboard, the bitmask-based scheduling algorithm, and the STOMP-based chat system. In particular, I optimized performance by introducing Redis and an SFU-based WebRTC architecture for large-scale real-time data processing.',
      features: [
        'Implemented a When2Meet-style real-time scheduling algorithm based on bitmasks in 30-minute units',
        'Built real-time location sharing and an arrival leaderboard with Redis Sorted Set and the Haversine formula',
        'Low-latency real-time chat and status update system based on STOMP (WebSocket)',
        'Setup and integration of a high-performance multi-party video call server based on Mediasoup (SFU)',
        'Set up social login and JWT-based security with Spring Security and OAuth2',
        'Type-safe dynamic query optimization with QueryDSL',
      ],
      challenges: [
        {
          problem: 'With OpenVidu v2 (a Kurento-based SFU), server CPU usage rose sharply in video calls with four or more participants, overloading the server',
          solution: 'Switched to a Mediasoup-based SFU, cutting CPU usage by 49%, average latency by 50%, and memory usage by 7% in six-person calls',
        },
        {
          problem: 'With real-time location sharing, each participant keeps sending location data every 10 seconds, and saving it directly to the DB risked creating a bottleneck',
          solution: 'Stored location and progress in Redis (Hash, Sorted Set) instead of MySQL, removing DB writes from location updates and achieving real-time responsiveness (Sub-second)',
        },
        {
          problem: 'Implementing complex many-to-many scheduling logic required an efficient way to process large amounts of date and time data',
          solution: 'Managed 30-minute time slots as bitmask (TimeData) strings and developed a Processor that adds them up with bit operations, maximizing computation speed and storage efficiency',
        },
      ],
      goals: [
        'Provide a real-time user experience that supports the whole process of getting together without interruption',
        'Optimize backend load in real-time communication environments and build a scalable architecture',
        'Provide guidelines for solving technical challenges and maintain consistent code quality as team lead',
      ],
      retrospective: {
        improvements: [
          'Plan to fine-tune Redis TTL for volatile location sharing data and improve failure recovery scenarios',
          'Need to loosen coupling between domains with a future move to Microservices Architecture (MSA) in mind',
        ],
        lessonsLearned: [
          'Stored locations, rankings, and online status in Redis data structures (Hash, Sorted Set, Strings) and learned how real-time data is handled',
          'Gained insight into simplifying complex business logic (scheduling) into a data-friendly form with bitmasks',
          'Verified with metrics how performance differs between media servers (Kurento, Mediasoup) even within the same SFU model, and gained a deep understanding of how system architecture decisions affect performance',
        ],
      },
      followUp: {
        cases: [
          {
            problem: 'Rankings were stored in a Redis Sorted Set but read into an unordered set, so the order was lost. The read direction was also the opposite of the scoring order, and on screen the ranks and participant names did not match.',
            solution: 'The read now preserves order, and the scoring rules live in one place. Arrived participants come first in order of arrival, and those still on the way are ordered by progress. Between remaining distance and progress, progress was kept, because ordering by remaining distance keeps anyone who started far away at the bottom. The screen now ranks in the order the server sends and looks up names by participant ID. The backend changes were verified with unit tests that run without Redis.',
          },
          {
            problem: 'Leaving a room did not clear the ranking data, so participants who left stayed in the ranking, and on joining, the Redis update and ranking broadcast ran before the DB commit.',
            solution: 'Ranking data is now cleaned up when someone leaves or a room is deleted, and the Redis update and broadcast run after the commit, so the ranking can no longer change when the commit fails. Together with the ranking changes, this is covered by 30 unit tests.',
          },
        ],
      },
      architecture: { src: '/assets/projects/promisenow/promisenow-architecture.svg', description: 'System architecture' },
      screenshots: [
        { src: '/assets/projects/promisenow/promisenow-sequence.svg', description: 'Sequence: joining a video call' },
        { src: '/assets/projects/promisenow/landing.webp', description: 'Main landing page' },
        { src: '/assets/projects/promisenow/room-selection.webp', description: 'Selecting and managing meetup rooms' },
        { src: '/assets/projects/promisenow/schedule-monthly.webp', description: 'Checking and coordinating meetup schedules' },
        { src: '/assets/projects/promisenow/schedule-weekly.webp', description: 'Detailed scheduling by week' },
        { src: '/assets/projects/promisenow/schedule-modal.webp', description: 'Creating and editing confirmed schedules' },
        { src: '/assets/projects/promisenow/map-view.webp', description: 'Real-time location sharing and map view' },
        { src: '/assets/projects/promisenow/video-call-4p.webp', description: 'SFU-based high-performance multi-party video call' },
        { src: '/assets/projects/promisenow/video-call-chat.webp', description: 'Real-time chat during a video call' },
        { src: '/assets/projects/promisenow/roulette.webp', description: 'Mini game (roulette) for picking a menu' },
        { src: '/assets/projects/promisenow/settings.webp', description: 'Personal and meetup settings' },
      ],
    },
  },
  'personal-portfolio': {
    title: 'Personal Portfolio & Maximizing Web Performance',
    shortDescription: 'Built a portfolio with Next.js 16 and Tailwind 4 and maximized the performance of large gallery images',
    role: 'Frontend Developer / UI Designer',
    details: {
      fullDescription: 'I migrated my existing personal portfolio site to a new stack of React 19 and Next.js 16 and optimized it for static deployment on GitHub Pages. To resolve the slight stuttering that appeared when opening detail pop-ups after initial development, I went beyond simple code changes and fully refactored the entire project architecture into a domain-centered structure based on DDD/FSD. I also applied lazy loading to heavy UI elements and wrote a script that checks image paths and ko/en copy pairs, which runs before every deployment.',
      features: [
        'Set up static page builds with the Next.js 16 App Router and deployment to GitHub Pages (output: export)',
        'Introduced a domain-centered architecture (DDD/FSD) to separate concerns and structure large components (Projects, History, etc.)',
        'Implemented lazy loading for heavy UI (detail modals, gallery lightbox) with next/dynamic, improving interaction speed',
        'Wrote a script that checks image paths and ko/en copy pairs and runs it before the build in the deployment workflow',
        'Designed and ran an automation script that batch-converts and resizes images to WebP with Node.js and the sharp library',
      ],
      challenges: [
        {
          problem: 'Large data (JSON) and complex UI logic were concentrated in a single file, so opening the details calculated thousands of DOM nodes at once and caused a main thread bottleneck',
          solution: 'Isolated data into *-data.ts through a component fragmentation strategy, split the UI into functional units, and applied React.memo and lazy loading, distributing and removing at least 50% of the rendering load',
        },
        {
          problem: 'Complex SVG screenshots of 4MB to 11MB each, built in high resolution in Figma, critically blocked the browser rendering engine',
          solution: 'Wrote a batch conversion script with sharp that turned the screenshots into 13 to 64KB WebP files, and removed unused originals, shrinking the whole image folder from about 182MB to about 2.3MB (over 98% smaller)',
        },
      ],
      goals: [
        'Maximize the Lighthouse performance score by applying the latest frontend optimization best practices',
        'Support the latest React features and dynamic UI motion reliably while strictly following static deployment constraints',
        'Demonstrate full-stack engineering skills spanning architecture design and performance tuning',
      ],
      retrospective: {
        improvements: [
          'Keep consistent optimization rules automatically applied to sections added in the future, based on the refactored domain structure',
          'Extend the check script, which currently covers only image paths and copy pairs, to automatically catch broken layouts and accessibility issues',
        ],
        lessonsLearned: [
          'Realized that the "smoothness" users feel matters more than simply implementing features, and that structural design at the architecture level is essential to it',
          'Realized that performance problems should be approached through numbers and analysis (Diagnosis), not intuition, and understood the value of building automation tools to solve them',
          'Gained deep insight into React\'s rendering mechanism and bundle optimization while splitting up bloated code and applying lazy loading',
        ],
      },
    },
  },
}

export const getProjectsData = (lang: Locale): Project[] => {
  const translations = lang === 'ko' ? koProjectTranslations : enProjectTranslations
  
  return baseProjectsData.map(base => ({
    ...base,
    ...translations[base.id]
  }))
}
