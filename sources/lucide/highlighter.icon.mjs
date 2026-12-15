// highlighter: animated from Lucide "highlighter" (ISC).
// Story — mark a passage. The nib rocks up, makes contact, then drags a swath of ink across the baseline.
// The back of the marker follows a shorter arc as the nib lifts off the far edge.
import { svg } from 'vulpes-icons/kit'
import penLine from './pen-line.icon.mjs'

const ink = (p, y) => ({ p, path: 'M3 ' + y + 'L15.2 ' + y, len: true, rest0: true })
const sweep = [[0, 0], [13, 0], [33, 100], [40, 100], [52, 0]]

export default {
  name: 'highlighter',
  source: { library: 'lucide', name: 'highlighter' },
  credit: { github: 'patton174', agent: 'Codex' },
  svg: svg([
    ink('edge', 20), ink('wash', 18.9),
    { p: 'pen', o: [3, 20], kids: [
      { p: 'tip', o: [3, 20], el: '<path d="m9 11-6 6v3h9l3-3"/>' },
      { p: 'barrel', o: [12, 14], el: '<path d="m22 12-4.6 4.6a2 2 0 0 1-2.8 0l-5.2-5.2a2 2 0 0 1 0-2.8L14 4"/>' }
    ] }
  ]),
  // The two writing tools test the same nib angle on hover.
  hover: penLine.hover,
  click: [
    { p: 'pen', prop: 'rotate', k: [[0, 0], [9, -14], [16, -9], [33, -28], [40, -32], [54, 2], [60, 0]] },
    { p: 'pen', prop: 'move', k: [[0, [0, 0]], [7, [-1, -2.7]], [13, [0, 0]], [33, [12.2, 0]], [40, [11, -3.2]], [54, [-.45, .2]], [60, [0, 0]]] },
    { p: 'pen', prop: 'scale', k: [[0, 100], [11, 87], [32, 79], [41, 78], [54, 102], [60, 100]] },
    { p: 'barrel', prop: 'move', k: [[0, [0, 0]], [9, [0, 0]], [15, [-.8, .8]], [31, [-.4, .4]], [37, [.35, -.35]], [45, [0, 0]]] },
    { p: 'edge', prop: 'draw', k: sweep },
    { p: 'wash', prop: 'draw', k: sweep },
    { p: 'wash', prop: 'opacity', k: [[0, 1], [12, .55], [49, .55], [55, 1]] }
  ],
  optical: { s: .94, dx: -.45, dy: 0 }
}
