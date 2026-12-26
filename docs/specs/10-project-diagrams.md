# 프로젝트 구성도와 시퀀스 그림

작성 2026-12-25. 프로젝트마다 구성도를 직접 그려 두었지만(2026-12-24) 상세 화면에 연결하지 않은 채 남아 있었다. 사용자가 왜 연결하지 않았는지 물었고(2026-12-25), 스타티 구성도와 같은 자리인 Attachments에 연결하기로 한다.

## 그림

`public/assets/projects/` 아래에 있다. 모두 1200x675 가로, 흰 바탕, 68px 타일과 회색 화살표, 왼쪽 위 제목이라는 같은 양식이다. 라벨은 영어다. 제목이 한글인 그림만 영어판을 따로 둔다.

| 프로젝트 | 구성도 | 시퀀스 |
|---|---|---|
| `promise-now` | `promisenow/promisenow-architecture.svg` | `promisenow/promisenow-sequence.svg` (화상 통화 참여) |
| `dollar-insight` | `dollarinsight/dollarinsight-architecture.svg` | `dollarinsight/dollarinsight-sequence.svg` (SSE로 이어지는 페르소나 토론) |
| `wallet-slot` | `walletslot/walletslot-architecture.svg` | `walletslot/walletslot-sequence.svg` (거래 동기화와 푸시) |
| `answer-with-song` | `nodap/nodap-architecture.svg`, 영어판 `nodap/nodap-architecture-en.svg` | 없음 |
| `starty-aiot` | `starty/starty-architecture.svg`, 영어판 `starty/starty-architecture-en.svg` (이미 연결됨, `01-2026-12-update.md`) | 없음 |

## 요구사항

**DIAG-1 연결.** `components/organisms/projects-section/projects-data.ts`에서 위 네 프로젝트(`promise-now`, `dollar-insight`, `wallet-slot`, `answer-with-song`)의 `details.screenshots` 맨 앞에 구성도를, 그 바로 다음에 시퀀스(있는 프로젝트만)를 넣는다. 기존 스크린샷의 순서와 문구는 바꾸지 않는다. ko와 en 양쪽에 넣는다. 경로는 다른 항목처럼 `/assets/projects/...`로 적는다. 설명 문구는 아래 표를 그대로 쓴다.

| 프로젝트 | 그림 | ko의 src | en의 src | ko 설명 | en 설명 |
|---|---|---|---|---|---|
| `promise-now` | 구성도 | `promisenow-architecture.svg` | 같은 파일 | `시스템 구성도` | `System architecture` |
| `promise-now` | 시퀀스 | `promisenow-sequence.svg` | 같은 파일 | `화상 통화에 참여하는 흐름` | `Sequence: joining a video call` |
| `dollar-insight` | 구성도 | `dollarinsight-architecture.svg` | 같은 파일 | `시스템 구성도` | `System architecture` |
| `dollar-insight` | 시퀀스 | `dollarinsight-sequence.svg` | 같은 파일 | `SSE로 이어지는 페르소나 토론 흐름` | `Sequence: persona debate over SSE` |
| `wallet-slot` | 구성도 | `walletslot-architecture.svg` | 같은 파일 | `시스템 구성도` | `System architecture` |
| `wallet-slot` | 시퀀스 | `walletslot-sequence.svg` | 같은 파일 | `거래 동기화와 푸시 알림 흐름` | `Sequence: transaction sync and push` |
| `answer-with-song` | 구성도 | `nodap-architecture.svg` | `nodap-architecture-en.svg` | `시스템 구성도` | `System architecture` |

화면 코드는 바꾸지 않는다. `modal/attachments.tsx`는 가로 그림을 두 칸(5:3)으로, 세로 화면을 한 칸(4:5)으로 이미 보여 준다. 그림이 잘리거나 격자가 깨지면 고치지 말고 보고한다.

**DIAG-2 검사.** `scripts/check-content.mjs`에 검사를 더한다: `public/assets/projects/` 아래의 `*-architecture*.svg`, `*-sequence*.svg` 파일 가운데 `projects-data.ts`가 참조하지 않는 것이 있으면 실패한다(그려 놓고 연결하지 않는 일이 다시 없게). 데이터를 넣기 전에 이 검사가 실패하는 것을 먼저 확인한다(지금은 8개가 참조되지 않는다). 기존 검사(asset 경로, ko/en 짝, follow-up)는 그대로 통과해야 한다.

## 구성도를 위쪽 전용 구역으로 (2026-12-25)

사용자: "시스템 구성도 같은 건 위쪽에 있는 게 낫다. 한눈에 볼 수 있는 것이 위에 있어야 한다." DIAG-1은 구성도를 맨 아래 Attachments에 넣었는데, 이를 아래처럼 바꾼다. 시퀀스 그림은 세부 흐름이라 Attachments 맨 앞에 그대로 둔다.

**DIAG-3 Architecture 구역.**

- 데이터: `Project['details']`에 `architecture?: Screenshot`(src와 description)을 더한다. 다섯 프로젝트(`promise-now`, `dollar-insight`, `wallet-slot`, `answer-with-song`, `starty-aiot`)의 구성도 항목을 `screenshots`에서 빼서 `architecture`로 옮긴다. src와 설명은 지금 값 그대로다(스타티는 ko `단말과 로컬 AI 서버를 잇는 음성 대화 파이프라인 구조`와 en의 지금 문장, 나머지는 DIAG-1 표의 `시스템 구성도` / `System architecture`). ko와 en 양쪽에 둔다. 스타티는 `screenshots`가 비게 되므로 그 프로젝트의 Attachments 구역은 보이지 않는다. (2026-12-26: `01-2026-12-update.md`의 PRJ-4로 스타티에 하드웨어 사진 세 장이 들어가 Attachments 구역이 다시 보인다.)
- 화면: `modal/issue-body.tsx`에서 Description 바로 다음에 `Architecture` 구역을 둔다. 어느 화면 폭에서나 Description 다음, 다른 모든 구역(Goals, Features, Activity …)보다 앞이다. 구역 이름은 `modal/shared.tsx`의 `ISSUE_WORDS.architecture = 'Architecture'`로 둔다(다른 구역 이름처럼 ko/en 공통). `architecture`가 없는 프로젝트(개인 포트폴리오)는 구역을 그리지 않는다.
- 그림은 본문 폭에 맞춘 16:9 칸에 잘리지 않게(`object-contain`, 흰 바탕) 한 장으로 보여 주고, 아래에 설명을 한 줄 적는다. 누르면 Attachments와 같은 크게 보기(`AttachmentViewer`)가 열린다. 기존 컴포넌트(`IssueSection`, `AttachmentViewer`, `focusRing`)를 다시 쓰고 새 의존성은 넣지 않는다. 키보드로 열고 닫을 수 있어야 하고, 버튼에는 Attachments 칸과 같은 방식의 `aria-label`을 단다.
- 이 구역의 그림은 모달을 열자마자 보이므로 `loading="lazy"`로 두지 않아도 된다. `sizes`는 본문 폭에 맞게 적는다.

**DIAG-4 Attachments의 SVG 그림.** `modal/attachments.tsx`의 격자 칸은 가로 그림을 5:3으로 잘라 보여 주어 16:9 그림의 양옆 3%쯤이 잘린다(시퀀스 그림의 오른쪽 상자 테두리가 끊긴다). src가 `.svg`로 끝나는 그림은 칸 안에서 자르지 않고(`object-contain`) 흰 바탕 위에 보여 준다. 사진과 화면 캡처(webp)는 지금처럼 `object-cover object-top`이다. 칸의 비율과 격자는 바꾸지 않는다.

**DIAG-5 검사 보강.** `scripts/check-content.mjs`: `architecture`가 ko와 en 중 한쪽에만 있는 프로젝트가 있으면 실패한다. DIAG-2(참조되지 않는 그림)는 `architecture` 필드의 참조도 참조로 센다. 데이터를 옮기기 전에, 한쪽에만 `architecture`를 둔 상태에서 이 검사가 실패하는 것을 먼저 확인한다.

**DIAG-6 검사 다듬기(검토 반영).** DIAG-2와 DIAG-5의 검사를 아래처럼 다듬는다.

- 그림 파일은 ko 구간과 en 구간 각각에서 참조되어야 한다(한쪽 언어에서만 빠져도 실패). 영어판이 따로 있는 그림(`-en.svg`)은 en 구간에서, 그 기본 파일은 ko 구간에서 참조되면 된다.
- 파일 이름 판정은 경로 전체가 아니라 파일 이름(basename)에만 적용하고 대소문자를 가리지 않는다(폴더 이름에 `-architecture`가 들어 있다고 그 안의 무관한 svg가 걸리면 안 된다).
- 통과 문구에 확인한 그림 수를 적는다(예: `그림 10개 확인`). 그림을 하나도 찾지 못하면 실패한다.

## 그림 내용에 대해 남기는 것

- Promise Now 구성도의 Mattermost 알림, Prometheus·Grafana, GitLab·Jenkins는 공개 GitHub 저장소에는 흔적이 없다(2026-12-25에 확인). 예전 구성도를 따라 그린 것이다. 사용자가 모두 실제로 썼다고 확인했다(2026-12-25). 그대로 두고, 다음 검토에서 다시 지적하지 않는다.
- 새 로고가 필요하면 사용자가 내려받기를 승인한 뒤에만 넣는다.
- Wallet Slot 시퀀스의 마지막 사용자 동작 라벨은 `pick slot`이다(2026-12-25 검토 반영: 알림에서 추천을 수락하는 버튼은 코드에 없고, 사용자가 거래 상세에서 슬롯을 직접 골라 옮긴다).
- 네 구성도의 로고 출처: 저장소에 원래 있던 기술 아이콘(`public/assets/skills/`의 Spring, MySQL, Redis, MongoDB, FastAPI, AWS, Docker, Nginx 등을 128px PNG로 줄여 넣음)과, 사용자가 내려받기를 승인한(2026-12-24) Simple Icons의 단색 로고(React, Node.js, Kakao, Mattermost, Prometheus, Grafana, GitLab, Jenkins, Flutter, PostgreSQL, Airflow, Naver, Firebase, YouTube, Next.js, GitHub Actions)다. 스타티의 로고는 `01-2026-12-update.md`에 적었다.

**DIAG-7 검토 반영(2026-12-25).**

- `scripts/check-content.mjs`: 같은 프로젝트에서 `architecture`의 src가 그 프로젝트의 `screenshots`에도 들어 있으면 실패한다(같은 그림이 Architecture와 Attachments에 두 번 나오지 않게). 통과 문구는 괄호가 어색하지 않게 한 줄로 고친다(예: `OK (asset 경로 144개, ko/en 짝 32개, follow-up 3개 프로젝트, 그림 10개 확인)`).
- `modal/attachments.tsx`: src가 `.svg`인 칸은 처음부터 가로 두 칸으로 그린다(지금은 그림이 로드된 뒤에야 한 칸에서 두 칸으로 바뀌어 뒤 칸들이 다시 배치된다). 이 저장소의 svg 첨부는 모두 가로 그림이다. 로드 뒤의 판정은 그대로 둔다.
- `modal/attachments.tsx`의 `한 장뿐이면(구조도)` 주석은 사실과 달라졌으므로 `(구조도)`를 지운다. 분기 자체는 둔다.
