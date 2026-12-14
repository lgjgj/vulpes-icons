// circle-exclamation-point: animated from Lucide "circle-exclamation-point" (ISC).
// Story — something went wrong: the dot under the exclamation mark slips and drops to the bottom of the circle,
// rolling back and forth like a marble in a bowl, while the stroke tilts to watch; finally the dot hops back into
// place.
import { svg, r3, herm } from 'vulpes-icons/kit'

// a path (d) computed every frame: t runs from 0 to 1, slow at both ends and fast in the middle, and fn(t) gives that
// frame's path
const io = (t) => t * t * (3 - 2 * t)
// every frame: fn(f) for each frame f0..f1, straight lines between frames
const frames = (f0, f1, fn) => {
  const out = []
  for (let f = f0; f <= f1; f++) out.push([f, fn(f), 'lin'])
  return out
}
// a table of per-frame Hermite values → the value at a frame (the ends outside the table)
const table = (pts) => {
  const h = herm(pts).map(([f, v]) => [f, v])
  const m = new Map(h)
  const last = h[h.length - 1]
  return (f) => (f <= h[0][0] ? h[0][1] : f >= last[0] ? last[1] : (m.get(f)))
}
// the dot drops into the bottom of the circle and rolls back and forth
const BOWL = 8.2
const ROLL = table([[12, 0, 7], [18, 44, 0], [25, -32, 0], [31, 18, 0], [36, -8, 0], [40, 0, 0]])
const HOP = table([[40, 4.2, 0], [47, -1, 0], [51, 0.2, 0], [54, 0, 0]])
const NOD = table([[42, 0, 0], [47, -7, 0], [51, 2, 0], [54, 0, 0]])
const dotAt = (f) => {
  if (f <= 6) return [0, r3(-0.8 * io(f / 6))]
  if (f <= 12) return [0, r3(-0.8 + 5 * ((f - 6) / 6) ** 2)]
  if (f <= 40) {
    const a = (ROLL(f) * Math.PI) / 180
    return [r3(BOWL * Math.sin(a)), r3(BOWL * Math.cos(a) - 4)]
  }
  return [0, r3(HOP(f))]
}
const barAt = (f) => (f < 14 ? 0 : f <= 42 ? r3(0.4 * ROLL(f - 2)) : r3(NOD(f)))

export default {
  name: 'circle-exclamation-point',
  source: { library: 'lucide', name: 'circle-exclamation-point' },
  credit: { github: 'patton174', agent: 'Claude Code' },
  svg: svg([
    { p: 'ring', o: [12, 12], el: '<circle cx="12" cy="12" r="10"/>' },
    { p: 'bar', o: [12, 12], el: '<path d="M12 8L12 12"/>' },
    { p: 'dot', o: [12, 16], el: '<path d="M12 16L12.01 16"/>' }
  ]),
  hover: [
    { p: 'dot', prop: 'y', k: [[0, 0], [7, 3], [13, -0.6], [17, 0.15], [21, 0]] },
    { p: 'bar', prop: 'rotate', k: [[0, 0], [7, -8], [13, 4], [18, -1], [22, 0]] }
  ],
  click: [
    { p: 'dot', prop: 'move', k: frames(0, 54, dotAt) },
    { p: 'bar', prop: 'rotate', k: frames(0, 54, barAt) },
    { p: 'ring', prop: 'scale', k: [[0, [1, 1]], [12, [1, 1]], [14, [1.03, 0.97]], [18, [0.99, 1.01]], [22, [1, 1]]] }
  ],
  impact: [12],
  optical: { s: 0.94, dx: 0, dy: 0 }
}
