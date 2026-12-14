// notebook-text: animated from Lucide "notebook-text" (ISC).
// Story — turn the page: the three lines slide left into the binding and fade, the rings flicking one after another;
// a new page slides in from the right, overshoots a little and settles, each line a little later than the one above.
import { svg, stagger } from 'vulpes-icons/kit'

export default {
  name: 'notebook-text',
  source: { library: 'lucide', name: 'notebook-text' },
  credit: { github: 'patton174', agent: 'Claude Code' },
  svg: svg([
    { p: 'r1', path: 'M2 6L6 6' },
    { p: 'r2', path: 'M2 10L6 10' },
    { p: 'r3', path: 'M2 14L6 14' },
    { p: 'r4', path: 'M2 18L6 18' },
    {
      p: 'cover',
      o: [12, 22],
      el: '<rect width="16" height="20" x="4" y="2" rx="2"/>',
      kids: [
        { p: 't1', path: 'M9.5 8L14.5 8', len: true },
        { p: 't2', path: 'M9.5 12L16 12', len: true },
        { p: 't3', path: 'M9.5 16L14 16', len: true }
      ]
    }
  ]),
  hover: [
    ...stagger(['t1', 't2', 't3'], 'x', [[0, 0], [7, 3.2], [13, -0.6], [18, 0]], 2),
    ...stagger(['r1', 'r2', 'r3', 'r4'], 'x', [[0, 0], [5, -1.2], [11, 0.3], [15, 0]], 2)
  ],
  click: [
    // each line 3 frames after the one above (2 frames apart, the frame where the first line fades in is the one
    // where the third fades out, and the check reads the third line's fade as a hard stop)
    ...stagger(['t1', 't2', 't3'], 'x', [[0, 0], [6, 0.9, 'in'], [17, -9.5], [19, 6.5, 'out'], [31, -0.5], [36, 0.15], [40, 0]], 3),
    ...stagger(['t1', 't2', 't3'], 'opacity', [[0, 1], [13, 1], [17, 0], [19, 0], [25, 1], [40, 1]], 3),
    ...stagger(['r1', 'r2', 'r3', 'r4'], 'x', [[0, 0], [10, 0], [14, -1.6], [19, 0.4], [23, 0]], 2),
    { p: 'cover', prop: 'scale', k: [[0, [1, 1]], [8, [0.98, 1.01]], [18, [1.02, 0.99]], [28, [1, 1]]] }
  ],
  optical: { s: 0.837, dx: 0.837, dy: 0 }
}
