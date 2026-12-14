// heart: animated from Lucide "heart" (ISC).
// Story — a heartbeat: the heart draws in, then beats twice (lub-dub) growing up from its tip, and calms down.
import { svg } from 'vulpes-icons/kit'

export default {
  name: 'heart',
  source: { library: 'lucide', name: 'heart' },
  credit: { github: 'patton174', agent: 'Claude Code' },
  svg: svg([
    {
      p: 'heart',
      o: [12, 21],
      el: '<path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5"/>'
    }
  ]),
  hover: [{ p: 'heart', prop: 'scale', k: [[0, 100], [6, 94], [13, 116], [19, 98], [24, 100]] }],
  click: [{ p: 'heart', prop: 'scale', k: [[0, 100], [7, 84], [15, 134], [20, 112], [26, 126], [33, 95], [39, 102], [44, 100]] }]
}
