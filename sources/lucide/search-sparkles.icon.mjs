// search-sparkles: animated from Lucide "search-sparkles" (ISC). Changed from the original: lens shrunk from r8 to r6
// and moved to (10,12) to leave room for the sparkles.
// Story — search around: the magnifier shrinks back and the sparkles are drawn in; the lens sweeps to the lower left
// and back to the upper right, tilting as it goes; found it — the lens pops bigger and two sparkles spin out of the
// gap.
import { svg, stagger } from 'vulpes-icons/kit'

export default {
  name: 'search-sparkles',
  source: { library: 'lucide', name: 'search-sparkles', modified: 'lens shrunk from r8 to r6 and moved to (10,12) to leave room for the sparkles' },
  credit: { github: 'patton174', agent: 'Claude Code' },
  // drawn from search-sparkles with a smaller lens (a plain magnifier looked top-heavy):
  // lens r8 → 6, centre (11,11) → (10,12), the handle following it; two sparkles in the gap at the upper right (big
  // (17.8,7.2), small (13.6,3.6))
  svg: svg([
    {
      p: 'glass',
      o: [10, 12],
      kids: [
        { p: 'lens', o: [10, 12], el: '<path d="M15.796 13.553A6 6 0 1 1 9.477 6.023"/>' },
        { p: 'handle', path: 'M14.243 16.243L19.3 21.3' }
      ]
    },
    { p: 'sp1', o: [17.8, 7.2], el: '<path d="M17.8 5.4v3.6M16 7.2h3.6"/>' },
    { p: 'sp2', o: [13.6, 3.6], el: '<path d="M13.6 2.8v1.6M12.8 3.6h1.6"/>' }
  ]),
  hover: [
    { p: 'glass', prop: 'rotate', k: [[0, 0], [8, -18], [15, 7], [22, 0]] },
    { p: 'glass', prop: 'move', k: [[0, [0, 0]], [8, [-1.6, -1]], [15, [0.4, 0.3]], [22, [0, 0]]] },
    ...stagger(['sp1', 'sp2'], 'scale', [[0, 100, 'out'], [6, 155], [12, 85], [18, 100]], 3),
    ...stagger(['sp1', 'sp2'], 'rotate', [[0, 0, 'out'], [12, 90], [18, 90]], 3)
  ],
  click: [
    { p: 'glass', prop: 'scale', k: [[0, 100], [8, 84], [16, 108], [30, 108, 'out'], [38, 128], [44, 95], [50, 100]] },
    { p: 'glass', prop: 'rotate', k: [[0, 0], [8, 14], [17, -22], [28, 18], [38, -6], [45, 2], [50, 0]] },
    { p: 'glass', prop: 'move', k: [[0, [0, 0]], [8, [0.6, 0.8]], [17, [-4.2, 2.2]], [28, [3.4, -1.4]], [38, [-0.6, 0.4]], [44, [0.2, -0.1]], [50, [0, 0]]] },
    { p: 'handle', prop: 'd', k: [[0, 'M14.243 16.243L19.3 21.3'], [8, 'M14.243 16.243L18.4 20.4'], [20, 'M14.243 16.243L20.6 22.6'], [36, 'M14.243 16.243L19.3 21.3']] },
    ...stagger(['sp1', 'sp2'], 'scale', [[0, 100, 'in'], [8, 0], [36, 0, 'out'], [43, 165], [49, 85], [55, 100]], 4),
    ...stagger(['sp1', 'sp2'], 'rotate', [[0, 0], [8, -90], [36, -90, 'out'], [48, 20], [55, 0]], 4)
  ],
  optical: { s: 1.06, dx: 0.212, dy: -0.053 }
}
