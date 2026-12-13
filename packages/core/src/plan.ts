// Turns tracks into keyframe effects — pure data, no DOM. The browser engine hands these to Element.animate();
// the Node checker (qa.ts) evaluates the very same effects frame by frame, so what is measured is what plays.
import { absolutize } from './path.js'
import type { Ease, Key, Prop, Track } from './types.js'

export const FPS = 60
export const FRAME_MS = 1000 / FPS
/** frames over which an interrupted hover hands its position and velocity over to the click */
export const BLEND = 10
export const BEZ: Record<Exclude<Ease, 'lin'>, readonly [number, number, number, number]> = { io: [0.3, 0, 0.7, 1], out: [0.15, 0, 0.25, 1], in: [0.6, 0, 0.85, 0.4] }
export const EASES: Record<Ease, string> = { io: 'cubic-bezier(.3,0,.7,1)', out: 'cubic-bezier(.15,0,.25,1)', in: 'cubic-bezier(.6,0,.85,.4)', lin: 'linear' }

export type Css = 'rotate' | 'scale' | 'translate' | 'opacity' | 'd' | 'width' | 'stroke-dasharray' | 'stroke-opacity'
export interface Frame {
  offset: number
  value: string
  easing: string
}
/** One Element.animate() call: on part `p`, property `css`; delay and duration in frames. */
export interface Effect {
  p: string
  css: Css
  frames: Frame[]
  delay: number
  duration: number
  fill: 'backwards' | 'both'
}
/** A value pinned as inline style while the click plays (fallback hand-over for strokes and mismatched paths). */
export interface Pin {
  p: string
  css: Css
  value: string
}
/** What one part's property looked like when the hover was interrupted: value now and change per frame. */
export interface Carry {
  css: Css
  raw: string
  cur: number[]
  vel: number[]
}

export const spanOf = (tracks: Track[]): number => Math.max(0, ...tracks.map((t) => (t.delay ?? 0) + t.k[t.k.length - 1][0]))

/** A track value → [CSS property, CSS value]. rotate / scale / translate are separate properties, so they stack on one part. */
export function cssVal(prop: Prop, v: Key[1]): [Css, string] {
  switch (prop) {
    case 'rotate':
      return ['rotate', `${v}deg`]
    case 'scale':
      return ['scale', Array.isArray(v) ? `${v[0]} ${v[1]}` : String((v as number) / 100)]
    case 'x':
      return ['translate', `${v}px 0px`]
    case 'y':
      return ['translate', `0px ${v}px`]
    case 'move':
      return ['translate', `${(v as [number, number])[0]}px ${(v as [number, number])[1]}px`]
    case 'opacity':
      return ['opacity', String(v)]
    case 'width':
      return ['width', `${v}px`]
    case 'draw':
      // pathLength = 1: dash v, gap 2 draws the first v of the stroke
      return ['stroke-dasharray', `${(v as number) / 100} 2`]
    default:
      return ['d', `path("${v}")`]
  }
}
/** CSS properties a track touches (draw also hides the round cap at 0 via stroke-opacity). */
export const cssProps = (prop: Prop): Css[] => (prop === 'draw' ? ['stroke-dasharray', 'stroke-opacity'] : prop === 'x' || prop === 'y' || prop === 'move' ? ['translate'] : [prop as Css])

/**
 * Tracks → effects. `pinned`: "part|css" keys already pinned to their current look (inline style);
 * those effects drop their first keyframe so the browser starts from what is on screen.
 */
export function planTracks(tracks: Track[], pinned?: Set<string>): Effect[] {
  const out: Effect[] = []
  for (const t of tracks) {
    const end = t.k[t.k.length - 1][0]
    const delay = t.delay ?? 0
    const fill = pinned ? 'both' : 'backwards'
    const skipFirst = !!pinned && cssProps(t.prop).some((p) => pinned.has(`${t.p}|${p}`))
    let frames: Frame[] = t.k.map(([fr, v, e]) => ({ offset: fr / end, value: cssVal(t.prop, v)[1], easing: EASES[e ?? 'io'] }))
    if (skipFirst) frames = frames.slice(1)
    out.push({ p: t.p, css: cssVal(t.prop, t.k[0][1])[0], frames, delay, duration: end, fill })
    if (t.prop !== 'draw') continue
    // drawn down to 0, the round cap would still show a dot: opacity steps with it — on at once when drawing starts from 0, off only at the very end
    let op: Frame[] = t.k.map(([fr, v], i) => {
      const next = t.k[i + 1]?.[1] as number | undefined
      const n = v as number
      const easing = next === undefined ? 'linear' : n <= 0 && next > 0 ? 'steps(1, jump-start)' : n > 0 && next <= 0 ? 'steps(1, jump-end)' : 'linear'
      return { offset: fr / end, value: n > 0 ? '1' : '0', easing }
    })
    if (skipFirst) op = op.slice(1)
    out.push({ p: t.p, css: 'stroke-opacity', frames: op, delay, duration: end, fill })
  }
  return out
}

// —— hand-over: the hover is interrupted by a click ——
// Each part's value and velocity at that moment are read; the click plays from its frame 0 as written, plus an offset
// (value and velocity now minus the click's frame 0) that fades out over BLEND frames along a quintic, so position,
// velocity and acceleration all stay continuous. Strokes (draw) and paths whose numbers do not line up fall back to
// pinning the current look and animating from it.
const CARRY: Partial<Record<Prop, Css>> = { rotate: 'rotate', scale: 'scale', x: 'translate', y: 'translate', move: 'translate', opacity: 'opacity', d: 'd', width: 'width' }
const NUM = /-?\d*\.?\d+(?:e-?\d+)?/g
export const nums = (s: string): number[] => (s.match(NUM) ?? []).map(Number)
/** computed-style string → numbers (unset = the rest value) */
export function norm(css: Css, s: string | undefined): number[] {
  if (s == null || s === '' || s === 'none') return css === 'scale' ? [1, 1] : css === 'translate' ? [0, 0] : css === 'opacity' ? [1] : css === 'rotate' ? [0] : []
  const n = nums(s)
  if (css === 'translate') return [n[0] ?? 0, n[1] ?? 0]
  if (css === 'scale') return [n[0] ?? 1, n[1] ?? n[0] ?? 1]
  if (css === 'rotate' || css === 'opacity') return [n[0] ?? 0]
  return n
}
/** numbers → CSS value (paths and widths: put the numbers back into the template one by one) */
export function fillCss(css: Css, n: number[], tpl: string): string {
  if (css === 'rotate') return `${n[0]}deg`
  if (css === 'translate') return `${n[0]}px ${n[1]}px`
  if (css === 'scale') return `${n[0]} ${n[1]}`
  if (css === 'opacity') return String(n[0])
  let i = 0
  return tpl.replace(NUM, () => String(+n[i++].toFixed(4)))
}
/** cubic-bezier easing: progress x (0–1) → amount done */
export function ease(name: Ease | undefined, x: number): number {
  if (name === 'lin') return x
  return bezier(BEZ[name ?? 'io'], x)
}
export function bezier(b: readonly number[], x: number): number {
  let lo = 0
  let hi = 1
  let t = x
  for (let i = 0; i < 30; i++) {
    t = (lo + hi) / 2
    const bx = 3 * (1 - t) * (1 - t) * t * b[0] + 3 * (1 - t) * t * t * b[2] + t * t * t
    if (bx < x) lo = t
    else hi = t
  }
  return 3 * (1 - t) * (1 - t) * t * b[1] + 3 * (1 - t) * t * t * b[3] + t * t * t
}
/** peak acceleration while an offset x0 with velocity V0 fades out (used to pick the gentlest symmetric angle) */
function quinticPeak(x0: number, V0: number): number {
  let m = 0
  for (let i = 0; i <= 20; i++) {
    const s = i / 20
    m = Math.max(m, Math.abs(x0 * (-60 * s + 180 * s * s - 120 * s ** 3) + V0 * (-36 * s + 96 * s * s - 60 * s ** 3)))
  }
  return m
}
/** Click tracks planned to continue from an interrupted hover. */
export function planCarry(tracks: Track[], carry: Map<string, Carry>, sym?: Record<string, number>): { effects: Effect[]; pins: Pin[] } {
  const effects: Effect[] = []
  const pins: Pin[] = []
  for (const t0 of tracks) {
    const t: Track = t0.prop === 'd' ? { ...t0, k: t0.k.map(([f, v, e]): Key => (e ? [f, absolutize(v as string), e] : [f, absolutize(v as string)])) } : t0
    const css = CARRY[t.prop] ?? cssProps(t.prop)[0]
    const c = carry.get(`${t.p}|${css}`)
    if (!c) {
      effects.push(...planTracks([t]))
      continue
    }
    const tplOf = (v: Key[1]): string => cssVal(t.prop, v)[1]
    const vals = t.k.map(([, v]) => norm(css, tplOf(v)))
    if (!CARRY[t.prop] || vals.some((v) => v.length !== c.cur.length)) {
      const pinned = new Set<string>()
      for (const p of cssProps(t.prop)) {
        const r = carry.get(`${t.p}|${p}`)
        if (!r) continue
        pins.push({ p: t.p, css: p, value: r.raw })
        pinned.add(`${t.p}|${p}`)
      }
      effects.push(...planTracks([t], new Set(cssProps(t.prop).map((p) => `${t.p}|${p}`))))
      continue
    }
    const D = t.delay ?? 0
    const k = t.k
    // the click's own value g frames after the click
    const at = (g: number): number[] => {
      const u = g - D
      if (u <= k[0][0]) return vals[0]
      for (let i = 0; i < k.length - 1; i++) {
        if (u <= k[i + 1][0]) {
          const w = ease(k[i][2], (u - k[i][0]) / (k[i + 1][0] - k[i][0]))
          return vals[i].map((x, n) => x + (vals[i + 1][n] - x) * w)
        }
      }
      return vals[vals.length - 1]
    }
    const b0 = at(0)
    const b1 = at(1)
    // symmetric parts: 98° only counts as 8° off; of the equivalent angles pick the one with the gentlest blend
    const S = css === 'rotate' ? (sym?.[t.p] ?? 0) : 0
    const v0 = c.vel.map((v, n) => (v - (b1[n] - b0[n])) * BLEND)
    const x0 = c.cur.map((x, n) => {
      const d = x - b0[n]
      if (!S) return d
      const near = d - S * Math.round(d / S)
      return [near - S, near, near + S].reduce((a, b) => (quinticPeak(b, v0[n]) < quinticPeak(a, v0[n]) ? b : a))
    })
    const off = (g: number): number[] => {
      const s = Math.min(1, g / BLEND)
      const s3 = s * s * s
      const s4 = s3 * s
      const s5 = s4 * s
      return x0.map((x, n) => x * (1 - 10 * s3 + 15 * s4 - 6 * s5) + v0[n] * (s - 6 * s3 + 8 * s4 - 3 * s5))
    }
    // one keyframe per frame (with the offset) for the first BLEND frames, then the original keyframes
    const j = k.findIndex(([f], i) => i > 0 && D + f >= BLEND)
    const G = j < 0 ? Math.max(BLEND, D + k[k.length - 1][0]) : D + k[j][0]
    const last = j < 0 ? G : D + k[k.length - 1][0]
    const tpl = tplOf(k[0][1])
    const frames: Frame[] = []
    for (let g = 0; g < G; g++) {
      const b = at(g)
      const o = off(g)
      frames.push({ offset: g / last, value: fillCss(css, b.map((x, n) => x + o[n]), tpl), easing: 'linear' })
    }
    if (j < 0) frames.push({ offset: 1, value: fillCss(css, at(G), tpl), easing: 'linear' })
    else for (const [f, v, e] of k.slice(j)) frames.push({ offset: (D + f) / last, value: tplOf(v), easing: EASES[e ?? 'io'] })
    effects.push({ p: t.p, css, frames, delay: 0, duration: last, fill: 'both' })
  }
  return { effects, pins }
}
/** Everything the click needs when it interrupts the hover: the click itself plus hover-only parts easing back to rest over 8 frames. */
export function planRelay(hover: Track[], click: Track[], carry: Map<string, Carry>, sym?: Record<string, number>): { effects: Effect[]; pins: Pin[]; frames: number } {
  const covered = new Set(click.flatMap((t) => cssProps(t.prop).map((p) => `${t.p}|${p}`)))
  const back = hover.filter((t) => !cssProps(t.prop).every((p) => covered.has(`${t.p}|${p}`))).map((t): Track => ({ ...t, delay: 0, k: [[0, t.k[0][1]], [8, t.k[0][1]]] }))
  const a = planCarry(click, carry, sym)
  const b = planCarry(back, carry, sym)
  return { effects: [...a.effects, ...b.effects], pins: [...a.pins, ...b.pins], frames: Math.max(spanOf(click), BLEND) }
}
/** "part|css" pairs a set of effects animates (what to read when the hover is interrupted) */
export const carryKeys = (effects: Effect[]): Array<[string, Css]> => [...new Map(effects.map((e) => [`${e.p}|${e.css}`, [e.p, e.css] as [string, Css]])).values()]
/** carry from two readings one frame apart */
export function makeCarry(keys: Array<[string, Css]>, now: (p: string, css: Css) => string, before: (p: string, css: Css) => string): Map<string, Carry> {
  const out = new Map<string, Carry>()
  for (const [p, css] of keys) {
    const raw = now(p, css)
    const c = norm(css, raw)
    const b = norm(css, before(p, css))
    out.set(`${p}|${css}`, { css, raw, cur: c, vel: c.map((x, i) => (b.length === c.length ? x - b[i] : 0)) })
  }
  return out
}
