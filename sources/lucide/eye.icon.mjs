// eye: animated from Lucide "eye" (ISC).
// Story — read: a blink, then the eye narrows and leans in, the pupil stepping from left to right as if reading
// words, back for the next line and on again; done, it opens wide.
import { svg } from 'vulpes-icons/kit'

export default {
  name: 'eye',
  source: { library: 'lucide', name: 'eye' },
  credit: { github: 'patton174', agent: 'Claude Code' },
  svg: svg([
    {
      p: 'eye',
      o: [12, 12],
      el: '<path d="M2.062 12.348a1 1 0 0 1 0-.696a10.75 10.75 0 0 1 19.876 0a1 1 0 0 1 0 .696a10.75 10.75 0 0 1-19.876 0"/>',
      kids: [{ p: 'pupil', o: [12, 12], el: '<circle cx="12" cy="12" r="3"/>' }]
    }
  ]),
  hover: [
    { p: 'pupil', prop: 'move', k: [[0, [0, 0]], [6, [-2.8, 0]], [15, [2.8, 0]], [21, [0, 0]]] },
    { p: 'eye', prop: 'scale', k: [[0, [1, 1]], [5, [1, 0.88]], [16, [1, 0.88]], [21, [1, 1]]] }
  ],
  click: [
    { p: 'eye', prop: 'scale', k: [[0, [1, 1]], [7, [1.03, 0.08]], [13, [1, 1]], [17, [1, 0.8]], [46, [1, 0.8]], [51, [1, 1]], [54, [1, 1.1]], [58, [1, 1]]] },
    { p: 'pupil', prop: 'move', k: [[0, [0, 0]], [13, [0, 0]], [18, [-3.3, -1.1]], [22, [-1.2, -1.1]], [26, [1, -1.1]], [30, [3.2, -1.1]], [37, [-3.3, 1.1]], [41, [-0.9, 1.1]], [45, [1.7, 1.1]], [51, [0, 0]]] }
  ],
  optical: { s: 1.03, dx: 0, dy: 0 }
}
