// download: animated from Lucide "download" (ISC).
// Story — download: the arrow lifts and dives into the tray, out of sight; a line under the tray fills from left to
// right and, when full, a check pops out; the check retracts, the line empties and the arrow drops back in from
// above.
import { svg } from 'vulpes-icons/kit'

const TRAY = 'M21 15L21 19A2 2 0 0 1 19 21L5 21A2 2 0 0 1 3 19L3 15'

export default {
  name: 'download',
  source: { library: 'lucide', name: 'download' },
  credit: { github: 'patton174', agent: 'Claude Code' },
  svg: svg([
    { p: 'arrow', o: [12, 9], el: '<path d="M12 15L12 3M7 10L12 15L17 10"/>' },
    { p: 'tray', o: [12, 21], el: `<path d="${TRAY}"/>` },
    { p: 'fill', path: 'M6.5 17.5L17.5 17.5', len: true, rest0: true },
    { p: 'ok', o: [12, 10], hidden: true, kids: [{ p: 'okp', path: 'M8.5 10.2L11 12.7L15.5 8.2', len: true, rest0: true }] }
  ]),
  hover: [
    { p: 'arrow', prop: 'y', k: [[0, 0], [6, -1], [13, 3.2], [18, -0.4], [22, 0]] },
    { p: 'tray', prop: 'y', k: [[0, 0], [11, 0], [14, 0.6], [20, 0]] }
  ],
  click: [
    { p: 'arrow', prop: 'y', k: [[0, 0], [6, -1.4, 'in'], [14, 5], [43, 5, 'lin'], [44, -7, 'out'], [54, 0]] },
    { p: 'arrow', prop: 'opacity', k: [[0, 1], [12, 1], [15, 0], [44, 0], [47, 1], [54, 1]] },
    { p: 'tray', prop: 'y', k: [[0, 0], [13, 0], [16, 1, 'out'], [23, 0], [52, 0], [54, 0.5], [58, 0]] },
    { p: 'fill', prop: 'draw', k: [[0, 0], [16, 0], [30, 100], [42, 100], [50, 0]] },
    { p: 'ok', prop: 'opacity', k: [[0, 0], [29, 0], [30, 1], [42, 1], [47, 0]] },
    { p: 'ok', prop: 'scale', k: [[0, [0.6, 0.6]], [30, [0.6, 0.6]], [36, [1.15, 1.15]], [40, [1, 1]], [47, [0.7, 0.7]]] },
    { p: 'okp', prop: 'draw', k: [[0, 0], [30, 0], [37, 100], [47, 100], [48, 0]] }
  ],
  impact: [14],
  optical: { s: 1.02, dx: 0, dy: -0.81 }
}
