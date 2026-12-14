// thumbs-up: animated from Lucide "thumbs-up" (ISC).
// Story — like: the hand draws back, then pumps up with the thumb high, gives a second little pump, and comes back.
import { svg } from 'vulpes-icons/kit'

export default {
  name: 'thumbs-up',
  source: { library: 'lucide', name: 'thumbs-up' },
  credit: { github: 'patton174', agent: 'Claude Code' },
  svg: svg([
    {
      p: 'hand',
      o: [4, 21],
      el: '<path d="M7 10v12"/><path d="M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2a3.13 3.13 0 0 1 3 3.88Z"/>'
    }
  ]),
  hover: [{ p: 'hand', prop: 'rotate', k: [[0, 0], [6, 3], [13, -7.2], [19, 1], [24, 0]] }],
  click: [
    { p: 'hand', prop: 'rotate', k: [[0, 0], [7, 8], [17, -16], [23, -11], [29, -15], [36, 2], [41, -0.5], [46, 0]] },
    { p: 'hand', prop: 'scale', k: [[0, 100], [7, 94], [17, 108], [29, 106], [38, 100]] }
  ]
}
