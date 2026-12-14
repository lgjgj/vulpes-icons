// users: animated from Lucide "users" (ISC).
// Story — enter the characters: the one in front crouches and jumps (body stretched, head tipped up) while the one
// behind leans out to the right; landing, the front one squashes and the back one goes back behind.
import { svg } from 'vulpes-icons/kit'

export default {
  name: 'users',
  source: { library: 'lucide', name: 'users' },
  credit: { github: 'patton174', agent: 'Claude Code' },
  svg: svg([
    { p: 'back', o: [19, 21], el: '<path d="M16 3.128a4 4 0 0 1 0 7.744"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/>' },
    { p: 'front', o: [9, 21], el: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/>', kids: [{ p: 'head', o: [9, 11], el: '<circle cx="9" cy="7" r="4"/>' }] }
  ]),
  hover: [
    { p: 'front', prop: 'y', k: [[0, 0], [6, 0.4], [13, -2.2], [19, 0.2], [23, 0]] },
    { p: 'head', prop: 'y', k: [[0, 0], [7, 0.3], [14, -1], [20, 0.2], [24, 0]] },
    { p: 'back', prop: 'y', k: [[0, 0], [6, 0.3], [13, -1.6], [19, 0.2], [23, 0]], delay: 4 }
  ],
  click: [
    { p: 'front', prop: 'y', k: [[0, 0], [7, 1], [17, -4.2], [21, -4.2, 'in'], [28, 0], [32, -0.8], [37, 0.2], [41, 0]] },
    { p: 'front', prop: 'scale', k: [[0, [1, 1]], [7, [1.08, 0.9]], [14, [0.95, 1.07]], [24, [1, 1], 'lin'], [28, [1, 1]], [30, [1.08, 0.9]], [36, [0.98, 1.02]], [42, [1, 1]]] },
    { p: 'head', prop: 'y', k: [[0, 0], [7, 0.5], [17, -0.8], [22, -0.8], [29, 0.6], [34, -0.2], [39, 0]] },
    { p: 'back', prop: 'move', k: [[0, [0, 0]], [9, [-0.6, 0.3]], [20, [1.6, -0.8]], [28, [1.6, -0.8]], [38, [-0.3, 0.1]], [43, [0, 0]]] },
    { p: 'back', prop: 'rotate', k: [[0, 0], [9, -3], [20, 10], [28, 10], [38, -2], [43, 0.5], [47, 0]] }
  ],
  impact: [28],
  optical: { s: 0.95, dx: 0, dy: 0 }
}
