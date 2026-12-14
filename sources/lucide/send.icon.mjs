// send: animated from Lucide "send" (ISC).
// Story — sent: the paper plane pulls back, then darts off the top-right corner and vanishes; a moment later it
// glides back in from the bottom-left and settles.
import { svg } from 'vulpes-icons/kit'

export default {
  name: 'send',
  source: { library: 'lucide', name: 'send' },
  credit: { github: 'patton174', agent: 'Claude Code' },
  svg: svg([
    {
      p: 'plane',
      o: [12, 12],
      el: '<path d="M10.03 15.76a3 3 0 0 0-1.8-1.8l-5.71-2.08a1 1 0 0 1 .1-1.8l17-7a1 1 0 0 1 1.3 1.3l-7 17a1 1 0 0 1-1.86-.04z"/><path d="M20.7 3.3 9.34 14.66"/>'
    }
  ]),
  hover: [{ p: 'plane', prop: 'move', k: [[0, [0, 0]], [6, [-0.6, 0.6]], [13, [2.2, -2.2]], [19, [-0.2, 0.2]], [24, [0, 0]]] }],
  click: [
    { p: 'plane', prop: 'move', k: [[0, [0, 0]], [8, [-1.4, 1.4], 'in'], [20, [12, -12]], [21, [-12, 12], 'out'], [36, [0.8, -0.8]], [41, [-0.2, 0.2]], [46, [0, 0]]] },
    { p: 'plane', prop: 'opacity', k: [[0, 1], [14, 1], [19, 0], [23, 0], [30, 1], [46, 1]] }
  ]
}
