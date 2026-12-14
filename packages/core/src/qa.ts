// Quality checks for a motion icon, runnable in Node (no browser): the same measurements the design pages made in Chrome.
//  - amplitude: how far any visible point of the drawing travels (grid units; the icon is 24 units wide)
//  - hard stops / starts: a frame moving ≥ 1.2 units next to one moving less than half as much
//  - hand-over: clicking 2–16 frames into the hover must not jerk
//  - still picture: the rest drawing equals the prototype; the click ends on the rest drawing
import { FRAME_MS, carryKeys, makeCarry, planRelay, planTracks, spanOf, type Css, type Effect, type Pin } from './plan.js'
import { absolutize, parsePath } from './path.js'
import { draw, nodes, parseSvg, pt, shrink, stylesAt, unclipped, type Drawn, type SvgNode, type Styles } from './sim.js'
import { checkData } from './safe.js'
import type { IconDef, Motion, Track } from './types.js'

export { checkData, checkMarkup, GITHUB_LOGIN, AGENT_NAME } from './safe.js'

export const QUALITY = {
  hover: { minFrames: 20, minPeak: 2.5 },
  click: { minFrames: 40, minPeak: 5 },
  hard: { jump: 1.2, ratio: 0.5 },
  /** grid units a still picture may deviate from the prototype */
  tolerance: 0.05
} as const

export interface Jerk {
  /** frame (for hand-over: frames after the click) */
  f: number
  kind: 'hard stop' | 'hard start' | 'impact' | 'spin'
  /** units moved in this frame and the neighbouring one */
  v: number
  next: number
  /** hand-over only: hover frames before the click */
  after?: number
}
export interface MotionReport {
  frames: number
  /** farthest a visible point travels, and at which frame */
  peak: number
  at: number
  /** units moved per frame */
  steps: number[]
  jerks: Jerk[]
}
export interface Report {
  name: string
  ok: boolean
  hover: MotionReport
  click: MotionReport
  relay: Jerk[]
  /** largest distance between the rest drawing and the prototype (null: no prototype given) */
  still: number | null
  /** largest distance between the click's last frame and the rest drawing */
  end: number
  /** problems in the data itself */
  lint: string[]
  /** what failed, one line each */
  problems: string[]
}

// —— data checks ——
const REST: Record<string, number> = { rotate: 0, scale: 100, x: 0, y: 0, opacity: 1, draw: 100 }
const shape = (d: string): string => parsePath(d).map((s) => s.c.toUpperCase()).join('')
const sameNums = (a: string, b: string): boolean => {
  const x = absolutize(a).match(/-?\d*\.?\d+(?:e-?\d+)?/g) ?? []
  const y = absolutize(b).match(/-?\d*\.?\d+(?:e-?\d+)?/g) ?? []
  return x.length === y.length && x.every((v, i) => Math.abs(+v - +y[i]) < 1e-3)
}
export function lint(def: IconDef): string[] {
  const out: string[] = []
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(def.name)) out.push(`name "${def.name}" should be kebab-case`)
  const root = parseSvg(def.svg)
  const parts = new Map<string, SvgNode>()
  for (const n of nodes(root)) {
    const p = n.a['data-p']
    if (!p) continue
    if (parts.has(p)) out.push(`part "${p}" appears twice`)
    parts.set(p, n)
  }
  for (const [kind, tracks] of [['hover', def.hover], ['click', def.click]] as Array<[Motion, Track[]]>) {
    const span = spanOf(tracks)
    const min = QUALITY[kind].minFrames
    if (span < min) out.push(`${kind} lasts ${span} frames (needs ≥ ${min})`)
    const busy = new Map<string, string>()
    for (const t of tracks) {
      const where = `${kind} ${t.p}.${t.prop}`
      const n = parts.get(t.p)
      if (!n) {
        out.push(`${where}: no part data-p="${t.p}"`)
        continue
      }
      if (!t.k.length) {
        out.push(`${where}: no keys`)
        continue
      }
      if (t.k[0][0] !== 0) out.push(`${where}: first key must be at frame 0`)
      for (let i = 1; i < t.k.length; i++) if (t.k[i][0] <= t.k[i - 1][0]) out.push(`${where}: frames must increase (key ${i})`)
      if (t.prop === 'draw' && n.a.pathLength !== '1') out.push(`${where}: a drawn part needs pathLength="1" (part {len: true})`)
      if (t.prop === 'd' && n.tag !== 'path') out.push(`${where}: d only works on a <path> part`)
      if (t.prop === 'width' && n.tag !== 'rect') out.push(`${where}: width only works on a <rect> part`)
      if (t.prop === 'd' && n.a.d) for (const k of t.k) if (shape(String(k[1])) !== shape(n.a.d)) out.push(`${where}: path at frame ${k[0]} has different commands than the part (${shape(String(k[1]))} vs ${shape(n.a.d)})`)
      // two tracks writing the same CSS property of one part: the later one wins the whole time (also during its delay)
      const css = t.prop === 'x' || t.prop === 'y' || t.prop === 'move' ? 'translate' : t.prop
      const key = `${t.p}|${css}`
      if (busy.has(key)) out.push(`${where}: ${busy.get(key)} already animates ${css} of "${t.p}" — merge them (x + y → move)`)
      busy.set(key, `${t.p}.${t.prop}`)
      let hidden = false
      for (let e: SvgNode | null = n; e; e = e.parent) if (e.a.opacity === '0') hidden = true
      const isRest = (v: unknown): boolean => {
        if (hidden && t.prop === 'opacity') return v === 0
        if (t.prop === 'd') return typeof v === 'string' && !!n.a.d && sameNums(v, n.a.d)
        if (t.prop === 'width') return v === +n.a.width
        if (t.prop === 'move') return Array.isArray(v) && v[0] === 0 && v[1] === 0
        if (t.prop === 'scale') return Array.isArray(v) ? v[0] === 1 && v[1] === 1 : v === 100
        if (t.prop === 'draw' && n.a['stroke-opacity'] === '0') return v === 0
        return v === REST[t.prop]
      }
      const unseen = hidden && t.prop !== 'opacity'
      const first = t.k[0][1]
      const last = t.k[t.k.length - 1][1]
      const symEnd = t.prop === 'rotate' && typeof last === 'number' && last !== 0 && last % (def.sym?.[t.p] ?? 90) === 0
      if (!unseen && !isRest(first)) out.push(`${where}: frame 0 must be the rest value (got ${JSON.stringify(first)})`)
      if (!unseen && !symEnd && !def.handoff && !isRest(last)) out.push(`${where}: last frame must be the rest value (got ${JSON.stringify(last)})`)
    }
  }
  if (def.handoff) {
    const ends = new Set(def.click.map((t) => (t.delay ?? 0) + t.k[t.k.length - 1][0]))
    if (ends.size > 1) out.push(`handoff: every click track must end on the same frame (got ${[...ends].join(', ')})`)
  }
  return out
}

// —— measurements ——
const PEAK_TAGS = new Set(['path', 'circle', 'line', 'rect', 'ellipse', 'polyline'])
const STEP_TAGS = new Set(['path', 'circle'])
const seen = (d: Drawn): boolean => d.opacity * (d.filled ? 1 : d.strokeOpacity) >= 0.1
interface Sample {
  node: SvgNode
  t: number
  x: number
  y: number
}
function samples(ds: Drawn[], tags: Set<string>, n: number): Sample[] {
  const out: Sample[] = []
  for (const d of ds) {
    if (!tags.has(d.node.tag)) continue
    for (let i = 0; i <= n; i++) {
      const [x, y] = pt(d, i / n)
      out.push({ node: d.node, t: i / n, x, y })
    }
  }
  return out
}
function displacement(root: SvgNode, rest: Sample[], st: Styles): number {
  const by = new Map(draw(root, st).map((d) => [d.node, d]))
  let best = 0
  for (const r of rest) {
    const d = by.get(r.node)
    if (!d || !seen(d)) continue
    const [x, y] = pt(d, r.t)
    best = Math.max(best, Math.hypot(x - r.x, y - r.y))
  }
  return best
}
/** visible points for the per-frame step: [x, y, opacity] (shrunk below 20 % counts as invisible) */
function visPts(root: SvgNode, st: Styles): Array<[number, number, number]> {
  const out: Array<[number, number, number]> = []
  for (const d of draw(root, st)) {
    if (!STEP_TAGS.has(d.node.tag)) continue
    const op = shrink(d) < 0.2 ? 0 : d.opacity
    for (let i = 0; i <= 32; i++) {
      const [x, y] = pt(d, i / 32)
      out.push([x, y, op])
    }
  }
  return out
}
function step(prev: Array<[number, number, number]>, cur: Array<[number, number, number]>, scale: number): number {
  let mx = 0
  cur.forEach((c, i) => {
    const q = prev[i]
    if (q && c[2] > 0.1 && q[2] > 0.1) mx = Math.max(mx, Math.hypot(c[0] - q[0], c[1] - q[1]))
  })
  return +(mx * scale).toFixed(2)
}
const nSeen = (v: Array<[number, number, number]>): number => v.filter((q) => q[2] > 0.1).length
const LAST = 0.01 / FRAME_MS // a hair before the end, while the effects still apply

/** distances are measured at the optical size (what the icon was designed and judged at) */
const scaleOf = (def: IconDef): number => def.optical?.s ?? 1
function measure(def: IconDef, root: SvgNode, kind: Motion): MotionReport {
  const tracks = def[kind]
  const sc = scaleOf(def)
  const effects = planTracks(tracks)
  const end = spanOf(tracks)
  const rest = samples(draw(root, new Map()), PEAK_TAGS, 64)
  let peak = 0
  let at = 0
  for (let f = 1; f <= end; f++) {
    const h = displacement(root, rest, stylesAt(effects, f)) * sc
    if (h > peak) (peak = h), (at = f)
  }
  const steps = [0]
  const vis = []
  let prev = visPts(root, new Map())
  vis.push(nSeen(prev))
  for (let f = 1; f <= end; f++) {
    const cur = visPts(root, stylesAt(effects, f - (f === end ? LAST : 0)))
    steps.push(step(prev, cur, sc))
    vis.push(nSeen(cur))
    prev = cur
  }
  const symEnd = new Set(tracks.filter((t) => t.prop === 'rotate' && t.k[t.k.length - 1][1] !== 0 && (t.k[t.k.length - 1][1] as number) % (def.sym?.[t.p] ?? 90) === 0).map((t) => (t.delay ?? 0) + t.k[t.k.length - 1][0]))
  const impact = new Set(kind === 'click' ? (def.impact ?? []) : [])
  const spin = new Set(kind === 'click' ? (def.spin ?? []) : [])
  const label = (f: number, k: 'hard stop' | 'hard start'): Jerk['kind'] => (impact.has(f) ? 'impact' : spin.has(f) ? 'spin' : k)
  const jerks: Jerk[] = []
  const H = QUALITY.hard
  for (let f = 1; f < steps.length; f++) {
    if (symEnd.has(f) || symEnd.has(f - 1)) continue
    const a = steps[f - 1]
    const b = steps[f]
    const c = steps[f + 1] ?? 0
    const sameStop = vis[f] === (vis[f + 1] ?? vis[f]) && vis[f - 1] === vis[f]
    const sameStart = vis[f - 1] === vis[f] && (f < 2 || vis[f - 2] === vis[f - 1])
    if (b - c >= H.jump && c <= b * H.ratio && sameStop && !symEnd.has(f + 1)) jerks.push({ f, kind: label(f, 'hard stop'), v: b, next: c })
    if (b - a >= H.jump && a <= b * H.ratio && sameStart) jerks.push({ f, kind: label(f, 'hard start'), v: b, next: a })
  }
  return { frames: end, peak: +peak.toFixed(2), at, steps, jerks }
}

/** computed-style value a browser would report for a part with no running effect */
function computedRest(root: SvgNode, p: string, css: Css): string {
  const n = nodes(root).find((x) => x.a['data-p'] === p)
  if (!n) return ''
  if (css === 'd') return n.a.d ? `path("${absolutize(n.a.d)}")` : 'none'
  if (css === 'width') return n.a.width ? `${n.a.width}px` : 'auto'
  if (css === 'stroke-dasharray') return n.a['stroke-dasharray'] ?? 'none'
  if (css === 'stroke-opacity') return n.a['stroke-opacity'] ?? '1'
  if (css === 'opacity') return n.a.opacity ?? '1'
  return 'none'
}
function readAt(root: SvgNode, effects: Effect[], f: number): (p: string, css: Css) => string {
  const st = stylesAt(effects, f)
  return (p, css) => {
    const v = st.get(`${p}|${css}`)
    if (v === undefined) return computedRest(root, p, css)
    return css === 'd' ? `path("${absolutize(v.replace(/^path\("|"\)$/g, ''))}")` : v
  }
}
/** Units moved per frame when clicking `hf` frames into the hover: hover frames 1…hf, then 12 frames of the click. */
function relayRun(def: IconDef, root: SvgNode, hf: number): { steps: number[]; vis: number[] } {
  const sc = scaleOf(def)
  const light = planTracks(def.hover)
  const steps = [0]
  const vis: number[] = []
  let prev = visPts(root, new Map())
  vis.push(nSeen(prev))
  const meas = (st: Styles): void => {
    const cur = visPts(root, st)
    steps.push(step(prev, cur, sc))
    vis.push(nSeen(cur))
    prev = cur
  }
  for (let f = 1; f <= hf; f++) meas(stylesAt(light, f))
  const keys = carryKeys(light)
  const carry = makeCarry(keys, readAt(root, light, hf), readAt(root, light, Math.max(0, hf - 1)))
  const plan = planRelay(def.hover, def.click, carry, def.sym)
  const pins: Pin[] = plan.pins
  // re-baseline at the click's frame 0 (symmetric parts may have been re-expressed at an equivalent angle)
  prev = visPts(root, stylesAt(plan.effects, 0, pins))
  for (let f = 1; f <= 12; f++) meas(stylesAt(plan.effects, f, pins))
  return { steps, vis }
}
export const relaySteps = (def: IconDef, hf: number): number[] => relayRun(def, parseSvg(def.svg), hf).steps
function relay(def: IconDef, root: SvgNode): Jerk[] {
  const out: Jerk[] = []
  const H = QUALITY.hard
  for (const hf of [2, 4, 6, 8, 10, 12, 14, 16]) {
    const { steps, vis } = relayRun(def, root, hf)
    for (let f = Math.max(1, hf - 1); f < hf + 10; f++) {
      const a = steps[f - 1]
      const b = steps[f]
      const c = steps[f + 1]
      const same = vis[f - 1] === vis[f] && vis[f] === vis[f + 1]
      if (!same || c === undefined) continue
      if (b - c >= H.jump && c <= b * H.ratio) out.push({ after: hf, f: f - hf, kind: 'hard stop', v: b, next: c })
      else if (b - a >= H.jump && a <= b * H.ratio) out.push({ after: hf, f: f - hf, kind: 'hard start', v: b, next: a })
    }
  }
  return out
}

/** Ink as polylines: one list of points per drawn element. */
type Ink = Array<Array<[number, number]>>
/** distance from point (x, y) to the segment a–b */
function segDist(x: number, y: number, a: [number, number], b: [number, number]): number {
  const dx = b[0] - a[0]
  const dy = b[1] - a[1]
  const L = dx * dx + dy * dy
  const t = L ? Math.max(0, Math.min(1, ((x - a[0]) * dx + (y - a[1]) * dy) / L)) : 0
  return Math.hypot(x - a[0] - t * dx, y - a[1] - t * dy)
}
/** Largest distance from any point of one drawing to the strokes of the other (both ways). */
function hausdorff(a: Ink, b: Ink): number {
  const n = (k: Ink): number => k.reduce((s, l) => s + l.length, 0)
  if (!n(a) || !n(b)) return n(a) || n(b) ? Infinity : 0
  const near = (x: number, y: number, q: Ink): number => {
    let best = Infinity
    for (const l of q) {
      if (l.length === 1) best = Math.min(best, Math.hypot(x - l[0][0], y - l[0][1]))
      for (let i = 1; i < l.length && best > 1e-4; i++) best = Math.min(best, segDist(x, y, l[i - 1], l[i]))
      if (best <= 1e-4) break
    }
    return best
  }
  const one = (p: Ink, q: Ink): number => {
    let worst = 0
    for (const line of p) {
      worst = Math.max(worst, near(line[0][0], line[0][1], q))
      for (let i = 1; i < line.length; i++) {
        // every 1/8 unit along each piece, corners and tiny dots included
        const [x0, y0] = line[i - 1]
        const [x1, y1] = line[i]
        const k = Math.max(1, Math.ceil(Math.hypot(x1 - x0, y1 - y0) * 8))
        for (let j = 1; j <= k; j++) worst = Math.max(worst, near(x0 + ((x1 - x0) * j) / k, y0 + ((y1 - y0) * j) / k, q))
      }
    }
    return worst
  }
  return Math.max(one(a, b), one(b, a))
}
/**
 * Each drawn element's own vertices (corners and curve subdivisions), split where a subpath starts and where a clip path hides it.
 * Dots count as one point however they are drawn (a zero-length round-capped stroke, or a small filled circle).
 */
const inkOf = (ds: Drawn[]): Ink => {
  const out: Ink = []
  for (const d of ds) {
    if (!seen(d) || (!d.stroked && !d.filled) || !d.walk.pts.length) continue
    const g = (x: number, y: number): [number, number] => [d.m[0] * x + d.m[2] * y + d.m[4], d.m[1] * x + d.m[3] * y + d.m[5]]
    const all = d.walk.pts.map(([x, y]) => g(x, y))
    const xs = all.map((p) => p[0])
    const ys = all.map((p) => p[1])
    const ext = Math.max(Math.max(...xs) - Math.min(...xs), Math.max(...ys) - Math.min(...ys))
    if (d.walk.total * shrink(d) < 0.05 || (d.filled && !d.stroked && ext <= 2.5)) {
      const c: [number, number] = [(Math.max(...xs) + Math.min(...xs)) / 2, (Math.max(...ys) + Math.min(...ys)) / 2]
      if (unclipped(d, c[0], c[1])) out.push([c])
      continue
    }
    let line: Array<[number, number]> = []
    const flush = (): void => {
      if (line.length) out.push(line)
      line = []
    }
    all.forEach((p, i) => {
      if (d.walk.jump[i]) flush()
      if (!d.clips.length) return void line.push(p)
      // clipped: walk the piece in 1/8-unit steps and keep only what shows
      const q = i > 0 && !d.walk.jump[i] ? all[i - 1] : p
      const k = Math.max(1, Math.ceil(Math.hypot(p[0] - q[0], p[1] - q[1]) * 8))
      for (let j = i > 0 && !d.walk.jump[i] ? 1 : 0; j <= k; j++) {
        const x = q[0] + ((p[0] - q[0]) * j) / k
        const y = q[1] + ((p[1] - q[1]) * j) / k
        if (unclipped(d, x, y)) line.push([x, y])
        else flush()
      }
    })
    flush()
  }
  return out
}
/** Ink of a still drawing (an icon's rest state, or a prototype SVG file). */
export const inkOfSvg = (markup: string): Ink => inkOf(draw(parseSvg(markup), new Map()))

export interface CheckOptions {
  /** the prototype's SVG (a whole file or inner markup) to compare the still picture with */
  prototype?: string
  /** skip the hand-over test (it is the slowest part) */
  quick?: boolean
}
export function checkIcon(def: IconDef, o: CheckOptions = {}): Report {
  // data that is not a plain drawing is refused before anything is simulated
  const unsafe = checkData(def)
  if (unsafe.length) {
    const none: MotionReport = { frames: 0, peak: 0, at: 0, steps: [], jerks: [] }
    return { name: String(def?.name ?? '?'), ok: false, hover: none, click: none, relay: [], still: null, end: 0, lint: unsafe, problems: unsafe }
  }
  const lintIssues = lint(def)
  const root = parseSvg(def.svg)
  const hover = measure(def, root, 'hover')
  const click = measure(def, root, 'click')
  const relayIssues = o.quick ? [] : relay(def, root)
  const restInk = inkOf(draw(root, new Map()))
  const still = o.prototype ? +hausdorff(restInk, inkOfSvg(o.prototype)).toFixed(3) : null
  const endInk = inkOf(draw(root, stylesAt(planTracks(def.click), spanOf(def.click) - LAST)))
  const end = +hausdorff(restInk, endInk).toFixed(3)
  const problems: string[] = [...lintIssues]
  const fmt = (j: Jerk): string => `frame ${j.f}${j.after !== undefined ? ` after a ${j.after}-frame hover` : ''}: ${j.kind} (${j.v} → ${j.next} units/frame)`
  for (const [kind, r] of [['hover', hover], ['click', click]] as Array<[Motion, MotionReport]>) {
    if (r.peak < QUALITY[kind].minPeak) problems.push(`${kind}: moves at most ${r.peak} units (needs ≥ ${QUALITY[kind].minPeak})`)
    for (const j of r.jerks) if (j.kind === 'hard stop' || j.kind === 'hard start') problems.push(`${kind}: ${fmt(j)}`)
  }
  for (const j of relayIssues) problems.push(`hand-over: ${fmt(j)}`)
  if (still !== null && still > QUALITY.tolerance && !def.source?.modified) problems.push(`still picture differs from the prototype by up to ${still} units`)
  if (end > QUALITY.tolerance) problems.push(`click ends ${end} units away from the still picture`)
  return { name: def.name, ok: problems.length === 0, hover, click, relay: relayIssues, still, end, lint: lintIssues, problems }
}

/** Plain-text summary, one block per icon. */
export function formatReport(r: Report): string {
  const lines = [`${r.ok ? 'PASS' : 'FAIL'} ${r.name}`]
  lines.push(`  hover ${r.hover.frames} frames, peak ${r.hover.peak} at frame ${r.hover.at}` + `   click ${r.click.frames} frames, peak ${r.click.peak} at frame ${r.click.at}`)
  lines.push(`  still vs prototype: ${r.still === null ? 'not compared' : r.still}   click end vs still: ${r.end}`)
  const ok = [...r.hover.jerks, ...r.click.jerks].filter((j) => j.kind === 'impact' || j.kind === 'spin')
  if (ok.length) lines.push(`  allowed: ${ok.map((j) => `${j.kind} at frame ${j.f}`).join(', ')}`)
  for (const p of r.problems) lines.push(`  ✗ ${p}`)
  return lines.join('\n')
}
