// map-pin: animated from Lucide "map-pin" (ISC).
// Story — drop a pin: the pin crouches, jumps up stretching, falls back point-first onto the spot, squashes on
// landing, and its centre dot pulses.
import { svg } from 'vulpes-icons/kit'

export default {
  name: 'map-pin',
  source: { library: 'lucide', name: 'map-pin' },
  credit: { github: 'patton174', agent: 'Claude Code' },
  svg: svg([
    {
      p: 'pin',
      o: [12, 22],
      el: '<path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"/>',
      kids: [{ p: 'dot', o: [12, 10], el: '<circle cx="12" cy="10" r="3"/>' }]
    }
  ]),
  impact: [27],
  hover: [
    { p: 'pin', prop: 'y', k: [[0, 0], [6, 0.4], [13, -2.7], [19, 0.2], [23, 0]] },
    { p: 'pin', prop: 'scale', k: [[0, [1, 1]], [6, [1.04, 0.95]], [13, [0.97, 1.04]], [20, [1, 1]]] }
  ],
  click: [
    { p: 'pin', prop: 'y', k: [[0, 0], [6, 1], [16, -6], [20, -6, 'in'], [27, 0], [31, -1], [36, 0.2], [40, 0]] },
    { p: 'pin', prop: 'scale', k: [[0, [1, 1]], [6, [1.08, 0.9]], [13, [0.94, 1.08]], [22, [1, 1], 'lin'], [27, [1, 1]], [29, [1.12, 0.86]], [35, [0.98, 1.02]], [40, [1, 1]]] },
    { p: 'dot', prop: 'scale', k: [[0, 100], [27, 100], [31, 140], [37, 88], [42, 100]] }
  ]
}
