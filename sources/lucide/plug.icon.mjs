// plug: animated from Lucide "plug" (ISC).
// Story — plug it in: the plug pulls down out of the socket and wobbles twice, then pushes up all the way in, faster
// and faster (a click: the plug squashes, the pins slide in); a pause, and it goes back to its place, the cord
// stretching and shrinking with it.
import { svg, r3 } from 'vulpes-icons/kit'

const PLUG = '<path d="M17 8a1 1 0 0 1 1 1v4a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1z"/>'
const cord = (y) => `M12 22L12 ${r3(y)}`
// the plug up and down (pulled out → wobble → pushed all the way in, click → back), the cord following
const PY = [[0, 0], [10, 3.4], [20, 3.4, 'in'], [27, -2.2], [30, -1.5], [34, -2], [41, 0.3], [45, -0.1], [49, 0]]

export default {
  name: 'plug',
  source: { library: 'lucide', name: 'plug' },
  credit: { github: 'patton174', agent: 'Claude Code' },
  // the plug turns around the middle of its bottom edge (12, 17), so the cord stays attached underneath
  svg: svg([{ p: 'head', o: [12, 17], el: PLUG, kids: [{ p: 'pl', path: 'M9 8L9 2' }, { p: 'pr', path: 'M15 8L15 2' }] }, { p: 'cord', path: cord(17) }]),
  hover: [
    { p: 'head', prop: 'y', k: [[0, 0], [8, -1.8], [16, 0.4], [22, 0]] },
    { p: 'head', prop: 'rotate', k: [[0, 0], [6, -7], [13, 5], [18, -2], [22, 0]] },
    { p: 'cord', prop: 'd', k: [[0, cord(17)], [8, cord(15.2)], [16, cord(17.4)], [22, cord(17)]] }
  ],
  click: [
    { p: 'head', prop: 'y', k: PY },
    { p: 'cord', prop: 'd', k: PY.map(([f, y, e]) => (e ? [f, cord(17 + (y)), e] : [f, cord(17 + (y))])) },
    { p: 'head', prop: 'rotate', k: [[0, 0], [10, -12], [14, 8], [18, -4], [22, 0]] },
    // the moment it is all the way in: the squash and the pins sliding in follow the blow ("out": fastest at first,
    // then slowing to a stop), not a straight line (a straight line stops hard at its end)
    { p: 'head', prop: 'scale', k: [[0, [1, 1]], [27, [1, 1], 'out'], [31, [1.06, 0.92]], [37, [1, 1]]] },
    { p: 'pl', prop: 'd', k: [[0, 'M9 8L9 2'], [27, 'M9 8L9 2', 'out'], [31, 'M9 8L9 3.4'], [37, 'M9 8L9 2']] },
    { p: 'pr', prop: 'd', k: [[0, 'M15 8L15 2'], [27, 'M15 8L15 2', 'out'], [31, 'M15 8L15 3.4'], [37, 'M15 8L15 2']] }
  ],
  impact: [27],
  optical: { s: 1.07, dx: 0, dy: 0 }
}
