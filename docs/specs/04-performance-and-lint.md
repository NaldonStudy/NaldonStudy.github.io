# 성능 개선과 린트 설정

사이트에 들어왔을 때 자연스럽고 빠르게 보이게 한다. 함께, 이름만 있던 린트 검사가 실제로 앱 코드를 보게 한다.

## 측정한 현황 (2026-12-24, 1440x900, 한국어)

| 항목 | 값 |
|---|---|
| 첫 화면에서 받는 이미지 | 2개, 848KB (56px 원에 쓰는 프로필 사진 431KB, 아직 보이지 않는 About 사진 418KB) |
| 끝까지 스크롤했을 때 받는 이미지 | 29개, 약 4.2MB |
| 가장 무거운 것 | 기술 아이콘 `python.svg` 520KB(40px 안팎으로 표시), `spring.svg` 184KB, `figma.svg` 156KB, 갤러리 PNG 167~304KB, 학교 로고 PNG 202KB(40px로 표시) |
| 프로젝트 모달의 스크린샷 | SVG 한 장이 3~10MB (그림 파일을 통째로 품은 SVG) |
| `public/assets` 전체 | 183MB, 349개 |
| 정적 HTML의 본문 | 없음. 인트로가 끝난 뒤에야 본문을 그리기 시작한다(`h1`이 HTML에 0개) |
| 인트로 | 약 6초. 사용자가 그대로 두기로 했다 |

## 요구사항

### 이미지

**PERF-1** 이미지를 실제로 보이는 크기에 맞춘 WebP로 바꾼다. 변환 스크립트는 `scripts/optimize-images.mjs`로 남긴다(이미 설치된 sharp를 쓴다. 의존성을 추가하지 않는다). 원본을 덮어쓰지 않고 새 파일을 만든 뒤, 참조를 바꾸고, 더 쓰이지 않는 원본을 지운다(원본은 git 기록에 남는다).

| 대상 | 지금 | 목표 |
|---|---|---|
| 랜딩의 프로필 사진(56px 원) | 431KB JPG | 168x168 안팎의 새 파일, 15KB 이하. `siteConfig.profile`에 `avatar`로 따로 둔다 |
| About 슬라이더 사진 5장(최대 320px로 표시) | 장당 수백 KB | 긴 변 800px, 장당 90KB 이하 |
| 이력 카드의 학교 로고(40px, 모달 64px) | 202KB PNG | 160px, 투명 유지, 15KB 이하 |
| 기술 아이콘 중 30KB가 넘는 것 | 최대 520KB SVG | 그림을 품은 SVG는 128x128 투명 WebP로, 순수 벡터는 불필요한 내용만 덜어낸 SVG로. 개당 10KB 이하 |
| Gallery 섹션의 PNG | 167~304KB | 카드와 확대 보기에 쓰이는 크기를 코드에서 확인하고 그 2배 폭까지. 장당 90KB 이하 |
| 프로젝트 카드 썸네일 JPG | 107~144KB | 폭 900px 안팎 WebP, 장당 60KB 이하 |
| 프로젝트 모달 스크린샷 중 1MB가 넘는 SVG | 3~10MB | 긴 변 1600px WebP(품질 80 안팎), 장당 250KB 이하. 화면 속 글자가 읽혀야 한다 |

- 직접 그린 가벼운 SVG(스타티 구조도와 표지, 30KB 이하 아이콘)는 건드리지 않는다.
- 참조는 모두 함께 바꾼다(`projects-data.ts`, `gallery-data.ts`, `history-data.ts`, `lib/dictionaries/*`, `config/site.ts` 등). 바꾼 뒤 `node scripts/check-content.mjs`가 통과해야 한다.
- 무거운 SVG는 sharp가 한 번에 못 읽을 수 있다. 실패한 파일은 건너뛰지 말고 목록으로 보고한다.
- 변환한 것 가운데 종류마다 두세 장을 직접 열어 보고(글자가 읽히는지, 투명 배경이 유지됐는지, 잘리지 않았는지) 확인한다.
- 사람 얼굴이 나오는 사진은 자르지 않고 비율을 유지해 줄이기만 한다.

**PERF-2** 불러오는 순서.

- 첫 화면에 보이지 않는 이미지는 `priority`를 주지 않는다(About 슬라이더의 첫 사진이 지금 `priority`다). 랜딩의 프로필 사진만 `priority`다.
- 프로젝트 모달의 스크린샷은 갤러리 탭을 열기 전에는 받지 않는다. 지금 그렇게 동작하는지 확인하고, 아니면 고친다.

### 진입

**PERF-3** 본문을 처음부터 그린다.

- `app/(main)/[lang]/page.tsx`는 인트로가 끝날 때까지 본문을 아예 그리지 않는다. 본문을 처음부터 그리고, 인트로는 그 위를 덮는 화면으로 바꾼다. 인트로가 도는 동안 본문과 첫 화면 이미지가 미리 준비되므로, 인트로가 걷히면 바로 완성된 화면이 보인다.
- 인트로의 모양, 길이, 매번 나오는 것, 건너뛰기 버튼은 그대로 둔다(사용자 결정).
- 인트로가 떠 있는 동안: 본문은 스크롤되지 않고, 키보드 초점과 스크린리더가 본문으로 가지 않는다(`inert`). 건너뛰기 버튼은 지금처럼 동작한다.
- 랜딩 제목의 타이핑은 인트로가 걷히기 시작할 때 시작한다(인트로 뒤에서 미리 끝나 버리면 안 된다). 나머지 요소의 페이드도 같은 시점에 시작한다. `prefers-reduced-motion` 처리는 유지한다.
- 빌드한 `out/ko.html`, `out/en.html`에 `h1`과 본문 글(랜딩 문단, 섹션 제목)이 들어 있어야 한다. 검색엔진과 링크 미리보기가 본문을 읽을 수 있다.
- hydration 경고가 콘솔에 나오지 않아야 한다.

**PERF-4** 스크립트는 조사만 한다. 쓰이지 않는 의존성이 번들에 들어가는지, `@vercel/analytics`가 GitHub Pages에서 실패하는 요청을 내는지 확인해서 보고한다. 이번에는 고치지 않는다(고칠 만한 것이 있으면 따로 정한다).

**PERF-5** 고친 뒤 같은 방법으로 다시 잰다(메인 세션이 브라우저로 잰다). 목표: 첫 화면 이미지 100KB 이하, 끝까지 스크롤했을 때 이미지 1.2MB 이하.

**PERF-6** 재측정 뒤 남은 것(2026-12-24).

재측정 결과(1440x900, 한국어): 인트로 중에 받는 이미지는 2개 42KB(이전 848KB), 끝까지 스크롤하면 저장소 이미지 31개 570KB(이전 약 4.2MB), `public/assets`는 76개 3.5MB(이전 183MB). 본문은 인트로 뒤에서 미리 그려지고 정적 HTML에 `h1`이 들어 있다.

- About 사진 `DoHun3.webp`(120KB), `DoHun4.webp`(109KB)를 90KB 이하로 맞춘다. 긴 변을 720px 안팎으로 줄인다(표시 크기는 최대 320px).
- Gallery의 YouTube 썸네일이 `maxresdefault.jpg`(장당 64~305KB, 합계 약 580KB)를 받는다. 카드에는 더 작은 썸네일(`mqdefault.jpg` 320x180이나 `hqdefault.jpg`)을 쓰고, 크게 볼 때만 큰 것을 쓴다. 카드에서 흐려 보이지 않는지 확인한다.
- `@vercel/analytics`: GitHub Pages에는 `/_vercel/insights/script.js`가 없어 방문마다 요청이 실패한다. 레이아웃의 `<Analytics />`와 import를 지운다(의존성 제거는 LINT-1과 함께 한다).
- 새로고침 때의 위치: 본문이 처음부터 그려지면서, 스크롤한 채 새로고침하면 인트로가 걷힌 뒤 그 위치가 보인다. 주소에 `#`가 없으면 예전처럼 맨 위에서 시작한다.
- 푸터의 연도(`new Date().getFullYear()`)는 빌드한 해와 방문한 해가 다르면 hydration 경고를 낸다. 경고가 나지 않게 한다.
- 인트로 화면에 남은 10px 글자를 11px로 올린다(스펙 05의 RESP-3).
- 더 쓰이지 않는 것을 지운다: `public/assets/projects/portfolio/portfolio-intro.png`, 지워진 SVG를 전제로 하는 옛 스크립트 `scripts/convert-svg.js`와 `scripts/replace-thumbnail.js`. `public/assets/profile/dohun-image.jpg`는 공유 미리보기 이미지의 원본이므로 남긴다.

### 린트

**LINT-1** ESLint가 `.ts`와 `.tsx`를 검사하게 한다.

- 지금 `eslint.config.mjs`에는 TypeScript 파서가 없어 설정 파일 13개만 검사한다. `typescript-eslint`의 권장 규칙과 `eslint-plugin-react-hooks`의 권장 규칙을 `**/*.{ts,tsx}`에 적용한다. devDependencies에만 추가한다.
- `@typescript-eslint/no-explicit-any`는 오류로 둔다(저장소 규칙).
- import하는 곳이 하나도 없는 의존성(`date-fns`, `zod`, `@hookform/resolvers`, `next-themes`, `@vercel/analytics` 등)은 `package.json`에서 지운다. 지우기 전에 저장소 전체에서 import를 찾아 0건인지 확인한다.
- shadcn이 생성한 `components/ui/**`는 규칙을 낮추거나 제외해도 된다. 그 밖의 코드에서 나오는 오류는 고친다. 동작을 바꾸지 않는 선에서 고치고, 고치기 애매한 것은 줄 단위로 끄지 말고 보고한다.
- `npx pnpm@10 lint`가 exit 0이어야 하고, `eslint --debug`나 그에 준하는 방법으로 `.tsx` 파일이 실제 검사 대상에 들어갔는지 확인한다. 일부러 `any`를 넣은 임시 파일로 검사가 실패하는 것을 확인한 뒤 임시 파일을 지운다.
- CI(`.github/workflows/deploy.yml`)의 Lint 단계는 그대로 둔다. 깨끗한 설치(`--frozen-lockfile`)에서 돌아가도록 lockfile을 함께 갱신한다.

## 하지 않는 것

- 인트로를 줄이거나 없애는 것.
- 3D나 무거운 연출을 더하는 것.
- 테마를 늘리는 것.
