// monitor: animated from Lucide "monitor" (ISC).
// Story — follow the system: in the screen the sun rises from the lower left, crosses and sets at the lower right,
// then a crescent moon rises, pauses and sets too — day and night taking turns.
import { svg, herm } from 'vulpes-icons/kit'

// each axis on its own rhythm (one Hermite curve each), combined into one move: xs and ys must start and end on the
// same frames
const move2 = (xs, ys) => {
  const hx = herm(xs), hy = herm(ys)
  return hx.map(([f, x], i) => [f, [x, hy[i][1]], 'lin'])
}
// the little crescent: the circle at (12, 10) r2.6 minus the circle at (13.4, 8.8) r2.1, between their two
// intersections
const CRESCENT = 'M11.829 7.406A2.6 2.6 0 1 0 14.539 10.564A2.1 2.1 0 0 1 11.829 7.406Z'

export default {
  name: 'monitor',
  source: { library: 'lucide', name: 'monitor' },
  credit: { github: 'patton174', agent: 'Claude Code' },
  svg: svg([
    { p: 'screen', o: [12, 17], el: '<rect width="20" height="14" x="2" y="3" rx="2"/>' },
    { p: 'stand', o: [12, 21], el: '<path d="M8 21L16 21M12 17L12 21"/>' },
    { p: 'sun', o: [12, 10], hidden: true, el: '<circle cx="12" cy="10" r="2.2"/>' },
    { p: 'moon', o: [12, 10], hidden: true, el: `<path d="${CRESCENT}"/>` }
  ]),
  hover: [
    { p: 'sun', prop: 'opacity', k: [[0, 0], [3, 1], [15, 1], [21, 0]] },
    { p: 'sun', prop: 'move', k: [[0, [0, 3.2]], [9, [0, 0]], [14, [0, 0]], [22, [0, 3.2]]] }
  ],
  click: [
    { p: 'sun', prop: 'opacity', k: [[0, 0], [2, 0], [6, 1], [18, 1], [24, 0]] },
    { p: 'sun', prop: 'move', k: move2([[0, -4.5, 0], [2, -4.5, 0], [12, 0, 0.45], [24, 4.5, 0]], [[0, 2.6, 0], [2, 2.6, 0], [12, 0, 0], [24, 2.6, 0]]) },
    { p: 'moon', prop: 'opacity', k: [[0, 0], [22, 0], [26, 1], [40, 1], [46, 0]] },
    { p: 'moon', prop: 'move', k: move2([[0, -4.5, 0], [22, -4.5, 0], [32, 0, 0], [38, 0, 0], [47, 4.5, 0]], [[0, 2.6, 0], [22, 2.6, 0], [32, 0, 0], [38, 0, 0], [47, 2.6, 0]]) },
    { p: 'moon', prop: 'rotate', k: [[0, -25], [22, -25], [32, 0], [38, -6], [47, 10]] },
    { p: 'stand', prop: 'scale', k: [[0, [1, 1]], [22, [1, 1]], [25, [1.08, 0.94]], [30, [1, 1]]] }
  ],
  optical: { s: 0.93, dx: 0, dy: 0 }
}
