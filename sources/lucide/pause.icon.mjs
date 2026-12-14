// pause: animated from Lucide "pause" (ISC).
// Story — the sound stops: the two bars jump up and down in turn like level meters, each time a little less, and
// finally stop together with a jolt.
import { svg, stagger } from 'vulpes-icons/kit'

export default {
  name: 'pause',
  source: { library: 'lucide', name: 'pause' },
  credit: { github: 'patton174', agent: 'Claude Code' },
  svg: svg([
    { p: 'L', o: [7.5, 21], el: '<rect width="5" height="18" x="5" y="3" rx="1"/>' },
    { p: 'R', o: [16.5, 21], el: '<rect width="5" height="18" x="14" y="3" rx="1"/>' }
  ]),
  hover: stagger(['L', 'R'], 'scale', [[0, [1, 1]], [6, [1, 0.8]], [14, [1, 1.05]], [20, [1, 1]]], 4),
  click: stagger(['L', 'R'], 'scale', [[0, [1, 1]], [8, [1, 0.55]], [16, [1, 1.08]], [23, [1, 0.72]], [30, [1.06, 0.94]], [35, [0.98, 1.02]], [40, [1, 1]]], 4),
  optical: { s: 0.93, dx: 0, dy: 0 }
}
