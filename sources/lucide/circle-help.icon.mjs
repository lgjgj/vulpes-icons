// circle-help: animated from Lucide "circle-help" (ISC). The same motion as "info" (read from its data), so the
// two match: the mark crouches, jumps up stretching, lands with a squash, and the ring breathes with it.
import { svg } from 'vulpes-icons/kit'
import info from '../../icons/lucide/info.json' with { type: 'json' }

// info's dot carries the story; here it is the whole question mark. Info's stem has no counterpart.
const map = (tracks) => tracks.filter((t) => t.p !== 'stem').map((t) => (t.p === 'dot' ? { ...t, p: 'mark' } : t))
export default {
  name: 'circle-help',
  source: { library: 'lucide', name: 'circle-help' },
  credit: { github: 'patton174', agent: 'Claude Code' },
  svg: svg([
    { p: 'ring', o: [12, 12], el: '<circle cx="12" cy="12" r="10"/>' },
    { p: 'mark', o: [12, 17], el: '<path d="M9 9.5a3 2.5 0 0 1 6 0c0 2-2 2-3 3.5"/><path d="M12 17h.01"/>' }
  ]),
  impact: info.impact,
  hover: map(info.hover),
  click: map(info.click)
}
