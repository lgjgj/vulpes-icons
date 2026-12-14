// bell: animated from Lucide "bell" (ISC). The same motion as the Tabler "bell", so the two libraries match.
// Story — it rings: the bell tips back, then swings right and left in shrinking arcs from its top; the clapper lags
// behind, swinging against the bell; at each of the first two swings a sound wave (the arcs of Lucide's own
// "bell-ring") is drawn on that side and taken back.
import { svg, herm } from 'vulpes-icons/kit'

export default {
  name: 'bell',
  source: { library: 'lucide', name: 'bell' },
  credit: { github: 'patton174', agent: 'Claude Code' },
  svg: svg([
    {
      p: 'bell',
      o: [12, 2],
      el: '<path d="M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326"/>',
      kids: [{ p: 'clapper', o: [12, 2], el: '<path d="M10.268 21a2 2 0 0 0 3.464 0"/>' }]
    },
    { p: 'waveR', path: 'M22 8c0-2.3-.8-4.3-2-6', len: true, rest0: true },
    { p: 'waveL', path: 'M2 8c0-2.3.8-4.3 2-6', len: true, rest0: true }
  ]),
  hover: [
    { p: 'bell', prop: 'rotate', k: [[0, 0], [5, -4], [12, 12], [18, -4], [24, 0]] },
    { p: 'clapper', prop: 'rotate', k: [[0, 0], [6, 3], [13, -8], [19, 5], [25, 0]] }
  ],
  click: [
    { p: 'bell', prop: 'rotate', k: [[0, 0], ...herm([[6, -6, 0], [13, 22, 0], [20, -17, 0], [27, 11, 0], [33, -6, 0], [38, 3, 0], [44, 0, 0]])] },
    { p: 'clapper', prop: 'rotate', k: [[0, 0], ...herm([[8, 5, 0], [15, -14, 0], [22, 12, 0], [29, -8, 0], [35, 4, 0], [41, -1.5, 0], [47, 0, 0]])] },
    { p: 'waveR', prop: 'draw', k: [[0, 0], [9, 0], [15, 100], [22, 100], [28, 0]] },
    { p: 'waveL', prop: 'draw', k: [[0, 0], [16, 0], [22, 100], [29, 100], [35, 0]] }
  ]
}
