// pen-line: animated from Lucide "pen-line" (ISC).
// Story — rename: the line underneath retracts, the pen lifts high and comes down, writing stroke by stroke as it
// moves right, the line drawn behind it from left to right; done, the pen flicks back and settles.
import { svg } from 'vulpes-icons/kit'

export default {
  name: 'pen-line',
  source: { library: 'lucide', name: 'pen-line' },
  credit: { github: 'patton174', agent: 'Claude Code' },
  svg: svg([
    { p: 'pen', o: [2.6, 21.4], el: '<path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"/>' },
    { p: 'line', path: 'M13 21L21 21', len: true }
  ]),
  hover: [{ p: 'pen', prop: 'rotate', k: [[0, 0], [6, -10], [14, 6], [20, -1.5], [24, 0]] }],
  click: [
    // the track ends when the line is drawn (it does not hold at "dash = full length": the line end's antialiasing
    // would differ from the original by a few pixels)
    { p: 'line', prop: 'draw', k: [[0, 100], [7, 0], [13, 0, 'lin'], [37, 100]] },
    { p: 'pen', prop: 'rotate', k: [[0, 0], [8, -18], [13, -6], [17, -11], [21, -5], [25, -10], [29, -4], [33, -8], [37, 0], [42, 4], [47, 0]] },
    { p: 'pen', prop: 'x', k: [[0, 0], [13, 0], [37, 2.5], [47, 0]] }
  ],
  optical: { s: 0.98, dx: 0, dy: 0 }
}
