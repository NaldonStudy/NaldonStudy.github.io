#!/usr/bin/env node
// 캐릭터 원본(2000x2000, 흰 배경)에서 사이트가 쓰는 그림과 아이콘을, 프로필 사진에서 공유 미리보기 이미지를 만든다.
// 사용법: node scripts/make-icons.mjs <원본 경로> [--preview <폴더>]
//         node scripts/make-icons.mjs --og-only   공유 미리보기만 만든다(캐릭터 원본이 필요 없다)
//   --preview를 주면 어두운 배경 위에 올린 확인용 PNG와 확대한 작은 아이콘을 그 폴더에 쓴다(저장소 밖 경로를 쓴다).
// 원본은 저장소에 두지 않는다. sharp(이미 설치된 개발 의존성)만 쓴다.
//
// 만드는 파일
//   public/assets/brand/naldon.webp  전신, 투명 배경, 긴 변 800px
//   app/favicon.ico                  얼굴, 투명 배경, 16/32/48px PNG를 담은 ICO
//   app/icon.png                     얼굴, 투명 배경, 192x192
//   app/apple-icon.png               전신, 흰 배경, 180x180
//   public/og.png                    공유 미리보기, 1200x630(사진 원본 public/assets/profile/dohun-image.jpg)

import sharp from 'sharp'
import { mkdirSync, writeFileSync, existsSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = fileURLToPath(new URL('..', import.meta.url))
const out = (p) => join(ROOT, p)

const args = process.argv.slice(2)
const ogOnly = args.includes('--og-only')
const previewIdx = args.indexOf('--preview')
const previewDir = previewIdx >= 0 ? args[previewIdx + 1] : null
const source = args.find((a, i) => !a.startsWith('--') && (previewIdx < 0 || i !== previewIdx + 1))
if (!ogOnly && (!source || !existsSync(source))) {
  console.error('사용법: node scripts/make-icons.mjs <원본 경로> [--preview <폴더>] | --og-only')
  process.exit(1)
}

// 얼굴(코, 안경, 귀) 정사각형. 원본 2000x2000 기준 좌표.
const FACE = { left: 258, top: 392, size: 720 }

// 사이트 색(app/globals.css의 :root)
const COLOR_BG = oklchToHex(0.98, 0.005, 240) // --background
const COLOR_FG = oklchToHex(0.15, 0.02, 240) // --foreground
const COLOR_MUTED = oklchToHex(0.45, 0.02, 240) // --muted-foreground

// OG 이미지의 사진. crop은 원본 1080x1350 기준이고 머리 위 여백부터 어깨선까지 담는다.
// 메신저가 가운데 630x630만 잘라 보여 줘도(x 285~915) 얼굴이 반만 남지 않도록 글 바로 옆에 둔다.
const OG_PHOTO = { left: 690, width: 300, height: 400, radius: 24, crop: { left: 190, top: 40, width: 833, height: 1111 } }

// OG 이미지 글꼴. 이 PC(Windows)에 있는 한글 글꼴을 앞에 둔다.
const OG_FONT = "'Malgun Gothic', '맑은 고딕', 'Apple SD Gothic Neo', 'Noto Sans KR', sans-serif"

function save(path, buf) {
  mkdirSync(dirname(path), { recursive: true })
  writeFileSync(path, buf)
  console.log(`${path.replace(ROOT, '')}  ${buf.length} bytes`)
}

function oklchToHex(L, C, h) {
  const a = C * Math.cos((h * Math.PI) / 180)
  const b = C * Math.sin((h * Math.PI) / 180)
  const l = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3
  const m = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3
  const s = (L - 0.0894841775 * a - 1.291485548 * b) ** 3
  const lin = [
    4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s,
  ]
  const toByte = (v) => {
    const c = Math.min(1, Math.max(0, v))
    const g = c <= 0.0031308 ? 12.92 * c : 1.055 * c ** (1 / 2.4) - 0.055
    return Math.round(g * 255)
  }
  return '#' + lin.map((v) => toByte(v).toString(16).padStart(2, '0')).join('')
}

// 1. 배경 지우기: 가장자리에서 시작해 흰색으로 이어진 영역만 지운다(날개, 눈의 흰색은 외곽선 안쪽이라 남는다).
//    경계 몇 픽셀은 흰색과 외곽선 색이 섞인 픽셀이라, 흰색을 빼고 남은 비율을 알파로 삼아 흰 테가 남지 않게 한다.
async function cutout(file) {
  const { data, info } = await sharp(file).ensureAlpha().raw().toBuffer({ resolveWithObject: true })
  const { width: W, height: H } = info
  const N = W * H
  const minCh = new Uint8Array(N)
  for (let i = 0; i < N; i++) minCh[i] = Math.min(data[i * 4], data[i * 4 + 1], data[i * 4 + 2])
  // 배경으로 보는 픽셀: 흰색, 또는 원본에 이미 투명한 부분이 있으면 투명한 픽셀
  const isWhite = (i) => {
    if (data[i * 4 + 3] <= 8) return true
    const r = data[i * 4], g = data[i * 4 + 1], b = data[i * 4 + 2]
    return minCh[i] >= 230 && Math.max(r, g, b) - minCh[i] < 24
  }

  // 영역 채우기
  const bg = new Uint8Array(N)
  const stack = new Int32Array(N)
  let sp = 0
  const push = (i) => {
    if (!bg[i] && isWhite(i)) {
      bg[i] = 1
      stack[sp++] = i
    }
  }
  for (let x = 0; x < W; x++) { push(x); push((H - 1) * W + x) }
  for (let y = 0; y < H; y++) { push(y * W); push(y * W + W - 1) }
  while (sp > 0) {
    const i = stack[--sp]
    const x = i % W
    if (x > 0) push(i - 1)
    if (x < W - 1) push(i + 1)
    if (i >= W) push(i - W)
    if (i < N - W) push(i + W)
  }

  // 배경에서 안쪽으로의 거리(최대 BAND+8 픽셀)
  const BAND = 4
  const MAXD = BAND + 8
  const dist = new Uint8Array(N).fill(255)
  let frontier = []
  for (let i = 0; i < N; i++) if (bg[i]) dist[i] = 0
  // 배경과 닿은 전경 픽셀부터 시작
  for (let i = 0; i < N; i++) {
    if (bg[i]) continue
    const x = i % W
    if ((x > 0 && bg[i - 1]) || (x < W - 1 && bg[i + 1]) || (i >= W && bg[i - W]) || (i < N - W && bg[i + W])) {
      dist[i] = 1
      frontier.push(i)
    }
  }
  for (let d = 2; d <= MAXD && frontier.length; d++) {
    const next = []
    for (const i of frontier) {
      const x = i % W
      for (const j of [x > 0 ? i - 1 : -1, x < W - 1 ? i + 1 : -1, i - W, i + W]) {
        if (j < 0 || j >= N || dist[j] !== 255) continue
        dist[j] = d
        next.push(j)
      }
    }
    frontier = next
  }

  // 외곽선 색의 가장 어두운 채널 값(경계 바로 안쪽 픽셀의 중앙값)
  const samples = []
  for (let i = 0; i < N; i++) if (dist[i] >= BAND + 3 && dist[i] <= MAXD && data[i * 4 + 3] === 255) samples.push(minCh[i])
  samples.sort((a, b) => a - b)
  const edgeMin = samples.length ? samples[samples.length >> 1] : 0

  const outBuf = Buffer.alloc(N * 4)
  for (let i = 0; i < N; i++) {
    let r = data[i * 4], g = data[i * 4 + 1], b = data[i * 4 + 2]
    const srcA = data[i * 4 + 3]
    const x = i % W
    const touches =
      bg[i] && ((x > 0 && !bg[i - 1]) || (x < W - 1 && !bg[i + 1]) || (i >= W && !bg[i - W]) || (i < N - W && !bg[i + W]))
    // 경계 부근은 흰색과 섞인 비율(k)을 구한다. 배경 안쪽은 지우고, 경계에서 먼 전경은 그대로 둔다.
    let k = 1
    if (touches || (!bg[i] && dist[i] <= BAND)) {
      k = Math.max(0, Math.min(1, (255 - minCh[i]) / (255 - edgeMin)))
    } else if (bg[i]) {
      k = 0
    }
    const a = Math.round(srcA * k)
    if (a > 0 && k < 1) {
      // 흰색과 섞인 비율만큼 흰색을 빼서 원래 색을 되살린다
      r = Math.round(Math.max(0, Math.min(255, (r - 255 * (1 - k)) / k)))
      g = Math.round(Math.max(0, Math.min(255, (g - 255 * (1 - k)) / k)))
      b = Math.round(Math.max(0, Math.min(255, (b - 255 * (1 - k)) / k)))
    }
    if (a === 0) r = g = b = 0
    outBuf[i * 4] = r
    outBuf[i * 4 + 1] = g
    outBuf[i * 4 + 2] = b
    outBuf[i * 4 + 3] = a
  }

  // 보이는 영역
  let x0 = W, y0 = H, x1 = -1, y1 = -1
  for (let y = 0; y < H; y++) {
    for (let x = 0; x < W; x++) {
      if (outBuf[(y * W + x) * 4 + 3] > 8) {
        if (x < x0) x0 = x
        if (x > x1) x1 = x
        if (y < y0) y0 = y
        if (y > y1) y1 = y
      }
    }
  }
  console.log(`배경 제거: 외곽선 기준값 ${edgeMin}, 보이는 영역 x ${x0}~${x1}, y ${y0}~${y1}`)
  return { buf: outBuf, W, H, box: { left: x0, top: y0, width: x1 - x0 + 1, height: y1 - y0 + 1 } }
}

const raw = (c) => ({ raw: { width: c.W, height: c.H, channels: 4 } })

// ICO: 헤더(6바이트) + 항목(16바이트씩) + PNG 데이터
function buildIco(pngs) {
  const header = Buffer.alloc(6)
  header.writeUInt16LE(0, 0)
  header.writeUInt16LE(1, 2)
  header.writeUInt16LE(pngs.length, 4)
  const entries = []
  let offset = 6 + 16 * pngs.length
  for (const { size, data } of pngs) {
    const e = Buffer.alloc(16)
    e.writeUInt8(size >= 256 ? 0 : size, 0)
    e.writeUInt8(size >= 256 ? 0 : size, 1)
    e.writeUInt8(0, 2)
    e.writeUInt8(0, 3)
    e.writeUInt16LE(1, 4)
    e.writeUInt16LE(32, 6)
    e.writeUInt32LE(data.length, 8)
    e.writeUInt32LE(offset, 12)
    offset += data.length
    entries.push(e)
  }
  return Buffer.concat([header, ...entries, ...pngs.map((p) => p.data)])
}

const escapeXml = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

// 공유 미리보기: 왼쪽에 글, 오른쪽에 프로필 사진
async function makeOg() {
  const OW = 1200
  const OH = 630
  const M = 72 // 가장자리 여백(60px 이상)
  const photoLeft = OG_PHOTO.left
  const photoTop = Math.round((OH - OG_PHOTO.height) / 2)
  const { width: PW, height: PH, radius: R } = OG_PHOTO
  // 모서리를 둥글게 자르고 가는 테두리 하나만 두른다. 그 밖의 장식은 없다.
  const mask = `<svg xmlns="http://www.w3.org/2000/svg" width="${PW}" height="${PH}"><rect width="${PW}" height="${PH}" rx="${R}" fill="#fff"/></svg>`
  const border = `<svg xmlns="http://www.w3.org/2000/svg" width="${PW}" height="${PH}"><rect x="0.5" y="0.5" width="${PW - 1}" height="${PH - 1}" rx="${R - 0.5}" fill="none" stroke="${COLOR_FG}" stroke-opacity="0.15"/></svg>`
  const photo = await sharp(out('public/assets/profile/dohun-image.jpg'))
    .extract(OG_PHOTO.crop)
    .resize(PW, PH)
    .composite([{ input: Buffer.from(border) }, { input: Buffer.from(mask), blend: 'dest-in' }])
    .png()
    .toBuffer()
  const lines = [
    { text: 'Backend Developer · 김도훈', size: 30, weight: 600, color: COLOR_MUTED, y: 190 },
    { text: '변화가 빠를수록 소통의', size: 54, weight: 700, color: COLOR_FG, y: 290 },
    { text: '가치를 믿는 개발자', size: 54, weight: 700, color: COLOR_FG, y: 362 },
    { text: 'naldonstudy.github.io', size: 28, weight: 500, color: COLOR_MUTED, y: 460 },
  ]
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${OW}" height="${OH}">
  <rect width="100%" height="100%" fill="${COLOR_BG}"/>
  ${lines
    .map(
      (l) =>
        `<text x="${M}" y="${l.y}" font-family="${OG_FONT}" font-size="${l.size}" font-weight="${l.weight}" fill="${l.color}">${escapeXml(l.text)}</text>`,
    )
    .join('\n  ')}
</svg>`
  const og = await sharp(Buffer.from(svg))
    .composite([{ input: photo, left: photoLeft, top: photoTop }])
    .flatten({ background: COLOR_BG })
    .png({ compressionLevel: 9 })
    .toBuffer()
  save(out('public/og.png'), og)
  console.log(`OG: 배경 ${COLOR_BG}, 글자 ${COLOR_FG}/${COLOR_MUTED}, 사진 x ${photoLeft}~${photoLeft + PW}, 글꼴 ${OG_FONT}`)
}

async function main() {
  if (ogOnly) {
    await makeOg()
    return
  }

  const c = await cutout(source)

  // 전신(투명 배경), 원본 해상도에서 보이는 영역만
  const fullPng = await sharp(c.buf, raw(c)).extract(c.box).png().toBuffer()

  // 2. 전신 webp
  const webp = await sharp(fullPng)
    .resize({ width: 800, height: 800, fit: 'inside' })
    .webp({ quality: 82, alphaQuality: 90, effort: 6 })
    .toBuffer()
  save(out('public/assets/brand/naldon.webp'), webp)

  // 3. 얼굴 아이콘(투명 배경)
  const facePng = await sharp(c.buf, raw(c))
    .extract({ left: FACE.left, top: FACE.top, width: FACE.size, height: FACE.size })
    .png()
    .toBuffer()
  // 작은 크기는 줄이면서 흐려진 선을 조금 살린다
  const face = (size) => {
    const img = sharp(facePng).resize(size, size, { kernel: 'lanczos3' })
    return (size <= 48 ? img.sharpen({ sigma: 0.5 }) : img).png({ compressionLevel: 9 }).toBuffer()
  }
  const icoPngs = []
  for (const size of [16, 32, 48]) icoPngs.push({ size, data: await face(size) })
  save(out('app/favicon.ico'), buildIco(icoPngs))
  const icon192 = await face(192)
  save(out('app/icon.png'), icon192)

  // 4. apple-icon: 전신, 흰 배경, 가장자리 여백
  const APPLE = 180
  const applePad = 12
  const appleBody = await sharp(fullPng)
    .resize(APPLE - applePad * 2, APPLE - applePad * 2, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .png()
    .toBuffer()
  const apple = await sharp({ create: { width: APPLE, height: APPLE, channels: 4, background: '#ffffff' } })
    .composite([{ input: appleBody, left: applePad, top: applePad }])
    .flatten({ background: '#ffffff' })
    .png({ compressionLevel: 9 })
    .toBuffer()
  save(out('app/apple-icon.png'), apple)

  // 5. 공유 미리보기 1200x630
  await makeOg()

  // 확인용 미리보기(저장소 밖)
  if (previewDir) {
    mkdirSync(previewDir, { recursive: true })
    const onDark = async (input, name, bg = '#1e293b') => {
      const meta = await sharp(input).metadata()
      const b = await sharp({ create: { width: meta.width + 40, height: meta.height + 40, channels: 4, background: bg } })
        .composite([{ input, left: 20, top: 20 }])
        .png()
        .toBuffer()
      writeFileSync(join(previewDir, name), b)
    }
    await onDark(webp, 'full-on-dark.png')
    await onDark(await sharp(fullPng).extract({ left: 0, top: 0, width: 700, height: 600 }).png().toBuffer(), 'edge-zoom-on-dark.png')
    await onDark(await sharp(fullPng).extract({ left: 780, top: 50, width: 450, height: 450 }).resize(900).png().toBuffer(), 'wing-zoom-on-dark.png')
    await onDark(icon192, 'icon192-on-dark.png')
    // 작은 아이콘은 픽셀 그대로 키워서 본다
    for (const { size, data } of icoPngs) {
      for (const [bgName, bg] of [['dark', '#1e293b'], ['light', '#ffffff']]) {
        const big = await sharp(data).resize(size * 8, size * 8, { kernel: 'nearest' }).png().toBuffer()
        await onDark(big, `fav${size}-x8-${bgName}.png`, bg)
      }
    }
    const appleBig = await sharp(apple).resize(360, 360, { kernel: 'nearest' }).png().toBuffer()
    writeFileSync(join(previewDir, 'apple180-x2.png'), appleBig)
    console.log(`미리보기: ${previewDir}`)
  }
}

main().catch((e) => {
  console.error(e)
  process.exit(1)
})
