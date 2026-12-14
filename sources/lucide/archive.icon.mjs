// archive: animated from Lucide "archive" (ISC).
// Story — file it away: the lid lifts on the right and a slip of paper drops through the gap, faster and faster, into
// the box; the lid slams shut, the box squashes and the handle sinks with it.
import { svg } from 'vulpes-icons/kit'

export default {
  name: 'archive',
  source: { library: 'lucide', name: 'archive' },
  credit: { github: 'patton174', agent: 'Claude Code' },
  // what drops in is a slip of paper (hidden at rest); the still picture is unchanged
  svg: svg([
    { p: 'lid', o: [2, 8], el: '<rect width="20" height="5" x="2" y="3" rx="1"/>' },
    { p: 'item', o: [16, 5.5], hidden: true, el: '<rect width="5" height="4" x="13.5" y="3.5" rx="0.6"/>' },
    { p: 'box', o: [12, 21], el: '<path d="M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8"/>' },
    { p: 'slot', o: [12, 12], el: '<path d="M10 12h4"/>' }
  ]),
  hover: [
    { p: 'lid', prop: 'rotate', k: [[0, 0], [8, -12], [16, 3], [22, 0]] },
    { p: 'lid', prop: 'y', k: [[0, 0], [8, -1], [16, 0.2], [22, 0]] }
  ],
  click: [
    { p: 'lid', prop: 'rotate', k: [[0, 0], [6, 4], [16, -30], [24, -30, 'in'], [30, 3], [35, -1.5], [40, 0.5], [44, 0]] },
    { p: 'lid', prop: 'y', k: [[0, 0], [6, 0.4], [16, -2], [24, -2, 'in'], [30, 0.3], [36, 0]] },
    { p: 'item', prop: 'y', k: [[0, -2], [15, -2, 'in'], [26, 10]] },
    { p: 'item', prop: 'opacity', k: [[0, 0], [13, 0], [16, 1], [22, 1], [25, 0], [44, 0]] },
    { p: 'box', prop: 'scale', k: [[0, [1, 1]], [30, [1, 1], 'lin'], [32, [1.04, 0.95]], [38, [0.99, 1.01]], [44, [1, 1]]] },
    { p: 'slot', prop: 'y', k: [[0, 0], [30, 0, 'lin'], [32, 0.7], [38, -0.2], [44, 0]] }
  ],
  impact: [30],
  optical: { s: 0.93, dx: 0, dy: 0 }
}
