// house: animated from Lucide "house" (ISC).
// Story — welcome home: the house crouches, hops up with the door swinging open in mid-air, lands with a squash
// (the door shuts on landing) and settles.
import { svg } from 'vulpes-icons/kit'

export default {
  name: 'house',
  source: { library: 'lucide', name: 'house' },
  credit: { github: 'patton174', agent: 'Claude Code' },
  svg: svg([
    {
      p: 'house',
      o: [12, 21],
      el: '<path d="M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
      kids: [{ p: 'door', o: [9, 21], el: '<path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"/>' }]
    }
  ]),
  impact: [28],
  hover: [
    { p: 'house', prop: 'y', k: [[0, 0], [6, 0.4], [13, -2.6], [19, 0.2], [23, 0]] },
    { p: 'house', prop: 'scale', k: [[0, [1, 1]], [6, [1.03, 0.96]], [13, [0.98, 1.03]], [20, [1, 1]]] }
  ],
  click: [
    { p: 'house', prop: 'y', k: [[0, 0], [7, 1], [17, -5], [21, -5, 'in'], [28, 0], [32, -0.8], [37, 0.2], [41, 0]] },
    { p: 'house', prop: 'scale', k: [[0, [1, 1]], [7, [1.06, 0.92]], [14, [0.96, 1.06]], [24, [1, 1], 'lin'], [28, [1, 1]], [30, [1.08, 0.9]], [36, [0.98, 1.02]], [42, [1, 1]]] },
    // the door swings open on its left hinge (seen edge-on, it gets narrow) and shuts as the house lands
    { p: 'door', prop: 'scale', k: [[0, [1, 1]], [11, [1, 1]], [18, [0.12, 1]], [26, [0.12, 1]], [32, [1.08, 1]], [37, [0.97, 1]], [42, [1, 1]]] }
  ]
}
