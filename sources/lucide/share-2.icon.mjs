// share-2: animated from Lucide "share-2" (ISC).
// Story — share it: the source dot gathers itself, its two links pull back into it and shoot out again, and the two
// receiving dots are knocked outward one after the other, pop, and come back.
import { svg } from 'vulpes-icons/kit'

const OUT = (dx, dy) => [[0, [0, 0]], [19, [0, 0]], [24, [dx, dy]], [31, [-0.13 * dx, -0.13 * dy]], [37, [0.05 * dx, 0.05 * dy]], [42, [0, 0]]]
const POP = [[0, 100], [19, 100], [23, 130], [30, 92], [36, 100]]
export default {
  name: 'share-2',
  source: { library: 'lucide', name: 'share-2' },
  credit: { github: 'patton174', agent: 'Claude Code' },
  svg: svg([
    { p: 'src', o: [6, 12], el: '<circle cx="6" cy="12" r="3"/>' },
    // both links start at the source so they are drawn out of it
    { p: 'a', path: 'M8.59 13.51L15.42 17.49', len: true },
    { p: 'b', path: 'M8.59 10.49L15.41 6.51', len: true },
    { p: 'top', o: [18, 5], el: '<circle cx="18" cy="5" r="3"/>' },
    { p: 'bot', o: [18, 19], el: '<circle cx="18" cy="19" r="3"/>' }
  ]),
  hover: [
    { p: 'src', prop: 'scale', k: [[0, 100], [6, 90], [14, 104], [20, 100]] },
    { p: 'top', prop: 'move', k: [[0, [0, 0]], [8, [2, -2]], [15, [-0.3, 0.3]], [21, [0, 0]]] },
    { p: 'bot', prop: 'move', k: [[0, [0, 0]], [8, [2, 2]], [15, [-0.3, -0.3]], [21, [0, 0]]], delay: 2 }
  ],
  click: [
    { p: 'src', prop: 'scale', k: [[0, 100], [7, 80], [13, 118], [20, 100]] },
    { p: 'src', prop: 'x', k: [[0, 0], [7, -1.4], [13, 1], [20, 0]] },
    { p: 'a', prop: 'draw', k: [[0, 100], [5, 100], [12, 0], [13, 0], [21, 100]] },
    { p: 'b', prop: 'draw', k: [[0, 100], [5, 100], [12, 0], [13, 0], [21, 100]] },
    { p: 'top', prop: 'move', k: OUT(3.2, -3.2) },
    { p: 'top', prop: 'scale', k: POP },
    { p: 'bot', prop: 'move', k: OUT(3.2, 3.2), delay: 3 },
    { p: 'bot', prop: 'scale', k: POP, delay: 3 }
  ]
}
