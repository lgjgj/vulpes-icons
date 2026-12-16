// Render a local draft by default. No tag creation, push, release or package publishing.
import fs from 'node:fs'
import path from 'node:path'
import { execFileSync } from 'node:child_process'
import { parseArgs } from 'node:util'
import { checkData, checkIcon } from '../packages/core/dist/qa.js'
import { spanOf } from '../packages/core/dist/plan.js'
import { catalog, changes, validateVersions, versionOf } from './release/changes.mjs'
import { renderRelease } from './release/render.mjs'

const root = path.resolve(import.meta.dirname, '..')
process.chdir(root)
const git = (...args) => execFileSync('git', args, { encoding: 'utf8', maxBuffer: 64 << 20 })
const read = f => fs.readFileSync(f, 'utf8')
const { values, positionals } = parseArgs({ allowPositionals: true, options: {
  final: { type: 'boolean' }, offline: { type: 'boolean' }
} })
if (positionals.length !== 1) throw new Error('Usage: npm run release:preview -- 0.2.1')
const version = versionOf(positionals[0])
const tag = 'v' + version
const spec = JSON.parse(read('docs/releases/' + version + '.json'))
const base = git('rev-parse', '--verify', '--end-of-options', spec.base + '^{commit}').trim()
const head = git('rev-parse', 'HEAD').trim()
git('merge-base', '--is-ancestor', base, head)
const pkgs = ['core','react','vue'].map(p => JSON.parse(read('packages/' + p + '/package.json')))
const previous = JSON.parse(git('show', base + ':packages/core/package.json')).version
if (values.final) validateVersions(pkgs, version)
if (git('status', '--porcelain', '--', 'icons', 'prototypes', 'sources').trim())
  throw new Error('Commit icon changes first so links point at the correct drawings.')

// Read old and current blobs as data only. The base need not have an annotated tag.
function snapshot(ref) {
  const groups = {}
  const names = git('ls-tree', '-r', '--name-only', ref, 'icons/').split('\n').filter(s => /^icons\/[a-z]+\/[a-z0-9-]+\.json$/.test(s))
  const batch = execFileSync('git', ['cat-file', '--batch'], {
    input: names.map(n => ref + ':' + n + '\n').join(''), maxBuffer: 64 << 20
  })
  let pos = 0
  for (const name of names) {
    const end = batch.indexOf(10, pos)
    const len = Number(batch.toString('ascii', pos, end).split(' ')[2])
    if (!Number.isSafeInteger(len)) throw new Error('Invalid blob ' + name)
    const def = JSON.parse(batch.toString('utf8', end + 1, end + 1 + len))
    pos = end + 2 + len
    const lib = name.split('/')[1]
    if (checkData(def).length || name !== `icons/${lib}/${def.name}.json`) throw new Error('Invalid icon ' + name)
    groups[lib] ??= []
    groups[lib].push(def)
  }
  return catalog(groups)
}
const before = snapshot(base), after = snapshot(head)
const delta = changes(before, after)
const order = new Map(Object.keys(spec.icons ?? {}).map((key, i) => [key, i]))
for (const key of order.keys()) if (!delta.some(d => d.key === key)) throw new Error('Stale release entry ' + key)
const rows = delta.sort((a, b) => (order.get(a.key) ?? Infinity) - (order.get(b.key) ?? Infinity))
for (const r of rows) {
  const proto = git('show', (r.status === 'removed' ? base : head) + ':prototypes/' + r.key + '.svg')
  const report = checkIcon(r.icon, { prototype: proto })
  if (r.status !== 'removed' && !report.ok) throw new Error(r.key + ' ' + report.problems.join(', '))
  r.description = spec.icons?.[r.key] ?? [r.component, '', '']
  r.frames = [spanOf(r.icon.hover), spanOf(r.icon.click)]
  r.file = 'assets/' + r.key.replace('/', '-') + '.svg'
}
const url = 'https://github.com/patton174/vulpes-icons'
const draft = !values.final
const info = {
  ...spec, base, version, tag, previous, draft, url, ref: draft ? head : tag,
  compare: url + '/compare/' + base + '...' + (draft ? head : tag),
  count: after.size, was: before.size, packages: pkgs.map(p => p.name), rows
}
delete info.icons
const { out, people } = await renderRelease(info, {root, offline: values.offline})
console.log(`${draft ? 'Draft' : 'Notes'} ${tag} · ${previous} (${base.slice(0,7)}) · ${before.size} → ${after.size} · ${rows.length} icons · ${people.length} contributor${people.length === 1 ? '' : 's'}`)
console.log(path.resolve(out, 'index.html'))
