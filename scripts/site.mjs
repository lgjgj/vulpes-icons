// Builds the website into site/dist/ (static, for GitHub Pages): node scripts/site.mjs
// Cards and the page's small icons are rendered here, so the grid shows before any script runs;
// site/src/app.js (bundled with esbuild) makes them play.
import fs from 'node:fs'
import path from 'node:path'
import crypto from 'node:crypto'
import { build } from 'esbuild'
import { renderIcon } from '../packages/core/dist/index.js'
import { icons as lucide } from '../packages/core/dist/icons/lucide.js'
import { icons as tabler } from '../packages/core/dist/icons/tabler.js'
import { LIBRARIES } from './libraries.mjs'

const ROOT = path.resolve(import.meta.dirname, '..')
const SRC = path.join(ROOT, 'site/src')
const OUT = path.join(ROOT, 'site/dist')
const REPO = 'https://github.com/patton174/vulpes-icons'
const SKILL = 'https://github.com/patton174/vulpes-icons-skill'
const URL = 'https://patton174.github.io/vulpes-icons/'
const LIBS = { lucide, tabler }
const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

let uid = 0
/** an icon rendered for the page, tagged so app.js can attach it */
function icon(lib, name, size, role) {
  const d = LIBS[lib][name]
  if (!d) throw new Error(`no icon ${lib}:${name}`)
  return renderIcon(d, { size, uid: 's' + (++uid).toString(36) }).replace('<svg ', `<svg data-vi="${lib}:${name}"${role ? ` data-role="${role}"` : ''} `)
}

// one grid, alphabetical; a non-Lucide icon carries its library's name
const all = Object.entries(LIBS)
  .flatMap(([lib, set]) => Object.values(set).map((d) => ({ lib, d, exp: LIBRARIES[lib].exportName(d.name) })))
  .sort((a, b) => a.d.name.localeCompare(b.d.name) || a.lib.localeCompare(b.lib))
const cards = all
  .map(({ lib, d, exp }) => {
    const search = esc(`${d.name} ${exp.toLowerCase()} ${lib}`)
    const label = lib === 'lucide' ? d.name : `${d.name} <span class="lib">· ${LIBRARIES[lib].title.split(' ')[0].toLowerCase()}</span>`
    return `    <div class="card" data-lib="${lib}" data-name="${d.name}" data-export="${exp}" data-search="${search}">
      <button class="face" type="button" aria-label="Play ${esc(d.name)}">${icon(lib, d.name, 28)}<p class="name">${label}</p></button>
    </div>`
  })
  .join('\n')

// one toolbar for the whole grid: app.js moves it into the card under the pointer (or keyboard focus)
const TOOLS = `<div class="tools" id="tools">
      <button class="tool" type="button" data-do="import" title="Copy React import">${icon('lucide', 'copy', 18, 'base')}${icon('lucide', 'check', 18, 'ok')}</button>
      <button class="tool" type="button" data-do="svg" title="Copy SVG">${icon('lucide', 'image', 18, 'base')}${icon('lucide', 'check', 18, 'ok')}</button>
      <a class="tool" data-do="source" target="_blank" rel="noopener" title="Motion data on GitHub">${icon('lucide', 'external-link', 18)}</a>
    </div>`

// GitHub mark (Octicons, MIT)
const GITHUB = '<svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z"/></svg>'

fs.rmSync(OUT, { recursive: true, force: true })
fs.mkdirSync(path.join(OUT, 'fonts'), { recursive: true })
const js = await build({ entryPoints: [path.join(SRC, 'app.js')], bundle: true, format: 'esm', minify: true, target: 'es2020', write: false, legalComments: 'none' })
fs.writeFileSync(path.join(OUT, 'app.js'), js.outputFiles[0].contents)
const css = fs.readFileSync(path.join(SRC, 'site.css'), 'utf8')
fs.writeFileSync(path.join(OUT, 'site.css'), css)
const hash = crypto.createHash('sha1').update(js.outputFiles[0].contents).update(css).digest('hex').slice(0, 8)

const html = fs
  .readFileSync(path.join(SRC, 'index.html'), 'utf8')
  .replace(/\{\{I:([\w-]+):(\d+)(?::(\w+))?\}\}/g, (_, n, s, role) => icon('lucide', n, +s, role))
  .replace('{{CARDS}}', cards)
  .replace('{{TOOLS}}', TOOLS)
  .replace('{{GITHUB}}', GITHUB)
  .replaceAll('{{COUNT}}', String(all.length))
  .replaceAll('{{REPO}}', REPO)
  .replaceAll('{{SKILL}}', SKILL)
  .replaceAll('{{URL}}', URL)
  .replaceAll('{{HASH}}', hash)
if (/\{\{/.test(html)) throw new Error('unfilled placeholder: ' + html.match(/\{\{[^}]*\}\}/)[0])
fs.writeFileSync(path.join(OUT, 'index.html'), html)

// favicon: the logo's still picture in the accent colour
fs.writeFileSync(path.join(OUT, 'favicon.svg'), renderIcon(lucide.sparkles, { size: 32, color: '#ee4822' }))
// Geist (OFL-1.1) and its licence
const G = path.join(ROOT, 'node_modules/geist/dist/fonts')
for (const [dir, f] of [['geist-sans', 'Geist-Regular.woff2'], ['geist-sans', 'Geist-Medium.woff2'], ['geist-mono', 'GeistMono-Regular.woff2']]) fs.copyFileSync(path.join(G, dir, f), path.join(OUT, 'fonts', f))
fs.copyFileSync(path.join(ROOT, 'node_modules/geist/LICENSE.txt'), path.join(OUT, 'fonts/LICENSE.txt'))
fs.writeFileSync(path.join(OUT, '.nojekyll'), '')
const kb = (f) => (fs.statSync(path.join(OUT, f)).size / 1024).toFixed(0) + ' KB'
console.log(`site/dist: ${all.length} icons · index.html ${kb('index.html')} · app.js ${kb('app.js')} · site.css ${kb('site.css')}`)
