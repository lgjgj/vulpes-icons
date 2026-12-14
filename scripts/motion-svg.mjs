// Motion as a picture: an SVG file that plays an icon's hover or click on a loop by itself, with no script, so it
// can sit in a README, a pull-request comment or an <img>. Each frame is evaluated in Node exactly as the checks do
// (planTracks + stylesAt), then written as CSS keyframes (transforms, opacity, strokes) and SMIL (path shapes and
// widths, which CSS cannot animate in Safari).
//   node scripts/motion-svg.mjs <library>/<name> [--out file.svg]   one icon: original · hover · click · small sizes
//   node scripts/motion-svg.mjs --hero [--out-dir docs/images]       the README banner (light and dark)
import fs from 'node:fs'
import path from 'node:path'
import { planTracks, spanOf } from '../packages/core/dist/plan.js'
import { nodes, parseSvg, stylesAt } from '../packages/core/dist/sim.js'
import { iconBody } from '../packages/core/dist/render.js'
import { loadIconsOnly } from './load.mjs'

const FPS = 60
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

const iconSvg = ({ x, y, size, cls = '', stroke, strokeWidth, body }) =>
  `<svg x="${x}" y="${y}" width="${size}" height="${size}" viewBox="0 0 24 24" class="${cls}" fill="none" stroke="${stroke}" stroke-width="${strokeWidth}" stroke-linecap="round" stroke-linejoin="round" overflow="visible">${body}</svg>`
const FONT = "font-family=\"-apple-system,BlinkMacSystemFont,'Segoe UI',Helvetica,Arial,sans-serif\""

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

/** A row of icons acting out their clicks one after another, for the top of the README. */
export function heroStrip(defs, { ink, size = 44, gap = 36, stagger = 18 } = {}) {
  const lead = 30
  const total = lead + stagger * (defs.length - 1) + Math.max(...defs.map((d) => spanOf(d.click))) + 60
  const loops = defs.map((d, i) => loop(d, 'click', { uid: `i${i}`, lead: lead + i * stagger, total }))
  const width = defs.length * size + (defs.length - 1) * gap + 2 * 24
  const height = size + 2 * 24
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}"><style>${loops.map((l) => l.css).join('')}</style>` +
    defs.map((d, i) => iconSvg({ x: 24 + i * (size + gap), y: 24, size, cls: `i${i}`, stroke: ink, strokeWidth: 1.5, body: loops[i].body })).join('') +
    '</svg>\n'
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const args = process.argv.slice(2)
  const opt = (k) => (args.includes(k) ? args[args.indexOf(k) + 1] : undefined)
  const ROOT = path.resolve(import.meta.dirname, '..')
  const all = loadIconsOnly()
  if (args.includes('--hero')) {
    const { PICKS } = await import('../site/src/groups.mjs')
    const defs = PICKS.map((n) => all.lucide.find((d) => d.name === n))
    const dir = opt('--out-dir') ?? path.join(ROOT, 'docs/images')
    fs.mkdirSync(dir, { recursive: true })
    fs.writeFileSync(path.join(dir, 'hero-light.svg'), heroStrip(defs, { ink: '#18181b' }))
    fs.writeFileSync(path.join(dir, 'hero-dark.svg'), heroStrip(defs, { ink: '#e4e4e7' }))
    console.log(`hero: ${defs.length} icons → ${path.relative(ROOT, dir)}/hero-{light,dark}.svg`)
  } else {
    const [lib, name] = (args.find((a) => !a.startsWith('--') && args[args.indexOf(a) - 1] !== '--out') ?? '').split('/')
    const def = all[lib]?.find((d) => d.name === name)
    if (!def) {
      console.log('usage: node scripts/motion-svg.mjs <library>/<name> [--out file.svg] | --hero [--out-dir dir]')
      process.exit(1)
    }
    const proto = fs.readFileSync(path.join(ROOT, 'prototypes', lib, name + '.svg'), 'utf8')
    const out = opt('--out') ?? `${name}.motion.svg`
    fs.writeFileSync(out, reviewCard(def, proto))
    console.log(`${lib}/${name} → ${out}`)
  }
}
