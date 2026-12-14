// rotate-cw: animated from Lucide "rotate-cw" (ISC).
// Story — once more: twist back 40° to wind up (shrinking a little), then follow the arrow round, faster and faster,
// for a full turn, overshoot a little and settle; the arrowhead bounces at the end.
import { svg, herm } from 'vulpes-icons/kit'

export default {
  name: 'rotate-cw',
  source: { library: 'lucide', name: 'rotate-cw' },
  credit: { github: 'patton174', agent: 'Claude Code' },
  svg: svg([
    {
      p: 'rot',
      o: [12, 12],
      kids: [
        { p: 'arc', path: 'M21 12a9 9 0 1 1 -9 -9c2.52 0 4.93 1 6.74 2.74L21 8' },
        { p: 'tip', o: [19.5, 6.5], el: '<path d="M21 3v5h-5"/>' }
      ]
    }
  ]),
  hover: [{ p: 'rot', prop: 'rotate', k: [[0, 0], [6, -14], [17, 24], [22, -4], [26, 0]] }],
  click: [
    { p: 'rot', prop: 'rotate', k: [[0, 0], ...herm([[9, -40, 0], [33, 378, 0], [40, 355, 0], [46, 362, 0], [51, 360, 0]])] },
    { p: 'rot', prop: 'scale', k: [[0, 100], [9, 90], [21, 104], [33, 100]] },
    { p: 'tip', prop: 'scale', k: [[0, 100], [33, 100], [38, 130], [44, 94], [50, 100]] }
  ],
  optical: { s: 0.97, dx: 0, dy: 0 }
}
