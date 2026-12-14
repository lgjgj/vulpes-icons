// loader-circle: animated from Lucide "loader-circle" (ISC).
// Story — working on it: the arc winds back, then spins two full turns, tightening (shorter) while it is fastest
// and opening up again as it slows down.
import { svg, herm } from 'vulpes-icons/kit'

export default {
  name: 'loader-circle',
  source: { library: 'lucide', name: 'loader-circle' },
  credit: { github: 'patton174', agent: 'Claude Code' },
  svg: svg([{ p: 'spin', o: [12, 12], kids: [{ p: 'arc', path: 'M21 12a9 9 0 1 1-6.219-8.56', len: true }] }]),
  sym: { spin: 360 },
  // the same hover as rotate-cw: a wind-back, a short turn forward, back to rest
  hover: [{ p: 'spin', prop: 'rotate', k: [[0, 0], [6, -14], [17, 26], [22, -4], [26, 0]] }],
  click: [
    { p: 'spin', prop: 'rotate', k: [[0, 0], ...herm([[8, -30, 0], [16, 60, 26], [40, 732, 0], [47, 716, 0], [53, 722, 0], [58, 720, 0]])] },
    { p: 'arc', prop: 'draw', k: [[0, 100], [16, 100], [28, 45], [44, 100]] }
  ]
}
