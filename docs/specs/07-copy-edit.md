# 문구 교정

사이트 문구의 표현을 다듬는다. 내용은 바꾸지 않는다.

## 배경

- 영어 문구에 번역투가 많다. 예: 약속 시간 조율이 `coordination of promise time`, 무뎌진 소비 습관이 `indifferent to their consumption expenditures`.
- 한국어 문구에 섞인 표기(`하나의 service에서`), 오탈자, 프로젝트마다 다른 문체가 있다.
- 스타티 프로젝트의 문구만 최근에 다시 쓰여, 나머지 프로젝트와 결이 다르다.

## 요구사항

**COPY-E1** 바꾸지 않는 것.

- 사실과 수치: 숫자, 기간, 인원, 기술 이름, 버전, 수상 내역, 고유명사는 그대로 둔다. 문장을 고치면서 사실을 더하거나 빼거나 강하게 만들지 않는다(예: "개선"을 "대폭 개선"으로, "참여"를 "주도"로 바꾸지 않는다).
- 사용자가 직접 쓸 글: `hero.lead`, `hero.typingSequence`, `skills.ai`(label, title, lead, notes), `about.story`의 ko. 이 글들의 en은 ko가 바뀔 때 함께 바꾸므로 지금은 손대지 않는다.
- 스타티 프로젝트의 ko 문구(최근에 검토를 거쳤다). en은 교정 대상이다.
- 키 이름, 배열의 항목 수와 순서, 이미지 경로, 링크.
- 사이트 컨셉으로 일부러 영어인 것: 섹션 제목(`About Me`, `History`), Jira 용어(`Epic`, `ISSUES`, `In Progress`), 이슈 키, 태그.

**COPY-E2** 영어.

- 대상: `lib/dictionaries/en.ts`, `projects-data.ts`·`history-data.ts`·`gallery-data.ts`의 en.
- 영어권 개발자의 포트폴리오로 자연스럽게 읽히게 한다. 한국어를 단어 단위로 옮긴 표현, 어색한 명사 나열, 잘못된 관사와 전치사를 고친다.
- 성과를 적는 줄은 과거형 동사로 시작한다(`Designed …`, `Reduced … by 94.4%`). 한 프로젝트 안에서 시제와 주어를 맞춘다.
- 예외: `features` 가운데 서비스의 기능을 설명하는 줄(ko가 `…기능`, `…추천`, `…알림`, `…시스템`처럼 기능 명사로 끝나는 줄)은 명사구로 둔다. 팀 프로젝트에서 다른 팀원이 만든 기능까지 본인이 구현한 것처럼 읽히면 안 된다. ko가 `…구현`, `…구축`, `…수립`처럼 본인이 한 일로 끝나는 줄만 과거형 동사로 쓴다(독립 검토의 차단 지적, 2026-12-24).
- 마케팅 말투를 쓰지 않는다(`cutting-edge`, `seamless`, `leverage`, `robust`, `passionate` 등). 한국어 원문에 없는 수식어를 더하지 않는다.
- 고유 표기를 맞춘다: `SSAFY`, `Samsung Software AI Academy for Youth`의 공식 표기(현재 사이트의 표기가 여러 가지면 하나로 통일하고 무엇으로 통일했는지 보고한다), `Practice Coach`, `Spring Boot`, `GitHub`, `WebRTC`, `CI/CD`.
- 뜻이 모호해 원문(ko)만으로 판단할 수 없는 문장은 고치지 말고 목록으로 보고한다.

**COPY-E3** 한국어.

- 대상: `lib/dictionaries/ko.ts`, 위 데이터 파일의 ko(COPY-E1에서 뺀 것 제외).
- 오탈자, 띄어쓰기, 영어가 섞여 들어간 표기(`service`)를 고친다.
- 프로젝트 문구의 문체를 맞춘다. 기능과 해결을 적는 줄은 지금 가장 많이 쓰인 명사형 끝맺음(`…구현`, `…단축`, `…설계`)으로, 소개 글은 `…입니다` 체로 둔다. 문체만 바꾸고 내용은 그대로다.
- 한 문장이 지나치게 길면 둘로 나눈다. 내용은 그대로다.
- 기술 용어 표기를 맞춘다(같은 기술을 한 곳에서는 한글, 다른 곳에서는 영어로 적은 경우 더 많이 쓰인 쪽으로).

**COPY-E4** 검증.

- 바꾼 문자열마다 전후를 표로 남긴다(파일, 키나 위치, 전, 후, 이유 한마디). 메인 세션과 검토자가 이 표로 사실이 바뀌지 않았는지 확인한다. 표는 저장소가 아니라 스크래치패드에 파일로 쓴다.
- 교정 전후 각 파일에서 숫자(정규식 `\\d+(\\.\\d+)?%?`로 뽑은 목록)를 비교해, 사라지거나 새로 생긴 숫자가 없는지 스크립트로 확인한다. 차이가 있으면 이유를 적는다.
- `node scripts/check-content.mjs`, `tsc`, 빌드가 통과한다.

## 사용자가 확인해 준 사실 (2026-12-24)

교정 중 원문이 모호해 남겨 둔 곳을 사용자가 답해 주었고, ko와 en에 반영했다.

| 항목 | 사실 | 반영 |
|---|---|---|
| 13기 수상 | 공통 프로젝트도 우수상을 받았다 | Promise Now에 `award` 추가(ko `삼성 청년 SW·AI 아카데미 공통 프로젝트 우수상`). 특화(Wallet Slot) 수상은 기존대로 둔다 |
| 갤러리의 기수 | 사용자는 13기다 | 런치 어택과 대전 투어 영상의 `11기`를 `13기`로 |
| Dollar Insight의 Resilience4j | 도입하지 않았다 | 한 일처럼 읽히던 문장을 앞으로 필요한 일로 바꿈 |
| Promise Now의 507ms → 258ms | 서버 부하가 아니라 지연 시간이다 | `지연 시간을 507ms에서 258ms로 49% 단축`으로 합침. 겹치던 `50% 단축`은 뺌 (2026-12-24 COPY-E8로 대체: README 기준으로 258은 CPU 점유율이다. 2026-12-26 COPY-E11: 이 절대값은 더 쓰지 않고 비율만 남긴다) |
| 노래로 답해줘 | 서비스를 종료했다 | `서비스 종료, … 이전 검토 필요`로 |
| 포트폴리오의 렌더링 부하 | `약`을 뺀다 | `50% 이상` |
| 밋업 인터뷰 #1 | 교육생 대표로 인터뷰를 받았다 | `교육생 대표로 참여한 인터뷰` |
| 노래로 답해줘의 ELK, CloudWatch Logs | 쓰지 않았다 | `고도화 예정`을 `도입 필요`로 |
| SSAFY 영어 정식 명칭 | AI를 넣는다 | `Samsung Software·AI Academy For Youth (SSAFY)` |

## 포트폴리오 프로젝트 항목을 지금의 사실로 (2026-12-24)

**COPY-E5** `personal-portfolio` 항목의 설명 가운데 지금 저장소와 맞지 않는 것을 고친다. 사용자 결정: 당시 기록으로 두지 않고 지금의 사실에 맞춘다. 근거는 저장소 기록과 현재 파일로 확인한 것만 쓴다.

| 항목 | 확인한 사실 | 반영 |
|---|---|---|
| 기술 스택의 `Zustand` | `package.json` 기록 어디에도 없다 | 빼고, 실제로 쓰는 `Framer Motion`을 넣는다 |
| GitHub 링크 | 이 사이트의 저장소는 `NaldonStudy/NaldonStudy.github.io`다 | 링크를 이 저장소로 |
| 지연 로딩 대상 `(모달, 상세 탭)` | 탭은 없어졌다. `next/dynamic`은 상세 모달과 갤러리 라이트박스에 쓴다 | `(상세 모달, 갤러리 라이트박스)`로. 재지 않은 `획기적`은 뺀다 |
| 커스텀 Validator 스크립트 | 저장소에 있었던 적이 없다. 지금 있는 것은 이미지 경로와 ko/en 문구 짝을 검사하는 `scripts/check-content.mjs`이고, 배포 워크플로의 빌드 전에 돈다 | 그 스크립트로 바꿔 적는다(기능 줄과 소개 문단) |
| SVG → WebP 스크립트 | 지금 스크립트는 SVG, PNG, JPG를 WebP로 바꾸고 줄인다 | `이미지 -> WebP`로 |
| GPU 가속 문구 | `transform-gpu`, `will-change-transform`을 쓰는 코드가 없다 | 줄을 뺀다 |
| 스크린샷 용량 `10~20KB`, `평균 98%` | 지금 스크린샷은 13~64KB다. 이미지 폴더 전체는 약 182MB(349개)에서 약 2.3MB(75개)가 됐다 | 두 수치로 바꾼다. 절감률은 폴더 전체 기준 `98% 이상` |
| 개선 방안의 "스크립트를 CI/CD에 통합" | 이미 배포 워크플로에 들어가 있다 | 아직 남은 일(화면 깨짐과 접근성 검사 자동화)로 바꾼다 |

`React.memo`와 지연 로딩, `50% 이상`(사용자 확인), 기간, 역할, 제목, 목표는 그대로 둔다.

## 코드와 다른 프로젝트 문구 (2026-12-24)

**COPY-E6** 시퀀스 다이어그램을 그리려고 각 프로젝트 저장소의 코드를 읽다가, 사이트 문구가 코드와 다른 곳을 찾았다. 코드에서 직접 확인한 것만 고친다. ko와 en을 함께 고치고, 아래 표의 문장을 그대로 쓴다. 위치는 `components/organisms/projects-section/projects-data.ts`이다.

| 프로젝트 | 확인한 사실 (원문) | 지금 문구 | 바꿀 문구 |
|---|---|---|---|
| Dollar Insight, SSE 전환의 solution | 서버는 `Last-Event-ID`로 놓친 메시지를 다시 보내는 코드가 있다(`ChatServiceImpl.replayMissedMessages`). 앱 화면은 그 값을 넘기지 않는다 | ko `…구현. 재연결 및 유실 복구 내장 기능을 활용하고, HTTP 표준 보안 헤더 처리를 간소화` | ko `SSE(Server-Sent Events)로 전환하여 가벼운 단방향 스트리밍 구현. 서버에 Last-Event-ID 기반 누락 메시지 재전송을 구현하고, HTTP 표준 보안 헤더 처리를 간소화` / en `Switched to SSE (Server-Sent Events) for lightweight one-way streaming. Implemented Last-Event-ID based replay of missed messages on the server, and simplified standard HTTP security header handling` |
| Wallet Slot, 주요 기능 | 거래 동기화는 `@Scheduled(fixedDelay = 60000)` 폴링이다(`TransactionService.checkTransactions`) | ko `마이데이터 기반 계좌 연동 및 실시간 거래 내역 동기화 (SSAFY 금융망 API)` | ko `마이데이터 기반 계좌 연동 및 60초 주기 거래 내역 동기화 (SSAFY 금융망 API)` / en `MyData-based account linking and transaction history sync every 60 seconds (SSAFY financial network API)` |
| Wallet Slot, 주요 기능 | 푸시는 폴링이 새 거래를 찾은 뒤에 나간다 | ko `Firebase Cloud Messaging(FCM)을 활용한 실시간 예산 초과 및 거래 발생 알림` | ko `Firebase Cloud Messaging(FCM)을 활용한 예산 초과 및 거래 발생 푸시 알림` / en `Push notifications for budget overruns and transactions via Firebase Cloud Messaging (FCM)` |
| Wallet Slot, 스크린샷 `transaction-history.webp` 설명 | 위와 같다 | ko `실시간으로 동기화되는 상세 거래 내역` | ko `주기적으로 동기화되는 상세 거래 내역` / en `Detailed transaction history synchronized periodically` |
| Promise Now, 위치 공유의 problem | 앱은 위치를 10초마다 보낸다(`MapView.tsx`의 `setInterval(…, 10000)`) | ko `실시간 위치 공유 시 매초 발생하는 수많은 위치 데이터를 DB에 직접 저장할 경우 병목 발생 우려` | ko `실시간 위치 공유 시 참여자마다 10초 주기로 계속 올라오는 위치 데이터를 DB에 직접 저장할 경우 병목 발생 우려` / en `With real-time location sharing, each participant keeps sending location data every 10 seconds, and saving it directly to the DB risked creating a bottleneck` |
| Promise Now, 위치 공유의 solution | 위치와 진행률은 Redis(Hash, Sorted Set, TTL 키)에만 저장한다. 나중에 DB로 옮겨 쓰는 코드는 없다(리더보드 도메인에 JPA 저장 없음) | ko `Redis를 Write-Back 캐시로 활용하고 Sorted Set으로 …` | ko `위치와 진행률을 MySQL 대신 Redis(Hash, Sorted Set)에 저장하고 Sorted Set으로 진행률 랭킹을 관리하여 위치 갱신에 따른 DB 쓰기를 없애고 실시간 응답성(Sub-second) 확보` / en `Stored location and progress in Redis (Hash, Sorted Set) instead of MySQL and managed progress rankings with Sorted Set, removing DB writes from location updates and achieving real-time responsiveness (Sub-second)` |
| Promise Now, 배운 점의 자료구조 표기 | 코드는 Hash, Sorted Set, String(TTL 키)을 모두 쓴다(`RedisLeaderboardRepository`) | ko `Redis의 다양한 자료구조(Sorted Set, Strings)를 …` | ko `Redis의 다양한 자료구조(Hash, Sorted Set, Strings)를 실무 수준에서 활용하며 실시간 데이터 처리의 정수를 경험` / en `Experienced the essence of real-time data processing by using various Redis data structures (Hash, Sorted Set, Strings) at a practical level` |

고치지 않고 사용자 확인을 기다리는 것: Promise Now의 `OpenVidu(MCU)`(코드와 커밋 기록에 OpenVidu 흔적이 없다), `실시간 응답성(Sub-second)`(측정 자료를 찾지 못했다), Wallet Slot 기술 목록의 `Redis`(저장소에서 근거를 찾지 못했다), Wallet Slot 동기화 challenge의 `WebClient 비동기 병렬 호출과 배치 처리`(동기화 코드는 순차 호출이다), Promise Now의 `Sorted Set으로 진행률 랭킹을 관리`(읽을 때 순서를 쓰지 않는 것으로 보인다)와 `리더보드 설계를 주도`(역할 범위는 사용자만 안다).

검토 뒤 고친 것(2026-12-24): 위치 메시지마다 방 정보를 MySQL에서 읽으므로 `DB 부하를 최소화`를 `위치 갱신에 따른 DB 쓰기를 없애고`로 좁혔다. en 787행의 every 중복을 풀었다. 자료구조 표기 행을 추가했다. `60초 주기`는 `fixedDelay`라 정확히는 간격이지만 읽는 사람에게 뜻이 같아 그대로 둔다.

## 사용자가 답해 준 뒤 고치는 문구 (2026-12-24)

**COPY-E7** COPY-E6에서 확인을 기다리던 항목에 사용자가 답했다. 답과 코드에 맞게 고친다. 위치는 `components/organisms/projects-section/projects-data.ts`이고, ko와 en을 함께 고친다. 표의 문장을 그대로 쓴다.

| 항목 | 사용자 답과 확인한 사실 | 반영 |
|---|---|---|
| Wallet Slot, 동기화 challenge (`여러 계좌의 대규모 거래 내역 동기화 시 …` / `WebClient를 활용한 비동기 병렬 API 호출과 배치 처리를 결합하여 …`) | 사용자: 코드에 없으면 없는 것이다. 동기화 코드는 계좌마다 순차로 호출하고, 병렬·배치 처리 코드는 없다 | 이 challenge 항목(problem과 solution 한 묶음)을 ko와 en에서 모두 뺀다. 다른 challenge는 그대로 둔다 |
| Wallet Slot, 기술 목록의 `Redis` | 사용자: 없을 것이다. 저장소에서 `redis`와 일치하는 것은 `redistribution`이라는 다른 단어뿐이다 | `wallet-slot`의 `techStack`에서 `'Redis'` 한 줄을 뺀다. 다른 프로젝트의 `Redis`는 그대로 둔다 |
| Promise Now, 위치 공유 solution의 `Sorted Set으로 진행률 랭킹을 관리하여` | 사용자: 사실이 아니면 지운다. Sorted Set에 쓰기는 하지만 읽을 때 `HashSet`에 담아 순서를 버리고(`RedisLeaderboardRepository.getTopUsers`), 화면도 정렬 없이 배열 순서로 순위를 매긴다(`ArrivalRanking.tsx`) | ko `위치와 진행률을 MySQL 대신 Redis(Hash, Sorted Set)에 저장하여 위치 갱신에 따른 DB 쓰기를 없애고 실시간 응답성(Sub-second) 확보` / en `Stored location and progress in Redis (Hash, Sorted Set) instead of MySQL, removing DB writes from location updates and achieving real-time responsiveness (Sub-second)` |
| Promise Now, 화상 통화 challenge의 problem | 사용자: OpenVidu를 실제로 썼다. OpenVidu 2 공식 문서는 Kurento에서 영상을 가공하지 않고 구독마다 따로 연결해 보낸다고 설명하고, MCU는 앞으로의 계획으로만 적는다. 즉 MCU가 아니다 | ko `OpenVidu(Kurento 기반 SFU) 사용 시 참여자 증가에 따른 서버 CPU 부하 급증 및 지연 발생` / en `With OpenVidu (a Kurento-based SFU), server CPU load surged and latency occurred as the number of participants increased` (COPY-E8로 대체) |
| Promise Now, 화상 통화 challenge의 solution | 둘 다 SFU이므로 "SFU 아키텍처로 전환"은 맞지 않다. 바뀐 것은 미디어 서버다 | ko `Mediasoup 기반 SFU로 전환하여 지연 시간을 507ms에서 258ms로 49% 단축하고 다수 참여자 환경 안정화` / en `Switched to a Mediasoup-based SFU, cutting latency by 49% (507ms → 258ms) and stabilizing the multi-participant environment` (COPY-E8로 대체) |
| Promise Now, 배운 점의 `SFU와 MCU의 성능 차이를 지표로 직접 검증하며 …` | 위와 같다 | ko `같은 SFU라도 미디어 서버(Kurento, Mediasoup)에 따라 달라지는 성능을 지표로 직접 검증하며 시스템 아키텍처 결정이 성능에 미치는 영향을 깊이 이해` / en `Verified with metrics how performance differs between media servers (Kurento, Mediasoup) even within the same SFU model, and gained a deep understanding of how system architecture decisions affect performance` |

사용자 결정으로 그대로 두는 것: Promise Now의 `리더보드 … 설계를 주도`와 `도착 리더보드 구축`. 아직 답을 받지 못해 그대로 둔 것: `실시간 응답성(Sub-second)`.

## Promise Now 화상 통화 수치를 README에 맞춤 (2026-12-24)

**COPY-E8** 사용자: Promise Now의 수치는 프로젝트 README가 기준이다. 원문은 PromiseNow 저장소 `README.md`의 "경량 순수 WebRTC SFU (mediasoup) 채택을 통한 서버 부하 절감" 절(기존 한계, 최적화, 성과 세 줄)이다. README에 따르면 258은 지연 시간(ms)이 아니라 서버 CPU 점유율(%)이고(전환 전은 `500%를 상회`로만 적혀 있고 507이라는 숫자는 README에 없다), 지연 시간은 따로 50% 줄었다. 그래서 위 "사실 확인" 표의 `507ms → 258ms는 지연 시간` 행과 COPY-E7의 화상 통화 problem, solution 행은 이 표로 바꾼다. 위치는 `components/organisms/projects-section/projects-data.ts`이고, ko와 en을 함께 고친다. 표의 문장을 그대로 쓴다. (2026-12-26 COPY-E11: 자료마다 CPU 절대값의 단위 표기가 달라, 위에서 258을 점유율(%)로 단정한 것은 더 따르지 않는다. 절대값은 싣지 않고 비율만 남긴다.)

| 항목 | README 원문 | 반영 |
|---|---|---|
| Promise Now, 화상 통화 challenge의 problem | `OpenVidu v2(Kurento Media Server 기반 SFU) … 4인 이상 다자간 화상 통화 시 서버 CPU 점유율이 500%를 상회하며 과부하가 발생` | ko `OpenVidu v2(Kurento 기반 SFU) 사용 시 4인 이상 화상 통화에서 서버 CPU 점유율이 500%를 넘는 과부하 발생` / en `With OpenVidu v2 (a Kurento-based SFU), server CPU usage exceeded 500% in video calls with four or more participants, overloading the server` (2026-12-26 COPY-E11로 대체: CPU 절대값을 뺌) |
| Promise Now, 화상 통화 challenge의 solution | `6인 동시 통화 기준 CPU 점유율 49% 절감 (258% 대역 안정화) 및 평균 지연 시간 50% 단축` | ko `Mediasoup 기반 SFU로 전환하여 6인 동시 통화 기준 CPU 점유율을 49% 절감(258%대로 안정화)하고 평균 지연 시간을 50% 단축` / en `Switched to a Mediasoup-based SFU, cutting CPU usage by 49% (stabilizing around 258%) and average latency by 50% in six-person calls` (solution은 2026-12-26 COPY-E10으로 대체: 메모리 수치 추가. 다시 COPY-E11로 대체: CPU 절대값을 뺌) |

그대로 두는 것: README는 OpenVidu를 "초기 검토한"이라고 적지만 사용자가 실제로 썼다고 답했으므로 `사용 시`를 유지한다. 배운 점과 기능 목록의 Mediasoup 문장은 COPY-E7 그대로 둔다. `ms` 단위의 507, 258 표기는 사이트 어디에도 남기지 않는다.

## Promise Now 화상 통화 solution에 메모리 수치 추가 (2026-12-26)

**COPY-E10** 사용자: 메모리 사용량 7% 감소는 CPU, 지연 시간과 같은 6인 통화 부하 테스트에서 잰 값이므로 넣는다(2026-12-26). 이 수치는 README에 없다. 출처는 사용자의 말과 제출용 덱의 「Promise Now - 2」 슬라이드(`메모리 사용량도 7% 감소`, 같은 슬라이드의 비교 표에 메모리 효율 1.08배)이다. COPY-E8의 "README가 기준"에서 이 수치 하나만 예외로 둔다. 위치는 `components/organisms/projects-section/projects-data.ts`의 `promise-now` 첫 번째 challenge의 solution이고, ko와 en을 함께 고친다. 표의 문장을 그대로 쓴다. 다른 문장과 줄 수, 순서는 바꾸지 않는다.

| 항목 | ko | en |
|---|---|---|
| Promise Now, 화상 통화 challenge의 solution | `Mediasoup 기반 SFU로 전환하여 6인 동시 통화 기준 CPU 점유율을 49% 절감(258%대로 안정화)하고 평균 지연 시간을 50% 단축, 메모리 사용량도 7% 감소` | `Switched to a Mediasoup-based SFU, cutting CPU usage by 49% (stabilizing around 258%), average latency by 50%, and memory usage by 7% in six-person calls` (2026-12-26 COPY-E11로 대체: CPU 절대값을 뺌) |

## Promise Now 화상 통화에서 CPU 절대값을 뺌 (2026-12-26)

**COPY-E11** 사용자: "사이트도 빼 줘"(2026-12-26). 제출용 덱에서 Promise Now의 CPU 절대값(`500%` 초과, `258%`대)을 뺐고, 사이트도 같은 표현으로 맞춘다. 이유: 자료마다 CPU 절대값의 단위 표기가 달라, 어느 단위로도 맞는 비율(49%)만 남긴다. 덱의 비교 차트는 항목 이름이 "CPU 사용량"이고 축이 "CPU 시간"이라 지연 시간이 아니라 CPU 값이며, 줄어든 비율은 49%와 맞는다(메인 세션이 차트를 보고 확인). 지연 시간 50%는 README의 별도 항목이다(COPY-E8). 평균 지연 시간 50%, 메모리 사용량 7%, 6인 동시 통화 기준은 그대로 둔다. COPY-E8의 problem, solution 행과 COPY-E10의 solution 행은 이 표로 바꾼다. 위치는 `components/organisms/projects-section/projects-data.ts`의 `promise-now` 첫 번째 challenge의 problem과 solution이고, ko와 en을 함께 고친다. 표의 문장을 그대로 쓴다. 다른 문장과 줄 수, 순서는 바꾸지 않는다.

| 위치 | ko | en |
|---|---|---|
| Promise Now, 화상 통화 challenge의 problem | `OpenVidu v2(Kurento 기반 SFU) 사용 시 4인 이상 화상 통화에서 서버 CPU 사용량이 크게 늘어 과부하 발생` | `With OpenVidu v2 (a Kurento-based SFU), server CPU usage rose sharply in video calls with four or more participants, overloading the server` |
| Promise Now, 화상 통화 challenge의 solution | `Mediasoup 기반 SFU로 전환하여 6인 동시 통화 기준 CPU 사용량을 49% 절감하고 평균 지연 시간을 50% 단축, 메모리 사용량도 7% 감소` | `Switched to a Mediasoup-based SFU, cutting CPU usage by 49%, average latency by 50%, and memory usage by 7% in six-person calls` |

- ko는 `점유율`을 `사용량`으로 바꾼다. 단위(%)를 떠올리게 하는 말을 함께 뺀 것이다. en은 원래 `CPU usage`라 그대로다.
- 남지 않아야 하는 표기: 고친 뒤 `components`와 `lib` 아래에 `500%`와 `258`이 없어야 한다(구현 뒤 검색에서 0건을 확인했다). COPY-E8이 정한 대로 ms 단위의 507, 258도 싣지 않는다.
- 검사: `scripts/check-content.mjs`는 문장 내용을 보지 않는다. 문구가 표와 같은지와 위 표기가 남았는지는 diff와 검색으로 확인한다.
- 완료 기준
  - `projects-data.ts`의 이 변경이 ko 두 문장, en 두 문장뿐이고 표와 글자까지 같다.
  - `components`와 `lib`에서 `500%`와 `258`을 찾으면 한 건도 나오지 않는다.
  - `node scripts/check-content.mjs`, `npx pnpm@10 exec tsc --noEmit`, `npx pnpm@10 lint`, `npx pnpm@10 build`에서 기준선에 없던 실패가 없다.
  - ko와 en의 Promise Now 상세 화면에서 첫 번째 문제 해결 사례가 새 문장으로 보인다.

## Follow-up 옆에서 부풀려 읽히는 기존 문장 세 곳 (2026-12-25)

**COPY-E9** `docs/specs/09-follow-up.md`의 검토에서 나온 제안이다. 사용자가 세 곳의 표현을 낮추기로 했다(2026-12-25). 각 저장소의 프로젝트 당시 코드에서 확인한 사실만 남긴다. 기준 커밋은 Promise Now `e97d7af`, Dollar Insight `347dc50`(AI 서비스는 그 뒤로 바뀌지 않았다), Wallet Slot `36e95c9`이다(`origin/main`은 Follow-up 병합으로 바뀔 수 있어 커밋으로 적는다). 위치는 `components/organisms/projects-section/projects-data.ts`이고, ko와 en을 함께 고친다. 표의 문장을 그대로 쓴다. 줄 수와 순서는 바꾸지 않는다.

| 위치 | 확인한 사실 | ko | en |
|---|---|---|---|
| `promise-now` lessonsLearned의 Redis 문장 (지금 ko `Redis의 다양한 자료구조(Hash, Sorted Set, Strings)를 실무 수준에서 활용하며 실시간 데이터 처리의 정수를 경험`) | `RedisLeaderboardRepository`: Hash에 사용자 위치, Sorted Set에 순위 점수와 도착 순서, Strings에 접속 상태(만료 시간 있음)를 저장한다. "실무 수준", "정수"를 받치는 근거는 없다 | `Redis 자료구조(Hash, Sorted Set, Strings)로 위치와 순위, 접속 상태를 저장하며 실시간 데이터 처리 방식을 경험` | `Stored locations, rankings, and online status in Redis data structures (Hash, Sorted Set, Strings) and learned how real-time data is handled` |
| `wallet-slot` lessonsLearned의 도메인 모델링 문장 (지금 ko `복잡한 비즈니스 로직(슬롯 관리, 거래 분류)의 도메인 모델링 및 성능 최적화 경험`) | 프로젝트 기간의 성능 최적화를 말하는 문장이 화면에 없다(COPY-E7, FOLLOW-4에서 병렬·배치 문장을 뺐다). 성능 개선은 Follow-up 1번이 프로젝트 이후의 일로 말한다 | `복잡한 비즈니스 로직(슬롯 관리, 거래 분류)의 도메인 모델링 경험` | `Gained experience in domain modeling for complex business logic (slot management, transaction classification)` |
| `dollar-insight` features의 ChromaDB 문장 (지금 ko `ChromaDB(Vector DB) 기반의 유사도 검색을 활용한 개인화된 종목 추천`) | 개인화된 종목 추천은 코드에 없다. 가입 화면의 추천 종목은 앱에 고정된 목록이고, 데일리 픽은 MongoDB에서 페르소나별로 무작위로 뽑는다. ChromaDB는 뉴스와 Reddit 게시글을 BGE-M3로 임베딩해 담고(`AI_airflow/utils/vectorize_news.py`, `vectorize_reddit_stocks.py`), 기업 분석과 뉴스 분석이 유사도 검색 결과를 프롬프트에 넣는다(`FastAPI/company_analyzer.py`, `news_analyzer.py`). 토론 경로는 당시 검색 결과가 모델에 전달되지 않았으므로(Follow-up 3번) 이 문장에 넣지 않는다 | `뉴스와 Reddit 게시글을 임베딩해 ChromaDB(Vector DB)에 저장하고, 유사도 검색 결과를 기업·뉴스 분석의 근거 자료로 활용` | `News articles and Reddit posts embedded and stored in ChromaDB (Vector DB), with similarity search results used as supporting data for company and news analysis` |

고친 뒤 사이트에 남지 않아야 하는 표현: `실무 수준`, `정수를 경험`, `the essence of`, `개인화된 종목 추천`, `Personalized stock recommendations`. `성능 최적화`는 `wallet-slot` lessonsLearned에서만 뺀다(다른 프로젝트의 같은 낱말은 건드리지 않는다).

검토 반영(2026-12-25): ChromaDB 문장은 `임베딩해 … 저장하고`로(임베딩은 벡터로 바꾸는 일이고 ChromaDB에는 저장한다), Promise Now en 문장은 수식 관계가 헷갈리지 않게 어순을 바꿨다. 같은 화면의 Follow-up 3번(`09-follow-up.md` FOLLOW-3, Dollar Insight 3번 problem)은 전달되지 않은 경로가 토론이라는 것을 밝혀 이 문장과 어긋나 보이지 않게 했다(`AI 토론의` / `the debate flow's`).

### 사용자 결정으로 그대로 두는 표현 (2026-12-25)

COPY-E9 검토에서 "코드가 받쳐 주지 않는다"고 나온 표현들이다. 사용자가 아래 근거로 그대로 두기로 했다. 원칙: 없는 기능과 틀린 수치는 고치되, 기획 의도나 프로젝트의 목표에 근거가 있는 표현은 낮추지 않는다(사용자: "너무 솔직할 필요도 없어"). 다음 검토에서 같은 표현을 다시 지적하지 않는다.

| 프로젝트 | 표현 | 사용자가 밝힌 근거 |
|---|---|---|
| Dollar Insight | `사용자 맞춤형 정밀 뉴스 큐레이션` | 기획(구상)에 있던 기능이다 |
| Dollar Insight | `실시간 데이터 기반의 지능형 기업 분석` | 하루 1회 갱신이고, 데이터 출처가 애초에 실시간으로 제공하지 않는다 |
| Dollar Insight | `여러 페르소나의 AI(유명 투자자 등)` | 페르소나는 유명 투자자의 방식을 모방해 만들었다 |
| Dollar Insight | `대용량` | 다룬 데이터가 많았다 |
| Wallet Slot | `마이데이터 연동을 통한 전 금융권 자산 통합` | SSAFY 금융망 안에 여러 금융권이 있었다 |
| Promise Now | `대규모 실시간 데이터 처리`, `저지연`, `동적 쿼리 최적화` | 프로젝트가 그것을 목표로 했다 |
