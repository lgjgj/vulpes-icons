// calendar-clock: animated from Lucide "calendar-clock" (ISC).
// Story — fast forward: the clock shrinks down to wind up, then jumps up and grows, the minute hand spinning twice
// and the hour hand once; it lands back on the calendar's corner with a thud, the calendar squashes and its two rings
// hop.
import { svg, stagger } from 'vulpes-icons/kit'

export default {
  name: 'calendar-clock',
  source: { library: 'lucide', name: 'calendar-clock' },
  credit: { github: 'patton174', agent: 'Claude Code' },
  svg: svg([
    {
      p: 'cal',
      o: [12, 21],
      el: '<path d="M21 8.936V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h3.935"/><path d="M3 9h9.873"/>',
      kids: [
        { p: 'ring1', o: [8, 3.5], el: '<path d="M8 2v3"/>' },
        { p: 'ring2', o: [16, 3.5], el: '<path d="M16 2v3"/>' }
      ]
    },
    {
      p: 'clock',
      o: [17, 17],
      el: '<circle cx="17" cy="17" r="5"/>',
      kids: [
        { p: 'min', o: [17, 17.2], el: '<path d="M17 15.5v1.7"/>' },
        { p: 'hour', o: [17, 17.2], el: '<path d="M17 17.2l1 .625"/>' }
      ]
    }
  ]),
  hover: [
    { p: 'clock', prop: 'y', k: [[0, 0], [8, -3.2], [15, 0.5], [20, -0.1], [23, 0]] },
    { p: 'min', prop: 'rotate', k: [[0, 0], [10, 60], [17, -10], [24, 0]] }
  ],
  click: [
    { p: 'clock', prop: 'y', k: [[0, 0], [7, 0.8], [18, -5], [24, -5.2, 'in'], [31, 0], [35, -0.8], [40, 0.2], [44, 0]] },
    { p: 'clock', prop: 'scale', k: [[0, 100], [7, 90], [18, 112], [24, 112], [31, 100], [34, 96], [40, 101], [44, 100]] },
    { p: 'min', prop: 'rotate', k: [[0, 0], [7, -30], [31, 720], [37, 712], [42, 720]] },
    { p: 'hour', prop: 'rotate', k: [[0, 0], [7, -15], [31, 360], [37, 356], [42, 360]] },
    ...stagger(['ring1', 'ring2'], 'y', [[0, 0], [31, 0], [34, -1.8], [39, 0.4], [43, 0]], 2),
    { p: 'cal', prop: 'scale', k: [[0, [1, 1]], [31, [1, 1], 'lin'], [33, [1.03, 0.95]], [39, [0.99, 1.01]], [45, [1, 1]]] }
  ],
  sym: { min: 360, hour: 360 },
  impact: [31],
  optical: { s: 0.92, dx: -0.46, dy: 0 }
}
