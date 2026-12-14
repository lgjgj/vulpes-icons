// graph-ring: animated from Lucide "graph-ring" (ISC).
// Story — weave the web: the three links retract and the whole web twists back; then it bursts outwards while turning
// (the nodes fly out 3 units) and they are pulled back one at a time, top → lower right → lower left, each link
// reconnecting and each node bouncing as it is reached; when the ring closes the whole web swells (turned 120° it
// looks like rest).
import { svg, stagger } from 'vulpes-icons/kit'

export default {
  name: 'graph-ring',
  source: { library: 'lucide', name: 'graph-ring' },
  credit: { github: 'patton174', agent: 'Claude Code' },
  // graph-ring: the three nodes sit on a circle of radius 8 around (12,13), so a 120° turn lands exactly on itself
  // the arcs keep Lucide's coordinates, with start and end rewritten to run round the ring (the upper-right one
  // reversed, its sweep flag flipped)
  svg: svg([
    {
      p: 'net',
      o: [12, 13],
      kids: [
        { p: 'ar', path: 'M14.948 5.56A8 8 0 0 1 19.919 14.143', len: true },
        { p: 'ab', path: 'M17.006 19.241A8 8 0 0 1 6.995 19.241', len: true },
        { p: 'al', path: 'M4.081 14.143A8 8 0 0 1 9.052 5.56', len: true },
        { p: 'nt', o: [12, 5.001], el: '<circle cx="12" cy="5.001" r="3"/>' },
        { p: 'nr', o: [19, 17], el: '<circle cx="19" cy="17" r="3"/>' },
        { p: 'nl', o: [5, 17], el: '<circle cx="5" cy="17" r="3"/>' }
      ]
    }
  ]),
  hover: [
    { p: 'net', prop: 'rotate', k: [[0, 0], [8, -16], [16, 5], [24, 0]] },
    ...stagger(['nt', 'nr', 'nl'], 'scale', [[0, 100], [6, 125], [12, 94], [18, 100]], 3)
  ],
  click: [
    { p: 'net', prop: 'rotate', k: [[0, 0], [7, -12], [26, 130], [34, 115], [41, 122], [47, 120]] },
    { p: 'net', prop: 'scale', k: [[0, 100], [7, 92], [16, 100], [37, 100], [42, 108], [47, 98], [52, 100]] },
    { p: 'ar', prop: 'draw', k: [[0, 100], [7, 0], [18, 0], [26, 100]] },
    { p: 'ab', prop: 'draw', k: [[0, 100], [7, 0], [24, 0], [32, 100]] },
    { p: 'al', prop: 'draw', k: [[0, 100], [7, 0], [30, 0], [38, 100]] },
    // burst outwards (3 units along the radius), pulled back just before the link arrives
    { p: 'nt', prop: 'move', k: [[0, [0, 0]], [7, [0, 0]], [16, [0, -3]], [22, [0, 0.3]], [26, [0, 0]]] },
    { p: 'nr', prop: 'move', k: [[0, [0, 0]], [7, [0, 0]], [16, [2.6, 1.5]], [20, [2.6, 1.5]], [27, [-0.25, -0.15]], [31, [0, 0]]] },
    { p: 'nl', prop: 'move', k: [[0, [0, 0]], [7, [0, 0]], [16, [-2.6, 1.5]], [25, [-2.6, 1.5]], [32, [0.25, -0.15]], [36, [0, 0]]] },
    // each node bounces as its link reaches it; the top one bounces again when the ring comes back round to it
    { p: 'nt', prop: 'scale', k: [[0, 100], [7, 78], [16, 100], [20, 132], [25, 95], [29, 100], [37, 100], [41, 125], [46, 96], [50, 100]] },
    { p: 'nr', prop: 'scale', k: [[0, 100], [7, 78], [16, 100], [26, 132], [31, 95], [35, 100]] },
    { p: 'nl', prop: 'scale', k: [[0, 100], [7, 78], [16, 100], [32, 132], [37, 95], [41, 100]] }
  ],
  sym: { net: 120 },
  optical: { s: 0.93, dx: 0, dy: 0.465 }
}
