#!/usr/bin/env node
// 콘텐츠 검사: 이미지 경로가 public/ 아래에 실제로 있는지, ko/en 번역이 짝을 이루는지 확인한다.
// 경로는 대소문자까지 실제 파일 이름과 같아야 하고, 디렉터리가 아니라 파일이어야 한다.
// 의존성 없이 Node만으로 실행한다. 문제가 있으면 목록을 출력하고 종료 코드 1을 반환한다.

import { readFileSync, readdirSync, existsSync, statSync } from 'node:fs'
import { join, relative, sep } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = fileURLToPath(new URL('..', import.meta.url))
const SCAN_DIRS = ['app', 'components', 'config', 'lib']
const SCAN_EXT = /\.(ts|tsx)$/
const PAIR_FILES = ['history-data.ts', 'projects-data.ts', 'gallery-data.ts']

const problems = []
const rel = (p) => relative(ROOT, p).split(sep).join('/')

function walk(dir, out = []) {
  if (!existsSync(dir)) return out
  for (const name of readdirSync(dir)) {
    if (name === 'node_modules' || name.startsWith('.')) continue
    const full = join(dir, name)
    if (statSync(full).isDirectory()) walk(full, out)
    else if (SCAN_EXT.test(name)) out.push(full)
  }
  return out
}

const files = SCAN_DIRS.flatMap((d) => walk(join(ROOT, d)))

// 1. /assets/ 경로 확인
// Windows의 existsSync는 대소문자를 구분하지 않으므로, 조각마다 readdirSync 결과와 정확히 비교한다.
// GitHub Pages는 대소문자를 구분한다.
const dirCache = new Map()
function listDir(dir) {
  if (!dirCache.has(dir)) dirCache.set(dir, existsSync(dir) ? readdirSync(dir) : [])
  return dirCache.get(dir)
}

function checkAssetPath(assetPath) {
  const parts = assetPath.split('/').filter(Boolean)
  let dir = join(ROOT, 'public')
  for (const part of parts) {
    const entries = listDir(dir)
    if (!entries.includes(part)) {
      const other = entries.find((e) => e.toLowerCase() === part.toLowerCase())
      return other ? `대소문자 다름 ('${part}' 대신 실제 이름 '${other}')` : '없음'
    }
    dir = join(dir, part)
  }
  return statSync(dir).isFile() ? null : '파일이 아님(디렉터리)'
}

const ASSET_RE = /(['"`])(\/assets\/[^'"`\s]+?)\1/g
let assetCount = 0
for (const file of files) {
  const lines = readFileSync(file, 'utf8').split(/\r?\n/)
  lines.forEach((line, i) => {
    for (const m of line.matchAll(ASSET_RE)) {
      const assetPath = m[2].split(/[?#]/)[0]
      if (assetPath.includes('${')) continue
      assetCount++
      const reason = checkAssetPath(assetPath)
      if (reason) {
        problems.push(`[asset] ${rel(file)}:${i + 1} ${assetPath} -> public${assetPath} ${reason}`)
      }
    }
  })
}

// 1-1. 메타데이터와 404 페이지가 가리키는 파일 확인
for (const p of ['/og.png', '/assets/brand/naldon.webp']) {
  assetCount++
  const reason = checkAssetPath(p)
  if (reason) problems.push(`[asset] 필수 파일 public${p} ${reason}`)
}

// 2. ko/en 번역 짝 확인
// 파일에서 `const <prefix>...` 선언부터 다음 최상위 선언 전까지를 잘라낸다.
function segment(src, prefix) {
  const start = src.search(new RegExp(`^const ${prefix}\\w*`, 'm'))
  if (start < 0) return null
  const rest = src.slice(start + 1)
  const next = rest.search(/^(const |export |interface |type |function )/m)
  return next < 0 ? src.slice(start) : src.slice(start, start + 1 + next)
}

const idsOf = (seg) => new Set([...seg.matchAll(/\b(?:id|epicId):\s*'([^']+)'/g)].map((m) => m[1]))
// 번역 객체의 키: 2~4칸 들여쓴 'key': 형태 (history는 epics/cards 아래 4칸)
const keysOf = (seg) => new Set([...seg.matchAll(/^ {2,4}'([^']+)'\s*:/gm)].map((m) => m[1]))

let pairCount = 0
for (const name of PAIR_FILES) {
  const file = files.find((f) => f.endsWith(sep + name) || f.endsWith('/' + name))
  if (!file) {
    problems.push(`[pair] ${name} 파일을 찾지 못함`)
    continue
  }
  const src = readFileSync(file, 'utf8')
  const base = segment(src, 'base')
  const ko = segment(src, 'ko')
  const en = segment(src, 'en')
  if (!base || !ko || !en) {
    problems.push(`[pair] ${rel(file)}: base/ko/en 데이터 선언을 찾지 못함`)
    continue
  }
  const ids = idsOf(base)
  const koKeys = keysOf(ko)
  const enKeys = keysOf(en)
  for (const id of ids) {
    pairCount++
    if (!koKeys.has(id)) problems.push(`[pair] ${rel(file)}: '${id}'의 ko 번역 없음`)
    if (!enKeys.has(id)) problems.push(`[pair] ${rel(file)}: '${id}'의 en 번역 없음`)
  }
  for (const k of koKeys) if (!ids.has(k)) problems.push(`[pair] ${rel(file)}: ko 번역 '${k}'에 해당하는 공통 데이터 없음`)
  for (const k of enKeys) if (!ids.has(k)) problems.push(`[pair] ${rel(file)}: en 번역 '${k}'에 해당하는 공통 데이터 없음`)
}

if (problems.length > 0) {
  console.error(`check-content: 문제 ${problems.length}건`)
  for (const p of problems) console.error(`  - ${p}`)
  process.exit(1)
}

console.log(`check-content: OK (asset 경로 ${assetCount}개, ko/en 짝 ${pairCount}개 확인)`)
