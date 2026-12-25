# 파비콘, 공유 미리보기, 404, About·Contact 톤 맞추기

랜딩을 담백하게 바꾼 뒤 남은 두 가지를 정리한다. 링크를 받은 사람이 가장 먼저 보는 것(탭 아이콘, 메신저 미리보기)을 채우고, 랜딩 아래 섹션의 분위기를 랜딩과 맞춘다.

## 배경

- 사이트에 파비콘과 공유 미리보기 이미지가 없다. 메신저에 주소를 붙이면 글자만 나온다. 설명 문구는 예전 모토 그대로다.
- 사용자가 자신의 캐릭터(날개 달린 돼지, 안경, 민트색 외곽선. GitHub 아이디 `NaldonStudy`의 "날돈")를 파비콘으로 쓰자고 했다. 사용자를 그린 캐릭터이고, 그림은 다른 사람이 그려 준 것이다(2026-12-24 확인).
- About과 Contact는 그라데이션 테두리, 블러 장식, 알약 배지, 색이 바뀌는 hover 등 예전 스타일 그대로라 랜딩에서 스크롤을 내리면 분위기가 바뀐다.
- 랜딩에서 뺀 성장 과정 두 문단은 "내 이야기"라서 About이 제자리다.

## 요구사항

### 캐릭터와 아이콘

**ID-1** 원본 그림(2000x2000)은 사용자가 따로 갖고 있으므로 저장소에 두지 않는다. 저장소에는 사이트가 실제로 쓰는 결과물만 둔다: 배경을 투명하게 뺀 전신 그림 `public/assets/brand/naldon.webp`(긴 변 800px 안팎, 60KB 이하)와 아래 아이콘, 공유 미리보기 이미지. 스크립트는 원본 경로를 인자로 받는다(`node scripts/make-icons.mjs <원본 경로>`).

**ID-2** 아이콘 파일을 만든다. 만드는 스크립트는 `scripts/make-icons.mjs`로 저장소에 남겨 다시 만들 수 있게 한다(sharp는 이미 설치되어 있는 것을 쓴다. 의존성을 추가하지 않는다).

- 배경을 투명하게 뺀다. 그림의 흰 배경은 민트색 외곽선 바깥쪽만 지운다(가장자리에서 시작하는 영역 채우기). 날개와 눈의 흰색은 남아야 한다.
- 작은 크기용은 얼굴 부분(코, 안경, 귀)을 정사각형으로 잘라 쓴다. 16px에서도 돼지로 읽혀야 한다. 큰 크기용은 전신을 쓴다.
- 만들 파일
  - `app/favicon.ico`: 16, 32, 48px을 담는다(얼굴, 투명 배경)
  - `app/icon.png`: 192x192(얼굴, 투명 배경)
  - `app/apple-icon.png`: 180x180(전신, 흰 배경. iOS는 투명을 검게 칠한다)
- Next.js의 파일 기반 메타데이터 규칙을 쓴다. `app/`에 루트 레이아웃이 둘(`(home)`, `(main)/[lang]`)이므로 두 경로 모두에서 `<link rel="icon">`이 나오는지 빌드 산출물로 확인한다. 규칙이 먹지 않으면 `metadata.icons`로 직접 지정한다. `basePath`가 설정된 환경에서도 경로가 맞아야 한다.
- 만든 PNG를 직접 열어 보고(16, 32, 180) 알아볼 수 있는지 확인한다.

### 공유 미리보기

**ID-3** 공유 미리보기 이미지 `public/og.png`(1200x630)를 만든다. 같은 스크립트에서 만든다.

- 오른쪽에는 캐릭터가 아니라 사용자의 얼굴 사진을 둔다(사용자 결정, 2026-12-24. 구직용 링크에는 사람이 보이는 편이 낫고, 캐릭터 그림은 다른 사람이 그려 준 것이라 홍보 이미지에 합성하지 않는다). 사진은 `public/assets/profile/dohun-image.jpg`를 쓴다. 자르는 모양은 원이나 모서리가 둥근 사각형 중 하나이고, 얼굴이 잘리지 않게 한다. 사진 둘레에 장식(링, 그림자, 그라데이션)을 두지 않는다. 가는 테두리 하나는 괜찮다.
- 배경은 사이트의 밝은 배경색 계열 한 가지. 그라데이션, 글로우를 쓰지 않는다.
- 왼쪽에 글: 작은 줄 `Backend Developer · 김도훈`, 큰 줄 `변화가 빠를수록 소통의 가치를 믿는 개발자`(두 줄로 나눠도 된다), 아래 작은 줄 `naldonstudy.github.io`.
- 한글이 깨지거나 네모로 나오지 않는지 만든 PNG를 직접 열어 확인한다. 이 PC의 글꼴로 그리므로, 쓴 글꼴을 보고한다. 저장소에 글꼴 파일을 넣지 않는다.
- 메신저 미리보기는 작게 잘려 보이므로 글자를 크게, 가장자리에서 60px 이상 안쪽에 둔다.
- 캐릭터는 파비콘, 아이폰 홈 화면 아이콘, 404 페이지에만 쓴다. 배경을 빼고 크기에 맞게 자르는 것(ID-2)까지만 하고, 덧그리거나 모양을 바꾸지 않는다. 사용자가 지금의 쓰임까지 괜찮다고 했다(2026-12-24). 새 용도는 사용자에게 먼저 확인한다.

**ID-4** 메타데이터(`app/(main)/[lang]/layout.tsx`).

- `metadataBase`를 `https://naldonstudy.github.io`로 둔다.
- 언어별로 낸다(`generateMetadata`에서 `lang`을 읽는다).
  - ko title `김도훈 | 개발자 포트폴리오`, description `변화가 빠를수록 소통의 가치를 믿는 백엔드 개발자 김도훈의 포트폴리오입니다.`
  - en title `Dohun Kim | Developer Portfolio`, description은 같은 뜻으로.
- `openGraph`: title, description, `type: 'website'`, `url`, `siteName`, `locale`(`ko_KR`, `en_US`), `images`(`/og.png`, 1200x630, alt).
- `twitter`: `card: 'summary_large_image'`, title, description, images.
- keywords, authors는 지금 것을 유지한다.
- `(home)` 쪽 레이아웃에도 title과 description, 아이콘이 빠지지 않게 한다(지금 무엇이 있는지 보고 맞춘다).
- 빌드 산출물 `out/ko.html`, `out/en.html`에서 `og:image`, `og:description`, `twitter:card`, `rel="icon"`이 실제로 들어 있는지 확인한다.

**ID-5** `scripts/check-content.mjs`가 `public/og.png`와 `public/assets/brand/naldon.webp`(404 페이지가 쓴다)의 존재를 확인하도록 한 줄씩 더한다(메타데이터가 가리키는 파일이 사라지면 검사가 실패해야 한다).

### 404 페이지

**NF-1** 없는 주소로 들어오면 캐릭터가 있는 안내 화면을 보여 준다.

- 정적 배포이므로 빌드 결과에 `out/404.html`이 생겨야 한다(GitHub Pages가 없는 주소에 이 파일을 내보낸다). `app/`에 루트 레이아웃이 둘이라 `not-found`를 어디에 두어야 하는지는 구현하며 확인하고, 산출물로 검증한다. 확인 결과: 루트의 `not-found.tsx`는 Next 내장 레이아웃에 감싸져 `<html>`에 `lang`이 빠진다. 그래서 Next가 루트 레이아웃이 여럿일 때 쓰라고 안내하는 `app/global-not-found.tsx`(`experimental.globalNotFound`)로 `<html lang="ko">`까지 직접 그린다. 실험 기능이므로 Next를 올릴 때 이 설정을 다시 확인한다.
- 내용: 캐릭터 전신(투명 배경), 큰 글자 `404`, 안내 한 줄, 홈으로 가는 버튼 하나.
  - ko `찾으시는 페이지가 없습니다. 날돈이 홈까지 안내해 드릴게요.` / 버튼 `홈으로`
  - en `This page doesn't exist. Naldon will take you home.` / 버튼 `Back to home`
  - 주소가 `/en`으로 시작하면 영어, 아니면 한국어로 보여 준다. 사전(`dict`)을 쓸 수 없는 위치라면 이 페이지 안에 두 언어 문구를 함께 둔다(ko와 en이 모두 있어야 한다).
- 캐릭터는 위아래로 천천히 떠 있는 움직임 하나만 준다. `prefers-reduced-motion`이면 멈춘다.
- 사이트의 글꼴과 색, 라이트·다크 설정을 따른다. `basePath`가 있어도 버튼과 이미지 경로가 맞아야 한다.

### About

**TONE-1** 장식을 걷어낸다. 랜딩과 같은 기준이다(스펙 02의 LAND-3).

- 뺀다: 사진 둘레의 그라데이션 테두리, 블러 원 두 개, 카드 위의 그라데이션 띠, 카드 그림자, 키워드 알약 배지와 체크 아이콘, 전환 때의 확대·축소.
- 사진 슬라이더는 남긴다. 둥근 모서리와 가는 테두리만 둔다. 전환은 페이드만 한다. 점 버튼에 `aria-label`(ko `사진 N`, en `Photo N`)과 현재 표시(`aria-current`)를 준다. `prefers-reduced-motion`이면 자동 넘김을 멈춘다.

**TONE-2** 배치. `md` 이상에서 좌우 2단(왼쪽 사진, 오른쪽 글), 그 미만에서는 사진이 위로 온다.

- 오른쪽 글은 카드 없이 흐른다. 위에서부터
  1. 이름(h3)과 역할(`Backend · Infra`, 배지가 아닌 글자)
  2. 이야기 두 문단(`dict.about.story`)
  3. 정보 목록: 가는 선으로 나눈 `dl`. 라벨은 작고 흐리게, 값은 본문 크기. 링크인 값은 밑줄이나 색으로 링크임을 알 수 있게 하고 새 창으로 연다. 아이콘은 빼거나 아주 작게 둔다.
  4. 키워드: 알약 대신 가운뎃점으로 이은 한 줄 글자(흐린 색). 라벨 `핵심 키워드`는 남긴다.
- 섹션 머리말(`SectionHeader`)은 다른 섹션과 같게 그대로 둔다.

**TONE-3** `dict.about.story`(문단 배열)를 추가한다. 랜딩에서 뺀 사용자의 글을 되살린 것이다.

- ko
  1. `수학을 좋아하여 이과를 선택했고, 전자과에 진학했습니다. 전자공학 전공에서 하드웨어를 넘어 수학과 유사한 알고리즘의 매력을 느꼈습니다.`
  2. `이후 소프트웨어의 매력에 빠져 메타버스 학회와 AI 연구실, 삼성 청년 SW·AI 아카데미(SSAFY) 교육생과 실습코치를 거쳤고, 지금은 SSAFY 연구팀에서 SSAFY 시스템과 플랫폼을 개발하고 있습니다.`
- en
  1. `I loved mathematics, chose the natural science track, and majored in Electronic Engineering. Beyond hardware, I found the charm of algorithms similar to math.`
  2. `Falling in love with software, I went through a Metaverse society, an AI lab, and Samsung Software·AI Academy For Youth (SSAFY) as a trainee and then a Practice Coach. I now develop SSAFY systems and platforms at the SSAFY Research Team.`

### Contact

**TONE-4** 카드와 색 hover를 걷어내고 글 중심으로 바꾼다.

- 배치: 가운데 정렬을 유지하되 카드 상자를 없앤다. 위에서부터 큰 문장(`contact.motto`), 설명(`contact.description`), 메일 주소를 그대로 적은 큰 링크(`mailto:`), 주 버튼 하나(`이메일 보내기`), 그 아래 GitHub·LinkedIn·Velog 글자 링크 한 줄.
- 링크마다 다른 hover 색(파랑, 회색 등)을 쓰지 않는다. 모두 같은 방식(밑줄이나 primary 색)으로 반응한다.
- `contact.motto`: ko `함께 일할 팀을 찾고 있습니다`, en `I'm looking for a team to work with`. 사용자는 구직 중이고, 이 문장이 사이트의 마지막 메시지가 된다. `contact.description`과 `subtitle`, `sendEmail`은 그대로 둔다.
- 메일 주소와 링크는 컴포넌트에 직접 적지 않고 `siteConfig`에서 가져온다(지금은 같은 값이 컴포넌트에 따로 적혀 있다). Velog 링크를 더한다.
- `link: any`를 없앤다(저장소 규칙: `any` 금지).

### 공통

**TONE-5** 375px, 768px, 1024px, 1440px에서 가로 넘침이 없고, 라이트와 다크에서 모두 읽힌다. 링크와 버튼은 키보드로 닿고 초점 표시가 보인다. 다른 섹션(History, Skills, Projects, Gallery)과 내비게이션, 푸터는 건드리지 않는다.

## 싣지 않는 것

`01-2026-12-update.md`의 "싣지 않는 것"과 같다. 캐릭터는 사용자 본인의 것만 쓴다(스타티 캐릭터와 채널 로고는 여전히 싣지 않는다).

## Contact 링크에 아이콘 (2026-12-25)

**TONE-6** 사용자: Contact 아래의 GitHub · LinkedIn · Velog 글자 링크에 로고를 넣는다. 위치는 `components/organisms/contact-section.tsx`.

- 각 링크의 글자 앞에 아이콘을 둔다. GitHub은 `lucide-react`의 `Github`, LinkedIn은 `Linkedin`, Velog는 푸터와 같은 `BookOpen`을 쓴다(Velog 로고는 저장소에 없다. 새 로고는 사용자가 내려받기를 승인한 뒤에만 넣는다). 새 의존성은 넣지 않는다.
- 아이콘은 16px(`size-4`), 글자와의 간격은 `gap-2`, 장식이므로 `aria-hidden`을 단다. 링크 이름(글자)은 그대로 둔다.
- 밑줄은 글자에만 생기고 아이콘에는 생기지 않게 한다. hover와 초점 표시(`linkStyle`, `focusRing`)는 지금 방식을 유지한다.
- 누르는 영역은 지금보다 줄지 않는다(`05-responsive.md`의 글자 링크 기준). 320px에서 세 링크가 넘치지 않고 줄바꿈되거나 한 줄에 선다.
- 문구는 바뀌지 않으므로 사전(ko/en)은 건드리지 않는다.
