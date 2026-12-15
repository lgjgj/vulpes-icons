// save: animated from Lucide "save" (ISC).
// Story — the metal shutter slides across. The label retracts into the disk, a check is written in its
// place, and the shutter slides home just before the label comes back.
import { svg } from 'vulpes-icons/kit'

export default {
  name: 'save',
  source: { library: 'lucide', name: 'save' },
  credit: { github: 'patton174', agent: 'Codex' },
  svg: svg([
    { p: 'case', o: [12, 21],
      el: '<path d="M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z"/>',
      kids: [
        { p: 'shutter', o: [7, 3], el: '<path d="M7 3v4a1 1 0 0 0 1 1h7"/>' },
        { p: 'label', o: [12, 21], el: '<path d="M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7"/>' },
        { p: 'check', path: 'M7.8 14.3L10.7 17.1L16.4 11.4', len: true, rest0: true }
      ] }
  ]),
  hover: [
    { p: 'shutter', prop: 'x', k: [[0, 0], [9, 3.3], [17, -.45], [24, 0]] },
    { p: 'label', prop: 'scale', k: [[0, [1, 1]], [11, [1, .78]], [18, [1, 1.05]], [25, [1, 1]]] }
  ],
  click: [
    { p: 'shutter', prop: 'x', k: [[0, 0], [10, 3.8], [16, 3.2], [33, 3.2], [43, -.6], [50, 0]] },
    { p: 'label', prop: 'scale', k: [[0, [1, 1]], [14, [1, .02]], [39, [1, .02]], [50, [1, 1.09]], [57, [1, 1]]] },
    { p: 'label', prop: 'opacity', k: [[0, 1], [9, 1], [14, 0], [39, 0], [44, 1]] },
    { p: 'check', prop: 'draw', k: [[0, 0], [14, 0], [19, 30, 'lin'], [25, 100], [36, 100], [42, 0]] },
    { p: 'case', prop: 'scale', k: [[0, [1, 1]], [10, [1.05, .91]], [19, [.98, 1.04]], [26, [1, 1]], [44, [1.02, .96]], [52, [1, 1]]] }
  ],
  optical: { s: .92, dx: 0, dy: 0 }
}
