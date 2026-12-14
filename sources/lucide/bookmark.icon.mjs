// bookmark: animated from Lucide "bookmark" (ISC).
// Story — saved: the ribbon pulls up a little, then is tugged down like a ribbon marker sliding into the page,
// springs back and settles.
import { svg } from 'vulpes-icons/kit'

export default {
  name: 'bookmark',
  source: { library: 'lucide', name: 'bookmark' },
  credit: { github: 'patton174', agent: 'Claude Code' },
  svg: svg([
    {
      p: 'mark',
      o: [12, 3],
      el: '<path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z"/>'
    }
  ]),
  hover: [{ p: 'mark', prop: 'scale', k: [[0, [1, 1]], [6, [1.02, 0.96]], [13, [0.97, 1.15]], [19, [1.01, 0.98]], [24, [1, 1]]] }],
  click: [{ p: 'mark', prop: 'scale', k: [[0, [1, 1]], [7, [1.04, 0.9]], [17, [0.94, 1.32]], [22, [0.96, 1.26]], [30, [1.03, 0.9]], [36, [0.99, 1.04]], [42, [1, 1]]] }]
}
