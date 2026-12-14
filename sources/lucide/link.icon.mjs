// link: animated from Lucide "link" (ISC).
// Story — linked: the two links press together, pull apart (the bar between them shrinks), hold, then snap back
// together with a click and a small rebound.
import { svg } from 'vulpes-icons/kit'

const neg = (k) => k.map(([f, [x, y], e]) => (e ? [f, [-x, -y], e] : [f, [-x, -y]]))
const APART_HOVER = [[0, [0, 0]], [6, [-0.3, 0.3]], [13, [1.9, -1.9]], [19, [-0.2, 0.2]], [24, [0, 0]]]
const APART_CLICK = [[0, [0, 0]], [7, [-0.6, 0.6]], [17, [3.6, -3.6]], [24, [3.6, -3.6], 'in'], [30, [0, 0]], [34, [0.5, -0.5]], [39, [-0.12, 0.12]], [43, [0, 0]]]
const BAR = (s) => `M${12 - 3 * s} ${12 + 3 * s}L${12 + 3 * s} ${12 - 3 * s}`
export default {
  name: 'link',
  source: { library: 'lucide', name: 'link' },
  credit: { github: 'patton174', agent: 'Claude Code' },
  svg: svg([
    { p: 'a', o: [16, 8], el: '<path d="m11 6 1.5-1.5a5 5 0 0 1 8.415 3.51A5 5 0 0 1 19.5 11.5L18 13"/>' },
    { p: 'b', o: [8, 16], el: '<path d="m13 18-1.5 1.5a5 5 0 0 1-8.415-3.51A5 5 0 0 1 4.5 12.5L6 11"/>' },
    { p: 'bar', path: BAR(1) }
  ]),
  impact: [30],
  hover: [
    { p: 'a', prop: 'move', k: APART_HOVER },
    { p: 'b', prop: 'move', k: neg(APART_HOVER) },
    { p: 'bar', prop: 'd', k: [[0, BAR(1)], [6, BAR(1.05)], [13, BAR(0.65)], [19, BAR(1.03)], [24, BAR(1)]] }
  ],
  click: [
    { p: 'a', prop: 'move', k: APART_CLICK },
    { p: 'b', prop: 'move', k: neg(APART_CLICK) },
    { p: 'bar', prop: 'd', k: [[0, BAR(1)], [7, BAR(1.1)], [17, BAR(0.33)], [24, BAR(0.33), 'in'], [30, BAR(1)], [34, BAR(0.9)], [39, BAR(1)]] }
  ]
}
