// file-text: animated from Lucide "file-text" (ISC).
// Story — a fresh page to write on: the sheet presses down to wind up, then is picked up, tilting left and rising,
// while its three lines retract; it slaps back down on the desk (squashed) and the three lines are written one after
// another from left to right.
import { svg, stagger } from 'vulpes-icons/kit'

// the lines retract and are written again: all retract together (frames 0–6), line i starts at at + i·gap and takes
// len frames (its track ends when it is drawn)
const rewrite = (ps, at, gap, len = 12) => ps.map((p, i) => ({ p, prop: 'draw', k: [[0, 100], [6, 0], [at + i * gap, 0], [at + i * gap + len, 100]] }))
// Lucide's paths, copied (relative coordinates made absolute where a path is split into parts)
const PAGE = 'M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z'
const FOLD = 'M14 2v5a1 1 0 0 0 1 1h5'

export default {
  name: 'file-text',
  source: { library: 'lucide', name: 'file-text' },
  credit: { github: 'patton174', agent: 'Claude Code' },
  svg: svg([
    {
      p: 'page',
      o: [12, 22],
      el: `<path d="${PAGE}"/><path d="${FOLD}"/>`,
      kids: [
        { p: 'l1', path: 'M8 9L10 9', len: true },
        { p: 'l2', path: 'M8 13L16 13', len: true },
        { p: 'l3', path: 'M8 17L16 17', len: true }
      ]
    }
  ]),
  hover: [
    { p: 'page', prop: 'rotate', k: [[0, 0], [8, -10], [16, 3.5], [21, -1], [25, 0]] },
    ...stagger(['l1', 'l2', 'l3'], 'x', [[0, 0], [6, 1], [12, -0.3], [16, 0]], 3)
  ],
  click: [
    { p: 'page', prop: 'y', k: [[0, 0], [7, 0.8], [18, -5], [22, -5.3, 'in'], [28, 0], [32, -0.9], [37, 0.25], [42, 0]] },
    { p: 'page', prop: 'rotate', k: [[0, 0], [7, 1.5], [18, -8], [22, -8.5, 'in'], [28, 0], [32, 1.4], [37, -0.4], [42, 0]] },
    // after the third line is written (frame 47) the sheet jolts once more: the last frame must not be a drawing
    // frame (a line drawn to the very last frame ends 6 pixels off the original)
    { p: 'page', prop: 'scale', k: [[0, [1, 1]], [7, [1.03, 0.96]], [16, [0.98, 1.03]], [26, [1, 1], 'lin'], [28, [1, 1]], [30, [1.05, 0.93]], [36, [0.99, 1.01]], [42, [1, 1]], [47, [1, 1]], [50, [1.015, 0.98]], [55, [1, 1]]] },
    ...rewrite(['l1', 'l2', 'l3'], 27, 5, 10)
  ],
  impact: [28],
  optical: { s: 0.837, dx: 0, dy: 0 }
}
