// phone: animated from Lucide "phone" (ISC).
// Story — it's ringing: the handset rocks up off its corner and buzzes back and forth while two call waves (the
// arcs of Lucide's own "phone-call") are drawn beside it, then it settles down and the waves fade.
import { svg } from 'vulpes-icons/kit'

export default {
  name: 'phone',
  source: { library: 'lucide', name: 'phone' },
  credit: { github: 'patton174', agent: 'Claude Code' },
  svg: svg([
    {
      p: 'phone',
      o: [20, 20],
      el: '<path d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384"/>'
    },
    { p: 'w1', path: 'M14.05 6A5 5 0 0 1 18 10', len: true, rest0: true },
    { p: 'w2', path: 'M14.05 2a9 9 0 0 1 7.94 7.94', len: true, rest0: true }
  ]),
  hover: [{ p: 'phone', prop: 'rotate', k: [[0, 0], [5, 1.5], [12, -7], [18, 1], [23, 0]] }],
  click: [
    { p: 'phone', prop: 'rotate', k: [[0, 0], [6, 3], [14, -16], [18, -10], [22, -16], [26, -10], [30, -14], [38, 2], [43, -0.5], [47, 0]] },
    { p: 'w1', prop: 'draw', k: [[0, 0], [12, 0], [18, 100], [30, 100], [37, 0]] },
    { p: 'w2', prop: 'draw', k: [[0, 0], [12, 0], [18, 100], [30, 100], [37, 0]], delay: 3 }
  ]
}
