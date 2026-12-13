// Writes .gallery/index.html: every icon, playable (hover / click), with size, stroke and optical controls.
// With ?qa the page also measures every icon in the browser with the real engine (Web Animations) and compares
// the numbers with the Node checker (scripts/check.mjs --json) — window.QA holds the comparison.
// Serve the repo root (python3 -m http.server) and open /.gallery/
import fs from 'node:fs'
import path from 'node:path'
import { execFileSync } from 'node:child_process'
import { loadIconsOnly } from './load.mjs'
import { LIBRARIES } from './libraries.mjs'

const ROOT = path.resolve(import.meta.dirname, '..')
const icons = loadIconsOnly()
const protos = {}
for (const [lib, list] of Object.entries(icons)) for (const d of list) {
  const f = path.join(ROOT, 'prototypes', lib, d.name + '.svg')
  if (fs.existsSync(f)) protos[lib + ':' + d.name] = fs.readFileSync(f, 'utf8')
}
const node = JSON.parse(execFileSync(process.execPath, [path.join(ROOT, 'scripts/check.mjs'), '--json'], { encoding: 'utf8', maxBuffer: 64 << 20 }).trim().split('\n').pop())
fs.mkdirSync(path.join(ROOT, '.gallery'), { recursive: true })
fs.copyFileSync(path.join(ROOT, 'scripts/qa-browser.js'), path.join(ROOT, '.gallery/qa-browser.js'))
fs.writeFileSync(path.join(ROOT, '.gallery/data.js'), `export const ICONS = ${JSON.stringify(icons)}\nexport const PROTOS = ${JSON.stringify(protos)}\nexport const NODE = ${JSON.stringify(node)}\nexport const LIBS = ${JSON.stringify(Object.fromEntries(Object.entries(LIBRARIES).map(([k, v]) => [k, v.title])))}\n`)
fs.writeFileSync(path.join(ROOT, '.gallery/index.html'), `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>vulpes-icons</title>
<meta name="viewport" content="width=device-width,initial-scale=1">
<style>
:root{--bg:#fbfaf7;--card:#fff;--ink:#1f1d1a;--muted:#5e5951;--line:rgb(40 30 20/.09);--hover:rgb(40 30 20/.05);--brand:#b45309;--ok:#15803d;--bad:#c2410c;color-scheme:light}
:root.dark{--bg:#141312;--card:#1e1d1b;--ink:#ebe7e0;--muted:#b3aea5;--line:rgb(255 250 240/.09);--hover:rgb(255 250 240/.06);--brand:#f0a64a;--ok:#4ade80;--bad:#fb923c;color-scheme:dark}
*{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--ink);font:14px/20px -apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif}
header{position:sticky;top:0;z-index:2;background:color-mix(in srgb,var(--bg) 90%,transparent);backdrop-filter:blur(12px);border-bottom:1px solid var(--line)}
.wrap{max-width:1120px;margin:0 auto;padding:0 24px}.bar{display:flex;flex-wrap:wrap;gap:12px 20px;align-items:center;padding:14px 0}
h1{margin:0;font-size:18px;font-weight:600}h2{font-size:14px;font-weight:600;margin:28px 0 10px;color:var(--muted)}
label{display:flex;gap:6px;align-items:center;color:var(--muted);font-size:12px}select,input{font:inherit;font-size:12px}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(112px,1fr));gap:8px}
.cell{display:flex;flex-direction:column;align-items:center;gap:8px;padding:16px 6px 10px;border:0;border-radius:12px;background:var(--card);color:var(--ink);cursor:pointer;box-shadow:0 0 0 1px var(--line);font:inherit}
.cell:hover{background:color-mix(in srgb,var(--card) 92%,var(--brand))}.cell span{font-size:11px;line-height:14px;color:var(--muted);text-align:center;word-break:break-all}
.cell .bad{color:var(--bad)}
table{border-collapse:collapse;width:100%;font-size:12px}td,th{padding:4px 6px;border-bottom:1px solid var(--line);text-align:right}td:first-child,th:first-child{text-align:left}
.ok{color:var(--ok)}.no{color:var(--bad)}#qa-sum{margin:8px 0;font-weight:600}
</style></head><body>
<header><div class="wrap bar"><h1>vulpes-icons</h1><span id="count" style="color:var(--muted)"></span>
<label>size <select id="size"><option>16</option><option>20</option><option selected>24</option><option>32</option><option>48</option></select></label>
<label>stroke <select id="sw"><option value="">default</option><option>1</option><option>1.5</option><option>2</option></select></label>
<label><input type="checkbox" id="abs"> absolute stroke</label>
<label><input type="checkbox" id="optical"> optical size</label>
<label><input type="checkbox" id="dark"> dark</label></div></header>
<main class="wrap"><div id="libs"></div><section id="qa" hidden><h2>Browser vs Node</h2><div id="qa-sum">measuring…</div><table id="qa-t"></table></section></main>
<script type="module">
import { renderIcon, attachIcon } from '../packages/core/dist/index.js'
import { ICONS, PROTOS, NODE, LIBS } from './data.js'
import { qaAll } from './qa-browser.js'
const $ = (id) => document.getElementById(id)
const offs = []
function render() {
  offs.splice(0).forEach((f) => f())
  const o = { size: +$('size').value, strokeWidth: $('sw').value || undefined, absoluteStrokeWidth: $('abs').checked, optical: $('optical').checked }
  let n = 0
  $('libs').innerHTML = Object.entries(ICONS).map(([lib, list]) => '<h2>' + LIBS[lib] + ' · ' + list.length + '</h2><div class="grid">' + list.map((d) => { n++; const r = NODE.find((x) => x.lib === lib && x.name === d.name); return '<button class="cell" data-lib="' + lib + '" data-name="' + d.name + '">' + renderIcon(d, { ...o, uid: lib + n }) + '<span' + (r && !r.ok ? ' class="bad"' : '') + '>' + d.name + '</span></button>' }).join('') + '</div>').join('')
  $('count').textContent = n + ' icons'
  for (const b of document.querySelectorAll('.cell')) offs.push(attachIcon(b.querySelector('svg'), ICONS[b.dataset.lib].find((d) => d.name === b.dataset.name)))
}
for (const id of ['size', 'sw', 'abs', 'optical']) $(id).addEventListener('change', render)
$('dark').addEventListener('change', () => document.documentElement.classList.toggle('dark', $('dark').checked))
render()
if (new URLSearchParams(location.search).has('qa')) { $('qa').hidden = false; qaAll(ICONS, PROTOS, NODE).then((r) => { window.QA = r; $('qa-sum').textContent = r.summary; $('qa-t').innerHTML = r.html }) }
</script></body></html>
`)
console.log('wrote .gallery/ —', Object.values(icons).reduce((s, l) => s + l.length, 0), 'icons')
