// rocket: animated from Lucide "rocket" (ISC).
// Story — lift off: the rocket shakes a few times and sits back, its flame shrinking and swelling; then it flies off
// faster and faster out of the upper-right corner, fading, comes back in from the lower left, slowing all the way,
// overshoots a little and settles.
import { svg, herm2 } from 'vulpes-icons/kit'

export default {
  name: 'rocket',
  source: { library: 'lucide', name: 'rocket' },
  credit: { github: 'patton174', agent: 'Claude Code' },
  svg: svg([
    {
      p: 'ship',
      o: [12, 12],
      kids: [
        {
          p: 'body',
          o: [13, 11],
          el: '<path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"/><path d="M9 12a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.4 22.4 0 0 1-4 2z"/><path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 .05 5 .05"/>'
        },
        { p: 'flame', o: [6.8, 17.2], el: '<path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09"/>' }
      ]
    }
  ]),
  hover: [
    { p: 'flame', prop: 'scale', k: [[0, 100], [5, 80], [11, 125], [17, 90], [24, 100]] },
    { p: 'ship', prop: 'move', k: [[0, [0, 0]], [6, [0.6, 0.6]], [13, [-1.8, -1.8]], [19, [0.3, 0.3]], [24, [0, 0]]] }
  ],
  click: [
    // the shake is on the hull (the hover doesn't move the hull, so the short shake doesn't affect the hand-over)
    { p: 'body', prop: 'x', k: [[0, 0], [3, 0.45], [6, -0.45], [9, 0.4], [12, -0.3], [14, 0]] },
    { p: 'ship', prop: 'move', k: [[0, [0, 0]], [13, [0.9, 0.9], 'in'], [22, [7, -7]], ...herm2([[23, [-7, 7], [0.8, -0.8]], [36, [0.5, -0.5], [0, 0]], [41, [-0.2, 0.2], [0, 0]], [46, [0, 0], [0, 0]]])] },
    { p: 'ship', prop: 'opacity', k: [[0, 1], [16, 1], [21, 0], [24, 0], [29, 1], [46, 1]] },
    { p: 'flame', prop: 'scale', k: [[0, 100], [6, 78], [10, 118], [13, 75], [17, 140], [24, 130], [32, 112], [40, 100]] }
  ],
  optical: { s: 1, dx: -0.25, dy: 0.25 }
}
