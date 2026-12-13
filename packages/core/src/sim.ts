// Evaluates planned effects without a browser, following Web Animations rules (delay, fill, per-keyframe easing,
// later effects win), and samples the drawing the way SVGGeometryElement.getPointAtLength does.
import { FRAME_MS, bezier, nums, type Css, type Effect, type Pin } from './plan.js'
import { pointAt, shapeToPath, walkPath, type Walk } from './path.js'

export interface SvgNode {
  tag: string
  a: Record<string, string>
  kids: SvgNode[]
  parent: SvgNode | null
  /** transform origin (style transform-origin, user units) */
  o: [number, number]
  inClip: boolean
}
const TAG = /<(\/?)([\w:-]+)((?:\s+[\w:-]+\s*=\s*"[^"]*")*)\s*(\/?)>/g
/** Tiny parser for icon markup (elements and double-quoted attributes only). */
export function parseSvg(markup: string): SvgNode {
  const root: SvgNode = { tag: 'svg', a: { fill: 'none', stroke: 'currentColor' }, kids: [], parent: null, o: [0, 0], inClip: false }
  let cur = root
  for (const m of markup.matchAll(TAG)) {
    const [, close, tag, attrs, self] = m
    if (close) {
      if (cur.parent) cur = cur.parent
      continue
    }
    const a: Record<string, string> = {}
    for (const am of attrs.matchAll(/([\w:-]+)\s*=\s*"([^"]*)"/g)) a[am[1]] = am[2]
    if (tag === 'svg') {
      // a full prototype file: keep its presentation attributes on the root
      for (const k of ['fill', 'stroke', 'stroke-width']) if (a[k] !== undefined) root.a[k] = a[k]
      if (!self) continue
      continue
    }
    const om = /transform-origin\s*:\s*(-?[\d.]+)(?:px)?\s+(-?[\d.]+)(?:px)?/.exec(a.style ?? '')
    const n: SvgNode = { tag, a, kids: [], parent: cur, o: om ? [+om[1], +om[2]] : [0, 0], inClip: cur.inClip || tag === 'clipPath' || tag === 'defs' || tag === 'mask' }
    cur.kids.push(n)
    if (!self) cur = n
  }
  return root
}
export function nodes(root: SvgNode): SvgNode[] {
  const out: SvgNode[] = []
  const walk = (n: SvgNode): void => {
    for (const k of n.kids) {
      out.push(k)
      walk(k)
    }
  }
  walk(root)
  return out
}

/** Inline styles and running effects at one moment: "part|css" → value */
export type Styles = Map<string, string>
const EASE_CACHE = new Map<string, (x: number) => number>()
function easing(s: string): (x: number) => number {
  let f = EASE_CACHE.get(s)
  if (f) return f
  const m = /cubic-bezier\(([^)]+)\)/.exec(s)
  if (m) {
    const b = m[1].split(',').map(Number)
    f = (x) => bezier(b, x)
  } else if (s.startsWith('steps(1, jump-start)')) f = () => 1
  else if (s.startsWith('steps(1, jump-end)')) f = (x) => (x >= 1 ? 1 : 0)
  else f = (x) => x
  EASE_CACHE.set(s, f)
  return f
}
function lerp(css: Css, from: string, to: string, w: number): string {
  if (w <= 0) return from
  if (w >= 1 && css !== 'stroke-opacity') return to
  const fix = (s: string): string => (css === 'scale' && nums(s).length === 1 ? `${s} ${s}` : s)
  const a = fix(from)
  const b = nums(fix(to))
  let i = 0
  return a.replace(/-?\d*\.?\d+(?:e-?\d+)?/g, (x) => String(+x + ((b[i++] ?? +x) - +x) * w))
}
const REST: Partial<Record<Css, string>> = { rotate: '0deg', scale: '1 1', translate: '0px 0px', opacity: '1' }
/** value of one effect at time t (frames), or undefined when it has no effect then */
function valueAt(e: Effect, t: number, base: string | undefined): string | undefined {
  const local = t - e.delay
  let p: number
  if (local < 0) p = 0 // fill is backwards or both: the first keyframe holds during the delay
  else if (local >= e.duration) {
    if (e.fill !== 'both') return undefined
    p = 1
  } else p = local / e.duration
  const fr = e.frames[0].offset > 0 ? [{ offset: 0, value: base ?? REST[e.css] ?? '', easing: 'linear' }, ...e.frames] : e.frames
  let i = 0
  while (i < fr.length - 1 && fr[i + 1].offset <= p) i++
  if (i >= fr.length - 1) return fr[fr.length - 1].value
  const a = fr[i]
  const b = fr[i + 1]
  return lerp(e.css, a.value, b.value, easing(a.easing)((p - a.offset) / (b.offset - a.offset)))
}
/** All effects at time t (frames): later effects override earlier ones on the same part and property. */
export function stylesAt(effects: Effect[], t: number, pins: Pin[] = []): Styles {
  const out: Styles = new Map(pins.map((x) => [`${x.p}|${x.css}`, x.value]))
  const base = new Map(out)
  for (const e of effects) {
    const v = valueAt(e, t, base.get(`${e.p}|${e.css}`))
    if (v !== undefined) out.set(`${e.p}|${e.css}`, v)
  }
  return out
}
export const msToFrames = (ms: number): number => ms / FRAME_MS

type M = [number, number, number, number, number, number]
const mul = (m: M, n: M): M => [m[0] * n[0] + m[2] * n[1], m[1] * n[0] + m[3] * n[1], m[0] * n[2] + m[2] * n[3], m[1] * n[2] + m[3] * n[3], m[0] * n[4] + m[2] * n[5] + m[4], m[1] * n[4] + m[3] * n[5] + m[5]]
const ID: M = [1, 0, 0, 1, 0, 0]
/** One drawable element in its current state. */
export interface Drawn {
  node: SvgNode
  walk: Walk
  m: M
  /** product of `opacity` from the element up to the root */
  opacity: number
  strokeOpacity: number
  filled: boolean
  stroked: boolean
  /** clip regions in icon coordinates: visible where, for every clip, the point is inside one of its polygons */
  clips: Array<Array<Array<[number, number]>>>
}
const WALKS = new Map<string, Walk>()
const walkOf = (d: string): Walk => {
  let w = WALKS.get(d)
  if (!w) {
    w = walkPath(d)
    WALKS.set(d, w)
  }
  return w
}
const DRAWABLE = new Set(['path', 'circle', 'ellipse', 'line', 'rect', 'polyline', 'polygon'])
/** The drawing at one moment. */
export function draw(root: SvgNode, st: Styles): Drawn[] {
  const out: Drawn[] = []
  const get = (n: SvgNode, css: Css): string | undefined => (n.a['data-p'] ? st.get(`${n.a['data-p']}|${css}`) : undefined)
  const inherit = (n: SvgNode | null, k: string): string | undefined => {
    for (let e = n; e; e = e.parent) if (e.a[k] !== undefined) return e.a[k]
    return undefined
  }
  const byId = new Map(nodes(root).filter((n) => n.a.id).map((n) => [n.a.id, n]))
  const apply = (m: M, [x, y]: [number, number]): [number, number] => [m[0] * x + m[2] * y + m[4], m[1] * x + m[3] * y + m[5]]
  const visit = (n: SvgNode, m: M, op: number, clips: Drawn['clips']): void => {
    let mm = m
    const p = n.a['data-p']
    if (p) {
      const tr = norm2(get(n, 'translate'), 0)
      const sc = norm2(get(n, 'scale'), 1)
      const r = (nums(get(n, 'rotate') ?? '0')[0] ?? 0) * (Math.PI / 180)
      const [ox, oy] = n.o
      const c = Math.cos(r)
      const s = Math.sin(r)
      // origin · translate · rotate · scale · transform attribute · origin⁻¹ (CSS Transforms 2 order)
      const local: M = mul(mul(mul(mul([1, 0, 0, 1, ox + tr[0], oy + tr[1]], [c, s, -s, c, 0, 0]), [sc[0], 0, 0, sc[1], 0, 0]), attrMatrix(n.a.transform)), [1, 0, 0, 1, -ox, -oy])
      mm = mul(m, local)
    } else if (n.a.transform) mm = mul(m, attrMatrix(n.a.transform))
    const o = get(n, 'opacity') ?? n.a.opacity
    const op2 = op * (o === undefined ? 1 : +o)
    let cl = clips
    const ref = /url\(#([^)]+)\)/.exec(n.a['clip-path'] ?? '')
    const cp = ref ? byId.get(ref[1]) : undefined
    if (cp) {
      // userSpaceOnUse: the clip shape lives in the referencing element's coordinates
      const polys = cp.kids.map((k) => shapeToPath(k.tag, k.a)).filter((d): d is string => !!d).map((d) => walkOf(d).pts.map((q) => apply(mm, q)))
      cl = [...clips, polys]
    }
    if (!n.inClip && DRAWABLE.has(n.tag)) {
      let d: string | null
      if (n.tag === 'path') {
        const dv = get(n, 'd')
        d = dv ? dv.replace(/^path\("|"\)$/g, '') : (n.a.d ?? null)
      } else if (n.tag === 'rect') {
        const w = get(n, 'width')
        d = shapeToPath('rect', w ? { ...n.a, width: String(nums(w)[0]) } : n.a)
      } else d = shapeToPath(n.tag, n.a)
      if (d) {
        const so = get(n, 'stroke-opacity') ?? inherit(n, 'stroke-opacity')
        const fill = inherit(n, 'fill') ?? 'black'
        const stroke = inherit(n, 'stroke') ?? 'none'
        out.push({ node: n, walk: walkOf(d), m: mm, opacity: op2, strokeOpacity: so === undefined ? 1 : +so, filled: fill !== 'none', stroked: stroke !== 'none', clips: cl })
      }
    }
    for (const k of n.kids) visit(k, mm, op2, cl)
  }
  for (const k of root.kids) visit(k, ID, 1, [])
  return out
}
/** The SVG transform attribute (matrix, translate, scale, rotate with an optional centre) as a matrix. */
export function attrMatrix(t: string | undefined): M {
  let m: M = ID
  if (!t) return m
  for (const [, fn, args] of t.matchAll(/(matrix|translate|scale|rotate)\s*\(([^)]*)\)/g)) {
    const v = nums(args)
    if (fn === 'matrix') m = mul(m, v.slice(0, 6) as M)
    else if (fn === 'translate') m = mul(m, [1, 0, 0, 1, v[0] ?? 0, v[1] ?? 0])
    else if (fn === 'scale') m = mul(m, [v[0] ?? 1, 0, 0, v[1] ?? v[0] ?? 1, 0, 0])
    else {
      const r = ((v[0] ?? 0) * Math.PI) / 180
      const [cx, cy] = [v[1] ?? 0, v[2] ?? 0]
      m = mul(mul(mul(m, [1, 0, 0, 1, cx, cy]), [Math.cos(r), Math.sin(r), -Math.sin(r), Math.cos(r), 0, 0]), [1, 0, 0, 1, -cx, -cy])
    }
  }
  return m
}
function norm2(s: string | undefined, dflt: number): [number, number] {
  if (!s) return [dflt, dflt]
  const n = nums(s)
  return [n[0] ?? dflt, n[1] ?? n[0] ?? dflt]
}
/** point at a fraction of the element's length, in icon coordinates */
export function pt(d: Drawn, frac: number): [number, number] {
  const [x, y] = pointAt(d.walk, frac)
  return [d.m[0] * x + d.m[2] * y + d.m[4], d.m[1] * x + d.m[3] * y + d.m[5]]
}
/** inside a polygon (even-odd ray casting) */
function inside(x: number, y: number, poly: Array<[number, number]>): boolean {
  let c = false
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [xi, yi] = poly[i]
    const [xj, yj] = poly[j]
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) c = !c
  }
  return c
}
/** is this point (icon coordinates) left visible by the element's clip paths */
export const unclipped = (d: Drawn, x: number, y: number): boolean => d.clips.every((polys) => polys.some((p) => inside(x, y, p)))
/** how much the element's transform shrinks it (√|det|) */
export const shrink = (d: Drawn): number => Math.sqrt(Math.abs(d.m[0] * d.m[3] - d.m[1] * d.m[2]))
