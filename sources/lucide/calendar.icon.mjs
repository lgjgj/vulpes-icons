// calendar: animated from Lucide "calendar" (ISC).
// Story — it hangs on a nail between its rings: a tap sets it swinging, back and forth in smaller arcs, until it
// hangs still.
import { svg } from 'vulpes-icons/kit'

export default {
  name: 'calendar',
  source: { library: 'lucide', name: 'calendar' },
  credit: { github: 'patton174', agent: 'Claude Code' },
  svg: svg([{ p: 'cal', o: [12, 2], el: '<path d="M8 2v3"/><path d="M16 2v3"/><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18"/>' }]),
  hover: [{ p: 'cal', prop: 'rotate', k: [[0, 0], [6, -2], [13, 7.6], [19, -2], [24, 0]] }],
  click: [{ p: 'cal', prop: 'rotate', k: [[0, 0], [7, -5], [16, 15], [24, -10], [31, 6], [37, -3], [42, 1], [46, 0]] }]
}
