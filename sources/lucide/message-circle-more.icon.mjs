// message-circle-more: animated from Lucide "message-circle-more" (ISC).
// Story — talk: the bubble shrinks around its tail, then swells and tilts, like opening its mouth; the three dots
// inside jump twice, like someone typing.
import { svg, stagger } from 'vulpes-icons/kit'

export default {
  name: 'message-circle-more',
  source: { library: 'lucide', name: 'message-circle-more' },
  credit: { github: 'patton174', agent: 'Claude Code' },
  // Lucide's dots are h.01 line ends that a 2 px stroke rounds into dots; at thinner strokes they vanish, so they are
  // small filled circles (2.2 across)
  svg: svg([
    {
      p: 'bub',
      o: [3, 21],
      el: '<path d="M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092a10 10 0 1 0-4.777-4.719"/>',
      kids: [
        { p: 'd0', o: [8, 12], el: '<circle cx="8" cy="12" r="1.1" fill="currentColor" stroke="none"/>' },
        { p: 'd1', o: [12, 12], el: '<circle cx="12" cy="12" r="1.1" fill="currentColor" stroke="none"/>' },
        { p: 'd2', o: [16, 12], el: '<circle cx="16" cy="12" r="1.1" fill="currentColor" stroke="none"/>' }
      ]
    }
  ]),
  hover: stagger(['d0', 'd1', 'd2'], 'y', [[0, 0], [6, -2.9], [12, 0.4], [16, 0]], 4),
  click: [
    { p: 'bub', prop: 'scale', k: [[0, 100], [7, 87.5], [17, 120], [25, 95], [31, 102.5], [37, 100]] },
    { p: 'bub', prop: 'rotate', k: [[0, 0], [7, 5], [17, -7.5], [25, 3.75], [31, -1.25], [36, 0]] },
    // the hover moves the dots' y too: no delays, each dot's keys start 4 frames later, its first leg stretched to
    // match
    ...['d0', 'd1', 'd2'].map((p, i) => ({ p, prop: 'y', k: [[0, 0], [8 + 4 * i, 0.5], [14 + 4 * i, -2.6], [20 + 4 * i, 0.4], [24 + 4 * i, 0], [29 + 4 * i, -1.8], [34 + 4 * i, 0.3], [38 + 4 * i, 0]] }))
  ],
  optical: { s: 0.92, dx: 0, dy: 0 }
}
