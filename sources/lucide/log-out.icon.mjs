// log-out: animated from Lucide "log-out" (ISC).
// Story — leaving: the arrow steps back, then walks out to the right and fades past the edge (the door frame
// knocks); a moment later it comes back in through the door from the left and settles.
import { svg } from 'vulpes-icons/kit'

export default {
  name: 'log-out',
  source: { library: 'lucide', name: 'log-out' },
  credit: { github: 'patton174', agent: 'Claude Code' },
  svg: svg([
    { p: 'door', o: [3, 12], el: '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/>' },
    { p: 'arrow', o: [15, 12], el: '<path d="m16 17 5-5-5-5"/><path d="M21 12H9"/>' }
  ]),
  hover: [{ p: 'arrow', prop: 'x', k: [[0, 0], [5, -0.5], [12, 2.8], [18, -0.3], [23, 0]] }],
  click: [
    { p: 'arrow', prop: 'x', k: [[0, 0], [7, -1.6], [17, 7], [18, -5, 'out'], [30, 0.6], [35, -0.2], [40, 0]] },
    { p: 'arrow', prop: 'opacity', k: [[0, 1], [12, 1], [16, 0], [20, 0], [26, 1], [40, 1]] },
    { p: 'door', prop: 'x', k: [[0, 0], [9, 0], [13, -0.8], [19, 0.2], [24, 0]] }
  ]
}
