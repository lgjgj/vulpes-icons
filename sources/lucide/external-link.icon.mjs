// external-link: animated from Lucide "external-link" (ISC).
// Story — open the page: the arrow pulls back and shoots out of the upper-right corner, the box stretching after it
// into a window with lines of a web page appearing in it; the lines go, the window shrinks back and the arrow grows
// out of the box again.
import { svg } from 'vulpes-icons/kit'

const BOX = 'M18 13L18 19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6'

export default {
  name: 'external-link',
  source: { library: 'lucide', name: 'external-link' },
  credit: { github: 'patton174', agent: 'Claude Code' },
  svg: svg([
    {
      p: 'box',
      o: [3, 21],
      el: `<path d="${BOX}"/>`,
      kids: [
        { p: 'l1', path: 'M6 10.5L11 10.5', len: true, rest0: true },
        { p: 'l2', path: 'M6 13.5L14 13.5', len: true, rest0: true },
        { p: 'l3', path: 'M6 16.5L12 16.5', len: true, rest0: true }
      ]
    },
    {
      p: 'arrow',
      o: [15.5, 8.5],
      kids: [
        { p: 'shaft', path: 'M10 14L21 3', len: true },
        { p: 'tip', path: 'M15 3L21 3L21 9', len: true }
      ]
    }
  ]),
  hover: [
    { p: 'arrow', prop: 'move', k: [[0, [0, 0]], [6, [-0.6, 0.6]], [12, [2.1, -2.1]], [17, [-0.3, 0.3]], [22, [0, 0]]] },
    { p: 'box', prop: 'scale', k: [[0, [1, 1]], [8, [0.97, 0.97]], [13, [1.04, 1.04]], [19, [1, 1]]] }
  ],
  click: [
    { p: 'arrow', prop: 'move', k: [[0, [0, 0]], [6, [-1.2, 1.2], 'in'], [13, [8, -8]], [37, [8, -8], 'lin'], [38, [0, 0]], [50, [0, 0]]] },
    { p: 'arrow', prop: 'opacity', k: [[0, 1], [10, 1], [13, 0], [37, 0, 'lin'], [38, 1], [50, 1]] },
    { p: 'shaft', prop: 'draw', k: [[0, 100], [37, 100, 'lin'], [38, 0], [45, 100]] },
    { p: 'tip', prop: 'draw', k: [[0, 100], [37, 100, 'lin'], [38, 0], [43, 0], [49, 100]] },
    { p: 'box', prop: 'scale', k: [[0, [1, 1]], [6, [0.97, 0.97]], [12, [1, 1]], [20, [1.25, 1.25]], [25, [1.21, 1.21]], [32, [1.22, 1.22]], [41, [0.98, 0.98]], [46, [1, 1]]] },
    { p: 'l1', prop: 'draw', k: [[0, 0], [20, 0], [25, 100], [32, 100], [36, 0]] },
    { p: 'l2', prop: 'draw', k: [[0, 0], [23, 0], [28, 100], [33, 100], [37, 0]] },
    { p: 'l3', prop: 'draw', k: [[0, 0], [26, 0], [30, 100], [34, 100], [38, 0]] }
  ],
  optical: { s: 0.93, dx: 0, dy: 0 }
}
