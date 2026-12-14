// Builds the website into site/dist/ (static, for GitHub Pages): node scripts/site.mjs
// One page per language from site/src/index.html and site/src/i18n.mjs: English at /, Chinese at /zh/.
// The icon tiles and the page's small icons are rendered here, so everything shows before any script runs;
// site/src/app.js (bundled with esbuild) makes them play and runs the playground, search and details.
import fs from 'node:fs'
import path from 'node:path'
import crypto from 'node:crypto'
import { build } from 'esbuild'
import { renderIcon } from '../packages/core/dist/index.js'
import { icons as lucide } from '../packages/core/dist/icons/lucide.js'
import { icons as tabler } from '../packages/core/dist/icons/tabler.js'
import { LIBRARIES } from './libraries.mjs'
import { loadIconsOnly } from './load.mjs'
import { agentLogo } from './agents.mjs'
import { GROUPS, PICKS } from '../site/src/groups.mjs'
import { LANGS, PAGE, GROUP_TITLES, RUNTIME } from '../site/src/i18n.mjs'

const ROOT = path.resolve(import.meta.dirname, '..')
const SRC = path.join(ROOT, 'site/src')
const OUT = path.join(ROOT, 'site/dist')
const REPO = 'https://github.com/patton174/vulpes-icons'
const SKILL = 'https://github.com/patton174/vulpes-icons-skill'
const URL = 'https://patton174.github.io/vulpes-icons/'
const LIBS = { lucide, tabler }
// every icon starts at a 1 px stroke; the playground shows its icon at 128 px (app.js matches)
const STROKE = 1
const STAGE_SIZE = 128
const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

// who made each icon: the packages leave credit out, so it comes from icons/*.json (checked by load.mjs)
const CREDIT = new Map(Object.entries(loadIconsOnly()).flatMap(([lib, list]) => list.map((d) => [`${lib}:${d.name}`, d.credit])))
const creditOf = (lib, name) => CREDIT.get(`${lib}:${name}`)
const AGENT_NAMES = [...new Set([...CREDIT.values()].map((c) => c.agent).filter(Boolean))]
// one logo per agent named in a credit (a robot for an agent without one), for app.js to copy into credits
const logoOf = new Map(AGENT_NAMES.map((a) => [a, agentLogo(a) ?? renderIcon(lucide.bot, { size: 24, strokeWidth: 1.5 }).replace('<svg ', '<svg class="agent-logo" ')]))
/** "avatar login · logo agent", linking to the maker's GitHub profile (app.js builds the same) */
const byline = ({ github, agent }, lang) =>
  `<a class="by" href="https://github.com/${github}" target="_blank" rel="noopener" title="${esc(RUNTIME[lang].madeBy(github, agent))}"><img class="avatar" src="https://github.com/${github}.png?size=64" alt="" width="20" height="20" decoding="async"><span class="login">${github}</span>${agent ? `<span class="agent">${logoOf.get(agent)}<span>${esc(agent)}</span></span>` : ''}</a>`

let uid = 0
/** an icon rendered for the page, tagged so app.js can attach it */
function icon(lib, name, size, role, strokeWidth) {
  const d = LIBS[lib][name]
  if (!d) throw new Error(`no icon ${lib}:${name}`)
  return renderIcon(d, { size, strokeWidth, uid: 's' + (++uid).toString(36) }).replace('<svg ', `<svg data-vi="${lib}:${name}"${role ? ` data-role="${role}"` : ''} `)
}

// every icon, in its group; a non-Lucide icon follows the Lucide icon of the same name
const all = Object.entries(LIBS).flatMap(([lib, set]) => Object.values(set).map((d) => ({ lib, d, exp: LIBRARIES[lib].exportName(d.name) })))
const groupOf = new Map(GROUPS.flatMap((g) => g.names.map((n) => [n, g.id])))
const missing = all.filter((x) => !groupOf.has(x.d.name)).map((x) => x.d.name)
if (missing.length) throw new Error('icons in no group (site/src/groups.mjs): ' + missing.join(', '))
const twice = GROUPS.flatMap((g) => g.names).filter((n, i, a) => a.indexOf(n) !== i)
if (twice.length) throw new Error('icons in two groups: ' + twice.join(', '))
const order = new Map(GROUPS.flatMap((g) => g.names).map((n, i) => [n, i]))

// a Chinese page also finds an icon by its group's Chinese name
const tile = ({ lib, d, exp }, extra = '') => {
  const tag = lib === 'lucide' ? '' : ` <span class="lib">${lib}</span>`
  const c = creditOf(lib, d.name)
  return `        <button class="tile" type="button" data-lib="${lib}" data-name="${d.name}" data-export="${exp}" data-by="${c.github}"${c.agent ? ` data-agent="${esc(c.agent)}"` : ''} data-search="${esc(`${d.name} ${exp.toLowerCase()} ${lib}${extra}`)}" aria-label="${esc(d.name)}${lib === 'lucide' ? '' : ' (' + lib + ')'}">${icon(lib, d.name, 28, undefined, STROKE)}<span class="name">${d.name}${tag}</span></button>`
}
const members = new Map(GROUPS.map((g) => [g.id, all.filter((x) => groupOf.get(x.d.name) === g.id).sort((a, b) => order.get(a.d.name) - order.get(b.d.name) || a.lib.localeCompare(b.lib))]))
const titleOf = (g, lang) => GROUP_TITLES[lang]?.[g.id] ?? g.title
const groupsHtml = (lang) =>
  GROUPS.map((g) => `      <section class="group" data-group="${g.id}" aria-labelledby="g-${g.id}">
        <h2 id="g-${g.id}">${titleOf(g, lang)} <span class="n">${members.get(g.id).length}</span></h2>
        <div class="tiles">
${members.get(g.id).map((x) => tile(x, lang === 'en' ? '' : ' ' + titleOf(g, lang))).join('\n')}
        </div>
      </section>`).join('\n')
const chipsHtml = (lang) =>
  [`<button class="fchip" type="button" data-g="" aria-pressed="true">${PAGE[lang].all} <span>${all.length}</span></button>`, ...GROUPS.map((g) => `<button class="fchip" type="button" data-g="${g.id}" aria-pressed="false">${titleOf(g, lang)} <span>${members.get(g.id).length}</span></button>`)].join('')
// the picks are previews of the icons, so they get a light stroke too (1.5 at 20 px ≈ the tiles' 1 at 28 px)
const picks = PICKS.map((n, i) => `<button class="pick" type="button" data-name="${n}" aria-pressed="${i === 0}" aria-label="${n}">${icon('lucide', n, 20, undefined, 1.5)}</button>`).join('')

// everyone who made icons, most icons first
const makers = Object.values(Object.groupBy([...CREDIT.values()], (c) => c.github.toLowerCase()))
  .map((cs) => ({ github: cs[0].github, n: cs.length }))
  .sort((a, b) => b.n - a.n || a.github.localeCompare(b.github))
  .map((m) => `<a class="maker" href="https://github.com/${m.github}" target="_blank" rel="noopener" title="${m.github}: ${m.n} icon${m.n === 1 ? '' : 's'}"><img class="avatar" src="https://github.com/${m.github}.png?size=64" alt="" width="24" height="24" loading="lazy" decoding="async"><span>${m.github}</span><span class="n">${m.n}</span></a>`)
  .join('')
const agentLogos = `<template id="agent-logos">${AGENT_NAMES.map((a) => `<span data-agent="${esc(a)}">${logoOf.get(a)}</span>`).join('')}</template>`

// GitHub mark (Octicons, MIT)
const GITHUB = '<svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z"/></svg>'

/**
 * The logo, small: the rings of the README logo as two rings of dots (inner stronger, outer fainter; app.js turns
 * them slowly, each against the other) round one icon in gold, which app.js swaps and plays in turn. `id` keeps
 * each copy's icon apart.
 */
const MARK_ICON = 'bell'
function mark(id, size) {
  const dots = (n, r, rad, cls) =>
    `<g class="${cls}">${Array.from({ length: n }, (_, k) => {
      const a = (k / n) * 2 * Math.PI - Math.PI / 2
      return `<circle cx="${+(16 + r * Math.cos(a)).toFixed(2)}" cy="${+(16 + r * Math.sin(a)).toFixed(2)}" r="${rad}"/>`
    }).join('')}</g>`
  const core = icon('lucide', MARK_ICON, 15, 'core', 2).replace('<svg ', `<svg x="8.5" y="8.5" data-mark="${id}" `)
  return `<svg class="mark" width="${size}" height="${size}" viewBox="0 0 32 32" fill="currentColor" aria-hidden="true">${dots(16, 14.6, 0.62, 'mark-r1')}${dots(10, 11.1, 0.95, 'mark-r0')}${core}</svg>`
}
/** the favicon: the same mark standing still, in ink and gold for a light tab bar or a dark one */
function favicon() {
  const ring = (n, r, rad, op) =>
    Array.from({ length: n }, (_, k) => {
      const a = (k / n) * 2 * Math.PI - Math.PI / 2
      return `<circle cx="${+(16 + r * Math.cos(a)).toFixed(2)}" cy="${+(16 + r * Math.sin(a)).toFixed(2)}" r="${rad}" opacity="${op}"/>`
    }).join('')
  // the icon's <svg> has a class already: colour it through a wrapper (a repeated attribute breaks the file as XML)
  const bell = renderIcon(lucide[MARK_ICON], { size: 19, strokeWidth: 2.5 }).replace('<svg ', '<svg x="6.5" y="6.5" ')
  return wellFormed(`<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32"><style>.d{fill:#3f3f46}.g{color:#a8741a}@media (prefers-color-scheme:dark){.d{fill:#d4d4d8}.g{color:#ecc062}}</style><g class="d">${ring(10, 13.2, 1.25, 1)}</g><g class="g">${bell}</g></svg>\n`)
}
/** a standalone .svg is read as XML, which (unlike HTML) refuses a tag that repeats an attribute: the browser then
 *  shows no icon at all (or an old cached one). Fail the build instead. */
function wellFormed(svg) {
  for (const [tag] of svg.matchAll(/<[a-zA-Z][^>]*>/g)) {
    const names = [...tag.matchAll(/\s([\w:-]+)=/g)].map((m) => m[1])
    const twice = names.find((n, i) => names.indexOf(n) !== i)
    if (twice) throw new Error(`favicon.svg: attribute "${twice}" twice in ${tag.slice(0, 80)}…`)
  }
  return svg
}

// the skill's terminal: the bell it makes rings in gold once the check has passed (app.js)
const bell = renderIcon(tabler.bell, { size: 64, strokeWidth: 1.25, uid: 'tbell' }).replace('<svg ', '<svg data-vi="tabler:bell" class="t-bell" ')

fs.rmSync(OUT, { recursive: true, force: true })
fs.mkdirSync(path.join(OUT, 'fonts'), { recursive: true })
fs.mkdirSync(path.join(OUT, 'img'), { recursive: true })
const js = await build({ entryPoints: [path.join(SRC, 'app.js')], bundle: true, format: 'esm', minify: true, target: 'es2020', write: false, legalComments: 'none' })
fs.writeFileSync(path.join(OUT, 'app.js'), js.outputFiles[0].contents)
const css = fs.readFileSync(path.join(SRC, 'site.css'), 'utf8')
fs.writeFileSync(path.join(OUT, 'site.css'), css)
const hash = crypto.createHash('sha1').update(js.outputFiles[0].contents).update(css).digest('hex').slice(0, 8)
const template = fs.readFileSync(path.join(SRC, 'index.html'), 'utf8')
// browsers keep a favicon in a cache of its own and seldom ask again: a new picture gets a new address
const FAV = favicon()
const favHash = crypto.createHash('sha1').update(FAV).digest('hex').slice(0, 8)

// a reader whose browser asks for Chinese and who has not picked a language here goes to /zh/ (the English page only)
const REDIRECT = `<script>try{if(!localStorage.getItem('lang')&&/^zh\\b/i.test((navigator.languages&&navigator.languages[0])||navigator.language||''))location.replace('zh/'+location.search+location.hash)}catch(e){}</script>`

for (const lang of LANGS) {
  const T = PAGE[lang]
  const en = lang === 'en'
  const root = en ? '' : '../'
  const fill = (v) => v.replaceAll('{{COUNT}}', String(all.length)).replaceAll('{{REPO}}', REPO).replaceAll('{{SKILL}}', SKILL)
  const termRows = T.termRows.map(([k, v], i) => `          <p class="t-row" style="--i:${i}"><span class="t-k">${k}</span><span>${v}</span></p>`).join('\n')
  const html = template
    .replace(/\{\{T:(\w+)\}\}/g, (_, k) => {
      if (typeof T[k] !== 'string') throw new Error(`site/src/i18n.mjs: no text "${k}" for ${lang}`)
      return fill(T[k])
    })
    .replace(/\{\{I:([\w-]+):(\d+)(?::(\w+))?\}\}/g, (_, n, sz, role) => icon('lucide', n, +sz, role))
    .replace(/\{\{MARK:(\w+)\}\}/g, (_, id) => mark(id, id === 'hdr' ? 28 : id === 'ftr' ? 32 : 18))
    .replace('{{GROUPS}}', groupsHtml(lang))
    .replace('{{CHIPS}}', chipsHtml(lang))
    .replace('{{PICKS}}', picks)
    .replace('{{STAGE}}', `<span class="stage-layer">${renderIcon(lucide[PICKS[0]], { size: STAGE_SIZE, strokeWidth: STROKE, optical: true, uid: 'stage0' })}</span>`)
    .replaceAll('{{STAGE_NAME}}', PICKS[0])
    .replace('{{STAGE_BY}}', byline(creditOf('lucide', PICKS[0]), lang))
    .replace('{{MAKERS}}', makers)
    .replace('{{AGENT_LOGOS}}', agentLogos)
    .replace('{{STAGE_EXP}}', LIBRARIES.lucide.exportName(PICKS[0]))
    .replace('{{STAGE_PROPS}}', ` size={${STAGE_SIZE}} strokeWidth={${STROKE}}`)
    .replace('{{NPICKS}}', String(PICKS.length))
    .replace('{{GITHUB}}', GITHUB)
    .replace('{{TERM_ROWS}}', termRows)
    .replace('{{BELL}}', bell)
    .replace('{{LANG_REDIRECT}}', en ? REDIRECT : '')
    .replaceAll('{{LANG_HREF}}', en ? 'zh/' : '../')
    .replaceAll('{{LANG_OTHER}}', en ? 'zh-CN' : 'en')
    .replaceAll('{{README}}', en ? '#readme' : '/blob/main/README.zh-CN.md')
    .replaceAll('{{SKILL_README}}', en ? '#readme' : '/blob/main/README.zh-CN.md')
    .replaceAll('{{PAGE_URL}}', en ? URL : URL + 'zh/')
    .replaceAll('{{OG_LOCALE}}', en ? 'en_US' : 'zh_CN')
    .replaceAll('{{LANG}}', lang)
    .replaceAll('{{ROOT}}', root)
    .replaceAll('{{COUNT}}', String(all.length))
    .replaceAll('{{REPO}}', REPO)
    .replaceAll('{{SKILL}}', SKILL)
    .replaceAll('{{URL}}', URL)
    .replaceAll('{{HASH}}', hash)
    .replaceAll('{{FAV_HASH}}', favHash)
  if (/\{\{/.test(html)) throw new Error('unfilled placeholder: ' + html.match(/\{\{[^}]*\}\}/)[0])
  fs.mkdirSync(path.join(OUT, root ? lang : ''), { recursive: true })
  fs.writeFileSync(path.join(OUT, en ? '' : lang, 'index.html'), html)
  // the Vulpes banner (the README's) and the picture a shared link shows
  for (const theme of ['light', 'dark']) fs.copyFileSync(path.join(ROOT, `docs/images/vulpes-app-${lang}-${theme}.webp`), path.join(OUT, `img/vulpes-app-${lang}-${theme}.webp`))
  fs.copyFileSync(path.join(SRC, `og/og-${lang}.png`), path.join(OUT, `og-${lang}.png`))
}

fs.writeFileSync(path.join(OUT, 'favicon.svg'), FAV)
// Geist (OFL-1.1) and its licence
const G = path.join(ROOT, 'node_modules/geist/dist/fonts')
for (const [dir, f] of [['geist-sans', 'Geist-Regular.woff2'], ['geist-sans', 'Geist-Medium.woff2'], ['geist-mono', 'GeistMono-Regular.woff2']]) fs.copyFileSync(path.join(G, dir, f), path.join(OUT, 'fonts', f))
fs.copyFileSync(path.join(ROOT, 'node_modules/geist/LICENSE.txt'), path.join(OUT, 'fonts/LICENSE.txt'))
fs.writeFileSync(path.join(OUT, '.nojekyll'), '')
const kb = (f) => (fs.statSync(path.join(OUT, f)).size / 1024).toFixed(0) + ' KB'
console.log(`site/dist: ${all.length} icons in ${GROUPS.length} groups · ${LANGS.map((l) => (l === 'en' ? 'index.html ' : `${l}/index.html `) + kb(l === 'en' ? 'index.html' : `${l}/index.html`)).join(' · ')} · app.js ${kb('app.js')} · site.css ${kb('site.css')}`)
