// chevron-down: animated from Lucide "chevron-down" (ISC).
// Story — expand down: the chevron pulls up, flattening almost into a line, then sinks deeper than before; back and
// forth twice and it settles.
import { svg, r3 } from 'vulpes-icons/kit'

// the chevron: w = half width, a = the ends, b = the tip
const VD = (w, a, b) => `M${r3(12 - w)} ${r3(a)}L12 ${r3(b)}L${r3(12 + w)} ${r3(a)}`

export default {
  name: 'chevron-down',
  source: { library: 'lucide', name: 'chevron-down' },
  credit: { github: 'patton174', agent: 'Claude Code' },
  svg: svg([{ p: 'chev', o: [12, 12], kids: [{ p: 'v', path: 'M6 9L12 15L18 9' }] }]),
  hover: [
    { p: 'chev', prop: 'y', k: [[0, 0], [7, -1.2], [15, 2.6], [20, -0.4], [24, 0]] },
    { p: 'v', prop: 'd', k: [[0, VD(6, 9, 15)], [7, VD(6.4, 9.6, 14.4)], [15, VD(5.6, 8.4, 15.6)], [24, VD(6, 9, 15)]] }
  ],
  click: [
    { p: 'chev', prop: 'y', k: [[0, 0], [8, -2], [18, 2.8], [26, -0.7], [32, 0.3], [38, 0]] },
    { p: 'v', prop: 'd', k: [[0, VD(6, 9, 15)], [8, VD(7, 11.4, 12.6)], [18, VD(5.4, 7, 17.6)], [26, VD(6.3, 9.7, 14.3)], [33, VD(5.9, 8.8, 15.2)], [40, VD(6, 9, 15)]] }
  ],
  optical: { s: 1.25, dx: 0, dy: 0 }
}
