import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { createSSRApp, h } from 'vue'
import { renderToString } from 'vue/server-renderer'
import * as core from 'vulpes-icons'
import { checkIcon } from 'vulpes-icons/qa'
import * as R from 'vulpes-icons-react'
import * as V from 'vulpes-icons-vue'
import { loadIconsOnly } from '../scripts/load.mjs'
import { LIBRARIES } from '../scripts/libraries.mjs'

const ROOT = path.resolve(import.meta.dirname, '..')
const ALL = loadIconsOnly()

test('every icon passes the quality checks and matches its prototype', () => {
  for (const [lib, list] of Object.entries(ALL)) {
    for (const def of list) {
      const proto = fs.readFileSync(path.join(ROOT, 'prototypes', lib, def.name + '.svg'), 'utf8')
      const r = checkIcon(def, { prototype: proto })
      assert.ok(r.ok, `${lib}/${def.name}: ${r.problems.join('; ')}`)
      if (!def.source?.modified) assert.ok(r.still <= 0.05, `${lib}/${def.name} still differs by ${r.still}`)
    }
  }
})

test('rendered <svg> carries the same attributes as Lucide', () => {
  const s = core.renderIcon(core.ArrowUp)
  for (const a of ['width="24"', 'height="24"', 'viewBox="0 0 24 24"', 'fill="none"', 'stroke="currentColor"', 'stroke-width="2"', 'stroke-linecap="round"', 'stroke-linejoin="round"', 'overflow="visible"']) assert.ok(s.includes(a), a)
  assert.ok(core.renderIcon(core.ArrowUp, { size: 48, strokeWidth: 2, absoluteStrokeWidth: true }).includes('stroke-width="1"'))
  assert.ok(!core.renderIcon(core.X).includes('data-optical'))
  assert.ok(core.renderIcon(core.X, { optical: true }).includes('data-optical'))
})

test('clip-path ids are made unique per instance', () => {
  const withClip = ALL.lucide.find((d) => d.svg.includes('<clipPath'))
  const a = core.iconBody(withClip, 'one')
  assert.ok(/id="[^"]+-one"/.test(a) && /url\(#[^)]+-one\)/.test(a))
})

test('every library subpath exports each icon under that library’s own naming', async () => {
  for (const [lib, list] of Object.entries(ALL)) {
    const L = LIBRARIES[lib]
    const data = await import(`vulpes-icons/${lib}`)
    const react = await import(`vulpes-icons-react/${lib}`)
    const vue = await import(`vulpes-icons-vue/${lib}`)
    assert.equal(Object.keys(data.icons).length, list.length)
    for (const d of list) {
      const n = L.exportName(d.name)
      assert.equal(data[n].name, d.name, `${lib} data ${n}`)
      assert.equal(typeof react[n].render, 'function', `${lib} react ${n}`)
      assert.equal(typeof vue[n], 'function', `${lib} vue ${n}`)
      for (const a of L.aliases(d.name)) assert.equal(react[a], react[n])
    }
  }
  // root exports are the Lucide set, so `lucide-react` → `vulpes-icons-react` is an import swap
  assert.equal(R.ArrowUp, (await import('vulpes-icons-react/lucide')).ArrowUp)
  assert.equal(R.ArrowUpIcon, R.ArrowUp)
})

test('React renders a Lucide-compatible <svg> on the server', () => {
  const html = renderToStaticMarkup(createElement(R.Trash2, { size: 32, className: 'x', 'aria-label': 'Delete' }))
  assert.ok(html.startsWith('<svg'))
  assert.ok(html.includes('width="32"') && html.includes('stroke-width="2"') && html.includes('class="vulpes-icon vulpes-icon-trash-2 x"'))
  assert.ok(!html.includes('aria-hidden'), 'labelled icons are not hidden')
  assert.ok(html.includes('data-p="lid"'))
  const opt = renderToStaticMarkup(createElement(R.MotionIcon, { icon: core.X, optical: true }))
  assert.ok(opt.includes('--vi-stroke:2') && opt.includes('data-optical'))
})

test('Vue renders a Lucide-compatible <svg> on the server', async () => {
  const html = await renderToString(createSSRApp({ render: () => h(V.Trash2, { size: 32, class: 'x', absoluteStrokeWidth: true }) }))
  assert.ok(html.startsWith('<svg'))
  assert.ok(html.includes('width="32"') && html.includes('stroke-width="1.5"') && html.includes('x'))
  assert.ok(html.includes('data-p="lid"'))
})

test('Tabler components take the stroke width as `stroke` and keep the colour', async () => {
  const RT = await import('vulpes-icons-react/tabler')
  const VT = await import('vulpes-icons-vue/tabler')
  const r = renderToStaticMarkup(createElement(RT.IconBell, { size: 32, stroke: 1.25 }))
  assert.ok(r.includes('stroke-width="1.25"') && r.includes('stroke="currentColor"'), r.slice(0, 200))
  const v = await renderToString(createSSRApp({ render: () => h(VT.IconBell, { size: 32, stroke: 1.25 }) }))
  assert.ok(v.includes('stroke-width="1.25"') && v.includes('stroke="currentColor"'), v.slice(0, 200))
  const c = renderToStaticMarkup(createElement(RT.IconBell, { color: 'red' }))
  assert.ok(c.includes('stroke="red"') && c.includes('stroke-width="2"'))
})

test('every icon is credited to a GitHub login, and the packages leave the credit out', () => {
  for (const [lib, list] of Object.entries(ALL)) {
    for (const def of list) {
      assert.match(def.credit?.github ?? '', /^[a-z\d](?:[a-z\d]|-(?=[a-z\d])){0,38}$/i, `${lib}/${def.name} has no credit`)
    }
  }
  assert.equal(core.Bell.credit, undefined)
  assert.ok(!fs.readFileSync(path.join(ROOT, 'packages/core/dist/icons/lucide.js'), 'utf8').includes('"credit"'))
})

test('icon data that is not a plain drawing is refused', async () => {
  const { checkData } = await import('vulpes-icons/qa')
  const ok = { name: 'x', svg: '<path data-p="a" d="M6 6l12 12"/>', hover: [], click: [] }
  assert.deepEqual(checkData(ok), [])
  for (const svg of ['<script>alert(1)</script>', '<path d="M0 0" onload="alert(1)"/>', '<path d=M0 onerror=alert(1)/>', '<image href="x"/>', '<g>text</g>', '<g id="config"></g>', '<g style="background:url(https://x)"></g>', '<path d="M0 0" stroke="url(https://x)"/>', '<!-- x --><path d="M0 0"/>']) {
    assert.ok(checkData({ ...ok, svg }).length, svg)
  }
  assert.ok(checkData({ ...ok, hover: [{ p: 'a', prop: 'd', k: [[0, 'M0 0") ; x: url(y']] }] }).length, 'd value')
  assert.ok(checkData({ ...ok, source: { library: 'lucide', name: 'x', modified: 'a */ alert(1) /*' } }).length, 'comment escape')
  assert.ok(checkData({ ...ok, credit: { github: 'not a login' } }).length, 'credit')
  assert.ok(checkData({ ...ok, onload: 'x' }).length, 'unknown field')
})

test('every icon can be drawn as a looping preview', async () => {
  const { reviewCard } = await import('../scripts/motion-svg.mjs')
  for (const [lib, list] of Object.entries(ALL)) {
    for (const def of list) {
      const svg = reviewCard(def, fs.readFileSync(path.join(ROOT, 'prototypes', lib, def.name + '.svg'), 'utf8'))
      assert.ok(svg.startsWith('<svg') && (svg.includes('@keyframes') || svg.includes('<animate ')), `${lib}/${def.name}`)
    }
  }
})

test('README navigation keeps independent links and respects reduced motion', async () => {
  const { libraryLinks, navLabel, navLayout } = await import('../scripts/motion-svg.mjs')
  const links = libraryLinks(129)
  assert.equal(links.reduce((sum, link) => sum + link.width, 0), 85)
  for (const lang of ['en', 'zh']) {
    const layout = navLayout(links, lang)
    const targets = links.map(link => link[lang][3])
    assert.equal(new Set(targets).size, links.length)
    assert.ok(layout[1].alt.includes('129'))
    assert.equal(layout[0].origin, 0)
    assert.equal(layout[0].offset, 0)
    assert.equal(layout.at(-1).origin, 100)
    // The first glyph shares the left hero column. A language label ends the row.
    assert.equal(66 + layout[0].markX, 80)
    assert.equal(layout.at(-1).end, true)
    for (const [index, link] of links.entries()) {
      const def = ALL.lucide.find(icon => icon.name === link.icon)
      const before = structuredClone(def)
      const svg = navLabel(def, link[lang], index, layout[index])
      assert.ok(layout[index].markX < layout[index].offset + 32)
      if (link.id === 'lang') assert.match(svg, /<text x="-1" text-anchor="end" y="5">/)
      assert.deepEqual(def, before, 'navigation must leave the original tracks intact')
      assert.match(svg, /@keyframes trace/)
      assert.doesNotMatch(svg, /<image\b|data:image|background:|Gradient\b/)
      assert.match(svg, /prefers-reduced-motion:reduce/)
      assert.match(svg, /prefers-color-scheme:dark/)
      assert.ok(svg.includes('aria-label="' + layout[index].alt + '"'))
      assert.doesNotMatch(svg, /<script\b|<a\s/)
    }
  }
})

test('README version and Stars badges use live Shields.io endpoints in both languages', () => {
  for (const file of ['README.md', 'README.zh-CN.md']) {
    const header = fs.readFileSync(path.join(ROOT, file), 'utf8').split('<!-- nav:start -->')[0]
    const urls = [...header.matchAll(/<img src="(https:\/\/img\.shields\.io\/[^"]+)"/g)]
      .map(([, src]) => new URL(src.replaceAll('&amp;', '&')))
    for (const name of ['vulpes-icons', 'vulpes-icons-react', 'vulpes-icons-vue']) {
      assert.ok(urls.some(url => url.pathname === '/npm/v/' + name), name)
    }
    assert.ok(urls.some(url => url.pathname === '/github/stars/patton174/vulpes-icons'))
    assert.ok(urls.every(url => url.searchParams.get('style') === 'flat-square'))
  }
})
