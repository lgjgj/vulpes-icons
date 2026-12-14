// mic: animated from Lucide "mic" (ISC).
// Story — start listening: the mic crouches (squashed), jumps out of its holder (stretched), falls back faster and
// faster (squashed again), the holder spreads out from the blow, and it bounces once and settles.
import { svg, r3 } from 'vulpes-icons/kit'

// the holder's arc: e = how far it spreads out, f = how far its ends drop
const ARC = (e = 0, f = 0) => `M${r3(19 + e)} ${r3(10 + f)}v${r3(2 - f)}a${r3(7 + e)} ${r3(7 + e)} 0 0 1 -${r3(14 + 2 * e)} 0v-${r3(2 - f)}`

export default {
  name: 'mic',
  source: { library: 'lucide', name: 'mic' },
  credit: { github: 'patton174', agent: 'Claude Code' },
  svg: svg([
    { p: 'cap', o: [12, 8.5], el: '<rect width="6" height="13" x="9" y="2" rx="3"/>' },
    { p: 'stand', o: [12, 19], kids: [{ p: 'arc', path: 'M19 10v2a7 7 0 0 1 -14 0v-2' }] },
    { p: 'stem', path: 'M12 19L12 22' }
  ]),
  hover: [{ p: 'cap', prop: 'y', k: [[0, 0], [6, 0.8], [13, -2.7], [19, 0.4], [24, 0]] }],
  click: [
    { p: 'cap', prop: 'y', k: [[0, 0], [7, 1.2], [17, -5, 'in'], [25, 0], [29, -0.9], [33, 0.2], [37, 0]] },
    { p: 'cap', prop: 'scale', k: [[0, [1, 1]], [7, [1.12, 0.88]], [13, [0.94, 1.08]], [18, [1, 1]], [24, [0.95, 1.06], 'lin'], [26, [1.14, 0.86]], [31, [0.97, 1.03]], [36, [1, 1]]] },
    { p: 'arc', prop: 'd', k: [[0, ARC()], [25, ARC(), 'lin'], [27, ARC(0.7, 0.5)], [33, ARC(-0.3, -0.2)], [40, ARC()]] }
  ],
  impact: [25],
  optical: { s: 1.06, dx: 0, dy: 0 }
}
