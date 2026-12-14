// upload: animated from Lucide "upload" (ISC). The mirror of "download"'s story, so the two match.
// Story — sent up: the arrow dips, launches out of the tray and off the top (the tray kicks down), the tray fills
// with a progress line and a check mark, then a fresh arrow rises back into place from below and the tray bumps.
import { svg } from 'vulpes-icons/kit'

export default {
  name: 'upload',
  source: { library: 'lucide', name: 'upload' },
  credit: { github: 'patton174', agent: 'Claude Code' },
  svg: svg([
    { p: 'arrow', o: [12, 9], el: '<path d="M12 3L12 15M17 8L12 3L7 8"/>' },
    { p: 'tray', o: [12, 21], el: '<path d="M21 15L21 19A2 2 0 0 1 19 21L5 21A2 2 0 0 1 3 19L3 15"/>' },
    { p: 'fill', path: 'M6.5 17.5L17.5 17.5', len: true, rest0: true },
    { p: 'ok', o: [12, 10], hidden: true, kids: [{ p: 'okp', path: 'M8.5 10.2L11 12.7L15.5 8.2', len: true, rest0: true }] }
  ]),
  impact: [14],
  hover: [
    { p: 'arrow', prop: 'y', k: [[0, 0], [6, 1], [13, -3.2], [18, 0.4], [22, 0]] },
    { p: 'tray', prop: 'y', k: [[0, 0], [6, 0], [10, 0.6], [16, 0]] }
  ],
  click: [
    { p: 'arrow', prop: 'y', k: [[0, 0], [6, 1.4, 'in'], [14, -5], [43, -5, 'lin'], [44, 7, 'out'], [54, 0]] },
    { p: 'arrow', prop: 'opacity', k: [[0, 1], [10, 1], [14, 0], [44, 0], [47, 1], [54, 1]] },
    { p: 'tray', prop: 'y', k: [[0, 0], [6, 0], [9, 0.9, 'out'], [16, 0], [52, 0], [54, 0.5], [58, 0]] },
    { p: 'fill', prop: 'draw', k: [[0, 0], [16, 0], [30, 100], [42, 100], [50, 0]] },
    { p: 'ok', prop: 'opacity', k: [[0, 0], [29, 0], [30, 1], [42, 1], [47, 0]] },
    { p: 'ok', prop: 'scale', k: [[0, [0.6, 0.6]], [30, [0.6, 0.6]], [36, [1.15, 1.15]], [40, [1, 1]], [47, [0.7, 0.7]]] },
    { p: 'okp', prop: 'draw', k: [[0, 0], [30, 0], [37, 100], [47, 100], [48, 0]] }
  ]
}
