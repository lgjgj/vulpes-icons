// users-round: animated from Lucide "users-round" (ISC). It moves like "users" (the motion is read from there), so
// the two match.
// Story — enter the characters: the one in front crouches and jumps (body stretched, head tipped up) while the one
// behind leans out to the right; landing, the front one squashes and the back one goes back behind.
import { svg } from 'vulpes-icons/kit'
import users from './users.icon.mjs'

export default {
  name: 'users-round',
  source: { library: 'lucide', name: 'users-round' },
  credit: { github: 'patton174', agent: 'Claude Code' },
  svg: svg([
    // the one behind leans out around the foot of its curve (20, 20)
    { p: 'back', o: [20, 20], el: '<path d="M22 20c0-3.37-2-6.5-4-8a5 5 0 0 0-.45-8.3"/>' },
    { p: 'front', o: [10, 21], el: '<path d="M18 21a8 8 0 0 0-16 0"/>', kids: [{ p: 'head', o: [10, 13], el: '<circle cx="10" cy="8" r="5"/>' }] }
  ]),
  hover: users.hover,
  click: users.click,
  optical: { s: 0.95, dx: 0, dy: 0 },
  impact: users.impact
}
