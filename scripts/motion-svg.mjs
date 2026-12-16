// Motion as a picture: an SVG file that plays an icon's hover or click on a loop by itself, with no script, so it
// can sit in a README, a pull-request comment or an <img>. Each frame is evaluated in Node exactly as the checks do
// (planTracks + stylesAt), then written as CSS keyframes (transforms, opacity, strokes) and SMIL (path shapes and
// widths, which CSS cannot animate in Safari).
//   node scripts/motion-svg.mjs <library>/<name> [--out file.svg]   one icon: original · hover · click · small sizes
//   node scripts/motion-svg.mjs --readme [--out-dir docs/images]     README artwork and navigation links
// Shields.io supplies the published versions and star count directly in the READMEs.
import fs from 'node:fs'
import path from 'node:path'
import { HEADER, LABEL_HEIGHT, replaceBlock } from './readme-labels.mjs'
import { planTracks, spanOf } from '../packages/core/dist/plan.js'
import { nodes, parseSvg, stylesAt } from '../packages/core/dist/sim.js'
import { iconBody } from '../packages/core/dist/render.js'
import { loadIconsOnly } from './load.mjs'

const FPS = 60
const fail = (m) => { throw new Error(m) }
const REST = { rotate: '0deg', scale: '1 1', translate: '0px 0px', opacity: '1' }
const round = (s) => String(s).replace(/-?\d*\.?\d+(?:e-?\d+)?/g, (x) => String(+(+x).toFixed(3)))
const pct = (t, total) => `${+((t / total) * 100).toFixed(3)}%`
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;')

/** every frame of one motion: for each "part|css", the value at frames 0 … span */
export function sample(def, motion) {
  const tracks = def[motion]
  const effects = planTracks(tracks)
  const span = spanOf(tracks)
  const parts = new Map(nodes(parseSvg(def.svg)).filter((n) => n.a['data-p']).map((n) => [n.a['data-p'], n]))
  const rest = (p, css) => {
    const a = parts.get(p)?.a ?? {}
    if (css === 'd') return `path("${a.d}")`
    if (css === 'width') return `${a.width}px`
    if (css === 'stroke-dasharray') return a['stroke-dasharray'] ?? 'none'
    if (css === 'stroke-opacity') return a['stroke-opacity'] ?? '1'
    // a part that waits hidden for its story (a layer about to drop in, a bell's ring lines) is opacity="0" at rest
    if (css === 'opacity') return a.opacity ?? '1'
    return REST[css]
  }
  const keys = [...new Set(effects.map((e) => `${e.p}|${e.css}`))]
  const frames = []
  for (let t = 0; t <= span; t++) {
    const st = stylesAt(effects, t)
    frames.push(keys.map((k) => round(st.get(k) ?? rest(...k.split('|')))))
  }
  return { keys, frames, span, rest: keys.map((k) => round(rest(...k.split('|')))) }
}

/**
 * One looping icon: { css, body } to place inside an <svg class=uid viewBox="0 0 24 24">.
 * The loop is `total` frames long: rest until `lead`, then the motion, then rest again.
 */
export function loop(def, motion, { uid, lead, total }) {
  const { keys, frames, span, rest } = sample(def, motion)
  if (lead + span > total) throw new Error(`${def.name}: ${motion} (${span} frames) does not fit a ${total}-frame loop from ${lead}`)
  const dur = `${+(total / FPS).toFixed(4)}s`
  let body = iconBody(def, uid)
  const anims = new Map()
  let css = ''
  keys.forEach((key, i) => {
    const [p, prop] = key.split('|')
    const vals = frames.map((f) => f[i])
    if (prop === 'd' || prop === 'width') {
      // SMIL: one value per frame plus the rest either side
      const unit = prop === 'd' ? (v) => v.replace(/^path\("/, '').replace(/"\)$/, '') : (v) => v.replace(/px$/, '')
      const times = [0, ...vals.map((_, j) => (lead + j) / total), 1]
      const values = [rest[i], ...vals, rest[i]].map(unit)
      if (lead === 0) times.splice(1, 1) && values.splice(1, 1)
      if (lead + span === total) times.splice(-2, 1) && values.splice(-2, 1)
      const a = `<animate attributeName="${prop}" dur="${dur}" repeatCount="indefinite" keyTimes="${times.map((t) => +t.toFixed(5)).join(';')}" values="${values.join(';')}"/>`
      anims.set(p, (anims.get(p) ?? '') + a)
      return
    }
    // CSS keyframes, linear between frames; a run of equal values keeps only its ends
    const stops = [[0, rest[i]], ...vals.map((v, j) => [lead + j, v]), [total, rest[i]]]
    const kept = stops.filter((s, j) => j === 0 || j === stops.length - 1 || s[1] !== stops[j - 1][1] || s[1] !== stops[j + 1][1])
    const name = `${uid}k${i}`
    css += `@keyframes ${name}{${kept.map(([t, v]) => `${pct(t, total)}{${prop}:${v}}`).join('')}}`
    anims.set(`css:${p}`, [...(anims.get(`css:${p}`) ?? []), `${name} ${dur} linear infinite`])
  })
  for (const [k, v] of anims) {
    if (k.startsWith('css:')) {
      css += `.${uid} [data-p="${k.slice(4)}"]{animation:${v.join(',')}}`
      continue
    }
    // put the <animate> inside the part's element
    body = body.replace(new RegExp(`<(\\w+)([^>]*?data-p="${k}"[^>]*?)(/?)>`), (_, tag, attrs, self) => (self ? `<${tag}${attrs}>${v}</${tag}>` : `<${tag}${attrs}>${v}`))
  }
  return { css, body, span }
}

export const iconSvg = ({ x, y, size, cls = '', stroke, strokeWidth, body }) =>
  `<svg x="${x}" y="${y}" width="${size}" height="${size}" viewBox="0 0 24 24" class="${cls}" fill="none" stroke="${stroke}" stroke-width="${strokeWidth}" stroke-linecap="round" stroke-linejoin="round" overflow="visible">${body}</svg>`
export const FONT = "font-family=\"-apple-system,BlinkMacSystemFont,'Segoe UI',Helvetica,Arial,sans-serif\""

/** The card a pull request shows for one icon: the original, the hover, the click, and the click at 24 and 16 px. */
export function reviewCard(def, prototype, { ink = '#18181b', muted = '#71717a', paper = '#ffffff', line = '#e4e4e7' } = {}) {
  const sw = def.strokeWidth ?? 2
  const h = loop(def, 'hover', { uid: 'h', lead: 24, total: 24 + spanOf(def.hover) + 36 })
  const c = loop(def, 'click', { uid: 'c', lead: 24, total: 24 + spanOf(def.click) + 36 })
  const s1 = loop(def, 'click', { uid: 's', lead: 24, total: 24 + spanOf(def.click) + 36 })
  const s2 = loop(def, 'click', { uid: 't', lead: 24, total: 24 + spanOf(def.click) + 36 })
  const proto = prototype.replace(/<!--[\s\S]*?-->/g, '').replace(/^[\s\S]*?<svg[^>]*>/, '').replace(/<\/svg>\s*$/, '')
  const W = 132
  const cols = [
    { label: 'original', svg: iconSvg({ x: 18, y: 22, size: 96, stroke: ink, strokeWidth: sw, body: proto }) },
    { label: `hover · ${h.span} f`, svg: iconSvg({ x: 18, y: 22, size: 96, cls: 'h', stroke: ink, strokeWidth: sw, body: h.body }) },
    { label: `click · ${c.span} f`, svg: iconSvg({ x: 18, y: 22, size: 96, cls: 'c', stroke: ink, strokeWidth: sw, body: c.body }) },
    { label: '24 px · 16 px', svg: iconSvg({ x: 30, y: 58, size: 24, cls: 's', stroke: ink, strokeWidth: sw, body: s1.body }) + iconSvg({ x: 80, y: 62, size: 16, cls: 't', stroke: ink, strokeWidth: sw, body: s2.body }) }
  ]
  const width = W * cols.length
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="160" viewBox="0 0 ${width} 160"><style>${h.css}${c.css}${s1.css}${s2.css}</style>` +
    `<rect x=".5" y=".5" width="${width - 1}" height="159" rx="12" fill="${paper}" stroke="${line}"/>` +
    cols.map((col, i) => `<g transform="translate(${i * W} 0)">${i ? `<line x1="0" y1="16" x2="0" y2="144" stroke="${line}"/>` : ''}${col.svg}<text x="${W / 2}" y="146" text-anchor="middle" font-size="12" fill="${muted}" ${FONT}>${esc(col.label)}</text></g>`).join('') +
    '</svg>\n'
}

/**
 * The README banner below the package badges. Rows of icons act out their clicks in a wave from left to
 * right. Each icon is muted at rest and turns gold while it plays, so the eye follows the wave; then a pause.
 */
export function heroBanner(defs, { muted, gold, cols = 11, size = 26, gap = 46, step = 12, rowLag = 6 }) {
  const W = 880
  const lead = HEADER.wave
  const rows = Math.ceil(defs.length / cols)
  const delays = defs.map((_, i) => lead + (i % cols) * step + Math.floor(i / cols) * rowLag)
  const total = HEADER.frames
  const dur = `${+(total / FPS).toFixed(4)}s`
  const loops = defs.map((d, i) => loop(d, 'click', { uid: `i${i}`, lead: delays[i], total }))
  // gold as the story starts, fading back while it plays on: a narrow gold band sweeps across, not a block
  const lit = defs
    .map((d, i) => {
      const a = delays[i]
      const b = a + spanOf(d.click)
      return `@keyframes i${i}l{0%,${pct(a - 4, total)}{color:${muted}}${pct(a + 2, total)},${pct(a + 26, total)}{color:${gold}}${pct(Math.min(b, a + 54), total)},100%{color:${muted}}}.i${i}{color:${muted};animation:i${i}l ${dur} linear infinite}`
    })
    .join('')
  const rowW = cols * size + (cols - 1) * gap
  const x0 = (W - rowW) / 2
  const y0 = 18
  const rowGap = 30
  const H = y0 * 2 + rows * size + (rows - 1) * rowGap
  return (
    `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}"><style>${loops.map((l) => l.css).join('')}${lit}</style>` +
    defs.map((d, i) => iconSvg({ x: x0 + (i % cols) * (size + gap), y: y0 + Math.floor(i / cols) * (size + rowGap), size, cls: `i${i}`, stroke: 'currentColor', strokeWidth: 1.5, body: loops[i].body })).join('') +
    '</svg>\n'
  )
}
// the banner's icons: strong click stories, alternating shapes so neighbours look different
export const HERO = ['bell', 'send', 'heart', 'settings', 'trash-2', 'download', 'search-sparkles', 'rocket', 'sun', 'layers', 'wand-sparkles', 'copy', 'lock', 'mic', 'star', 'refresh-cw', 'folder-open', 'mail', 'camera', 'pin', 'moon', 'check']

// seeded, so the pictures come out the same on every run and only change when the code does
function seeded(seed) {
  let a = seed >>> 0
  return () => {
    a = (a + 0x6d2b79f5) >>> 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

// the logo's three rings, from the title outwards: the inner ring's icons each take a turn in the spotlight
export const LOGO_RINGS = [
  { r: 100, size: 20, names: ['bell', 'send', 'heart', 'settings', 'trash-2', 'rocket', 'sun', 'star', 'mail', 'download', 'refresh-cw', 'thumbs-up'] },
  { r: 136, size: 16, names: ['house', 'user', 'image', 'book-open', 'globe', 'key-round', 'link', 'camera', 'phone', 'play', 'plug', 'terminal', 'map-pin', 'upload', 'wrench', 'calendar', 'folder-open', 'lock'] },
  { r: 170, size: 13, names: ['moon', 'mic', 'copy', 'layers', 'search-sparkles', 'pin', 'sparkles', 'bookmark', 'archive', 'clock', 'eye', 'file-text', 'funnel', 'info', 'keyboard', 'library-big', 'list-checks', 'message-circle', 'monitor', 'paperclip', 'pencil', 'share-2', 'square', 'volume-2'] }
]

// on a dark page and on a light one: the title, the gold, and each ring's line colour and strength (fading outwards)
export const LOGO_THEMES = {
  dark: { title: '#f4f4f5', gold: '#ecc062', label: '#e2b95a', ink: ['#c4c4cc', '#a1a1aa', '#a1a1aa'], alpha: [1, 0.5, 0.26], glow: 0.3 },
  light: { title: '#18181b', gold: '#b7801a', label: '#a87316', ink: ['#52525b', '#71717a', '#71717a'], alpha: [1, 0.55, 0.3], glow: 0.22 }
}

/**
 * The logo: the name in the middle of three rings of small icons, smaller and fainter towards the edge. The name
 * fades up and the rings sweep in once; then the rings turn, very slowly and each against the next (the icons stay
 * upright), while the inner ring's icons take turns to swell, turn gold and act out their clicks.
 * `title` and `label` make the same mark for a sister project.
 */
export function logoMark(byName, { rings = LOGO_RINGS, theme = 'dark', title = 'vulpes', label = 'ICONS' } = {}) {
  const T = LOGO_THEMES[theme] ?? fail(`no logo theme ${theme}`)
  const S = 360
  const C = S / 2
  const BIG = 2 // how much an icon in the spotlight swells
  const GROW = 14
  const REST0 = HEADER.logo // wait for the rings to settle
  const random = seeded(7)
  const f2 = (n) => +n.toFixed(2)
  const EASE = 'animation-timing-function:cubic-bezier(.45,0,.2,1)'
  const SPIN = [96, 132, 168] // seconds a turn, ring by ring; the middle ring turns the other way
  // the spotlight goes round the inner ring in jumps of five, so it never lands next to where it just was
  const inner = rings[0].names
  const order = inner.map((_, k) => (k * 5) % inner.length)
  const slots = []
  let t = REST0
  for (const k of order) {
    const len = Math.max(56, 8 + spanOf(byName(inner[k]).click) + 4)
    slots[k] = { at: t, end: t + len }
    t += HEADER.frames // reserve one spotlight per header cycle
  }
  const total = HEADER.frames * order.length
  const dur = `${+(total / FPS).toFixed(4)}s`
  let css = `@keyframes spin{to{rotate:360deg}}`
  let body = ''
  // outer rings first, so the inner ring (and an icon swelling in it) is drawn on top
  for (let ri = rings.length - 1; ri >= 0; ri--) {
    const { r, size, names } = rings[ri]
    const spin = `${SPIN[ri]}s linear infinite${ri % 2 ? ' reverse' : ''}`
    const counter = `${SPIN[ri]}s linear infinite${ri % 2 ? '' : ' reverse'}`
    css += `.r${ri}{transform-box:view-box;transform-origin:${C}px ${C}px;animation:spin ${spin}}.u${ri}{animation:spin ${counter}}`
    body += `<g class="r${ri}" opacity="${T.alpha[ri]}">`
    names.forEach((name, k) => {
      const def = byName(name)
      const cls = `i${ri}_${k}`
      const a = (k / names.length) * 2 * Math.PI - Math.PI / 2 + (ri === 1 ? 0 : Math.PI / names.length)
      const x = C + r * Math.cos(a)
      const y = C + r * Math.sin(a)
      // the sweep, once: out beyond the ring and a little behind, small and clear, ring by ring and round each ring
      const back = a - 0.5
      const far = 46 + ri * 14
      const delay = (ri * 12 + (k / names.length) * 26 + random() * 4) / FPS
      css += `@keyframes ${cls}g{0%{translate:${f2(Math.cos(back) * (r + far) - (x - C))}px ${f2(Math.sin(back) * (r + far) - (y - C))}px;scale:.3;opacity:0}45%{opacity:1}100%{translate:0 0;scale:1;opacity:1}}.${cls}g{animation:${cls}g 1s cubic-bezier(.25,1.25,.45,1) ${delay.toFixed(3)}s both}`
      let inside = iconBody(def, cls)
      let glow = ''
      let swell = ''
      const sl = ri === 0 && slots[k]
      if (sl) {
        // swell, gold, a lighter line and a soft glow while in the spotlight; the story plays then
        const on = (a0, b0) => `0%,${pct(sl.at, total)}{${a0}}${pct(sl.at + GROW, total)},${pct(sl.end, total)}{${b0}}${pct(sl.end + GROW, total)},100%{${a0}}`
        css += `@keyframes ${cls}s{${on(`scale:1;${EASE}`, `scale:${BIG};${EASE}`)}}.${cls}s{animation:${cls}s ${dur} infinite}`
        css += `@keyframes ${cls}c{${on(`color:${T.ink[0]};stroke-width:1.6`, `color:${T.gold};stroke-width:1.15`)}}.${cls}{animation:${cls}c ${dur} infinite}`
        css += `@keyframes ${cls}h{${on('opacity:0', 'opacity:1')}}.${cls}h{animation:${cls}h ${dur} infinite}`
        const l = loop(def, 'click', { uid: cls, lead: sl.at + 8, total })
        css += l.css
        inside = l.body
        glow = `<circle class="${cls}h" r="${size * 0.95}" fill="url(#glow)"/>`
        swell = ` class="${cls}s"`
      }
      body +=
        `<g transform="translate(${f2(x)} ${f2(y)})"><g class="${cls}g"><g class="u${ri}"><g${swell}>${glow}` +
        `<svg x="${-size / 2}" y="${-size / 2}" width="${size}" height="${size}" viewBox="0 0 24 24" class="${cls}" fill="none" stroke="currentColor" stroke-width="${ri ? 1.75 : 1.6}" stroke-linecap="round" stroke-linejoin="round" overflow="visible" color="${T.ink[ri]}">${inside}</svg></g></g></g></g>`
    })
    body += '</g>'
  }
  // the name: rises into place as the rings arrive; the label under it opens out a moment later
  const ls = 5.2
  css += `@keyframes tt{from{opacity:0;translate:0 10px}to{opacity:1;translate:0 0}}.tt{animation:tt 1.1s cubic-bezier(.2,.8,.2,1) .35s both}.tl{animation:tt 1.1s cubic-bezier(.2,.8,.2,1) .6s both}`
  css += '@media (prefers-reduced-motion:reduce){*{animation:none!important}}'
  const sans = "font-family=\"-apple-system,BlinkMacSystemFont,'Segoe UI',Helvetica,Arial,sans-serif\""
  return (
    `<svg xmlns="http://www.w3.org/2000/svg" width="${S}" height="${S}" viewBox="0 0 ${S} ${S}" role="img" aria-label="${esc(title)} ${esc(label.toLowerCase())}"><style>${css}</style>` +
    `<defs><radialGradient id="glow"><stop offset="0" stop-color="${T.gold}" stop-opacity="${T.glow}"/><stop offset=".55" stop-color="${T.gold}" stop-opacity="${+(T.glow / 3).toFixed(2)}"/><stop offset="1" stop-color="${T.gold}" stop-opacity="0"/></radialGradient></defs>` +
    body +
    `<text class="tt" x="${C}" y="${C + 6}" text-anchor="middle" font-size="40" font-weight="700" letter-spacing="-1.3" fill="${T.title}" ${sans}>${esc(title)}</text>` +
    `<text class="tl" x="${C + ls / 2}" y="${C + 30}" text-anchor="middle" font-size="11.5" font-weight="600" letter-spacing="${ls}" fill="${T.label}" ${sans}>${esc(label)}</text>` +
    '</svg>\n'
  )
}

/**
 * A small icon for a list in the README. The `count` icons of one list share a loop and play in turn (`index`), each
 * turning gold while it acts out its click, so the eye walks down the list instead of everything moving at once.
 */
export function featureIcon(def, { ink, gold, index = 0, count = 1, size = 28, pad = 8 }) {
  const SLOT = 114
  const lead = 50 + index * SLOT
  const total = 50 + count * SLOT + 90
  const span = spanOf(def.click)
  const l = loop(def, 'click', { uid: 'f', lead, total })
  const dur = `${+(total / FPS).toFixed(4)}s`
  const lit = `@keyframes fl{0%,${pct(lead - 6, total)}{color:${ink}}${pct(lead + 4, total)},${pct(lead + span, total)}{color:${gold}}${pct(lead + span + 24, total)},100%{color:${ink}}}.f{color:${ink};animation:fl ${dur} linear infinite}`
  const W = size + 2 * pad
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${W}" viewBox="0 0 ${W} ${W}"><style>${l.css}${lit}</style>` +
    iconSvg({ x: pad, y: pad, size, cls: 'f', stroke: 'currentColor', strokeWidth: 1.5, body: l.body }) + '</svg>\n'
}
export const FEATURES = ['plug', 'layers', 'box', 'activity', 'hand', 'pen-line']

// Each link is a transparent SVG with a leading glyph. The leftmost glyph
// and the trailing edge of the language name align with the icon grid.
export function navLabel(icon, [label, compact, textWidth], index, layout) {
  let def = icon
  // Keep the falling top layer inside the link without changing the library.
  if (icon.name === 'layers') {
    def = structuredClone(icon)
    const drop = def.click.find(t => t.p === 'drop' && t.prop === 'y')
    for (const key of drop?.k ?? []) {
      if (key[1] >= -5) continue
      const distance = -5 - key[1]
      key[1] = -5 - distance / (1 + 0.11 * distance)
    }
  }
  const { origin, offset, markX, compactAt, shortAt, phoneAt, end, count, alt } = layout
  const start = HEADER.nav + index * HEADER.navStep
  const total = HEADER.frames
  const at = f => pct(start + f, total)
  const dur = `${total / FPS}s`
  const uid = 'nav' + index
  const anim = loop(def, 'click', { uid, lead: start + 4, total })
  const glyph = (cls, body) => iconSvg({ x: -13, y: -13, size: 26, cls, stroke: 'currentColor', strokeWidth: 1.5, body })
  const textX = offset + 32
  const labelPosition = end ? 'x="-1" text-anchor="end"' : 'x="' + textX + '"'
  // Keep the short labels horizontal as well. Outer labels are flush
  // with the row edges and the inner ones centre on their flexible anchors.
  const shortWidth = Math.round([...compact].reduce((w, c) => w + (/[^\x00-\x7f]/.test(c) ? 11.5 : /[iltI]/.test(c) ? 3.5 : /[A-Z]/.test(c) ? 8 : 6.5), 0))
  const shortX = index === 0 ? 0 : -(20 + shortWidth) / (end ? 1 : 2)
  const shortText = end ? 'x="-1" text-anchor="end"' : 'x="' + (shortX + 20) + '"'
  const number = count == null ? '' : '<text class="count" x="' + (shortX + 24 + shortWidth) + '" y="-1">' + count + '</text>'
  const suffix = count == null ? '' : `<text class="count" x="${textX + textWidth + 5}" y="-1">${count}</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" width="100%" height="${LABEL_HEIGHT}" role="img" aria-label="${esc(alt)}">
<title>${esc(alt)}</title>
<style>
:root{--ink:#24252c;--icon:#545763;--accent:#b7790b;--number:#976207}
@media(prefers-color-scheme:dark){:root{--ink:#ececf0;--icon:#bec1cb;--accent:#f4c36e;--number:#e7b86a}}
text{font:550 15px -apple-system,BlinkMacSystemFont,"Segoe UI","PingFang SC",Helvetica,Arial,sans-serif;fill:var(--ink)}
.count{font:600 11px ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;fill:var(--number)}
${anim.css}
@keyframes tint{0%,${at(0)},${at(HEADER.navLength)},100%{color:var(--icon)}${at(9)},${at(50)}{color:var(--accent)}}
@keyframes trace{0%,${at(0)}{transform:translateX(-101%)}${at(20)},${at(44)}{transform:translateX(0)}${at(HEADER.navLength)},100%{transform:translateX(101%)}}
.mark{color:var(--icon);translate:${markX}px 0;animation:tint ${dur} ease-in-out infinite}
.trace{fill:var(--accent);transform-box:fill-box;animation:trace ${dur} cubic-bezier(.45,0,.2,1) infinite}
.compact,.still{display:none}
@media(max-width:${compactAt}px){.group{scale:.88}}
@media(max-width:${shortAt}px){
  .group{scale:1;translate:${count == null ? 0 : -9}px 0}
  .full{display:none}.compact{display:inline}.compact text{font-size:11.5px}.compact .count{font-size:9px}
  .mark{translate:${shortX + 9}px 0;scale:.68}
}
@media(max-width:${phoneAt}px){
  .group{scale:.85;translate:${index === 0 || end ? 0 : +((50 - origin) / 2).toFixed(2)}px 0}.compact .count{display:none}
}
@media(prefers-reduced-motion:reduce){*{animation:none!important}.${uid},.trace{display:none}.still{display:inline}}
</style>
<svg x="${origin}%" y="50%" width="1" height="1" overflow="visible">
<g class="group"><g class="mark">${glyph(uid, anim.body)}${glyph('still', def.svg)}</g>
<g class="full">
<text ${labelPosition} y="5">${esc(label)}</text>${suffix}
<svg x="${textX}" y="12" width="${textWidth}" height="2" overflow="hidden"><rect class="trace" width="100%" height="1.5"/></svg>
</g>
<g class="compact">
<text ${shortText} y="4">${esc(compact)}</text>${number}
<svg x="${shortX + 20}" y="9" width="${shortWidth}" height="2" overflow="hidden"><rect class="trace" width="100%" height="1.5"/></svg>
</g></g>
</svg></svg>\n`
}

export const languageLink = width => ({
  id: 'lang', icon: 'languages', width,
  en: ['中文', '中文', 30, './README.zh-CN.md'], zh: ['English', 'EN', 51, './README.md']
})

// Split unused space equally between visible groups, not between hit areas.
// Each SVG can see only its own viewport. Express its share of the flexible
// space as a percentage, then subtract its share of the fixed ink widths.
export function navLayout(links, lang) {
  const span = links.reduce((sum, link) => sum + link.width, 0)
  const sizes = links.map(link => 32 + link[lang][2] + (link.count == null ? 0 : 5 + 7 * String(link.count).length))
  const ink = sizes.reduce((sum, size) => sum + size, 0)
  // Odd percentage shares meet the same half-pixel rounding boundary at
  // each breakpoint, keeping all items on the same layout.
  const breakpoint = links.length === 5 ? 850 : 650
  let before = 0, used = 0
  return links.map((link, i) => {
    const fraction = i / (links.length - 1)
    const origin = +((span * fraction - before) * 100 / link.width).toFixed(5)
    const offset = +(used - ink * fraction).toFixed(3)
    before += link.width
    used += sizes[i]
    const alt = link[lang][0] + (link.count == null ? '' : ` (${link.count})`)
    const end = i === links.length - 1
    // The icon grid begins one pixel inside the link row at native width.
    const inset = span === 85 && i === 0 ? 14 : 13
    return {
      origin, offset, alt, end, count: link.count,
      markX: offset + inset,
      compactAt: breakpoint * link.width / 100,
      shortAt: (breakpoint - 100) * link.width / 100,
      phoneAt: 4.5 * link.width
    }
  })
}

// No spaces between anchors: a space could wrap the last link. An explicit
// --out-dir is an asset-only build and leaves both READMEs alone.
export function writeNavigation(dir, byName, links, readmeRoot) {
  for (const [lang, file] of [['en', 'README.md'], ['zh', 'README.zh-CN.md']]) {
    const layout = navLayout(links, lang)
    const html = links.map(({ id, icon, width, [lang]: copy }, i) => {
      const name = `nav-${id}-${lang}.svg`
      fs.writeFileSync(path.join(dir, name), navLabel(byName(icon), copy, i, layout[i]))
      return `<a href="${esc(copy[3])}"><img src="./docs/images/${name}" width="${width}%" height="${LABEL_HEIGHT}" alt="${esc(layout[i].alt)}"></a>`
    }).join('')
    replaceBlock(readmeRoot, file, 'nav', html)
  }
}

export function libraryLinks(count) {
  return [
    { id: 'site', icon: 'globe', width: 13,
      en: ['Website', 'Site', 57, 'https://patton174.github.io/vulpes-icons/'],
      zh: ['官网', '官网', 30, 'https://patton174.github.io/vulpes-icons/'] },
    { id: 'all', icon: 'layers', width: 19, count,
      en: ['All icons', 'Icons', 60, './ICONS.md'],
      zh: ['图标库', '图标', 45, './ICONS.md'] },
    { id: 'make', icon: 'wand-sparkles', width: 21,
      en: ['Make your own', 'Create', 106, 'https://github.com/patton174/vulpes-icons-skill'],
      zh: ['自己做', '自制', 45, 'https://github.com/patton174/vulpes-icons-skill'] },
    { id: 'join', icon: 'users-round', width: 19,
      en: ['Contribute', 'Join', 76, './CONTRIBUTING.md'],
      zh: ['参与贡献', '贡献', 60, './CONTRIBUTING.zh-CN.md'] },
    languageLink(13)
  ]
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const args = process.argv.slice(2)
  const opt = (k) => (args.includes(k) ? args[args.indexOf(k) + 1] : undefined)
  const ROOT = path.resolve(import.meta.dirname, '..')
  const all = loadIconsOnly()
  if (args.includes('--readme')) {
    const dir = opt('--out-dir') ?? path.join(ROOT, 'docs/images')
    fs.mkdirSync(dir, { recursive: true })
    const lucide = (n) => all.lucide.find((d) => d.name === n) ?? fail(`no lucide/${n}`)
    for (const theme of Object.keys(LOGO_THEMES)) fs.writeFileSync(path.join(dir, `logo-${theme}.svg`), logoMark(lucide, { theme }))
    const THEMES = { light: { ink: '#18181b', muted: '#a1a1aa', gold: LOGO_THEMES.light.gold }, dark: { ink: '#fafafa', muted: '#71717a', gold: LOGO_THEMES.dark.gold } }
    const count = Object.values(all).flat().length
    writeNavigation(dir, lucide, libraryLinks(count), opt('--out-dir') ? undefined : ROOT)
    const hero = HERO.map(lucide)
    for (const lang of ['en', 'zh'])
      for (const [theme, colors] of Object.entries(THEMES)) fs.writeFileSync(path.join(dir, `hero-${lang}-${theme}.svg`), heroBanner(hero, colors))
    FEATURES.forEach((n, index) => { for (const [theme, { ink, gold }] of Object.entries(THEMES)) fs.writeFileSync(path.join(dir, `feature-${n}-${theme}.svg`), featureIcon(lucide(n), { ink, gold, index, count: FEATURES.length })) })
    console.log(`readme → ${path.relative(ROOT, dir)} · ${count} icons`)
  } else {
    const [lib, name] = (args.find((a) => !a.startsWith('--') && args[args.indexOf(a) - 1] !== '--out') ?? '').split('/')
    const def = all[lib]?.find((d) => d.name === name)
    if (!def) {
      console.log('usage: node scripts/motion-svg.mjs <library>/<name> [--out file.svg] | --readme [--out-dir dir]')
      process.exit(1)
    }
    const proto = fs.readFileSync(path.join(ROOT, 'prototypes', lib, name + '.svg'), 'utf8')
    const out = opt('--out') ?? `${name}.motion.svg`
    fs.writeFileSync(out, reviewCard(def, proto))
    console.log(`${lib}/${name} → ${out}`)
  }
}
