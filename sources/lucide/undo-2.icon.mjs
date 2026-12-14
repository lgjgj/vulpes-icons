// undo-2: animated from Lucide "undo-2" (ISC).
// Story — pull it back: the arrow gives way to the right, then yanks hard to the left (the head opens, the top line
// stretches); a pause, it lets go and springs back, overshoots a little and settles, the head shrinking and swelling.
import { svg, r3 } from 'vulpes-icons/kit'

// the start of the top line follows the arrow (x = how far the arrow moved); the curve stays put
const BODY = (x) => `M${r3(4 + x)} 9h${r3(10.5 - x)}a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1 -5.5 5.5H11`

export default {
  name: 'undo-2',
  source: { library: 'lucide', name: 'undo-2' },
  credit: { github: 'patton174', agent: 'Claude Code' },
  svg: svg([
    {
      p: 'all',
      o: [12, 12],
      kids: [
        { p: 'head', o: [6.5, 9], el: '<path d="M9 14L4 9L9 4"/>' },
        { p: 'body', path: 'M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1 -5.5 5.5H11', len: true }
      ]
    }
  ]),
  hover: [
    { p: 'head', prop: 'x', k: [[0, 0], [7, 0.8], [15, -2.6], [20, 0.4], [24, 0]] },
    { p: 'body', prop: 'd', k: [[0, BODY(0)], [7, BODY(0.8)], [15, BODY(-2.6)], [20, BODY(0.4)], [24, BODY(0)]] }
  ],
  click: [
    { p: 'head', prop: 'x', k: [[0, 0], [7, 1.2], [18, -4.8], [22, -4.8], [30, 0.9], [35, -0.35], [40, 0]] },
    { p: 'body', prop: 'd', k: [[0, BODY(0)], [7, BODY(1.2)], [18, BODY(-4.8)], [22, BODY(-4.8)], [30, BODY(0.9)], [35, BODY(-0.35)], [40, BODY(0)]] },
    { p: 'head', prop: 'scale', k: [[0, 100], [7, 92], [18, 115], [22, 115], [30, 94], [36, 103], [42, 100]] }
  ],
  optical: { s: 1.1, dx: 0, dy: -0.43 }
}
