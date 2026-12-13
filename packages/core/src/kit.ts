// Authoring helpers for writing icon definitions (import from "vulpes-icons/kit").
import type { Key, Prop, Track } from './types.js'

/**
 * A part of the drawing:
 * - a group: { p, o: [x, y] rotation / scale origin (default 12,12), el: inner SVG, kids: [sub-parts], hidden: invisible at rest }
 * - a path: { p, path, len: will be drawn stroke by stroke (pathLength=1), rest0: not drawn at rest (only appears during motion) }
 */
export interface Part {
  p: string
  o?: [number, number]
  el?: string
  kids?: Part[]
  hidden?: boolean
  path?: string
  len?: boolean
  rest0?: boolean
}
export const part = (p: Part): string => {
  if (p.path) {
    const extra = (p.len ? ' pathLength="1"' : '') + (p.rest0 ? ' stroke-dasharray="0 2" stroke-opacity="0"' : '')
    return `<path data-p="${p.p}" d="${p.path}"${extra}/>`
  }
  const o = p.o ?? [12, 12]
  return `<g data-p="${p.p}" style="transform-box:view-box;transform-origin:${o[0]}px ${o[1]}px"${p.hidden ? ' opacity="0"' : ''}>${p.el ?? ''}${(p.kids ?? []).map(part).join('')}</g>`
}
/** parts → the icon's inner SVG */
export const svg = (parts: Part[]): string => parts.map(part).join('')
/** the same keys on several parts, each starting `gap` frames after the previous one */
export const stagger = (ps: string[], prop: Prop, k: Key[], gap: number, from = 0): Track[] => ps.map((p, i) => ({ p, prop, k, delay: from + i * gap }))
/** a horizontal line written as M…L, so it can morph into a slanted one */
export const H = (x0: number, y: number, x1: number): string => `M${x0} ${y}L${x1} ${y}`
export const r3 = (v: number): number => Math.round(v * 1000) / 1000
/**
 * Keys sampled every frame from a few [frame, value, velocity per frame] points (cubic Hermite): position and velocity
 * match at every point, so the motion never "stops and goes". Points with velocity 0 are the turning points.
 */
export function herm(pts: Array<[number, number, number]>): Key[] {
  const out: Key[] = []
  for (let i = 0; i < pts.length - 1; i++) {
    const [f0, p0, v0] = pts[i]
    const [f1, p1, v1] = pts[i + 1]
    const h = f1 - f0
    for (let f = f0; f < f1; f++) {
      const t = (f - f0) / h
      const t2 = t * t
      const t3 = t2 * t
      out.push([f, r3((2 * t3 - 3 * t2 + 1) * p0 + (t3 - 2 * t2 + t) * h * v0 + (-2 * t3 + 3 * t2) * p1 + (t3 - t2) * h * v1), 'lin'])
    }
  }
  const last = pts[pts.length - 1]
  out.push([last[0], last[1], 'lin'])
  return out
}
/** herm for two components at once (scale [sx, sy], move [x, y]) */
export function herm2(pts: Array<[number, [number, number], [number, number]]>): Key[] {
  const a = herm(pts.map(([f, v, d]) => [f, v[0], d[0]]))
  const b = herm(pts.map(([f, v, d]) => [f, v[1], d[1]]))
  return a.map(([f, x], i) => [f, [x as number, b[i][1] as number], 'lin'])
}
/** a turn around the vertical axis (a card flipping over), as horizontal scale cos θ; points are [frame, degrees, degrees per frame] */
export const turn = (pts: Array<[number, number, number]>): Key[] => herm(pts).map(([f, th]) => [f, [r3(Math.cos(((th as number) * Math.PI) / 180)), 1], 'lin'])
