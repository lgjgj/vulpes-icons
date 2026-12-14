// message-circle: animated from Lucide "message-circle" (ISC). The bubble moves like "message-circle-more"'s (read
// from its data), so the two match: it rocks back, swells as if speaking, and settles from its tail.
import { svg } from 'vulpes-icons/kit'
import more from '../../icons/lucide/message-circle-more.json' with { type: 'json' }

// message-circle-more's click lasts 46 frames because of its dots; without them, add one more small rebound
const longer = (t) => ({ ...t, k: [...t.k.slice(0, -1), [37, t.prop === 'scale' ? 99 : 0.4], [42, t.prop === 'scale' ? 100 : 0]] })
export default {
  name: 'message-circle',
  source: { library: 'lucide', name: 'message-circle' },
  credit: { github: 'patton174', agent: 'Claude Code' },
  svg: svg([
    {
      p: 'bub',
      o: [3, 21],
      el: '<path d="M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719"/>'
    }
  ]),
  hover: [
    { p: 'bub', prop: 'scale', k: [[0, 100], [6, 94], [13, 110], [19, 98], [23, 100]] },
    { p: 'bub', prop: 'rotate', k: [[0, 0], [6, 2], [13, -4], [19, 1], [23, 0]] }
  ],
  click: more.click.filter((t) => t.p === 'bub').map(longer)
}
