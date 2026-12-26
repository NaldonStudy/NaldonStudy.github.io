#!/usr/bin/env node
// 콘텐츠 검사: 이미지 경로가 public/ 아래에 실제로 있는지, ko/en 번역이 짝을 이루는지 확인한다.
// 경로는 대소문자까지 실제 파일 이름과 같아야 하고, 디렉터리가 아니라 파일이어야 한다.
// 의존성 없이 Node만으로 실행한다. 문제가 있으면 목록을 출력하고 종료 코드 1을 반환한다.

import { readFileSync, readdirSync, existsSync, statSync } from 'node:fs'
import { basename, join, relative, sep } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = fileURLToPath(new URL('..', import.meta.url))
const SCAN_DIRS = ['app', 'components', 'config', 'lib']
const SCAN_EXT = /\.(ts|tsx)$/
const PAIR_FILES = ['history-data.ts', 'projects-data.ts', 'gallery-data.ts']
// followUp(프로젝트 이후 개선)이 반드시 있어야 하는 프로젝트(FOLLOW-5)
const FOLLOW_UP_IDS = ['wallet-slot', 'promise-now', 'dollar-insight']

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

// 3. followUp의 ko/en 짝 확인(FOLLOW-5)
// 주석은 지우고, 값으로 쓴 문자열은 '_'(비었으면 '')로 줄인다. 그러면 남은 괄호는 모두 코드의 괄호다.
const TOKEN_RE = /\/\*[\s\S]*?\*\/|\/\/[^\n]*|(['"`])((?:\\[\s\S]|(?!\1)[^\\])*)\1(\s*:)?/g
const outline = (src) =>
  src.replace(TOKEN_RE, (token, quote, text, colon) => {
    if (!quote) return ''
    if (colon) return token
    return text.trim() ? "'_'" : "''"
  })

// 여는 괄호 위치에서 짝이 맞는 닫는 괄호까지 잘라낸다.
function braceBlock(text, start) {
  let depth = 0
  for (let i = start; i < text.length; i++) {
    if (text[i] === '{') depth++
    else if (text[i] === '}' && --depth === 0) return text.slice(start, i + 1)
  }
  return text.slice(start)
}

// 번역 구간을 프로젝트 키 줄에서 나눈다. 다음 프로젝트의 항목이 섞이지 않는다.
const projectsOf = (seg) =>
  seg
    .split(/^(?= {2}'[^']+'\s*:)/m)
    .slice(1)
    .map((project) => ({ id: project.match(/'([^']+)'/)[1], project }))

// 프로젝트 id -> 사례 개수. followUp이 없는 프로젝트는 담지 않는다.
function followUpCounts(seg) {
  const counts = new Map()
  for (const { id, project } of projectsOf(seg)) {
    const open = project.match(/\bfollowUp\s*:\s*(?=\{)/)
    if (!open) continue
    const body = braceBlock(project, open.index + open[0].length)
    const countOf = (re) => [...body.matchAll(re)].length
    counts.set(id, {
      problem: countOf(/\bproblem\s*:/g),
      solution: countOf(/\bsolution\s*:/g),
      empty: countOf(/\b(?:problem|solution)\s*:\s*''/g),
    })
  }
  return counts
}

let followUpCount = 0
const projectsFile = files.find((f) => rel(f).endsWith('/projects-data.ts'))
if (projectsFile) {
  const src = outline(readFileSync(projectsFile, 'utf8'))
  const byLang = { ko: followUpCounts(segment(src, 'ko') ?? ''), en: followUpCounts(segment(src, 'en') ?? '') }
  for (const id of new Set([...FOLLOW_UP_IDS, ...byLang.ko.keys(), ...byLang.en.keys()])) {
    const found = Object.entries(byLang).map(([lang, counts]) => ({ lang, cases: counts.get(id) }))
    for (const { lang, cases } of found) {
      if (!cases) problems.push(`[follow-up] ${rel(projectsFile)}: '${id}'의 ${lang} followUp 없음`)
      else if (cases.problem === 0 || cases.problem !== cases.solution) {
        problems.push(
          `[follow-up] ${rel(projectsFile)}: '${id}'의 ${lang} 사례가 비었거나 문제(${cases.problem})와 해결(${cases.solution}) 개수가 다름`
        )
      }
      if (cases?.empty) problems.push(`[follow-up] ${rel(projectsFile)}: '${id}'의 ${lang} 사례에 빈 문장 ${cases.empty}개`)
    }
    const [ko, en] = found.map(({ cases }) => cases?.problem)
    if (ko === undefined || en === undefined) continue
    if (ko !== en) problems.push(`[follow-up] ${rel(projectsFile)}: '${id}'의 사례 개수가 다름 (ko ${ko}, en ${en})`)
    followUpCount++
  }
}

// 4. 구성도(architecture)의 ko/en 짝 확인(DIAG-5)
if (projectsFile) {
  const src = outline(readFileSync(projectsFile, 'utf8'))
  const idsWithArchitecture = (lang) =>
    new Set(
      projectsOf(segment(src, lang) ?? '')
        .filter(({ project }) => /\barchitecture\s*:\s*\{/.test(project))
        .map(({ id }) => id)
    )
  const ko = idsWithArchitecture('ko')
  const en = idsWithArchitecture('en')
  for (const id of new Set([...ko, ...en])) {
    if (!ko.has(id)) problems.push(`[architecture] ${rel(projectsFile)}: '${id}'의 ko architecture 없음`)
    if (!en.has(id)) problems.push(`[architecture] ${rel(projectsFile)}: '${id}'의 en architecture 없음`)
  }
}

// 4-1. 구성도가 같은 프로젝트의 screenshots에 또 들어 있지 않은지 확인(DIAG-7)
// 같은 그림이 Architecture와 Attachments에 두 번 나오지 않게 한다.
if (projectsFile) {
  // 이미지 경로만 남기고 다른 문자열은 줄인다. 설명에 든 괄호를 배열의 끝으로 잘못 읽지 않는다.
  const src = readFileSync(projectsFile, 'utf8').replace(TOKEN_RE, (token, quote, text, colon) => {
    if (!quote) return ''
    return colon || text.startsWith('/assets/') ? token : "'_'"
  })
  const pathsIn = (block) => [...(block ?? '').matchAll(ASSET_RE)].map((m) => m[2])
  for (const lang of ['ko', 'en']) {
    for (const { id, project } of projectsOf(segment(src, lang) ?? '')) {
      const screenshots = new Set(pathsIn(project.match(/\bscreenshots\s*:\s*\[[^\]]*\]/)?.[0]))
      for (const p of pathsIn(project.match(/\barchitecture\s*:\s*\{[^}]*\}/)?.[0])) {
        if (screenshots.has(p)) {
          problems.push(`[architecture] ${rel(projectsFile)}: '${id}'의 ${lang} screenshots에 구성도 ${p} 가 또 들어 있음`)
        }
      }
    }
  }
}

// 5. 그려 둔 구성도와 시퀀스가 ko와 en 양쪽 상세 화면에 연결됐는지 확인(DIAG-2, DIAG-6)
// 영어판(-en.svg)이 따로 있으면 영어판은 en에서, 기본 파일은 ko에서만 참조하면 된다.
const DIAGRAM_NAME_RE = /-(?:architecture|sequence).*\.svg$/i
const EN_DIAGRAM_RE = /-en\.svg$/i
let diagramCount = 0
if (projectsFile) {
  // 주석에 남은 경로는 참조로 치지 않는다.
  const src = readFileSync(projectsFile, 'utf8').replace(TOKEN_RE, (token, quote) => (quote ? token : ''))
  const usedIn = (lang) =>
    new Set([...(segment(src, lang) ?? '').matchAll(ASSET_RE)].map((m) => m[2].split(/[?#]/)[0]))
  const used = { ko: usedIn('ko'), en: usedIn('en') }

  const diagramDir = join(ROOT, 'public/assets/projects')
  const diagrams = (existsSync(diagramDir) ? readdirSync(diagramDir, { recursive: true }) : [])
    .map((p) => `/assets/projects/${p.split(sep).join('/')}`)
    .filter((p) => DIAGRAM_NAME_RE.test(basename(p)))
  const lowerPaths = new Set(diagrams.map((p) => p.toLowerCase()))
  const langsFor = (p) => {
    if (EN_DIAGRAM_RE.test(p)) return ['en']
    return lowerPaths.has(p.toLowerCase().replace(/\.svg$/, '-en.svg')) ? ['ko'] : ['ko', 'en']
  }

  for (const p of diagrams) {
    for (const lang of langsFor(p)) {
      if (!used[lang].has(p)) problems.push(`[diagram] public${p} 그림을 ${rel(projectsFile)}의 ${lang} 데이터가 참조하지 않음`)
    }
  }
  diagramCount = diagrams.length
  if (diagramCount === 0) problems.push('[diagram] public/assets/projects 아래에서 구성도나 시퀀스 그림을 하나도 찾지 못함')
}

// 6. AI 구역 머리말의 문단 수, 메모 개수, 메모마다 본문 문단 수가 ko와 en에서 같은지 확인(AI-5)
// 문자열은 outline으로 줄여 두므로 남은 괄호와 따옴표는 모두 코드의 것이다.
function aiCounts(lang) {
  const file = files.find((f) => rel(f) === `lib/dictionaries/${lang}.ts`)
  if (!file) return null
  const src = outline(readFileSync(file, 'utf8'))
  const open = src.match(/^ {2}ai\s*:\s*(?=\{)/m)
  if (!open) return null
  const body = braceBlock(src, open.index + open[0].length)
  const notesAt = body.search(/\bnotes\s*:\s*\[/)
  const notes = notesAt < 0 ? '' : body.slice(notesAt)
  const paragraphsOf = (text, key) =>
    [...(text.match(new RegExp(`\\b${key}\\s*:\\s*\\[([^\\]]*)\\]`))?.[1] ?? '').matchAll(/'_'/g)].length
  return {
    lead: paragraphsOf(body, 'lead'),
    notes: [...notes.matchAll(/\btitle\s*:/g)].length,
    noteBodies: [...notes.matchAll(/\{[^{}]*\}/g)].map((m) => paragraphsOf(m[0], 'body')),
  }
}

const ai = { ko: aiCounts('ko'), en: aiCounts('en') }
for (const [lang, counts] of Object.entries(ai)) {
  if (!counts) problems.push(`[ai] lib/dictionaries/${lang}.ts: 최상위 ai 항목 없음`)
}
if (ai.ko && ai.en) {
  for (const [key, label] of [['lead', '문단 수'], ['notes', '개수']]) {
    const [ko, en] = [ai.ko[key], ai.en[key]]
    if (ko !== en) problems.push(`[ai] lib/dictionaries: ai.${key}의 ${label}가 다름 (ko ${ko}, en ${en})`)
    else if (ko === 0) problems.push(`[ai] lib/dictionaries: ai.${key}가 비어 있음`)
  }
  // 메모 개수가 다르면 위에서 이미 알렸고, 순서로 짝지을 수 없으므로 건너뛴다.
  if (ai.ko.notes === ai.en.notes) {
    ai.ko.noteBodies.forEach((ko, i) => {
      const en = ai.en.noteBodies[i]
      if (ko !== en) problems.push(`[ai] lib/dictionaries: ai.notes ${i + 1}번째 메모의 본문 문단 수가 다름 (ko ${ko}, en ${en})`)
      else if (ko === 0) problems.push(`[ai] lib/dictionaries: ai.notes ${i + 1}번째 메모의 본문이 비어 있음`)
    })
  }
}

if (problems.length > 0) {
  console.error(`check-content: 문제 ${problems.length}건`)
  for (const p of problems) console.error(`  - ${p}`)
  process.exit(1)
}

console.log(`check-content: OK (asset 경로 ${assetCount}개, ko/en 짝 ${pairCount}개, follow-up ${followUpCount}개 프로젝트, 그림 ${diagramCount}개 확인)`)
