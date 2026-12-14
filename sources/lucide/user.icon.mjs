// user: animated from Lucide "user" (ISC). The same motion as "users" (the front person), so the two match.
// Story — hello: the person crouches, hops up (the head lagging a little), lands with a squash and settles.
import { svg } from 'vulpes-icons/kit'

export default {
  name: 'user',
  source: { library: 'lucide', name: 'user' },
  credit: { github: 'patton174', agent: 'Claude Code' },
  svg: svg([
    {
      p: 'front',
      o: [12, 21],
      el: '<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/>',
      kids: [{ p: 'head', o: [12, 11], el: '<circle cx="12" cy="7" r="4"/>' }]
    }
  ]),
  impact: [28],
  hover: [
    { p: 'front', prop: 'y', k: [[0, 0], [6, 0.4], [13, -2.2], [19, 0.2], [23, 0]] },
    { p: 'head', prop: 'y', k: [[0, 0], [7, 0.3], [14, -1], [20, 0.2], [24, 0]] }
  ],
  click: [
    { p: 'front', prop: 'y', k: [[0, 0], [7, 1], [17, -4.2], [21, -4.2, 'in'], [28, 0], [32, -0.8], [37, 0.2], [41, 0]] },
    { p: 'front', prop: 'scale', k: [[0, [1, 1]], [7, [1.08, 0.9]], [14, [0.95, 1.07]], [24, [1, 1], 'lin'], [28, [1, 1]], [30, [1.08, 0.9]], [36, [0.98, 1.02]], [42, [1, 1]]] },
    { p: 'head', prop: 'y', k: [[0, 0], [7, 0.5], [17, -0.8], [22, -0.8], [29, 0.6], [34, -0.2], [39, 0]] }
  ]
}
