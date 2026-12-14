// file-diff: animated from Lucide "file-diff" (ISC).
// Story — review the changes: the plus and the minus swap places, half a turn round the middle of the page (the plus
// turning 90° as it goes), the page pressed down; a pause, and another half turn swaps them back.
import { svg, herm2 } from 'vulpes-icons/kit'

// Lucide's paths, copied (relative coordinates made absolute where a path is split into parts)
const PAGE = 'M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z'

export default {
  name: 'file-diff',
  source: { library: 'lucide', name: 'file-diff' },
  credit: { github: 'patton174', agent: 'Claude Code' },
  svg: svg([
    {
      p: 'page',
      o: [12, 22],
      el: `<path d="${PAGE}"/>`,
      kids: [
        { p: 'plus', o: [12, 10], el: '<path d="M9 10L15 10"/><path d="M12 13L12 7"/>' },
        { p: 'mn', path: 'M9 17L15 17', len: true }
      ]
    }
  ]),
  hover: [
    { p: 'page', prop: 'rotate', k: [[0, 0], [7, -4], [15, 3], [20, -1], [24, 0]] },
    { p: 'plus', prop: 'rotate', k: [[0, 0], [5, -12], [17, 90, 'out'], [21, 86], [24, 90]] },
    { p: 'mn', prop: 'x', k: [[0, 0], [6, 0.8], [12, -0.3], [16, 0]], delay: 4 }
  ],
  click: [
    { p: 'plus', prop: 'move', k: herm2([[0, [0, 0], [0, 0]], [6, [0, -0.8], [0, 0]], [13, [2.4, 3.4], [0, 0.85]], [20, [0, 7.4], [0, 0]], [24, [0, 6.9], [0, 0]], [28, [0, 7], [0, 0]], [30, [0, 7], [0, 0]], [37, [-2.4, 3.6], [0, -0.85]], [44, [0, -0.4], [0, 0]], [48, [0, 0], [0, 0]]]) },
    { p: 'mn', prop: 'move', k: herm2([[0, [0, 0], [0, 0]], [6, [0, 0.8], [0, 0]], [13, [-2.4, -3.4], [0, -0.85]], [20, [0, -7.4], [0, 0]], [24, [0, -6.9], [0, 0]], [28, [0, -7], [0, 0]], [30, [0, -7], [0, 0]], [37, [2.4, -3.6], [0, 0.85]], [44, [0, 0.4], [0, 0]], [48, [0, 0], [0, 0]]]) },
    { p: 'plus', prop: 'rotate', k: [[0, 0], [6, -15], [20, 95], [24, 88], [28, 90], [30, 90], [44, 183], [48, 180]] },
    { p: 'page', prop: 'scale', k: [[0, [1, 1]], [6, [1.02, 0.97]], [12, [1, 1]], [20, [1, 1], 'lin'], [22, [1.02, 0.97]], [27, [1, 1]], [44, [1, 1], 'lin'], [46, [1.02, 0.97]], [50, [1, 1]]] }
  ],
  sym: { plus: 90 },
  optical: { s: 0.837, dx: 0, dy: 0 }
}
