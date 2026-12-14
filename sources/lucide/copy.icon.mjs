// copy: animated from Lucide "copy" (ISC).
// Story — make a copy: the front sheet is pressed (shrinks and springs back), an identical sheet (hidden at rest) is
// pulled out of it, slides to the back sheet's place, lands on it and fades; the back sheet takes it with a swell,
// and the front one is jolted the other way.
import { svg } from 'vulpes-icons/kit'

export default {
  name: 'copy',
  source: { library: 'lucide', name: 'copy' },
  credit: { github: 'patton174', agent: 'Claude Code' },
  svg: svg([
    { p: 'back', o: [9, 9], el: '<path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>' },
    { p: 'ghost', o: [15, 15], hidden: true, el: '<rect width="14" height="14" x="8" y="8" rx="2" ry="2"/>' },
    { p: 'front', o: [15, 15], el: '<rect width="14" height="14" x="8" y="8" rx="2" ry="2"/>' }
  ]),
  hover: [
    { p: 'front', prop: 'move', k: [[0, [0, 0]], [7, [2.25, 2.25]], [15, [-0.6, -0.6]], [20, [0.15, 0.15]], [24, [0, 0]]] },
    { p: 'back', prop: 'move', k: [[0, [0, 0]], [7, [-0.9, -0.9]], [15, [0.3, 0.3]], [22, [0, 0]]] }
  ],
  click: [
    { p: 'front', prop: 'scale', k: [[0, 100], [5, 93], [10, 103], [14, 100]] },
    { p: 'front', prop: 'move', k: [[0, [0, 0]], [15, [0, 0]], [23, [1.2, 1.2]], [33, [0, 0]]] },
    { p: 'ghost', prop: 'opacity', k: [[0, 0], [14, 0], [15, 1], [30, 1], [34, 0], [46, 0]] },
    { p: 'ghost', prop: 'move', k: [[0, [0, 0]], [15, [0, 0]], [27, [-6.6, -6.6]], [32, [-6, -6]], [34, [-6, -6]], [35, [0, 0]], [46, [0, 0]]] },
    { p: 'back', prop: 'scale', k: [[0, 100], [28, 100], [32, 106], [38, 98], [44, 100]] }
  ],
  optical: { s: 0.837, dx: 0, dy: 0 }
}
