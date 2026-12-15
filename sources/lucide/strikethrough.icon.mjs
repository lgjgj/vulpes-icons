// strikethrough: animated from Lucide "strikethrough" (ISC).
// Story — cross a word out. Pull the strike back to reveal the S. The rule sweeps right,
// knocking its two halves apart. The lower half catches up last.
import { svg, H } from 'vulpes-icons/kit'

const full = H(4, 12, 20)

export default {
  name: 'strikethrough',
  source: { library: 'lucide', name: 'strikethrough' },
  credit: { github: 'patton174', agent: 'Codex' },
  svg: svg([
    { p: 'top', o: [9, 8], el: '<path d="M16 4H9a3 3 0 0 0-2.83 4"/>' },
    { p: 'tail', o: [14, 12], el: '<path d="M14 12a4 4 0 0 1 0 8H6"/>' },
    { p: 'join', path: 'M6.17 8C7.1 10.3 11 11.3 14 12', len: true, rest0: true },
    { p: 'rule', path: full }
  ]),
  hover: [
    { p: 'rule', prop: 'd', k: [[0, full], [8, H(3.3, 12, 16.5)], [16, H(4, 12, 21)], [23, full]] }
  ],
  click: [
    { p: 'rule', prop: 'd', k: [[0, full], [14, H(1.7, 12, 3.1)], [17, H(1.7, 12, 3.1)], [31, H(2.5, 12, 22.7)], [38, H(4.5, 12, 19.3)], [46, full]] },
    { p: 'join', prop: 'draw', k: [[0, 0], [5, 0], [14, 100], [21, 100], [26, 0]] },
    { p: 'top', prop: 'move', k: [[0, [0, 0]], [21, [0, 0]], [29, [-.6, -2.1]], [39, [.2, .4]], [48, [0, 0]]] },
    { p: 'top', prop: 'rotate', k: [[0, 0], [21, 0], [29, 12], [38, -3], [48, 0]] },
    { p: 'tail', prop: 'move', k: [[0, [0, 0]], [24, [0, 0]], [32, [1, 2.45]], [42, [-.3, -.5]], [52, [0, 0]]] },
    { p: 'tail', prop: 'rotate', k: [[0, 0], [24, 0], [32, -9], [42, 3], [52, 0]] }
  ],
  optical: { s: 1.03, dx: 0, dy: 0 }
}
