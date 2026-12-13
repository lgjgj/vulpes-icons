// Browser-side measurements with the real engine path (plan → Element.animate → computed styles → getPointAtLength),
// the reference the Node checker is compared against. Copied to .gallery/ by gallery.mjs.
import { FRAME_MS, planTracks, planRelay, carryKeys, makeCarry, spanOf } from '../packages/core/dist/plan.js'
const camel = (c) => c.replace(/-([a-z])/g, (_, x) => x.toUpperCase())
function apply(svg, effects) {
  const out = []
  for (const e of effects) {
    const el = svg.querySelector('[data-p="' + e.p + '"]')
    if (!el) continue
    out.push(el.animate(e.frames.map((f) => ({ [camel(e.css)]: f.value, offset: f.offset, easing: f.easing })), { duration: e.duration * FRAME_MS, delay: e.delay * FRAME_MS, fill: e.fill }))
  }
  return out
}
const mk = (body) => { const h = document.createElement('div'); h.style.cssText = 'position:fixed;left:-9999px;top:0'; h.innerHTML = '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="black">' + body + '</svg>'; document.body.appendChild(h); return h }
function samplePts(svg) {
  const out = []
  for (const el of svg.querySelectorAll('path, circle, line, rect, ellipse, polyline')) {
    if (el.closest('clipPath')) continue
    const len = el.getTotalLength(), m = el.getCTM()
    for (let i = 0; i <= 64; i++) { const t = i / 64, q = el.getPointAtLength(len * t); out.push({ el, t, x: m.a * q.x + m.c * q.y + m.e, y: m.b * q.x + m.d * q.y + m.f }) }
  }
  return out
}
function seen(el) {
  let op = 1
  for (let e = el; e && e.tagName !== 'svg'; e = e.parentNode) op *= +getComputedStyle(e).opacity
  const so = getComputedStyle(el).strokeOpacity, fill = getComputedStyle(el).fill
  return op * (fill !== 'none' ? 1 : so === '' ? 1 : +so) >= 0.1
}
function displacement(rest) {
  let best = 0
  const vis = new Map()
  for (const r of rest) {
    if (!vis.has(r.el)) vis.set(r.el, seen(r.el))
    if (!vis.get(r.el)) continue
    const q = r.el.getPointAtLength(r.el.getTotalLength() * r.t), m = r.el.getCTM()
    best = Math.max(best, Math.hypot(m.a * q.x + m.c * q.y + m.e - r.x, m.b * q.x + m.d * q.y + m.f - r.y))
  }
  return best
}
function visPts(svg) {
  const out = []
  for (const el of svg.querySelectorAll('path, circle')) {
    if (el.closest('clipPath')) continue
    let op = 1; for (let e = el; e && e !== svg; e = e.parentNode) op *= +getComputedStyle(e).opacity
    const len = el.getTotalLength(), m = el.getCTM()
    if (Math.sqrt(Math.abs(m.a * m.d - m.b * m.c)) < 0.2) op = 0
    for (let i = 0; i <= 32; i++) { const q = el.getPointAtLength((len * i) / 32); out.push([m.a * q.x + m.c * q.y + m.e, m.b * q.x + m.d * q.y + m.f, op]) }
  }
  return out
}
const step = (prev, cur, s) => { let mx = 0; cur.forEach((c, i) => { const q = prev[i]; if (c[2] > 0.1 && q[2] > 0.1) mx = Math.max(mx, Math.hypot(c[0] - q[0], c[1] - q[1])) }); return +(mx * s).toFixed(2) }
function measure(def, kind) {
  const s = def.optical?.s ?? 1, tracks = def[kind], end = spanOf(tracks)
  const h = mk(def.svg), svg = h.firstChild, rest = samplePts(svg)
  const anims = apply(svg, planTracks(tracks)); anims.forEach((a) => a.pause())
  let peak = 0
  for (let f = 1; f <= end; f++) { anims.forEach((a) => (a.currentTime = f * FRAME_MS)); peak = Math.max(peak, displacement(rest) * s) }
  const steps = [0]
  anims.forEach((a) => (a.currentTime = 0)); anims.forEach((a) => a.cancel())
  const anims2 = apply(svg, planTracks(tracks)); anims2.forEach((a) => a.pause())
  let prev = visPts(svg)
  for (let f = 1; f <= end; f++) { anims2.forEach((a) => (a.currentTime = f * FRAME_MS - (f === end ? 0.01 : 0))); const cur = visPts(svg); steps.push(step(prev, cur, s)); prev = cur }
  anims2.forEach((a) => a.cancel()); h.remove()
  return { peak: +peak.toFixed(2), steps }
}
function relaySteps(def, hf) {
  const s = def.optical?.s ?? 1
  const h = mk(def.svg), svg = h.firstChild, steps = [0]
  let prev = visPts(svg)
  const light = planTracks(def.hover), la = apply(svg, light); la.forEach((a) => a.pause())
  for (let f = 1; f <= hf; f++) { la.forEach((a) => (a.currentTime = f * FRAME_MS)); const cur = visPts(svg); steps.push(step(prev, cur, s)); prev = cur }
  const keys = carryKeys(light)
  const read = () => new Map(keys.map(([p, c]) => [p + '|' + c, getComputedStyle(svg.querySelector('[data-p="' + p + '"]')).getPropertyValue(c)]))
  const now = read(); la.forEach((a) => (a.currentTime = Math.max(0, hf * FRAME_MS - FRAME_MS))); const before = read(); la.forEach((a) => (a.currentTime = hf * FRAME_MS))
  const carry = makeCarry(keys, (p, c) => now.get(p + '|' + c), (p, c) => before.get(p + '|' + c))
  la.forEach((a) => a.cancel())
  const plan = planRelay(def.hover, def.click, carry, def.sym)
  const pinned = []
  for (const x of plan.pins) { const el = svg.querySelector('[data-p="' + x.p + '"]'); if (el) { el.style.setProperty(x.css, x.value); pinned.push([el, x.css]) } }
  const sa = apply(svg, plan.effects); sa.forEach((a) => a.pause())
  sa.forEach((a) => (a.currentTime = 0)); prev = visPts(svg)
  for (let f = 1; f <= 12; f++) { sa.forEach((a) => (a.currentTime = f * FRAME_MS)); const cur = visPts(svg); steps.push(step(prev, cur, s)); prev = cur }
  sa.forEach((a) => a.cancel()); pinned.forEach(([el, p]) => el.style.removeProperty(p)); h.remove()
  return steps
}
// pixels: rest drawing vs prototype, and the click's last frame vs rest (480 px, stroke 1.6, like the design pages)
const PX = 480
function snapshot(svg) {
  const c = svg.cloneNode(true), src = svg.querySelectorAll('[data-p]'), dst = c.querySelectorAll('[data-p]')
  src.forEach((el, i) => { const cs = getComputedStyle(el), d = dst[i]; d.style.translate = cs.translate; d.style.rotate = cs.rotate; d.style.scale = cs.scale; d.style.opacity = cs.opacity; if (el.tagName === 'rect') d.style.width = cs.width; if (el.tagName === 'path') { d.style.d = cs.d; d.style.strokeDasharray = cs.strokeDasharray; d.style.strokeOpacity = cs.strokeOpacity } })
  return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="' + PX + '" height="' + PX + '" fill="none" stroke="black" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">' + c.innerHTML.replace(/currentColor/g, 'black') + '</svg>'
}
// every subpath as its own <path>: the rasterizer anti-aliases one multi-subpath path slightly differently from separate
// paths (round caps differ by ~1/20 unit), so both sides are split the same way before comparing pixels
function splitAll(markup) {
  const host = document.createElement('div'); host.style.cssText = 'position:fixed;left:-9999px;top:0'
  host.innerHTML = markup; document.body.appendChild(host)
  for (const p of host.querySelectorAll('path')) {
    const d = (getComputedStyle(p).d || '').replace(/^path\("|"\)$/g, '')
    const subs = d.split(/(?=M)/).filter(Boolean)
    if (subs.length < 2) continue
    for (const sub of subs) { const q = p.cloneNode(); q.setAttribute('d', sub); q.style.removeProperty('d'); p.before(q) }
    p.remove()
  }
  const out = host.innerHTML; host.remove(); return out
}
async function pixels(markup) {
  markup = splitAll(markup)
  const img = new Image(); img.src = 'data:image/svg+xml,' + encodeURIComponent(markup); await img.decode()
  const cv = new OffscreenCanvas(PX, PX), g = cv.getContext('2d'); g.drawImage(img, 0, 0)
  const d = g.getImageData(0, 0, PX, PX).data, m = new Uint8Array(PX * PX)
  for (let i = 0; i < PX * PX; i++) m[i] = d[i * 4 + 3] > 127 ? 1 : 0
  return m
}
const count = (a, b) => { let n = 0; for (let i = 0; i < a.length; i++) if (a[i] !== b[i]) n++; return n }
async function pixelChecks(def, proto) {
  const h = mk(def.svg), svg = h.firstChild
  const rest = await pixels(snapshot(svg))
  let still = null
  if (proto) { const body = proto.replace(/^[\s\S]*?<svg[^>]*>/, '').replace(/<\/svg>\s*$/, '').replace(/stroke-width="[^"]*"/g, '').replace(/currentColor/g, 'black'); still = count(rest, await pixels('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="' + PX + '" height="' + PX + '" fill="none" stroke="black" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">' + body + '</svg>')) }
  const anims = apply(svg, planTracks(def.click)); anims.forEach((a) => { a.pause(); a.currentTime = spanOf(def.click) * FRAME_MS - 0.01 })
  const end = count(rest, await pixels(snapshot(svg)))
  anims.forEach((a) => a.cancel()); h.remove()
  return { still, end }
}
export async function qaAll(ICONS, PROTOS, NODE) {
  const rows = []
  const { checkIcon } = await import('../packages/core/dist/qa.js')
  for (const [lib, list] of Object.entries(ICONS)) for (const def of list) {
    const hv = measure(def, 'hover'), ck = measure(def, 'click')
    const nr = checkIcon(def, { quick: true })
    const diff = (a, b) => Math.max(0, ...a.map((x, i) => Math.abs(x - (b[i] ?? 0))))
    let relayDiff = 0
    const nodeRelay = (await import('../packages/core/dist/qa.js')).relaySteps
    for (const hf of [2, 6, 10, 16]) relayDiff = Math.max(relayDiff, diff(relaySteps(def, hf), nodeRelay(def, hf)))
    const px = await pixelChecks(def, PROTOS[lib + ':' + def.name])
    const n = NODE.find((x) => x.lib === lib && x.name === def.name)
    rows.push({ lib, name: def.name, hover: [hv.peak, nr.hover.peak], click: [ck.peak, nr.click.peak], stepDiff: +Math.max(diff(hv.steps, nr.hover.steps), diff(ck.steps, nr.click.steps)).toFixed(3), relayDiff: +relayDiff.toFixed(3), pxStill: px.still, pxEnd: px.end, nodeOk: n?.ok, nodeStill: n?.still })
  }
  const worst = (k) => Math.max(...rows.map((r) => r[k]))
  const peakDiff = Math.max(...rows.map((r) => Math.max(Math.abs(r.hover[0] - r.hover[1]), Math.abs(r.click[0] - r.click[1]))))
  const summary = rows.length + ' icons · largest browser/Node gap: peak ' + peakDiff.toFixed(3) + ', per-frame step ' + worst('stepDiff') + ', hand-over step ' + worst('relayDiff') + ' units · still ≠ prototype pixels max ' + Math.max(...rows.map((r) => r.pxStill ?? 0)) + ' · click end ≠ still pixels max ' + worst('pxEnd')
  const td = (v, bad) => '<td class="' + (bad ? 'no' : '') + '">' + v + '</td>'
  const html = '<tr><th>icon</th><th>hover peak browser / node</th><th>click peak browser / node</th><th>step gap</th><th>hand-over gap</th><th>px still≠proto</th><th>px end≠still</th></tr>' + rows.map((r) => '<tr><td>' + r.name + '</td>' + td(r.hover.join(' / '), Math.abs(r.hover[0] - r.hover[1]) > 0.05) + td(r.click.join(' / '), Math.abs(r.click[0] - r.click[1]) > 0.05) + td(r.stepDiff, r.stepDiff > 0.05) + td(r.relayDiff, r.relayDiff > 0.05) + td(r.pxStill, r.pxStill > 0) + td(r.pxEnd, r.pxEnd > 0) + '</tr>').join('')
  return { rows, summary, html, peakDiff }
}
