// sun: animated from Lucide "sun" (ISC).
// Story — sunrise: the rays retract one by one clockwise and the sun sinks; it rises again from below and brightens,
// and the rays shoot out one after another clockwise, turning half a step as they go.
import { svg } from 'vulpes-icons/kit'

// eight rays, clockwise from the top, each drawn from the inside out
// coordinates copied from Lucide (4.93 / 6.34 / 17.66 / 19.07): computed from the radius they would be 0.003 off and
// the still picture would not match
const RAYS = ['M12 4L12 2', 'M17.66 6.34L19.07 4.93', 'M20 12L22 12', 'M17.66 17.66L19.07 19.07', 'M12 20L12 22', 'M6.34 17.66L4.93 19.07', 'M4 12L2 12', 'M6.34 6.34L4.93 4.93']
const RAY = (i) => RAYS[i]
const rayKeys = (i, tail) => [[0, 100], ...(i > 0 ? ([[i, 100]]) : []), ...tail]

export default {
  name: 'sun',
  source: { library: 'lucide', name: 'sun' },
  credit: { github: 'patton174', agent: 'Claude Code' },
  svg: svg([
    { p: 'core', o: [12, 12], el: '<circle cx="12" cy="12" r="4"/>' },
    { p: 'rays', o: [12, 12], kids: Array.from({ length: 8 }, (_, i) => ({ p: 'r' + i, path: RAY(i), len: true })) }
  ]),
  hover: [
    { p: 'rays', prop: 'rotate', k: [[0, 0], [18, 45]] },
    ...Array.from({ length: 8 }, (_, i) => ({ p: 'r' + i, prop: 'draw', k: rayKeys(i, [[i + 3, 45], [i + 7, 100]]) })),
    { p: 'core', prop: 'scale', k: [[0, [1, 1]], [6, [0.9, 0.9]], [13, [1.12, 1.12]], [20, [1, 1]]] }
  ],
  click: [
    ...Array.from({ length: 8 }, (_, i) => ({ p: 'r' + i, prop: 'draw', k: rayKeys(i, [[i + 4, 0], [26 + 2 * i, 0], [31 + 2 * i, 100]]) })),
    { p: 'rays', prop: 'rotate', k: [[0, 0], [24, 0], [46, 45]] },
    { p: 'core', prop: 'move', k: [[0, [0, 0]], [8, [0, 0]], [16, [0, 5.5], 'lin'], [17, [0, 6]], [27, [0, -0.6]], [31, [0, 0]]] },
    { p: 'core', prop: 'opacity', k: [[0, 1], [9, 1], [16, 0], [18, 0], [22, 1], [52, 1]] },
    { p: 'core', prop: 'scale', k: [[0, [1, 1]], [8, [1.06, 1.06]], [16, [0.8, 0.8]], [18, [0.8, 0.8]], [27, [1.12, 1.12]], [33, [1, 1]], [44, [1, 1]], [47, [1.08, 1.08]], [52, [1, 1]]] }
  ],
  sym: { rays: 45 },
  optical: { s: 0.96, dx: 0, dy: 0 }
}
