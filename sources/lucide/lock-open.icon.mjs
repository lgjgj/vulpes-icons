// lock-open: animated from Lucide "lock-open" (ISC). The same motion as "lock", so the two match.
// Story — the shackle pops up, hangs, and drops back onto the body, which squashes from the hit.
import { svg } from 'vulpes-icons/kit'
import { SHACKLE_HOVER, SHACKLE_CLICK, BODY_CLICK } from './lock.icon.mjs'

export default {
  name: 'lock-open',
  source: { library: 'lucide', name: 'lock-open' },
  credit: { github: 'patton174', agent: 'Claude Code' },
  svg: svg([
    { p: 'shackle', o: [12, 11], el: '<path d="M7 11V7a5 5 0 0 1 9.9-1"/>' },
    { p: 'body', o: [12, 22], el: '<rect width="18" height="11" x="3" y="11" rx="2" ry="2"/>' }
  ]),
  impact: [30],
  hover: [{ p: 'shackle', prop: 'y', k: SHACKLE_HOVER }],
  click: [
    { p: 'shackle', prop: 'y', k: SHACKLE_CLICK },
    { p: 'body', prop: 'scale', k: BODY_CLICK }
  ]
}
