import test from 'node:test'
import assert from 'node:assert/strict'
import { catalog, changes, validateVersions, versionOf } from '../scripts/release/changes.mjs'
import { banner, motion, notes } from '../scripts/release/markdown.mjs'
import arrow from '../icons/lucide/arrow-up.json' with { type: 'json' }
import left from '../icons/lucide/arrow-left.json' with { type: 'json' }

const map = (...icons) => catalog({ lucide: icons })
const packages = ['vulpes-icons', 'vulpes-icons-react', 'vulpes-icons-vue']

test('release diffs ignore new credit on old icons and retain per-icon attribution', () => {
  const { credit, ...original } = arrow
  const rows = changes(map(original), map(arrow, left))
  assert.deepEqual(rows.map(r => [r.key, r.status]), [['lucide/arrow-left', 'added']])
  assert.equal(rows[0].credit.github, left.credit.github)
  assert.throws(() => changes(map(), map(original)), /Missing contributor/)
})

test('a base animation changes its derived directions and reports removed icons', () => {
  const before = map(arrow, left)
  const next = structuredClone(arrow)
  next.click[0].k.at(-1)[0]++
  assert.deepEqual(changes(before, map(next, left)).map(r => r.status), ['changed','changed'])
  assert.deepEqual(changes(before, map(arrow)).map(r => [r.key, r.status]), [['lucide/arrow-left','removed']])
})

test('final notes require the same version in all packages and matching core dependencies', () => {
  const version = versionOf('0.1.1')
  for (const s of ['v0.1.1','0.2','../0.1.1','01.2.0']) assert.throws(() => versionOf(s))
  const pkgs = packages.map(name => ({ name, version, dependencies: { 'vulpes-icons': '^0.1.1' } }))
  assert.doesNotThrow(() => validateVersions(pkgs, version))
  pkgs[2].dependencies['vulpes-icons'] = '^0.1.0'
  assert.throws(() => validateVersions(pkgs, version), /depend/)
  pkgs[0].version='0.1.0'
  assert.throws(() => validateVersions(pkgs, version), /still at/)
})

test('both languages show exact versions, credits and preview assets, including in draft mode', () => {
  const [row] = changes(map(),map(arrow))
  Object.assign(row,{frames:[24,50],file:'assets/lucide-arrow-up.svg',description:['上','向上','Up']})
  const info={ draft:true, tag:'v0.1.1',version:'0.1.1',previous:'0.1.0', title:['版本','Release'],summary:['说明','Notes'],
    packages,rows:[row],url:'https://github.com/patton174/vulpes-icons',ref:'abc',compare:'abc...def',count:1,was:0 }
  const strip = banner(info)
  assert.doesNotMatch(strip, /<text\b|DRAFT|vulpes-icons/)
  assert.ok(!strip.includes(info.tag))
  assert.match(strip, /@keyframes/)
  assert.equal(strip, banner({ ...info, draft: false }))
  assert.match(motion(row), /@keyframes/)
  for (const lang of ['zh-CN','en']) {
    const preview=notes(info,lang)
    assert.match(preview,/尚未发布|Draft/)
    for (const name of packages) assert.ok(preview.includes(name+'@0.1.1'))
    assert.ok(preview.includes('src="'+row.file+'"'))
    assert.ok(preview.includes('@'+arrow.credit.github))
    assert.ok(preview.includes(arrow.credit.agent))
    const live=notes({...info,draft:false,ref:info.tag},lang,'https://example.org/v0.1.1/')
    assert.doesNotMatch(live,/尚未发布|Draft/)
    assert.ok(live.includes('https://example.org/v0.1.1/'+row.file))
  }
})
