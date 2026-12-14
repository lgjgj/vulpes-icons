// stethoscope: animated from Lucide "stethoscope" (ISC).
// Story — find the heartbeat: the chest piece listens at one spot, nothing; it moves to another — thump-thump, twice,
// a ring rippling out with each beat and the earpieces jolting with it — and comes back.
import { svg } from 'vulpes-icons/kit'

const STETH_HEAD = '<path d="M11 2v2M5 2v2m0-1H4a2 2 0 0 0-2 2v4a6 6 0 0 0 12 0V5a2 2 0 0 0-2-2h-1"/>'
const RING2 = '<circle cx="20" cy="10" r="2"/>'

export default {
  name: 'stethoscope',
  source: { library: 'lucide', name: 'stethoscope' },
  credit: { github: 'patton174', agent: 'Claude Code' },
  svg: svg([
    { p: 'head', o: [8, 9], el: STETH_HEAD },
    {
      p: 'tail',
      o: [8, 15],
      el: '<path d="M8 15a6 6 0 0 0 12 0v-3"/>',
      kids: [
        { p: 'chest', o: [20, 10], el: RING2 },
        { p: 'beat1', o: [20, 10], hidden: true, el: RING2 },
        { p: 'beat2', o: [20, 10], hidden: true, el: RING2 }
      ]
    }
  ]),
  hover: [
    { p: 'tail', prop: 'rotate', k: [[0, 0], [8, -14], [13, -14], [19, 2.5], [24, 0]] },
    { p: 'chest', prop: 'scale', k: [[0, [1, 1]], [9, [1, 1]], [11, [1.4, 1.4]], [14, [1, 1]]] },
    { p: 'beat1', prop: 'opacity', k: [[0, 0], [9, 0], [10, 0.8], [19, 0]] },
    { p: 'beat1', prop: 'scale', k: [[0, [1, 1]], [9, [1, 1]], [19, [2.3, 2.3]]] },
    { p: 'head', prop: 'rotate', k: [[0, 0], [11, 0], [13, -4], [18, 0]] }
  ],
  click: [
    { p: 'tail', prop: 'rotate', k: [[0, 0], [8, -10], [15, -10], [23, -24], [42, -24], [50, 3], [54, -1], [57, 0]] },
    { p: 'head', prop: 'rotate', k: [[0, 0], [9, -3], [15, 0], [27, 0], [29, -5], [32, 0], [36, 0], [38, -5], [41, 0]] },
    { p: 'chest', prop: 'scale', k: [[0, [1, 1]], [24, [1, 1]], [26, [1.45, 1.45]], [28, [1, 1]], [29, [1.3, 1.3]], [31, [1, 1]], [33, [1, 1]], [35, [1.45, 1.45]], [37, [1, 1]], [38, [1.3, 1.3]], [40, [1, 1]]] },
    { p: 'beat1', prop: 'opacity', k: [[0, 0], [25, 0], [26, 0.9], [36, 0]] },
    { p: 'beat1', prop: 'scale', k: [[0, [1, 1]], [25, [1, 1]], [36, [2.6, 2.6]]] },
    { p: 'beat2', prop: 'opacity', k: [[0, 0], [34, 0], [35, 0.9], [45, 0]] },
    { p: 'beat2', prop: 'scale', k: [[0, [1, 1]], [34, [1, 1]], [45, [2.6, 2.6]]] }
  ],
  optical: { s: 0.97, dx: 0, dy: 0.485 }
}
