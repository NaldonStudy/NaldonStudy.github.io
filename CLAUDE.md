# 김도훈 포트폴리오

개발자 김도훈의 포트폴리오 겸 이력서 사이트. GitHub Pages로 정적 배포한다(https://naldonstudy.github.io).
이 저장소는 공개 저장소다. 커밋한 내용은 누구나 볼 수 있다.

계획은 `docs/PLAN.md`, 요구사항은 `docs/specs/`에 있다.

## 구조

- `app/` Next.js 16 App Router. `(home)`은 언어 감지 후 이동, `(main)/[lang]`이 실제 페이지(ko, en).
- `components/organisms/` 섹션 단위 컴포넌트. 내용 데이터는 같은 폴더의 `*-data.ts`에 ko/en으로 나눠 둔다.
- `lib/dictionaries/` 화면 문구(ko.ts, en.ts)와 타입(types.ts).
- `public/assets/` 이미지. 코드에서는 `/assets/...` 경로를 `withBasePath`로 감싸 쓴다.
- `.agent/rules/` 기존 개발 규칙. 이 문서와 함께 지킨다.

## 규칙

- 정적 배포(`output: 'export'`)다. Server Actions, Route Handlers, 동적 SSR은 쓰지 않는다.
- `any` 타입을 쓰지 않는다.
- 커스텀 컴포넌트는 Atomic Design 폴더(atoms, molecules, organisms)에 둔다. `components/ui/`의 shadcn 컴포넌트를 먼저 쓴다.
- 문구를 바꾸면 ko와 en을 함께 바꾼다. 한쪽만 있는 항목을 만들지 않는다.
- 이미지는 `public/assets/`에 있는 것을 먼저 쓴다.

## 작업 순서

1. 스펙 먼저. `docs/specs/`에 요구사항 ID가 없는 변경은 스펙부터 추가하거나 고친다.
2. 검사를 먼저 쓴다. 이 저장소의 검사는 `node scripts/check-content.mjs`(이미지 경로, ko/en 짝)이다. 새 항목을 넣기 전에 검사가 실패하는 것을 확인한다.
3. 구현 후 아래 검증을 실제로 돌린다. 돌리지 못한 것은 "미검증"이라고 적는다.

```
node scripts/check-content.mjs
npx pnpm@10 exec tsc --noEmit
npx pnpm@10 lint
npx pnpm@10 build
```

`next.config.mjs`가 빌드 중 타입 오류를 무시하므로 `tsc`는 따로 돌려야 한다.

## 역할 분담

- 무엇을 만들지, 문구와 디자인의 최종 승인, 커밋과 배포는 사용자가 정한다.
- 메인 세션(Fable)은 그 아래에서 계획, 스펙, 문구와 디자인 제안, 작업 분배, 결과 검증을 맡는다.
- 구현은 `implementer` 서브에이전트(Opus)에게 맡긴다.
- 구현이 끝나면 코드를 쓰지 않은 `reviewer` 서브에이전트가 검토하고, 메인이 지적을 확인한 뒤 반영한다.
- 서로 다른 파일을 건드리는 작업만 동시에 돌린다.
- 자세한 순서와 지시 형식은 `fable-opus-workflow` 스킬(`.claude/skills/fable-opus-workflow/SKILL.md`)에 있다. 메인이 Fable이 아니어도 계획과 검증은 Fable이 맡는다.

## Git

- 작업마다 브랜치를 만든다. `main`에 push하면 바로 배포되므로 `main`에 직접 커밋하지 않는다.
- 커밋, push, 머지는 사용자가 요청했을 때만 한다. 커밋 전에 파일 목록과 메시지를 먼저 보여 준다.
- 커밋은 한 가지 변경만 담는다.

## 공개하면 안 되는 것

이 사이트에는 회사 업무로 한 프로젝트가 실린다. 아래는 문구, 이미지, 주석 어디에도 넣지 않는다.

- 동료, 담당자, 외주 업체의 이름과 연락처
- 예산, 견적, 단가 같은 금액
- 사내 저장소 주소, 호스트명, IP, 사내 시스템의 내부 명칭, API 키와 환경변수 값
- 계약서 원문과 계약 조건(종료일, 금액)
- 허락받지 않은 캐릭터나 로고 이미지. 쓰기 전에 사용자에게 확인한다.

`.env` 계열 파일은 읽지도 쓰지도 않는다.

## 이 PC의 다른 작업과 격리

- 개발 서버는 3510 포트를 쓴다(`.claude/launch.json`의 `portfolio-dev`). 3000, 5432, 8080 같은 흔한 기본 포트에는 서버를 띄우지 않는다.
- 프로세스는 자신이 띄운 것만, 띄울 때 기록한 PID로만 종료한다. 포트 번호나 프로세스 이름으로 찾아서 종료하지 않는다.
- Docker와 다른 프로젝트의 프로세스는 건드리지 않는다.
