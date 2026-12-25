# 프로젝트 이후 개선(Follow-up)

프로젝트가 끝난 뒤(2026년 12월) 세 프로젝트의 코드를 다시 점검하며 고친 내용을, 프로젝트 기간의 성과와 섞지 않고 따로 보여 준다.

## 배경과 원칙

- 2026-12-24~25에 Wallet Slot, Promise Now, Dollar Insight 저장소의 작업 브랜치에서 문제를 재현하는 테스트를 쓰고, 고치고, 구현과 분리된 별도 에이전트의 검토를 거쳤다. 구현과 검토는 AI 코딩 에이전트가 했고 커밋에 공동 작성 표기가 남아 있다.
- 그래서 이 구역의 글은 "프로젝트가 끝난 뒤 AI 코딩 에이전트와 함께 다시 점검했다"는 틀을 벗어나지 않는다. 프로젝트 기간(2025년)에 한 일이나 혼자 한 일처럼 읽히면 안 된다. "독립 검토"처럼 사람의 검토로 읽힐 수 있는 말 대신 "별도 에이전트의 검토"라고 쓴다.
- 고친 곳에는 사용자가 맡지 않았던 부분(AI 서비스, 프론트엔드)도 있다. 원래 코드를 누가 썼는지 특정하지 않고, 안내 문단에서 "맡지 않았던 부분까지 포함해" 점검했다고 밝힌다.
- 검증은 내장 DB(H2)와 가짜 외부 서버로만 했다. 실제 MySQL, PostgreSQL, MongoDB, 금융망, 모델 API로는 돌리지 않았다. 운영 중에 장애나 교착이 실제로 났다는 기록도 없다. 그래서 문제를 적을 때 실제로 일어난 사고처럼 쓰지 않고 "될 수 있었다", "구조였다"로 쓴다.
- 쓰지 않는 표현: "데드락 해결"을 풀 고갈·스레드 잔류·이벤트 루프 막힘에 쓰는 것, "운영에서", "장애 해결", "MySQL에서 검증", "완전히 차단", 조건 없는 배수("8배", "400배"), "전체 테스트 통과", 원래 코드를 누가 썼는지 특정하는 말.
- 근거: 각 저장소의 작업 브랜치 `followup/2026-12`(아직 push하지 않음).
- **배포 조건**: 세 저장소의 브랜치가 GitHub에 올라가기 전에는 이 구역을 `main`에 올리지 않는다. 같은 화면의 Links가 각 저장소로 이어지는데, 올리기 전에는 거기에 예전 코드만 있어 글과 어긋난다.

## 요구사항

**FOLLOW-1 데이터.** `Project['details']`에 선택 필드 `followUp?: { cases: { problem: string; solution: string }[] }`를 둔다. 값이 없는 프로젝트는 지금과 똑같이 보인다. ko와 en에 같은 프로젝트, 같은 개수로 둔다.

**FOLLOW-2 화면.** 프로젝트 상세(이슈 본문)에 `Follow-up` 구역을 추가한다.

- 위치는 Retrospective 다음, Attachments 앞이다. 좁은 화면과 넓은 화면(lg 이상의 순서 바꾸기) 모두에서 그렇다.
- 구역 이름은 다른 구역처럼 영어 한 단어 `Follow-up`이다(`ISSUE_WORDS`).
- 구역 맨 위에 안내 문단 하나를 둔다(FOLLOW-3의 `note`). 본문보다 한 단계 차분한 글자색으로, 읽기 폭(`max-w-prose`) 안에 둔다.
- 그 아래에 사례를 기존 "문제와 해결" 한 건(`CaseThread`)과 같은 모양으로 번호와 함께 늘어놓는다. 새 모양을 만들지 않는다.
- `followUp`이 없거나 `cases`가 비면 구역 자체를 그리지 않는다.
- 375px, 768px, 1024px, 1440px에서 글이 넘치지 않고, 라이트와 다크 모두에서 읽힌다.

**FOLLOW-3 문구.** 아래 문장을 그대로 쓴다. 사전에는 `projects.followUp.note`를 ko와 en에 추가한다.

| 키 | ko | en |
|---|---|---|
| `projects.followUp.note` | 프로젝트가 끝난 뒤(2026년 12월) AI 코딩 에이전트와 함께, 제가 맡지 않았던 부분까지 포함해 코드를 다시 점검하며 고친 내용입니다. 문제를 재현하는 테스트를 먼저 쓰고, 고친 뒤 구현과 분리된 별도 에이전트의 검토를 거쳤습니다. 실제 운영 환경과 DB로는 검증하지 않았습니다. | After the project ended (December 2026), I went back through the code with an AI coding agent, including parts I had not worked on. Each issue was first reproduced with a test, then fixed and reviewed by a separate agent. None of this has been verified against a production environment or the real databases. |

### Wallet Slot (`wallet-slot`)

| # | | ko | en |
|---|---|---|---|
| 1 | problem | 60초 거래 동기화가 전체 사용자의 계좌를 트랜잭션 하나로 차례로 처리해, 금융망과 GPT 응답을 기다리는 동안 DB 커넥션과 행 잠금을 쥐고 있었습니다. 프로젝트 중에는 격리 수준을 낮춰 락 문제를 완화했지만 원인은 남아 있었고, 계좌 하나의 오류로 전체가 롤백되는 구조였습니다. | The 60-second transaction sync processed every user's accounts one by one inside a single transaction, holding a DB connection and row locks while it waited for the financial network and GPT. During the project the lock issue was eased by lowering the isolation level, but the cause remained, and one failing account would roll back the whole run. |
| 1 | solution | 외부 호출을 트랜잭션 밖으로 옮기고, 계좌 단위의 짧은 트랜잭션과 동시 실행 상한(8)을 둔 병렬 처리로 바꿨습니다. 가짜 금융망 서버 기준(응답 100ms 가정, 계좌 40개)으로 동기화 1회가 약 5.1초에서 약 0.6초로 줄었고, 한 계좌의 실패가 다른 계좌를 막지 않는 것을 테스트로 고정했습니다. | External calls were moved outside the transaction, and the sync now runs short per-account transactions in parallel with a concurrency cap of 8. Against a fake financial-network server (assuming 100ms responses, 40 accounts), one sync went from about 5.1s to about 0.6s, and tests pin that one account's failure no longer blocks the others. |
| 2 | problem | 거래 두 건을 서로 반대 방향의 슬롯으로 동시에 옮기면 두 요청이 슬롯 행을 반대 순서로 잠가 교착될 수 있었고, 동시에 수정하면 지출금액이 덮어써질 수 있었습니다. 서로 다른 사용자가 슬롯을 반대 순서로 편성할 때도, 모든 사용자가 함께 쓰는 슬롯 종류 행에서 같은 일이 생길 수 있었습니다. | Moving two transactions to each other's slots at the same time could make the two requests lock the slot rows in opposite order and deadlock, and concurrent edits could overwrite the spent amount. The same could happen on the slot-type rows shared by all users when two users set up slots in opposite order. |
| 2 | solution | 두 스레드의 실행 순서를 통제한 테스트로 교착과 갱신 유실을 먼저 재현했습니다. 계좌 안의 변경은 계좌 행을 먼저 잠가 직렬화하고, 함께 쓰는 행은 원자적 UPDATE와 일정한 잠금 순서로 바꿨습니다. 내장 DB(H2) 기준이며 MySQL로는 검증하지 않았습니다. | The deadlock and the lost updates were first reproduced with tests that control the order of two threads. Changes within an account now lock the account row first so they run one at a time, and the shared rows use atomic UPDATEs with a consistent lock order. This was verified on an embedded DB (H2), not on MySQL. |
| 3 | problem | 계좌의 주인만 확인하고 함께 넘어온 거래와 슬롯이 그 계좌 것인지는 확인하지 않아 다른 계좌의 데이터에 접근할 수 있었고, PIN 실패 횟수는 예외와 함께 롤백되어 PIN 잠금이 걸리지 않았습니다. | Only the account's owner was checked, not whether the transaction or slot passed along belonged to that account, so data in another account could be reached. PIN failure counts were rolled back together with the exception, so the PIN lockout never triggered. |
| 3 | solution | 대상의 소속까지 확인하도록 고치고, 실패 기록이 롤백되지 않게 했습니다. 각각 고치기 전에는 실패하는 테스트로 고정했습니다. | The target rows are now checked to belong to the account, and the failure record survives the rollback. Each fix is pinned by a test that fails on the old code. |

### Promise Now (`promise-now`)

| # | | ko | en |
|---|---|---|---|
| 1 | problem | 순위를 Redis Sorted Set에 저장하고도 읽을 때 순서 없는 집합에 담아 순서가 사라졌고, 조회 방향은 점수 기준과 반대였으며, 화면에서는 순위와 참가자 이름이 어긋나 있었습니다. | Rankings were stored in a Redis Sorted Set but read into an unordered set, so the order was lost. The read direction was also the opposite of the scoring order, and on screen the ranks and participant names did not match. |
| 1 | solution | 순서를 보존해 읽도록 바꾸고 점수 규칙을 한곳에 모았습니다. 도착자는 도착한 순서대로 맨 위에, 이동 중인 참가자는 진행률 순으로 둡니다. 이동 중 기준은 남은 거리와 진행률 중 진행률을 유지했습니다. 남은 거리로 줄을 세우면 멀리서 출발한 사람이 계속 아래에 머물기 때문입니다. 화면은 서버가 준 순서로 순위를 매기고 이름은 참가자 번호로 찾습니다. 백엔드 변경은 Redis 없이 도는 단위 테스트로 검증했습니다. | The read now preserves order, and the scoring rules live in one place. Arrived participants come first in order of arrival, and those still on the way are ordered by progress. Between remaining distance and progress, progress was kept, because ordering by remaining distance keeps anyone who started far away at the bottom. The screen now ranks in the order the server sends and looks up names by participant ID. The backend changes were verified with unit tests that run without Redis. |
| 2 | problem | 방을 나가도 순위 데이터를 지우지 않아 나간 참가자가 순위에 계속 남았고, 참가할 때의 Redis 반영과 순위 전송은 DB 커밋 전에 실행됐습니다. | Leaving a room did not clear the ranking data, so participants who left stayed in the ranking, and on joining, the Redis update and ranking broadcast ran before the DB commit. |
| 2 | solution | 퇴장과 방 삭제 때 순위 데이터를 정리하고, Redis 반영과 전송을 커밋 뒤로 옮겨 커밋이 실패했는데 순위만 바뀌는 일이 없게 했습니다. 순위 변경과 합쳐 단위 테스트 30개로 검증했습니다. | Ranking data is now cleaned up when someone leaves or a room is deleted, and the Redis update and broadcast run after the commit, so the ranking can no longer change when the commit fails. Together with the ranking changes, this is covered by 30 unit tests. |

### Dollar Insight (`dollar-insight`)

| # | | ko | en |
|---|---|---|---|
| 1 | problem | 채팅 요청이 트랜잭션 안에서 AI 서비스 응답을 기다려, 응답이 오거나 제한 시간(10분)이 지날 때까지 DB 커넥션을 쥐고 있었습니다. AI 서비스가 느려지면 커넥션 풀이 바닥날 수 있는 구조였습니다. | Chat requests waited for the AI service inside a transaction, holding a DB connection until the response arrived or the 10-minute timeout passed. If the AI service slowed down, the connection pool could run dry. |
| 1 | solution | DB 작업을 짧은 트랜잭션으로 나누고 외부 호출을 트랜잭션 밖으로 옮겼습니다. 일반 호출의 제한 시간은 스트림용과 분리했습니다(20초). 풀 크기 1인 테스트에서 고치기 전에는 다른 조회가 커넥션을 얻지 못했고, 고친 뒤에는 대기 중 점유 커넥션이 0입니다. | The DB work was split into short transactions and the external call moved outside them. Regular calls now have their own timeout (20s), separate from the stream. In a test with a pool of one, other queries could not get a connection before the fix; after it, no connection is held while waiting. |
| 2 | problem | 토론을 다시 시작하면 이전 스레드가 오지 않을 입력을 기다리며 남았고, 비동기 함수 안의 블로킹 대기가 이벤트 루프를 막았습니다. | Restarting a debate left the previous thread waiting for input that would never come, and a blocking wait inside an async function stalled the event loop. |
| 2 | solution | 토론 실행 하나의 상태를 묶어 종료 신호를 보내도록 하고 블로킹 대기를 없앴습니다. 응답 없는 스트림 5개를 연 테스트에서 이벤트 루프 지연(중앙값)이 약 4초에서 약 0.01초로 줄었습니다. | Each debate run now keeps its state together so it can be signaled to stop, and the blocking wait was removed. In a test with five idle streams open, the median event-loop delay dropped from about 4s to about 0.01s. |
| 3 | problem | 최종 코드에서 AI 토론의 검색(RAG)은 실행되지만 결과가 라이브러리가 무시하는 인자로 넘어가 모델 요청에 포함되지 않았습니다. | In the final code the debate flow's retrieval (RAG) step ran, but its results were passed in an argument the library ignores, so they never reached the model request. |
| 3 | solution | 검색 결과를 요청 단위 메시지로 붙여 대화 기록에는 쌓이지 않게 고치고, 모델 호출 직전의 요청을 검사하는 테스트로 확인했습니다. | The results are now attached as a per-request message so they do not pile up in the conversation history, confirmed by a test that inspects the request right before the model call. |
| 4 | problem | 모델이 만든 SQL을 검사 없이 실행했습니다. | SQL generated by the model was executed without any check. |
| 4 | solution | 처음에는 토큰 단위로 검사했지만 별도 에이전트의 검토에서 우회가 두 차례 발견되어, PostgreSQL 파서의 구문 트리로 허용한 테이블과 함수의 단일 조회만 실행하도록 다시 썼습니다. 이 검사는 피해 범위를 줄이는 장치입니다. 근본 방어는 읽기 전용 DB 계정이며, 그 설정은 이번 변경에 포함하지 않았습니다. | It started as a token-level check, but a separate agent's review found bypasses twice, so it was rewritten on top of the PostgreSQL parser's syntax tree: only a single query over allowed tables and functions runs. This check limits the damage. The real defense is a read-only DB account, which is not part of this change. |

사실의 출처(각 저장소 브랜치의 테스트와 측정 결과, 메인이 직접 다시 실행하거나 읽어 확인한 것):

- Wallet Slot: 동기화 전 5,115~5,175ms, 후 519~582ms(계좌 40개, 금융망 지연 100ms 가정, 동시 실행 8). 동기화가 기다리던 외부 호출은 금융망 거래 내역·잔액 조회와 GPT 슬롯 추천이다. "격리 수준을 낮춰"는 2025-09-27 커밋 "TransactionService Batch Job Transaction DB 락 관련 해결"이 `checkTransactions`에 `READ_COMMITTED`를 붙인 것을 말한다. 교착과 갱신 유실은 H2에서 두 스레드의 순서를 통제한 테스트로 재현했다.
- Promise Now: 백엔드 단위 테스트 30개(Redis 대역 사용, 순위·퇴장·커밋 뒤 실행·비참가자 거부 포함). 화면 쪽은 자동 테스트가 없다.
- Dollar Insight: 일반 호출과 스트림이 함께 쓰던 제한 시간은 `read-timeout-ms: 600000`(10분), 새 일반 호출 제한은 `call-timeout-ms` 기본 20000(20초). 풀 크기 1 테스트의 대기 중 점유 커넥션 0. 스트림 5개 조건의 이벤트 루프 지연 중앙값 4,030ms → 5.8~12.6ms. SQL 검사는 토큰 방식이 두 차례의 검토에서 각각 우회되어 파서 방식으로 다시 썼다. 읽기 전용 DB 계정은 설정하지 않았다(연결을 읽기 전용 세션으로 두는 것만 넣었다).

**FOLLOW-4 기존 문장 교정.** Wallet Slot의 두 문장은 코드와 다르다(프로젝트 당시 외부 호출 대부분은 블로킹 `RestTemplate`이었고, 비동기로 쓴 것은 FCM 푸시 발송이었다). 병렬 호출은 FOLLOW-3의 Wallet Slot 1번이 프로젝트 이후의 일로 따로 말한다. FCM 문장이 두 줄 연달아 나오지 않게 기존 푸시 알림 문장에 합친다.

| 위치 | 지금 | ko | en |
|---|---|---|---|
| `wallet-slot` features의 푸시 알림 문장 | ko `Firebase Cloud Messaging(FCM)을 활용한 예산 초과 및 거래 발생 푸시 알림` | `Firebase Cloud Messaging(FCM)을 활용한 예산 초과 및 거래 발생 푸시 알림 (WebClient 비동기 호출로 발송)` | `Push notifications for budget overruns and transactions via Firebase Cloud Messaging (FCM), sent with asynchronous WebClient calls` |
| `wallet-slot` features의 WebClient 문장 | `WebClient(WebFlux)를 활용한 비동기 API 통신으로 외부 연동 성능 최적화`(처음 구현에서 `FCM 푸시 발송을 WebClient(WebFlux) 비동기 호출로 처리`로 바꿔 둔 줄) | 줄을 없앤다(위 문장에 합침) | 줄을 없앤다 |
| `wallet-slot` lessonsLearned | `비동기 논블로킹(WebFlux) 통신을 통한 대량의 외부 API 연동 처리 역량 강화` | `WebClient(WebFlux)로 외부 API를 호출하며 비동기 논블로킹 통신 방식을 경험` | `Learned how asynchronous non-blocking communication works by calling external APIs with WebClient (WebFlux)` |

**FOLLOW-5 검사.** `scripts/check-content.mjs`가 `followUp`의 ko/en 짝을 확인한다: 한쪽 언어에만 있는 프로젝트가 없고, 프로젝트마다 사례 개수가 같다. 데이터를 넣기 전에 이 검사가 실패하는 것을 먼저 확인한다(세 프로젝트에 `followUp`이 있어야 한다는 기대를 넣은 상태에서). 한 줄로 쓴 빈 `followUp: { cases: [] }`가 다음 프로젝트의 항목을 세어 통과하는 일이 없어야 하고, `problem`이나 `solution`이 빈 문자열이면 실패한다.

## 사용자가 확인해 준 것

- 구역을 따로 두는 것(2026-12-25).
- Promise Now 1번의 진행률 이유(남은 거리로 줄을 세우면 멀리서 출발한 사람이 계속 아래에 머문다)는 사용자가 맞다고 확인했다(2026-12-25).
- Wallet Slot 3번(권한과 PIN 잠금)은 싣는다(2026-12-25). 같은 프로젝트 소개에 "보안 설계를 담당"이 있지만, 프로젝트 뒤에 스스로 다시 점검해 찾은 것으로 적는다.
- Dollar Insight 4번(SQL 검사)은 싣는다(2026-12-25). 파서 라이브러리 `pglast`가 GPL-3.0-or-later인 것을 알고 그대로 두기로 했다.

## 사용자 확인을 기다리는 것

- 각 브랜치를 push하고 PR을 열어 이 구역에서 링크할지. 사용자가 커밋을 먼저 읽어 본 뒤 정한다. 지금은 링크를 넣지 않는다.
- (2026-12-25 해결: 사용자가 낮추기로 했고 `07-copy-edit.md`의 COPY-E9로 옮겼다.) 검토에서 나온 기존 문장 제안: Promise Now 배운 점의 `Redis의 다양한 자료구조(…)를 실무 수준에서 활용하며 실시간 데이터 처리의 정수를 경험`이 Follow-up 1번 옆에서 부풀린 표현으로 읽힌다. Wallet Slot 배운 점의 `…도메인 모델링 및 성능 최적화 경험`은 프로젝트 기간의 성능 최적화를 받치는 문장이 화면에 없다. Dollar Insight 기능의 `ChromaDB(Vector DB) 기반의 유사도 검색을 활용한 개인화된 종목 추천`이 Follow-up 3번(토론에서 검색 결과가 전달되지 않음)과 같은 경로인지.
