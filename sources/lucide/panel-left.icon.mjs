// panel-left: animated from Lucide "panel-left" (ISC).
// Story — collapse: the divider winds up to the right, slides all the way left and hits the frame (which bulges out
// from the blow), bounces and stops; then it slides back, overshoots a little and settles.
import { svg } from 'vulpes-icons/kit'

export default {
  name: 'panel-left',
  source: { library: 'lucide', name: 'panel-left' },
  credit: { github: 'patton174', agent: 'Claude Code' },
  // the frame scales around its right edge (21, 12): the left edge is the one hit, so it bulges out to the left
  svg: svg([
    { p: 'frame', o: [21, 12], el: '<rect width="18" height="18" x="3" y="3" rx="2"/>' },
    { p: 'bar', o: [9, 12], el: '<path d="M9 3v18"/>' }
  ]),
  hover: [{ p: 'bar', prop: 'x', k: [[0, 0], [9, -2.8], [16, 0.6], [22, 0]] }],
  click: [
    // wind up → speed into the left edge (−5.4, the hit) → bounce back a little → pause → slide back, overshoot,
    // settle
    { p: 'bar', prop: 'x', k: [[0, 0], [6, 0.9, 'in'], [16, -5.4], [20, -4.7], [26, -4.9], [37, 0.9], [43, -0.25], [48, 0]] },
    // bulges at the moment of the hit: two straight frames (fast from the start), then eases back
    { p: 'frame', prop: 'scale', k: [[0, [1, 1]], [16, [1, 1], 'lin'], [18, [1.045, 0.975]], [24, [0.99, 1.008]], [30, [1, 1]]] }
  ],
  impact: [16],
  optical: { s: 0.93, dx: 0, dy: 0 }
}
