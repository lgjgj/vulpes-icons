// circle-x: animated from Lucide "circle-x" (ISC).
// Story — mark it wrong: the two strokes retract, then are slashed on again, swish, swish, like marking a test, the
// circle jolting with each stroke; finally it shakes its head.
import { svg } from 'vulpes-icons/kit'

export default {
  name: 'circle-x',
  source: { library: 'lucide', name: 'circle-x' },
  credit: { github: 'patton174', agent: 'Claude Code' },
  svg: svg([
    {
      p: 'face',
      o: [12, 12],
      kids: [
        { p: 'ring', o: [12, 12], el: '<circle cx="12" cy="12" r="10"/>' },
        { p: 'g1', o: [12, 12], kids: [{ p: 's1', path: 'M9 9L15 15', len: true }] },
        { p: 'g2', o: [12, 12], kids: [{ p: 's2', path: 'M15 9L9 15', len: true }] }
      ]
    }
  ]),
  hover: [
    { p: 'g1', prop: 'rotate', k: [[0, 0], [7, 39], [13, -8], [18, 2], [22, 0]] },
    { p: 'g2', prop: 'rotate', k: [[0, 0], [7, -39], [13, 8], [18, -2], [22, 0]] },
    { p: 'ring', prop: 'scale', k: [[0, [1, 1]], [7, [0.96, 0.96]], [14, [1, 1]]] }
  ],
  click: [
    { p: 'ring', prop: 'scale', k: [[0, [1, 1]], [6, [0.95, 0.95]], [12, [1, 1]]] },
    { p: 's1', prop: 'draw', k: [[0, 100], [7, 0], [12, 0, 'in'], [18, 100]] },
    { p: 's2', prop: 'draw', k: [[0, 100], [2, 100], [9, 0], [24, 0, 'in'], [30, 100]] },
    { p: 'g1', prop: 'move', k: [[0, [0, 0]], [7, [0, 0], 'lin'], [8, [-5, -5]], [12, [-5, -5], 'in'], [18, [0, 0]]] },
    { p: 'g2', prop: 'move', k: [[0, [0, 0]], [9, [0, 0], 'lin'], [10, [5, -5]], [24, [5, -5], 'in'], [30, [0, 0]]] },
    { p: 'g1', prop: 'opacity', k: [[0, 1], [6, 1], [7, 0], [12, 0, 'lin'], [13, 1], [51, 1]] },
    { p: 'g2', prop: 'opacity', k: [[0, 1], [8, 1], [9, 0], [24, 0, 'lin'], [25, 1], [51, 1]] },
    { p: 'face', prop: 'move', k: [[0, [0, 0]], [18, [0, 0]], [20, [0.9, 0.9]], [24, [0, 0]], [30, [0, 0]], [32, [-0.9, 0.9]], [36, [0, 0]], [39, [-1.3, 0]], [42, [1.1, 0]], [45, [-0.7, 0]], [48, [0.35, 0]], [51, [0, 0]]] }
  ],
  impact: [18, 30],
  optical: { s: 0.94, dx: 0, dy: 0 }
}
