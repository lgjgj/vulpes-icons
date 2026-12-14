// x: animated from Lucide "x" (ISC).
// Story — close: the two strokes open a little, then snap shut like scissors, faster and faster, into one flat line
// (a snap, squashed); a pause, then they spring open, overshoot a little and settle.
import { svg } from 'vulpes-icons/kit'

export default {
  name: 'x',
  source: { library: 'lucide', name: 'x' },
  credit: { github: 'patton174', agent: 'Claude Code' },
  // each stroke turns around the centre; the still picture is unchanged
  svg: svg([
    {
      p: 'x',
      o: [12, 12],
      kids: [
        { p: 'a', o: [12, 12], el: '<path d="M18 6L6 18"/>' },
        { p: 'b', o: [12, 12], el: '<path d="M6 6L18 18"/>' }
      ]
    }
  ]),
  hover: [
    { p: 'x', prop: 'rotate', k: [[0, 0], [6, -12], [16, 98], [21, 87], [24, 90]] },
    { p: 'x', prop: 'scale', k: [[0, 100], [6, 88], [16, 104], [24, 100]] }
  ],
  click: [
    { p: 'a', prop: 'rotate', k: [[0, 0], [7, -10, 'in'], [16, 45], [21, 45], [29, -7], [35, 2.5], [40, -0.8], [44, 0]] },
    { p: 'b', prop: 'rotate', k: [[0, 0], [7, 10, 'in'], [16, -45], [21, -45], [29, 7], [35, -2.5], [40, 0.8], [44, 0]] },
    { p: 'x', prop: 'scale', k: [[0, [1, 1]], [15, [1, 1], 'lin'], [17, [1.08, 0.8]], [22, [0.98, 1.03]], [27, [1, 1]]] }
  ],
  sym: { x: 90 },
  impact: [16],
  optical: { s: 1.12, dx: 0, dy: 0 }
}
