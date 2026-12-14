// trash-2: animated from Lucide "trash-2" (ISC).
// Story — throw it away: the lid swings wide open to the back left (up to 40°, lifting); a crumpled ball is tossed in
// from the upper right in an arc and drops into the can; the lid slams back, the can squashes and wobbles twice, the
// two lines inside shrinking and springing back.
import { part, svg } from 'vulpes-icons/kit'

// the two lines inside the can
const LINE = (x, a = 11, b = 17) => `M${x} ${a}L${x} ${b}`

export default {
  name: 'trash-2',
  source: { library: 'lucide', name: 'trash-2' },
  credit: { github: 'patton174', agent: 'Claude Code' },
  svg: svg([
    { p: 'lid', o: [3, 6], el: '<path d="M3 6h18M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>' },
    {
      p: 'can',
      o: [12, 22],
      el: '<path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"/>',
      kids: [
        { p: 'l1', path: 'M10 11L10 17' },
        { p: 'l2', path: 'M14 11L14 17' }
      ]
    }
  ]) + part({ p: 'ball', o: [12, 3], el: '<circle cx="12" cy="3" r="1.7"/>', hidden: true }),
  hover: [
    { p: 'lid', prop: 'rotate', k: [[0, 0, 'out'], [8, -24], [15, 5], [21, 0]] },
    { p: 'lid', prop: 'y', k: [[0, 0], [8, -1.6], [15, 0.2], [21, 0]] }
  ],
  click: [
    // opening is eased in and out (an "out" curve jumped from 0.15 to 1.6 units/frame at frame 7); closing speeds up
    // into the can (the sudden stop at frame 32 is the hit, listed in impact)
    { p: 'lid', prop: 'rotate', k: [[0, 0], [6, 6], [16, -42], [27, -42, 'in'], [32, 5], [37, -3], [42, 1], [46, 0]] },
    { p: 'lid', prop: 'y', k: [[0, 0], [6, 0.4], [16, -2.8], [27, -2.8], [32, 0.4], [38, 0]] },
    // the ball comes in from the upper right (the lid opens to the left, so it never passes through the lid): it
    // floats up a little, then drops faster and faster into the can, fading below the rim
    { p: 'ball', prop: 'opacity', k: [[0, 0], [11, 0], [14, 1], [25, 1], [28, 0]] },
    { p: 'ball', prop: 'scale', k: [[0, 100], [11, 40, 'out'], [16, 100], [28, 100]] },
    { p: 'ball', prop: 'move', k: [[0, [0, 0]], [11, [9.5, -1.5], 'out'], [17, [7, -4.5], 'in'], [27, [-0.5, 12]], [28, [0, 0]]] },
    { p: 'can', prop: 'scale', k: [[0, [1, 1]], [32, [1, 1], 'out'], [36, [1.08, 0.84]], [42, [0.96, 1.06]], [47, [1.01, 0.98]], [52, [1, 1]]] },
    { p: 'can', prop: 'rotate', k: [[0, 0], [33, 0], [36, -5], [40, 4], [44, -2], [48, 0]] },
    { p: 'l1', prop: 'd', k: [[0, LINE(10)], [32, LINE(10), 'out'], [36, LINE(10, 13.5, 15.5)], [42, LINE(10, 10, 18)], [48, LINE(10)]] },
    { p: 'l2', prop: 'd', k: [[0, LINE(14)], [32, LINE(14), 'out'], [36, LINE(14, 13.5, 15.5)], [42, LINE(14, 10, 18)], [48, LINE(14)]], delay: 2 }
  ],
  impact: [32],
  optical: { s: 0.837, dx: 0, dy: 0 }
}
