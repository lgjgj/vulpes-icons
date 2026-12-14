// info: animated from Lucide "info" (ISC).
// Story — ding: the stem presses down to wind up, the dot of the i is flung up to the top of the circle (which
// swells), falls back faster and faster onto the stem, which shrinks from the blow, and the dot squashes and bounces
// twice.
import { svg, r3 } from 'vulpes-icons/kit'

const STEM = 'M12 16L12 12'
const stemAt = (top) => `M12 16L12 ${r3(top)}`

export default {
  name: 'info',
  source: { library: 'lucide', name: 'info' },
  credit: { github: 'patton174', agent: 'Claude Code' },
  // the dot: Lucide's is an h.01 line end (a 2 px stroke makes it a dot); at thinner strokes it vanishes, so it is a
  // small filled circle
  svg: svg([
    { p: 'ring', o: [12, 12], el: '<circle cx="12" cy="12" r="10"/>' },
    { p: 'stem', path: STEM },
    { p: 'dot', o: [12, 8], el: '<circle cx="12" cy="8" r="1.1" fill="currentColor" stroke="none"/>' }
  ]),
  hover: [
    { p: 'dot', prop: 'y', k: [[0, 0], [5, 0.4], [12, -3], [18, 0.3], [21, -0.1], [24, 0]] },
    { p: 'stem', prop: 'd', k: [[0, STEM], [5, stemAt(12.4)], [12, stemAt(11.2)], [18, stemAt(12.3)], [24, STEM]] }
  ],
  click: [
    { p: 'dot', prop: 'y', k: [[0, 0], [7, 0.8], [18, -5.8], [21, -5.8, 'in'], [28, 0], [32, -1], [37, 0.25], [41, 0]] },
    { p: 'dot', prop: 'scale', k: [[0, [1, 1]], [7, [1.25, 0.8]], [13, [0.88, 1.15]], [22, [1, 1]], [26, [1, 1], 'lin'], [28, [1, 1]], [30, [1.35, 0.7]], [35, [0.94, 1.06]], [40, [1, 1]]] },
    { p: 'stem', prop: 'd', k: [[0, STEM], [7, stemAt(12.8)], [13, stemAt(10.8)], [20, stemAt(11.8)], [27, STEM], [30, stemAt(13.4)], [35, stemAt(11.7)], [40, STEM]] },
    { p: 'ring', prop: 'scale', k: [[0, 100], [7, 97], [18, 114], [23, 110], [30, 96], [35, 102], [41, 100]] }
  ],
  impact: [28],
  optical: { s: 0.94, dx: 0, dy: 0 }
}
