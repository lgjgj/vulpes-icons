// notebook-pen: animated from Lucide "notebook-pen" (ISC).
// Story — write it down: the pen lifts high and comes down on the notebook (which sinks under it) and writes a wavy
// line across, the tip going up and down; then the pen lifts and swings back, the binding on the left shivers from
// top to bottom, and the writing goes.
import { svg, stagger } from 'vulpes-icons/kit'

export default {
  name: 'notebook-pen',
  source: { library: 'lucide', name: 'notebook-pen' },
  credit: { github: 'patton174', agent: 'Claude Code' },
  svg: svg([
    { p: 'book', o: [12, 22], el: '<path d="M13.4 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7.4"/>' },
    { p: 'r1', o: [4, 6], el: '<path d="M2 6h4"/>' },
    { p: 'r2', o: [4, 10], el: '<path d="M2 10h4"/>' },
    { p: 'r3', o: [4, 14], el: '<path d="M2 14h4"/>' },
    { p: 'r4', o: [4, 18], el: '<path d="M2 18h4"/>' },
    // the line written: two waves from (8,16) to (12,16); not there at rest
    { p: 'ink', path: 'M8 16c.7-.9 1.3-.9 2 0s1.3.9 2 0', len: true, rest0: true },
    // the pen has two layers: the outer one travels (down onto the page, across), the inner one moves the tip up and
    // down and tilts it; both turn around the tip (12.3, 11.7)
    {
      p: 'penMove',
      o: [12.3, 11.7],
      kids: [
        {
          p: 'pen',
          o: [12.3, 11.7],
          el: '<path d="M21.378 5.626a1 1 0 1 0-3.004-3.004l-5.01 5.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z"/>'
        }
      ]
    }
  ]),
  hover: [
    { p: 'penMove', prop: 'move', k: [[0, [0, 0]], [8, [1.3, -1.3]], [16, [-0.5, 0.5]], [24, [0, 0]]] },
    { p: 'pen', prop: 'rotate', k: [[0, 0], [8, -12], [16, 4], [24, 0]] },
    ...stagger(['r1', 'r2', 'r3', 'r4'], 'x', [[0, 0], [6, -0.8], [12, 0.25], [16, 0]], 2, 4)
  ],
  click: [
    // lift → come down at (8,16) (faster, hitting the paper) → write across at a steady speed to (12,16) → lift,
    // swing past → settle
    { p: 'penMove', prop: 'move', k: [[0, [0, 0]], [7, [1.4, -1.6], 'in'], [17, [-4.3, 4.3], 'lin'], [31, [-0.3, 4.3]], [41, [1.1, -1.1]], [47, [-0.25, 0.25]], [53, [0, 0]]] },
    { p: 'pen', prop: 'y', k: [[0, 0], [17, 0], [20.5, -0.75], [24, 0], [27.5, 0.75], [31, 0]] },
    { p: 'pen', prop: 'rotate', k: [[0, 0], [7, -16], [17, 6], [31, 6], [41, -10], [47, 3], [53, 0]] },
    { p: 'ink', prop: 'draw', k: [[0, 0], [17, 0, 'lin'], [31, 100], [42, 100], [50, 0]] },
    { p: 'book', prop: 'scale', k: [[0, [1, 1]], [17, [1, 1], 'lin'], [19, [1.04, 0.94]], [25, [0.99, 1.02]], [31, [1, 1]]] },
    // no delay on the binding (during a delay a hand-over keeps it frozen as the hover left it): its first key is
    // stretched to the frame where it starts to shiver
    ...['r1', 'r2', 'r3', 'r4'].map((p, i) => ({ p, prop: 'x', k: [[0, 0], [33 + 3 * i, 0], [37 + 3 * i, -1.4], [43 + 3 * i, 0.4], [48 + 3 * i, 0]] }))
  ],
  impact: [17],
  optical: { s: 0.837, dx: 0, dy: 0 }
}
