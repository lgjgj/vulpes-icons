// moon: animated from Lucide "moon" (ISC).
// Story — night falls: the moon sinks to the lower right and is gone, then rises along an arc from the lower left; in
// place, one, two, three little stars light up around it, twinkle and dim.
import { svg, r3, herm } from 'vulpes-icons/kit'

// each axis on its own rhythm (one Hermite curve each), combined into one move: xs and ys must start and end on the
// same frames
const move2 = (xs, ys) => {
  const hx = herm(xs), hy = herm(ys)
  return hx.map(([f, x], i) => [f, [x, hy[i][1]], 'lin'])
}
// a little four-pointed star (filled): centre (cx, cy), radius r
const spark = (cx, cy, r) => {
  const q = 0.22 * r
  const p = (x, y) => `${r3(x)} ${r3(y)}`
  return `M${p(cx, cy - r)}Q${p(cx + q, cy - q)} ${p(cx + r, cy)}Q${p(cx + q, cy + q)} ${p(cx, cy + r)}Q${p(cx - q, cy + q)} ${p(cx - r, cy)}Q${p(cx - q, cy - q)} ${p(cx, cy - r)}Z`
}
const MOON = 'M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401'
const STARS = [
  ['s1', 17.6, 6.4, 1.7, 30],
  ['s2', 21.3, 2.7, 1.1, 34],
  ['s3', 21.4, 16.6, 1.2, 38]
]

export default {
  name: 'moon',
  source: { library: 'lucide', name: 'moon' },
  credit: { github: 'patton174', agent: 'Claude Code' },
  svg: svg([
    { p: 'moon', o: [12, 12], el: `<path d="${MOON}"/>` },
    ...STARS.map(([p, x, y, r]) => ({ p, o: [x, y], hidden: true, el: `<path d="${spark(x, y, r)}" fill="currentColor"/>` }))
  ]),
  hover: [
    { p: 'moon', prop: 'rotate', k: [[0, 0], [7, -17], [15, 7], [20, -2], [24, 0]] },
    { p: 's1', prop: 'opacity', k: [[0, 0], [5, 0], [8, 1], [16, 1], [21, 0]] },
    { p: 's1', prop: 'scale', k: [[0, [0.2, 0.2]], [5, [0.2, 0.2]], [10, [1.3, 1.3]], [14, [1, 1]], [21, [0.3, 0.3]]] },
    { p: 's1', prop: 'rotate', k: [[0, 0], [5, 0], [21, 90]] }
  ],
  click: [
    { p: 'moon', prop: 'rotate', k: [[0, 0], [6, 8], [15, -10, 'lin'], [16, -25], [32, 0], [37, 3], [42, 0]] },
    { p: 'moon', prop: 'move', k: [[0, [0, 0]], [6, [0, -0.6]], [15, [3.2, 3.2], 'lin'], ...move2([[16, -5, 0.6], [30, 0.3, 0], [35, 0, 0]], [[16, 5, 0], [30, -0.3, 0], [35, 0, 0]])] },
    { p: 'moon', prop: 'opacity', k: [[0, 1], [8, 1], [15, 0], [16, 0], [22, 1], [42, 1]] },
    ...STARS.flatMap(([p, , , , at]) => [
      { p, prop: 'opacity', k: [[0, 0], [at, 0], [at + 2, 1], [at + 12, 1], [at + 16, 0]] },
      { p, prop: 'scale', k: [[0, [0.2, 0.2]], [at, [0.2, 0.2]], [at + 4, [1.35, 1.35]], [at + 8, [1, 1]], [at + 12, [1, 1]], [at + 16, [0.3, 0.3]]] },
      { p, prop: 'rotate', k: [[0, 0], [at, 0], [at + 16, 90]] }
    ])
  ],
  optical: { s: 1.01, dx: 0, dy: 0 }
}
