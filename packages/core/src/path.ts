// Path data without the DOM: parse, make absolute (keeping each command's type, the way browsers serialize a computed `d`),
// convert basic shapes to paths, and walk a path by length (what getTotalLength / getPointAtLength do).

export interface Seg {
  c: string
  v: number[]
}
const ARGS: Record<string, number> = { m: 2, l: 2, h: 1, v: 1, c: 6, s: 4, q: 4, t: 2, a: 7, z: 0 }

/** Parses path data; handles implicit repeated commands and compact arc flags ("a2 2 0 012 2"). */
export function parsePath(d: string): Seg[] {
  const out: Seg[] = []
  let i = 0
  const n = d.length
  const skip = (): void => {
    while (i < n && /[\s,]/.test(d[i])) i++
  }
  const num = (): number => {
    skip()
    const m = /^[+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?/.exec(d.slice(i))
    if (!m) throw new Error(`bad path data near "${d.slice(i, i + 12)}"`)
    i += m[0].length
    return Number(m[0])
  }
  const flag = (): number => {
    skip()
    const ch = d[i++]
    if (ch !== '0' && ch !== '1') throw new Error(`bad arc flag near "${d.slice(i - 1, i + 11)}"`)
    return Number(ch)
  }
  let cmd = ''
  while (true) {
    skip()
    if (i >= n) break
    if (/[a-zA-Z]/.test(d[i])) cmd = d[i++]
    else if (!cmd) throw new Error('path data must start with a command')
    const lc = cmd.toLowerCase()
    if (!(lc in ARGS)) throw new Error(`unknown path command "${cmd}"`)
    if (lc === 'z') {
      out.push({ c: cmd, v: [] })
      continue
    }
    const v: number[] = []
    for (let a = 0; a < ARGS[lc]; a++) v.push(lc === 'a' && (a === 3 || a === 4) ? flag() : num())
    out.push({ c: cmd, v })
    // extra coordinate pairs after a moveto are linetos
    if (cmd === 'm') cmd = 'l'
    else if (cmd === 'M') cmd = 'L'
  }
  return out
}

/** Same commands, absolute coordinates (h14 → H 19), like a browser's computed `d`. */
export function absSegs(segs: Seg[]): Seg[] {
  let x = 0
  let y = 0
  let sx = 0
  let sy = 0
  return segs.map(({ c, v }) => {
    const rel = c !== c.toUpperCase()
    const C = c.toUpperCase()
    const w = v.slice()
    if (rel) {
      if (C === 'H') w[0] += x
      else if (C === 'V') w[0] += y
      else if (C === 'A') {
        w[5] += x
        w[6] += y
      } else for (let k = 0; k < w.length; k += 2) (w[k] += x), (w[k + 1] += y)
    }
    if (C === 'Z') (x = sx), (y = sy)
    else if (C === 'H') x = w[0]
    else if (C === 'V') y = w[0]
    else {
      x = w[w.length - 2]
      y = w[w.length - 1]
      if (C === 'M') (sx = x), (sy = y)
    }
    return { c: C, v: w }
  })
}
const fmt = (v: number): string => String(+v.toFixed(4))
export const serialize = (segs: Seg[]): string => segs.map(({ c, v }) => c + v.map(fmt).join(' ')).join('')
const ABS = new Map<string, string>()
export function absolutize(d: string): string {
  let r = ABS.get(d)
  if (r === undefined) {
    r = serialize(absSegs(parsePath(d)))
    ABS.set(d, r)
  }
  return r
}

const attr = (a: Record<string, string>, k: string, dflt = 0): number => (a[k] === undefined ? dflt : parseFloat(a[k]))
/** Basic shape → path data, starting where browsers start measuring (circle: rightmost point, clockwise). */
export function shapeToPath(tag: string, a: Record<string, string>): string | null {
  switch (tag) {
    case 'path':
      return a.d ?? null
    case 'circle':
    case 'ellipse': {
      const cx = attr(a, 'cx')
      const cy = attr(a, 'cy')
      const rx = tag === 'circle' ? attr(a, 'r') : attr(a, 'rx')
      const ry = tag === 'circle' ? rx : attr(a, 'ry')
      return `M${cx + rx} ${cy}A${rx} ${ry} 0 0 1 ${cx - rx} ${cy}A${rx} ${ry} 0 0 1 ${cx + rx} ${cy}Z`
    }
    case 'line':
      return `M${attr(a, 'x1')} ${attr(a, 'y1')}L${attr(a, 'x2')} ${attr(a, 'y2')}`
    case 'polyline':
    case 'polygon': {
      const p = (a.points ?? '').trim().split(/[\s,]+/).map(Number)
      if (p.length < 2) return null
      let s = `M${p[0]} ${p[1]}`
      for (let k = 2; k + 1 < p.length; k += 2) s += `L${p[k]} ${p[k + 1]}`
      return tag === 'polygon' ? s + 'Z' : s
    }
    case 'rect': {
      const x = attr(a, 'x')
      const y = attr(a, 'y')
      const w = attr(a, 'width')
      const h = attr(a, 'height')
      let rx = a.rx !== undefined ? attr(a, 'rx') : a.ry !== undefined ? attr(a, 'ry') : 0
      let ry = a.ry !== undefined ? attr(a, 'ry') : rx
      rx = Math.min(rx, w / 2)
      ry = Math.min(ry, h / 2)
      if (!rx || !ry) return `M${x} ${y}H${x + w}V${y + h}H${x}Z`
      return (
        `M${x + rx} ${y}H${x + w - rx}A${rx} ${ry} 0 0 1 ${x + w} ${y + ry}V${y + h - ry}A${rx} ${ry} 0 0 1 ${x + w - rx} ${y + h}` +
        `H${x + rx}A${rx} ${ry} 0 0 1 ${x} ${y + h - ry}V${y + ry}A${rx} ${ry} 0 0 1 ${x + rx} ${y}Z`
      )
    }
  }
  return null
}

type Pt = [number, number]
/** A path flattened into short straight pieces, walkable by length. */
export interface Walk {
  pts: Pt[]
  /** cumulative length at each point; pieces that start a new subpath have zero length */
  acc: number[]
  /** the piece ending at point i is a move (no ink) */
  jump: boolean[]
  total: number
}
const STEPS = 24
function arcPoints(x1: number, y1: number, rx: number, ry: number, phi: number, fa: number, fs: number, x2: number, y2: number): Pt[] {
  if (!rx || !ry) return [[x2, y2]]
  rx = Math.abs(rx)
  ry = Math.abs(ry)
  const c = Math.cos((phi * Math.PI) / 180)
  const s = Math.sin((phi * Math.PI) / 180)
  const dx = (x1 - x2) / 2
  const dy = (y1 - y2) / 2
  const x1p = c * dx + s * dy
  const y1p = -s * dx + c * dy
  const lam = (x1p * x1p) / (rx * rx) + (y1p * y1p) / (ry * ry)
  if (lam > 1) (rx *= Math.sqrt(lam)), (ry *= Math.sqrt(lam))
  const num = rx * rx * ry * ry - rx * rx * y1p * y1p - ry * ry * x1p * x1p
  const den = rx * rx * y1p * y1p + ry * ry * x1p * x1p
  const co = (fa === fs ? -1 : 1) * Math.sqrt(Math.max(0, num / den))
  const cxp = (co * rx * y1p) / ry
  const cyp = (-co * ry * x1p) / rx
  const cx = c * cxp - s * cyp + (x1 + x2) / 2
  const cy = s * cxp + c * cyp + (y1 + y2) / 2
  const ang = (ux: number, uy: number, vx: number, vy: number): number => Math.atan2(ux * vy - uy * vx, ux * vx + uy * vy)
  const t1 = ang(1, 0, (x1p - cxp) / rx, (y1p - cyp) / ry)
  let dt = ang((x1p - cxp) / rx, (y1p - cyp) / ry, (-x1p - cxp) / rx, (-y1p - cyp) / ry)
  if (!fs && dt > 0) dt -= 2 * Math.PI
  if (fs && dt < 0) dt += 2 * Math.PI
  const k = Math.max(4, Math.ceil((Math.abs(dt) / (Math.PI / 2)) * STEPS))
  const out: Pt[] = []
  for (let j = 1; j <= k; j++) {
    const t = t1 + (dt * j) / k
    out.push([c * rx * Math.cos(t) - s * ry * Math.sin(t) + cx, s * rx * Math.cos(t) + c * ry * Math.sin(t) + cy])
  }
  out[out.length - 1] = [x2, y2]
  return out
}
export function walkPath(d: string): Walk {
  const segs = absSegs(parsePath(d))
  const pts: Pt[] = []
  const jump: boolean[] = []
  let x = 0
  let y = 0
  let sx = 0
  let sy = 0
  let pc: Pt | null = null // last control point (for S / T)
  let pq: Pt | null = null
  const add = (p: Pt, isJump = false): void => {
    pts.push(p)
    jump.push(isJump)
  }
  for (const { c, v } of segs) {
    let nc: Pt | null = null
    let nq: Pt | null = null
    if (c === 'M') {
      add([v[0], v[1]], pts.length > 0)
      ;[x, y] = [v[0], v[1]]
      ;[sx, sy] = [x, y]
    } else if (c === 'L' || c === 'H' || c === 'V' || c === 'Z') {
      const nx = c === 'L' ? v[0] : c === 'H' ? v[0] : c === 'Z' ? sx : x
      const ny = c === 'L' ? v[1] : c === 'V' ? v[0] : c === 'Z' ? sy : y
      if (!pts.length) add([x, y])
      add([nx, ny])
      ;[x, y] = [nx, ny]
    } else if (c === 'C' || c === 'S') {
      const c1: Pt = c === 'C' ? [v[0], v[1]] : pc ? [2 * x - pc[0], 2 * y - pc[1]] : [x, y]
      const c2: Pt = c === 'C' ? [v[2], v[3]] : [v[0], v[1]]
      const e: Pt = c === 'C' ? [v[4], v[5]] : [v[2], v[3]]
      if (!pts.length) add([x, y])
      for (let j = 1; j <= STEPS; j++) {
        const t = j / STEPS
        const u = 1 - t
        add([u * u * u * x + 3 * u * u * t * c1[0] + 3 * u * t * t * c2[0] + t * t * t * e[0], u * u * u * y + 3 * u * u * t * c1[1] + 3 * u * t * t * c2[1] + t * t * t * e[1]])
      }
      nc = c2
      ;[x, y] = e
    } else if (c === 'Q' || c === 'T') {
      const q: Pt = c === 'Q' ? [v[0], v[1]] : pq ? [2 * x - pq[0], 2 * y - pq[1]] : [x, y]
      const e: Pt = c === 'Q' ? [v[2], v[3]] : [v[0], v[1]]
      if (!pts.length) add([x, y])
      for (let j = 1; j <= STEPS; j++) {
        const t = j / STEPS
        const u = 1 - t
        add([u * u * x + 2 * u * t * q[0] + t * t * e[0], u * u * y + 2 * u * t * q[1] + t * t * e[1]])
      }
      nq = q
      ;[x, y] = e
    } else if (c === 'A') {
      if (!pts.length) add([x, y])
      for (const p of arcPoints(x, y, v[0], v[1], v[2], v[3], v[4], v[5], v[6])) add(p)
      ;[x, y] = [v[5], v[6]]
    }
    pc = nc
    pq = nq
  }
  const acc: number[] = []
  let total = 0
  pts.forEach((p, k) => {
    if (k > 0 && !jump[k]) total += Math.hypot(p[0] - pts[k - 1][0], p[1] - pts[k - 1][1])
    acc.push(total)
  })
  return { pts, acc, jump, total }
}
/** Point at a fraction (0–1) of the total length. */
export function pointAt(w: Walk, frac: number): Pt {
  if (!w.pts.length) return [0, 0]
  const L = Math.max(0, Math.min(1, frac)) * w.total
  let lo = 0
  let hi = w.acc.length - 1
  while (lo < hi) {
    const mid = (lo + hi) >> 1
    if (w.acc[mid] < L) lo = mid + 1
    else hi = mid
  }
  if (lo === 0) return w.pts[0]
  const a = w.acc[lo - 1]
  const b = w.acc[lo]
  if (w.jump[lo] || b === a) return w.pts[lo - 1]
  const t = (L - a) / (b - a)
  const p = w.pts[lo - 1]
  const q = w.pts[lo]
  return [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t]
}
