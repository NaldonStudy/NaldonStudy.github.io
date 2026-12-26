// 이미지를 실제로 보이는 크기에 맞춘 WebP로 바꾼다(PERF-1).
//
//   node scripts/optimize-images.mjs           변환(이미 맞는 결과가 있으면 건너뛴다)
//   node scripts/optimize-images.mjs --force   이미 맞는 결과가 있어도 다시 만든다
//   node scripts/optimize-images.mjs --verify  결과의 크기, 용량, 원본과의 가로세로 비율만 확인한다
//   --source-dir <폴더>  원본을 그 폴더에서 먼저 찾는다(public/assets와 같은 하위 경로).
//                        저장소에서 지운 원본을 git 기록에서 꺼내 다시 변환할 때 쓴다.
//
// 여러 번 돌려도 안전하다.
// - 결과 파일이 이미 있고 크기(가로x세로)가 목표와 같으면 건너뛴다.
// - 원본이 지워졌고 결과가 있으면 건너뛴다(원본은 git 기록에 남는다).
// - 원본 파일 자체는 덮어쓰지 않는다. 결과 경로가 원본과 같으면 오류로 멈춘다.
//   프로젝트 모달 스크린샷의 결과 경로(.webp)는 예전 변환 스크립트(지금은 지움)가 같은 SVG에서
//   만든 파생 파일 자리다. 그 파생 파일만 새 결과로 바꾼다.
//
// 그림을 품은 무거운 SVG는 sharp(librsvg)가 기본 제한에 걸릴 수 있어
// limitInputPixels: false, unlimited: true와 목표 크기에 맞춘 density로 읽는다.

import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..')
const ASSETS = path.join(ROOT, 'public', 'assets')

/**
 * 변환 표.
 * resize:
 *   { long: n }  긴 변을 n px로(작으면 키우지 않는다)
 *   { short: n } 짧은 변을 n px로(원형 아바타처럼 object-cover로 채우는 곳. 자르지 않는다)
 *   { width: n } 폭을 n px로(작으면 키우지 않는다)
 * budgetKB: 결과 한 장의 목표 상한(스펙 docs/specs/04-performance-and-lint.md PERF-1 표)
 */
const GROUPS = [
  {
    label: '랜딩 프로필 사진(56px 원)',
    resize: { short: 168 },
    quality: 78,
    budgetKB: 15,
    files: [['profile/dohun-image.jpg', 'profile/dohun-avatar.webp']],
  },
  {
    label: 'About 슬라이더 사진(최대 320px 표시)',
    resize: { long: 680 },
    quality: 78,
    budgetKB: 90,
    files: [
      ['profile/DoHun1.jpg', 'profile/DoHun1.webp'],
      ['profile/DoHun2.jpg', 'profile/DoHun2.webp'],
      ['profile/DoHun3.jpg', 'profile/DoHun3.webp'],
      ['profile/DoHun4.jpg', 'profile/DoHun4.webp'],
      ['profile/DoHun5.png', 'profile/DoHun5.webp'],
    ],
  },
  {
    label: '이력 카드 학교 로고(40px, 모달 64px, 투명)',
    resize: { long: 160 },
    quality: 85,
    budgetKB: 15,
    files: [['history/korea-univ-1-removebg.png', 'history/korea-univ.webp']],
  },
  {
    label: '기술 아이콘(그림을 품은 SVG, 30KB 초과, 투명)',
    resize: { long: 128 },
    quality: 85,
    budgetKB: 10,
    files: [
      'skills/core/java',
      'skills/core/spring',
      'skills/experienced/fastapi',
      'skills/experienced/python',
      'skills/experienced/pytorch',
      'skills/infra/aws',
      'skills/infra/nginx',
      'skills/tools/figma',
      'skills/tools/jira',
      'skills/tools/kubernetes',
      'skills/tools/typescript',
    ].map((p) => [`${p}.svg`, `${p}.webp`]),
  },
  {
    // 카드: 캐러셀 한 칸(lg에서 1/3, 약 380px), 확대 보기: max-w-4xl(896px) aspect-video.
    // 확대 보기 폭의 2배까지(1792px)가 상한이지만 용량 목표 때문에 1600px로 둔다.
    // 원본이 그보다 작으면 원본 크기 그대로 WebP로만 바꾼다.
    label: 'Gallery 섹션 사진',
    resize: { width: 1600 },
    quality: 80,
    budgetKB: 90,
    files: [
      'gallery/lab-01',
      'gallery/lab-02',
      'gallery/ssafy-broadcast',
      'gallery/ssafy-coach-tdd-ddd',
      'gallery/ssafy-daily-01',
      'gallery/ssafy-daily-02',
      'gallery/ssafy-meetup-01',
      'gallery/ssafy-meetup-02',
    ].map((p) => [`${p}.png`, `${p}.webp`]),
  },
  {
    label: '프로젝트 카드 썸네일',
    resize: { width: 900 },
    quality: 78,
    budgetKB: 60,
    files: [
      ['projects/dollarinsight/dollarinsight-intro.jpg', 'projects/dollarinsight/dollarinsight-intro.webp'],
      ['projects/walletslot/walletslot-intro.jpg', 'projects/walletslot/walletslot-intro.webp'],
      ['projects/promisenow/promisenow-intro.jpg', 'projects/promisenow/promisenow-intro.webp'],
      ['projects/portfolio/portfolio-intro.png', 'projects/portfolio/portfolio-intro.webp'],
    ],
  },
  {
    // 모달 갤러리 탭(4:5 칸, lg에서 3열)과 "원본 보기"에서 쓴다. 화면 속 글자가 읽혀야 한다.
    label: '프로젝트 모달 스크린샷(SVG 원본)',
    resize: { long: 1600 },
    quality: 80,
    budgetKB: 250,
    files: [
      'projects/nodap/landing',
      'projects/nodap/album',
      'projects/nodap/inside-album',
      'projects/nodap/create-album',
      'projects/nodap/create-cover',
      'projects/nodap/create-category',
      'projects/nodap/add-song',
      'projects/dollarinsight/splash',
      'projects/dollarinsight/stock-chart',
      'projects/dollarinsight/chat-room',
      'projects/dollarinsight/prediction',
      'projects/dollarinsight/news-detail',
      'projects/dollarinsight/persona-1',
      'projects/dollarinsight/change-ai-friend',
      'projects/walletslot/dashboard-overview',
      'projects/walletslot/dashboard-detailed-view',
      'projects/walletslot/divide-amount',
      'projects/walletslot/slot-detail',
      'projects/walletslot/spending-report-index',
      'projects/walletslot/recommendation-result',
      'projects/walletslot/wishlist-main',
      'projects/walletslot/mydata-connect-complete',
      'projects/walletslot/transaction-history',
      'projects/walletslot/signup-complete',
      'projects/promisenow/landing',
      'projects/promisenow/room-selection',
      'projects/promisenow/schedule-monthly',
      'projects/promisenow/schedule-weekly',
      'projects/promisenow/schedule-modal',
      'projects/promisenow/map-view',
      'projects/promisenow/video-call-4p',
      'projects/promisenow/video-call-chat',
      'projects/promisenow/roulette',
      'projects/promisenow/settings',
    ].map((p) => [`${p}.svg`, `${p}.webp`]),
  },
  {
    // 노답 카드 썸네일은 위 표에서 만든 모달 첫 스크린샷(1600px)을 카드 크기로 줄인 것이다.
    // 위 표보다 뒤에 두어 항상 새 결과에서 만든다.
    label: '프로젝트 카드 썸네일(모달 스크린샷에서)',
    resize: { width: 900 },
    quality: 78,
    budgetKB: 60,
    files: [['projects/nodap/landing.webp', 'projects/nodap/landing-card.webp']],
  },
]

// 결과 파일의 크기를 읽은 뒤 같은 경로에 다시 쓴다. 캐시가 파일을 잡고 있으면 Windows에서 덮어쓰지 못한다.
sharp.cache(false)

const SHARP_INPUT = { limitInputPixels: false, unlimited: true }
/** SVG를 원래 크기보다 키워 그리는 최대 배율. */
const MAX_SVG_SCALE = 2
/** 목표 용량을 넘을 때 품질을 낮추는 단위와 하한. */
const QUALITY_STEP = 4
const MIN_QUALITY = 60

/** resize 규칙과 원본 크기로 결과 크기를 정한다. 키우지 않는다. */
function targetSize(width, height, resize) {
  let scale = 1
  if (resize.long) scale = resize.long / Math.max(width, height)
  else if (resize.short) scale = resize.short / Math.min(width, height)
  else if (resize.width) scale = resize.width / width
  scale = Math.min(scale, 1)
  return { width: Math.round(width * scale), height: Math.round(height * scale), scale }
}

/** SVG는 목표 크기 이상으로 그려지도록 density를 정한다(기본 72dpi = 원래 크기). */
function densityFor(scale) {
  return Math.max(72, Math.ceil(72 * scale * 1.0001))
}

/**
 * SVG는 원래 크기보다 키워 그려도 된다(벡터 글자가 선명해진다). 다만 2배(고해상도 화면)까지만 키운다.
 * 비트맵은 키우지 않는다.
 */
function plan(meta, resize) {
  const isSvg = meta.format === 'svg'
  if (!isSvg) return { ...targetSize(meta.width, meta.height, resize), density: undefined }
  let scale = 1
  if (resize.long) scale = resize.long / Math.max(meta.width, meta.height)
  else if (resize.short) scale = resize.short / Math.min(meta.width, meta.height)
  else if (resize.width) scale = resize.width / meta.width
  scale = Math.min(scale, MAX_SVG_SCALE)
  return {
    width: Math.round(meta.width * scale),
    height: Math.round(meta.height * scale),
    scale,
    density: densityFor(scale),
  }
}

async function readMeta(file) {
  return sharp(file, SHARP_INPUT).metadata()
}

async function convert(srcAbs, outAbs, group, force) {
  const meta = await readMeta(srcAbs)
  const p = plan(meta, group.resize)

  if (!force && fs.existsSync(outAbs)) {
    const outMeta = await readMeta(outAbs)
    if (outMeta.width === p.width && outMeta.height === p.height) {
      return { status: 'skip', reason: '이미 목표 크기', width: p.width, height: p.height }
    }
  }

  // 중간 결과는 손실 없는 raw 픽셀로 받는다(JPEG를 두 번 압축하지 않도록).
  const input = sharp(srcAbs, { ...SHARP_INPUT, ...(p.density ? { density: p.density } : {}) })
  const { data, info } = await input
    .rotate() // EXIF 방향을 반영한다(사진)
    .resize(p.width, p.height, { fit: 'fill', kernel: 'lanczos3' })
    .raw()
    .toBuffer({ resolveWithObject: true })
  const raw = { raw: { width: info.width, height: info.height, channels: info.channels } }

  // 알파가 있어도 모두 불투명이면 알파를 버린다(로고·아이콘처럼 투명한 것은 유지된다).
  let dropAlpha = false
  if (info.channels === 4) {
    const stats = await sharp(data, raw).stats()
    dropAlpha = stats.isOpaque
  }

  // 목표 용량을 넘으면 품질을 조금씩 낮춘다(MIN_QUALITY까지). 그래도 넘으면 보고한다.
  let quality = group.quality
  let buffer
  for (;;) {
    let pipeline = sharp(data, raw)
    if (dropAlpha) pipeline = pipeline.removeAlpha()
    buffer = await pipeline
      .webp({ quality, effort: 6, smartSubsample: true, alphaQuality: 90 })
      .toBuffer()
    if (buffer.length <= group.budgetKB * 1024 || quality - QUALITY_STEP < MIN_QUALITY) break
    quality -= QUALITY_STEP
  }
  fs.writeFileSync(outAbs, buffer)
  return { status: 'done', width: p.width, height: p.height, quality }
}

const kb = (bytes) => Math.round(bytes / 1024)

async function main() {
  const verifyOnly = process.argv.includes('--verify')
  const force = process.argv.includes('--force')
  const sourceDirIdx = process.argv.indexOf('--source-dir')
  const sourceDir = sourceDirIdx >= 0 ? process.argv[sourceDirIdx + 1] : undefined
  if (sourceDirIdx >= 0 && (!sourceDir || !fs.existsSync(sourceDir))) {
    console.error('--source-dir 뒤에 있는 폴더 경로가 필요하다')
    process.exit(1)
  }
  const failures = []
  const overBudget = []
  const ratioErrors = []
  let total = 0

  for (const group of GROUPS) {
    console.log(`\n== ${group.label} (목표 ${group.budgetKB}KB 이하)`)
    for (const [srcRel, outRel] of group.files) {
      total++
      const external = sourceDir ? path.join(sourceDir, srcRel) : undefined
      const srcAbs = external && fs.existsSync(external) ? external : path.join(ASSETS, srcRel)
      const outAbs = path.join(ASSETS, outRel)
      if (srcAbs === outAbs) {
        failures.push({ file: srcRel, reason: '결과 경로가 원본과 같다' })
        continue
      }
      const hasSrc = fs.existsSync(srcAbs)
      const hasOut = fs.existsSync(outAbs)

      try {
        let line
        if (!verifyOnly && hasSrc) {
          const r = await convert(srcAbs, outAbs, group, force)
          line = `${r.status === 'skip' ? '건너뜀' : `변환(q${r.quality})`} ${outRel}`
        } else if (!hasSrc && hasOut) {
          line = `원본 없음, 결과 유지 ${outRel}`
        } else if (!hasOut) {
          failures.push({ file: srcRel, reason: '원본도 결과도 없다' })
          continue
        } else {
          line = `확인 ${outRel}`
        }

        const outSize = fs.statSync(outAbs).size
        const outMeta = await readMeta(outAbs)
        let ratioNote = ''
        if (hasSrc) {
          const srcMeta = await readMeta(srcAbs)
          const srcRatio = srcMeta.width / srcMeta.height
          const outRatio = outMeta.width / outMeta.height
          // 반올림 때문에 1px까지는 허용한다.
          const tolerance = 1 / Math.min(outMeta.width, outMeta.height)
          const diff = Math.abs(srcRatio - outRatio) / srcRatio
          ratioNote = ` 비율 ${srcMeta.width}x${srcMeta.height} -> ${outMeta.width}x${outMeta.height}`
          if (diff > tolerance * 1.5) ratioErrors.push({ file: outRel, srcRatio, outRatio })
          const srcSize = fs.statSync(srcAbs).size
          ratioNote += ` | ${kb(srcSize)}KB -> ${kb(outSize)}KB`
        } else {
          ratioNote = ` ${outMeta.width}x${outMeta.height} ${kb(outSize)}KB`
        }
        if (outSize > group.budgetKB * 1024) overBudget.push({ file: outRel, kb: kb(outSize), budget: group.budgetKB })
        console.log(`  ${line}${ratioNote} alpha=${outMeta.hasAlpha}`)
      } catch (err) {
        failures.push({ file: srcRel, reason: err instanceof Error ? err.message : String(err) })
        console.log(`  실패 ${srcRel}: ${err instanceof Error ? err.message : String(err)}`)
      }
    }
  }

  console.log(`\n총 ${total}개`)
  if (failures.length) console.log('실패:', failures)
  if (overBudget.length) console.log('목표 용량 초과:', overBudget)
  if (ratioErrors.length) console.log('비율 불일치:', ratioErrors)
  if (failures.length || overBudget.length || ratioErrors.length) process.exitCode = 1
  else console.log('모두 목표 안, 비율 일치')
}

main()
