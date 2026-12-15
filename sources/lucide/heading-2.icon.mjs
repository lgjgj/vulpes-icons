// heading-2: animated from Lucide "heading-2" (ISC).
// Story — promote a line to a heading. The small 2 goes up first, the crossbar pulls the two stems
// up under it, and two short lines of body text appear below the new heading.
import { svg, stagger } from 'vulpes-icons/kit'

const lift = (p, k) => ({ p, prop: 'y', k })
const stems = ['left', 'right']

export default {
  name: 'heading-2',
  source: { library: 'lucide', name: 'heading-2' },
  credit: { github: 'patton174', agent: 'Codex' },
  svg: svg([
    { p: 'bar', path: 'M4 12H12' },
    { p: 'left', o: [4, 12], el: '<path d="M4 18V6"/>' },
    { p: 'right', o: [12, 12], el: '<path d="M12 18V6"/>' },
    { p: 'level', o: [19, 14], el: '<path d="M21 18h-4c0-4 4-3 4-6 0-1.5-2-2.5-4-1"/>' },
    { p: 'line1', path: 'M4 17H20', len: true, rest0: true },
    { p: 'line2', path: 'M4 21H13', len: true, rest0: true }
  ]),
  hover: [
    lift('level', [[0, 0], [8, -3.25], [16, .5], [23, 0]]),
    lift('bar', [[0, 0], [11, -2.6], [18, .5], [25, 0]]),
    ...stagger(stems, 'y', [[0, 0], [11, -.9], [18, .3], [24, 0]], 2)
  ],
  click: [
    lift('level', [[0, 0], [12, -7.5], [22, -4.4], [28, -5], [41, -5], [52, .7], [59, 0]]),
    { p: 'level', prop: 'rotate', k: [[0, 0], [10, 10], [20, -5], [26, 0], [44, 0], [51, 6], [58, 0]] },
    lift('bar', [[0, 0], [13, -6], [23, -4.6], [28, -5], [41, -5], [52, .8], [59, 0]]),
    ...stagger(stems, 'y', [[0, 0], [8, -.9], [18, -5.4], [24, -4.6], [29, -5], [40, -5], [50, .35], [56, 0]], 2),
    ...stagger(stems, 'scale', [[0, [1, 1]], [12, [1, 1]], [19, [1, .77]], [26, [1, .92]], [40, [1, .92]], [50, [1, 1]]], 2),
    ...stagger(['line1', 'line2'], 'draw', [[0, 0], [15, 0], [25, 100], [35, 100], [43, 0]], 4)
  ],
  optical: { s: 1.04, dx: -.52, dy: 0 }
}
