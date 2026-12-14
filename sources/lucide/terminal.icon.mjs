// terminal: animated from Lucide "terminal" (ISC).
// Story — type a command: the line is deleted down to the cursor, which blinks; a command is typed chunk by chunk,
// Enter — the prompt jolts, the line scrolls up and away, and a new line is typed in chunks.
import { svg, r3 } from 'vulpes-icons/kit'

const CUR = (x1) => `M12 19L${r3(x1)} 19`

export default {
  name: 'terminal',
  source: { library: 'lucide', name: 'terminal' },
  credit: { github: 'patton174', agent: 'Claude Code' },
  svg: svg([
    { p: 'prompt', o: [7, 11], el: '<path d="M4 17L10 11L4 5"/>' },
    { p: 'curg', o: [16, 19], kids: [{ p: 'cur', path: CUR(20) }] },
    { p: 'old', o: [16, 19], hidden: true, el: `<path d="${CUR(20)}"/>` }
  ]),
  hover: [
    { p: 'cur', prop: 'd', k: [[0, CUR(20)], [3, CUR(17.5)], [5, CUR(17.5)], [8, CUR(15)], [11, CUR(15)], [14, CUR(17.5)], [15, CUR(17.5)], [18, CUR(20)], [22, CUR(20)]] },
    { p: 'prompt', prop: 'x', k: [[0, 0], [17, 0], [19, 0.9], [23, 0]] }
  ],
  click: [
    {
      p: 'cur',
      prop: 'd',
      k: [[0, CUR(20)], [8, CUR(13.2)], [13, CUR(13.2)], [15, CUR(15)], [17, CUR(15)], [19, CUR(16.6)], [20, CUR(16.6)], [23, CUR(20)], [27, CUR(20), 'lin'], [28, CUR(12.01)], [32, CUR(12.01)], [35, CUR(14.5)], [37, CUR(14.5)], [40, CUR(17.2)], [41, CUR(17.2)], [45, CUR(20)]]
    },
    { p: 'curg', prop: 'opacity', k: [[0, 1], [9, 1], [10, 0.15], [12, 1], [27, 1, 'lin'], [28, 0], [30, 0], [31, 1], [48, 1]] },
    { p: 'old', prop: 'opacity', k: [[0, 0], [27, 0, 'lin'], [28, 1], [31, 1], [39, 0]] },
    { p: 'old', prop: 'move', k: [[0, [0, 0]], [28, [0, 0]], [39, [0, -6.5]]] },
    { p: 'prompt', prop: 'x', k: [[0, 0], [25, 0], [27, 1.6], [31, -0.3], [34, 0]] }
  ],
  optical: { s: 1.19, dx: 0, dy: 0.04 }
}
