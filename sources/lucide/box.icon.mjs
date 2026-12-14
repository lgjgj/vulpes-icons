// box: animated from Lucide "box" (ISC).
// Story — the spark in the box: something inside thumps the box from side to side, a star pops out, spins and
// twinkles in the upper-right corner, then drops back in, and the box sinks as it catches it.
import { svg, herm } from 'vulpes-icons/kit'

// each axis on its own rhythm (one Hermite curve each), combined into one move: xs and ys must start and end on the
// same frames
const move2 = (xs, ys) => {
  const hx = herm(xs), hy = herm(ys)
  return hx.map(([f, x], i) => [f, [x, hy[i][1]], 'lin'])
}
const CUBE = 'M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z'
const SPARK = 'M12 8.6Q12.55 10.45 14.4 11Q12.55 11.55 12 13.4Q11.45 11.55 9.6 11Q11.45 10.45 12 8.6Z'

export default {
  name: 'box',
  source: { library: 'lucide', name: 'box' },
  credit: { github: 'patton174', agent: 'Claude Code' },
  svg: svg([
    { p: 'cube', o: [12, 22], el: `<path d="${CUBE}"/><path d="M3.3 7L12 12L20.7 7M12 22L12 12"/>` },
    { p: 'spark', o: [12, 11], hidden: true, el: `<path d="${SPARK}" fill="currentColor"/>` }
  ]),
  hover: [{ p: 'cube', prop: 'rotate', k: [[0, 0], [5, -8], [10, 7], [15, -4], [19, 2], [23, 0]] }],
  click: [
    { p: 'cube', prop: 'rotate', k: [[0, 0], [4, -6], [8, 6], [12, -3], [16, 0], [19, -7, 'out'], [29, 3], [36, -1], [42, 0]] },
    { p: 'cube', prop: 'y', k: [[0, 0], [43, 0], [46, 0.7, 'out'], [52, 0]] },
    { p: 'spark', prop: 'opacity', k: [[0, 0], [15, 0], [17, 1], [40, 1], [46, 0]] },
    { p: 'spark', prop: 'scale', k: [[0, [0.3, 0.3]], [15, [0.3, 0.3]], [22, [1.35, 1.35]], [27, [1, 1]], [31, [1.2, 1.2]], [35, [1, 1]], [46, [0.4, 0.4]]] },
    { p: 'spark', prop: 'rotate', k: [[0, 0], [15, 0], [35, 90], [46, 135]] },
    { p: 'spark', prop: 'move', k: [[0, [0, 0]], ...move2([[15, 0, 0.9], [26, 7.5, 0], [36, 7.5, 0], [46, 0, -0.6]], [[15, 0, -1.7], [22, -8, 0], [28, -7.2, 0], [36, -7.7, 0], [46, 0, 1.2]])] }
  ],
  optical: { s: 0.96, dx: 0, dy: 0 }
}
