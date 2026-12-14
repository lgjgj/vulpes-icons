// sparkles: animated from Lucide "sparkles" (ISC).
// Story — cast a spell: the big star shrinks, then turns 90° and flashes bigger (turned 90° it looks like rest); the
// two small ones (the plus and the dot) orbit it once, growing on the way, and bounce back into place.
import { svg, herm } from 'vulpes-icons/kit'

export default {
  name: 'sparkles',
  source: { library: 'lucide', name: 'sparkles' },
  credit: { github: 'patton174', agent: 'Claude Code' },
  // the two small ones hang on a group that turns around the centre (12,12); the still picture is unchanged
  svg: svg([
    {
      p: 'star',
      o: [12, 12],
      el: '<path d="M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z"/>'
    },
    {
      p: 'orbit',
      o: [12, 12],
      kids: [
        { p: 'plus', o: [20, 4], el: '<path d="M20 2v4M22 4h-4"/>' },
        { p: 'dot', o: [4, 20], el: '<circle cx="4" cy="20" r="2"/>' }
      ]
    }
  ]),
  hover: [
    { p: 'star', prop: 'rotate', k: [[0, 0], [7, -14], [16, 10], [21, -3], [25, 0]] },
    { p: 'star', prop: 'scale', k: [[0, 100], [7, 90], [16, 108], [25, 100]] },
    { p: 'orbit', prop: 'rotate', k: [[0, 0], [8, -14], [17, 8], [22, -2], [26, 0]] }
  ],
  click: [
    { p: 'orbit', prop: 'rotate', k: [[0, 0], ...herm([[8, -24, 0], [32, 372, 0], [38, 356, 0], [44, 362, 0], [49, 360, 0]])] },
    { p: 'plus', prop: 'scale', k: [[0, 100], [8, 70], [20, 150], [30, 90], [37, 105], [43, 100]] },
    { p: 'dot', prop: 'scale', k: [[0, 100], [8, 70], [24, 150], [33, 90], [39, 105], [45, 100]] },
    { p: 'star', prop: 'rotate', k: [[0, 0], [8, -16], [28, 98], [35, 86], [41, 91], [46, 90]] },
    { p: 'star', prop: 'scale', k: [[0, 100], [8, 80], [22, 118], [31, 95], [38, 102], [44, 100]] }
  ],
  sym: { star: 90 },
  optical: { s: 0.94, dx: 0, dy: 0 }
}
