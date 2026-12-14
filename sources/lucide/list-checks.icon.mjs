// list-checks: animated from Lucide "list-checks" (ISC).
// Story — tick them off one by one: the two checks slide off to the left; the first slides back in from the left,
// drawing itself as it comes, grows as it lands in place and knocks its row to the right; the second follows, and
// finally the middle row moves too.
import { svg, stagger } from 'vulpes-icons/kit'

export default {
  name: 'list-checks',
  source: { library: 'lucide', name: 'list-checks' },
  credit: { github: 'patton174', agent: 'Claude Code' },
  svg: svg([
    { p: 'l1', path: 'M13 5L21 5' },
    { p: 'l2', path: 'M13 12L21 12' },
    { p: 'l3', path: 'M13 19L21 19' },
    { p: 'g1', o: [6, 7], kids: [{ p: 'c1', path: 'M3 7L5 9L9 5', len: true }] },
    { p: 'g2', o: [6, 17], kids: [{ p: 'c2', path: 'M3 17L5 19L9 15', len: true }] }
  ]),
  hover: [
    ...stagger(['g1', 'g2'], 'y', [[0, 0], [5, 0.5], [11, -2.6], [17, 0.3], [21, 0]], 4),
    ...stagger(['g1', 'g2'], 'scale', [[0, 100], [5, 90], [11, 112], [17, 98], [21, 100]], 4)
  ],
  click: [
    { p: 'c1', prop: 'draw', k: [[0, 100], [6, 0], [10, 0], [20, 100]] },
    { p: 'c2', prop: 'draw', k: [[0, 100], [6, 0], [18, 0], [28, 100]] },
    { p: 'g1', prop: 'x', k: [[0, 0], [6, -5.5], [10, -5.5], [20, 0.6], [25, -0.2], [29, 0]] },
    { p: 'g2', prop: 'x', k: [[0, 0], [6, -5.5], [18, -5.5], [28, 0.6], [33, -0.2], [37, 0]] },
    { p: 'g1', prop: 'scale', k: [[0, 100], [18, 100], [21, 128], [26, 95], [31, 100]] },
    { p: 'g2', prop: 'scale', k: [[0, 100], [26, 100], [29, 128], [34, 95], [39, 100]] },
    { p: 'l1', prop: 'x', k: [[0, 0], [19, 0], [23, 2.2], [29, -0.3], [33, 0]] },
    { p: 'l3', prop: 'x', k: [[0, 0], [27, 0], [31, 2.2], [37, -0.3], [41, 0]] },
    { p: 'l2', prop: 'x', k: [[0, 0], [33, 0], [37, 1.4], [42, -0.2], [45, 0]] }
  ],
  optical: { s: 1.06, dx: 0, dy: -0.95 }
}
