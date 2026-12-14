// Reviews the icons a pull request adds or changes, without running any of its code. The pull request's files are
// read through the GitHub API as data, checked by this repository's own checker (the main branch's), compared with
// the official drawing fetched from the icon library's npm package, and drawn as looping previews for the comment.
// What is left for a person is taste: does the story read, does it fit its family.
//   node scripts/pr-review.mjs --pr <number>      in CI (.github/workflows/icon-review.yml); needs GITHUB_TOKEN, GITHUB_REPOSITORY
//   node scripts/pr-review.mjs --local [--base main] [--author <login>]
//                                                 your working tree against <base>; previews and comment in .review/
import fs from 'node:fs'
import path from 'node:path'
import { execFileSync } from 'node:child_process'
import { checkIcon, checkData } from '../packages/core/dist/qa.js'
import { LIBRARIES } from './libraries.mjs'
import { resolveDerived } from './derive.mjs'
import { officialPrototype } from './upstream.mjs'
import { reviewCard } from './motion-svg.mjs'

const ROOT = path.resolve(import.meta.dirname, '..')
const MARK = '<!-- vulpes-icon-review -->'
const ICON = /^icons\/([a-z]+)\/([a-z0-9-]+)\.json$/
const PROTO = /^prototypes\/([a-z]+)\/([a-z0-9-]+)\.svg$/
const MAX_BYTES = 100_000
/** text from the pull request, shown only inside code, never as markdown */
const code = (s) => '`' + String(s).replace(/[`\r\n]/g, ' ').slice(0, 120) + '`'
const block = (lines) => '```text\n' + lines.map((l) => String(l).replace(/```/g, "'''")).join('\n') + '\n```'

/** the main branch's icons as data (raw JSON, derived icons unresolved): { library: Map(name → def) } */
function baseIcons() {
  const out = {}
  for (const lib of Object.keys(LIBRARIES)) {
    const dir = path.join(ROOT, 'icons', lib)
    out[lib] = new Map()
    if (!fs.existsSync(dir)) continue
    for (const f of fs.readdirSync(dir).filter((f) => f.endsWith('.json'))) out[lib].set(f.slice(0, -5), JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8')))
  }
  return out
}
const baseProto = (lib, name) => {
  const f = path.join(ROOT, 'prototypes', lib, name + '.svg')
  return fs.existsSync(f) ? fs.readFileSync(f, 'utf8') : undefined
}

/**
 * changes: [{ path, status: added | modified | removed | renamed, text?, previous? }] (text = the pull request's version)
 * author: the pull request's GitHub login · maintainer: may change anything (owner, member, collaborator)
 * → { ok, icons: [{ lib, name, status, problems, notes, report, card }], other, problems }
 */
export async function review({ changes, author, maintainer = false, base = baseIcons(), protoOf = baseProto }) {
  const problems = []
  const icons = []
  const protos = new Map()
  const other = []
  for (const c of changes) {
    if (ICON.test(c.path)) continue
    const m = PROTO.exec(c.path)
    if (m && LIBRARIES[m[1]]) protos.set(`${m[1]}/${m[2]}`, c)
    else other.push(c)
  }
  if (other.length && !maintainer) problems.push(`Changes files outside icons/ and prototypes/ (${other.map((c) => c.path).slice(0, 8).join(', ')}${other.length > 8 ? ' …' : ''}). The icon review covers icon data only; a maintainer has to read these.`)
  const touched = changes.filter((c) => ICON.test(c.path))
  for (const c of touched) {
    const [, lib, name] = ICON.exec(c.path)
    const it = { lib, name, status: c.status, problems: [], notes: [], report: null, card: null, credit: null }
    icons.push(it)
    // its drawing travels with it
    const pr = protos.get(`${lib}/${name}`)
    protos.delete(`${lib}/${name}`)
    if (!LIBRARIES[lib]) {
      it.problems.push(`${lib} is not one of the libraries (${Object.keys(LIBRARIES).join(', ')})`)
      continue
    }
    if (c.status === 'removed' || c.status === 'renamed') {
      if (!maintainer) it.problems.push(c.status === 'removed' ? 'removes an icon (only maintainers remove icons)' : `renames ${c.previous} (only maintainers rename icons)`)
      if (c.status === 'removed') continue
    }
    if ((c.text ?? '').length > MAX_BYTES) {
      it.problems.push(`file is ${c.text.length} bytes (at most ${MAX_BYTES})`)
      continue
    }
    let raw
    try {
      raw = JSON.parse(c.text)
    } catch {
      it.problems.push('not valid JSON')
      continue
    }
    // 1. plain data only: nothing but a drawing and numbers (see packages/core/src/safe.ts)
    const unsafe = checkData(raw)
    if (unsafe.length) {
      it.problems.push(...unsafe)
      continue
    }
    if (raw.name !== name) it.problems.push(`name is ${code(raw.name)} but the file is ${name}.json`)
    if (!raw.source) it.problems.push('needs source: { library, name }')
    else if (raw.source.library !== lib) it.problems.push(`source.library is ${code(raw.source.library)} but the file is in icons/${lib}/`)
    // 2. credit: a new icon is credited to whoever opens the pull request; an existing icon keeps its credit
    const before = base[lib].get(name)
    it.credit = raw.credit ?? null
    if (!raw.credit) it.problems.push('needs credit: { "github": "<your login>", "agent": "<the agent you used, if any>" }')
    else if (!before && author && !maintainer && raw.credit.github.toLowerCase() !== author.toLowerCase()) it.problems.push(`credit.github is ${code(raw.credit.github)} but the pull request is from ${code(author)}`)
    else if (before && !maintainer && JSON.stringify(before.credit) !== JSON.stringify(raw.credit)) it.problems.push('changes the credit of an existing icon')
    if (it.problems.length) continue
    // 3. the drawing: the official one from the library's npm package, for a new icon; the stored one for an existing icon
    let prototype
    try {
      if (!before) {
        prototype = await officialPrototype(lib, raw.source.name)
        if (!pr?.text) it.problems.push(`add the original drawing as prototypes/${lib}/${name}.svg (the motion-icon skill writes it)`)
      } else {
        prototype = protoOf(lib, name)
        if (pr && !maintainer) it.problems.push('changes the prototype of an existing icon (only maintainers do, when upstream redraws it)')
      }
    } catch (e) {
      it.problems.push(e.message)
      continue
    }
    // 4. resolve against the library as it would be after the merge, then measure
    const list = [...base[lib].values()].filter((d) => d.name !== name)
    for (const t of touched) {
      const [, l2, n2] = ICON.exec(t.path)
      if (l2 === lib && n2 !== name && t.status !== 'removed') {
        try {
          list.push(JSON.parse(t.text))
        } catch {}
      }
    }
    list.push(raw)
    let def
    try {
      def = resolveDerived(list.filter((d) => !checkData(d).length), lib).find((d) => d.name === name)
    } catch (e) {
      it.problems.push(e.message)
      continue
    }
    def = { strokeWidth: LIBRARIES[lib].strokeWidth, ...def }
    const r = checkIcon(def, { prototype })
    it.report = r
    it.problems.push(...r.problems)
    if (!before && pr?.text && !raw.source.modified) {
      const own = checkIcon(def, { prototype: pr.text, quick: true })
      if (own.still === null || own.still > 0.05) it.problems.push(`prototypes/${lib}/${name}.svg is not the official drawing (differs by ${own.still} units): take it from the library's npm package (the skill does)`)
    }
    if (raw.source.modified) it.notes.push(`The still drawing is deliberately changed: ${code(raw.source.modified)}. Look at the original next to it.`)
    if (raw.derive) it.notes.push(`Derived from ${code(raw.derive.from)}${raw.derive.rotate ? `, turned ${raw.derive.rotate}°` : ''}${raw.derive.mirror ? `, mirrored ${raw.derive.mirror}` : ''}: it moves exactly like its base.`)
    // the family it should match: same first word in this library, same name in another
    const stem = name.split('-')[0]
    const kin = [...base[lib].keys()].filter((n) => n !== name && (n === stem || n.split('-')[0] === stem)).slice(0, 6).map((n) => `${lib}/${n}`)
    for (const l of Object.keys(LIBRARIES)) if (l !== lib && base[l].has(name)) kin.push(`${l}/${name}`)
    if (kin.length) it.notes.push(`Family: ${kin.map(code).join(', ')}. Siblings should move alike (reuse their tracks).`)
    try {
      it.card = reviewCard(def, prototype)
    } catch (e) {
      it.notes.push(`No preview: ${e.message}`)
    }
  }
  for (const [key, c] of protos) if (!base[key.split('/')[0]]?.has(key.split('/')[1]) && c.status !== 'removed') problems.push(`prototypes/${key}.svg has no icon icons/${key}.json`)
  const ok = !problems.length && icons.every((i) => !i.problems.length)
  return { ok, icons, other, problems }
}

/** The pull-request comment. previewUrl(icon) → image address, or null when previews are not published. */
export function comment(result, { previewUrl = () => null, maintainer = false } = {}) {
  const { ok, icons, problems } = result
  const n = icons.length
  let s = `${MARK}\n## Icon review\n\n`
  s += ok
    ? `✅ **${n} icon${n === 1 ? '' : 's'} passed every check.** What's left is taste: does the click act out what the button does, and does it fit its family?\n`
    : `❌ **Some checks failed.** Fix what is listed below and push again; this comment updates itself.\n`
  if (problems.length) s += '\n' + block(problems) + '\n'
  if (n) {
    s += '\n| | icon | by | hover | click | still | |\n|---|---|---|---|---|---|---|\n'
    for (const it of icons) {
      const r = it.report
      // a link, not an @mention: the review should not ping anyone
      const by = it.credit ? `[${it.credit.github}](https://github.com/${it.credit.github})${it.credit.agent ? ` · ${code(it.credit.agent)}` : ''}` : '—'
      s += `| ${it.problems.length ? '❌' : '✅'} | ${it.lib}/${it.name} | ${by} | ${r ? `${r.hover.frames} f · ${r.hover.peak}` : '—'} | ${r ? `${r.click.frames} f · ${r.click.peak}` : '—'} | ${r?.still ?? '—'} | ${it.status} |\n`
    }
    s += '\nhover / click: length in frames (60 per second) · farthest move in grid units (the icon is 24 wide; needs ≥ 2.5 / ≥ 5) · still: distance from the official drawing (≤ 0.05)\n'
  }
  for (const it of icons) {
    s += `\n### ${it.lib}/${it.name}\n\n`
    const url = it.card ? previewUrl(it) : null
    if (url) s += `![${it.lib}/${it.name}: the original, the hover, the click, and the click at 24 and 16 px](${url})\n\n`
    if (it.problems.length) s += block(it.problems) + '\n'
    for (const note of it.notes) s += `- ${note}\n`
    if (it.report && !it.problems.length) s += `- Checks: hover and click long and big enough, no hard stops or starts, smooth hand-over from hover to click, still picture = the official drawing, click ends on it.\n`
  }
  s += `\n<sub>Checked by \`scripts/pr-review.mjs\` from the main branch; nothing in this pull request was run.${maintainer ? '' : ' Credit: new icons are credited to the pull request\'s author.'}</sub>\n`
  return s
}

// —— GitHub ——
async function gh(token, method, url, body) {
  const r = await fetch(url.startsWith('https:') ? url : `https://api.github.com${url}`, {
    method,
    headers: { authorization: `Bearer ${token}`, accept: 'application/vnd.github+json', 'x-github-api-version': '2022-11-28', ...(body ? { 'content-type': 'application/json' } : {}) },
    body: body ? JSON.stringify(body) : undefined,
    signal: AbortSignal.timeout(30000)
  })
  if (r.status === 404 && method === 'GET') return null
  if (!r.ok) throw new Error(`${method} ${url}: ${r.status} ${(await r.text()).slice(0, 200)}`)
  return r.status === 204 ? null : r.json()
}
/** previews live on an orphan branch, one folder per pull request and commit */
async function publishPreviews(token, repo, number, sha, icons) {
  const branch = 'previews'
  if (!(await gh(token, 'GET', `/repos/${repo}/git/ref/heads/${branch}`))) {
    const readme = await gh(token, 'POST', `/repos/${repo}/git/blobs`, { content: 'Motion previews for pull-request reviews, written by .github/workflows/icon-review.yml.\n', encoding: 'utf-8' })
    const tree = await gh(token, 'POST', `/repos/${repo}/git/trees`, { tree: [{ path: 'README.md', mode: '100644', type: 'blob', sha: readme.sha }] })
    const commit = await gh(token, 'POST', `/repos/${repo}/git/commits`, { message: 'Previews branch', tree: tree.sha, parents: [] })
    await gh(token, 'POST', `/repos/${repo}/git/refs`, { ref: `refs/heads/${branch}`, sha: commit.sha })
  }
  const urls = new Map()
  for (const it of icons.filter((i) => i.card)) {
    const file = `pr-${number}/${sha.slice(0, 7)}/${it.lib}-${it.name}.svg`
    const old = await gh(token, 'GET', `/repos/${repo}/contents/${file}?ref=${branch}`)
    await gh(token, 'PUT', `/repos/${repo}/contents/${file}`, { message: `Preview ${it.lib}/${it.name}, pull request ${number}` /* no #: that would add a reference to the pull request's timeline */, content: Buffer.from(it.card).toString('base64'), branch, ...(old ? { sha: old.sha } : {}) })
    urls.set(`${it.lib}/${it.name}`, `https://raw.githubusercontent.com/${repo}/${branch}/${file}`)
  }
  return urls
}
async function fromGitHub(number) {
  const token = process.env.GITHUB_TOKEN
  const repo = process.env.GITHUB_REPOSITORY
  if (!token || !repo) throw new Error('GITHUB_TOKEN and GITHUB_REPOSITORY are needed')
  const pr = await gh(token, 'GET', `/repos/${repo}/pulls/${number}`)
  const author = pr.user.login
  const maintainer = ['OWNER', 'MEMBER', 'COLLABORATOR'].includes(pr.author_association)
  const head = pr.head.repo?.full_name ?? repo
  const files = []
  for (let page = 1; page <= 10; page++) {
    const got = await gh(token, 'GET', `/repos/${repo}/pulls/${number}/files?per_page=100&page=${page}`)
    files.push(...got)
    if (got.length < 100) break
  }
  const changes = []
  for (const f of files) {
    const c = { path: f.filename, status: f.status, previous: f.previous_filename }
    if (f.status !== 'removed' && (ICON.test(f.filename) || PROTO.test(f.filename))) {
      const got = await gh(token, 'GET', `/repos/${head}/contents/${f.filename}?ref=${pr.head.sha}`)
      if (got?.size > MAX_BYTES) c.text = 'x'.repeat(MAX_BYTES + 1)
      else c.text = got ? Buffer.from(got.content, 'base64').toString('utf8') : ''
    }
    changes.push(c)
  }
  const result = await review({ changes, author, maintainer })
  const urls = await publishPreviews(token, repo, number, pr.head.sha, result.icons)
  const body = comment(result, { previewUrl: (it) => urls.get(`${it.lib}/${it.name}`), maintainer })
  const comments = await gh(token, 'GET', `/repos/${repo}/issues/${number}/comments?per_page=100`)
  const mine = comments.find((c) => c.user?.type === 'Bot' && c.body?.startsWith(MARK))
  if (mine) await gh(token, 'PATCH', `/repos/${repo}/issues/comments/${mine.id}`, { body })
  else await gh(token, 'POST', `/repos/${repo}/issues/${number}/comments`, { body })
  return result
}

// —— your working tree ——
async function fromWorkingTree(baseRef, author) {
  const git = (...a) => execFileSync('git', a, { cwd: ROOT, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] })
  const names = new Map()
  for (const line of [...git('diff', '--name-status', baseRef, '--', 'icons', 'prototypes').split('\n'), ...git('ls-files', '--others', '--exclude-standard', 'icons', 'prototypes').split('\n').map((f) => (f ? `A\t${f}` : ''))]) {
    const [st, p] = line.split('\t')
    if (p) names.set(p, st[0] === 'A' ? 'added' : st[0] === 'D' ? 'removed' : 'modified')
  }
  const show = (p) => {
    try {
      return git('show', `${baseRef}:${p}`)
    } catch {
      return undefined
    }
  }
  const changes = [...names].map(([p, status]) => ({ path: p, status, text: status === 'removed' ? undefined : fs.readFileSync(path.join(ROOT, p), 'utf8') }))
  // the base: the library at <base>, not the working tree
  const base = baseIcons()
  for (const c of changes) {
    const m = ICON.exec(c.path)
    if (!m || !base[m[1]]) continue
    const old = show(c.path)
    if (old) base[m[1]].set(m[2], JSON.parse(old))
    else base[m[1]].delete(m[2])
  }
  const result = await review({ changes, author, maintainer: !author, base, protoOf: (lib, name) => show(`prototypes/${lib}/${name}.svg`) })
  const out = path.join(ROOT, '.review')
  fs.mkdirSync(out, { recursive: true })
  for (const it of result.icons) if (it.card) fs.writeFileSync(path.join(out, `${it.lib}-${it.name}.svg`), it.card)
  fs.writeFileSync(path.join(out, 'comment.md'), comment(result, { previewUrl: (it) => `${it.lib}-${it.name}.svg` }))
  return result
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const args = process.argv.slice(2)
  const opt = (k) => (args.includes(k) ? args[args.indexOf(k) + 1] : undefined)
  const result = args.includes('--pr') ? await fromGitHub(Number(opt('--pr'))) : await fromWorkingTree(opt('--base') ?? 'main', opt('--author'))
  for (const it of result.icons) console.log(`${it.problems.length ? 'FAIL' : 'PASS'} ${it.lib}/${it.name}${it.problems.length ? '\n  ' + it.problems.join('\n  ') : ''}`)
  for (const p of result.problems) console.log(`FAIL ${p}`)
  if (!result.icons.length && !result.problems.length) console.log('no icon changes')
  process.exitCode = result.ok ? 0 : 1
}
