// pencil: animated from Lucide "pencil" (ISC).
// Story — write: the pencil lifts, then scribbles a quick wavy line under its tip, lifts off, and the line is
// wiped away as it settles.
import { svg } from 'vulpes-icons/kit'

export default {
  name: 'pencil',
  source: { library: 'lucide', name: 'pencil' },
  credit: { github: 'patton174', agent: 'Claude Code' },
  svg: svg([
    {
      p: 'pencil',
      o: [3, 21],
      el: '<path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"/><path d="m15 5 4 4"/>'
    },
    // the ink, drawn from left to right while the pencil scribbles
    { p: 'ink', path: 'M3.5 23c1.4-.9 2.6.9 4 0s2.6.9 4 0 2.6.9 4 0', len: true, rest0: true }
  ]),
  hover: [{ p: 'pencil', prop: 'rotate', k: [[0, 0], [6, 2], [13, -9], [19, 1], [24, 0]] }],
  click: [
    { p: 'pencil', prop: 'rotate', k: [[0, 0], [7, 4], [16, -14], [21, -8], [26, -13], [31, -7], [36, -11], [42, 1], [46, -0.3], [50, 0]] },
    { p: 'pencil', prop: 'move', k: [[0, [0, 0]], [16, [0, 0]], [21, [2.5, -0.3]], [26, [5, 0.2]], [31, [7.5, -0.3]], [36, [10, 0]], [44, [0, 0]]] },
    { p: 'ink', prop: 'draw', k: [[0, 0], [16, 0], [36, 100], [42, 100], [48, 0]] }
  ]
}
