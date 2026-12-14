// lock: animated from Lucide "lock" (ISC).
// Story — lock it: the shackle pops up (unlocked), hangs there, then slams down into the body; the body squashes
// from the hit and settles.
import { svg } from 'vulpes-icons/kit'

export const SHACKLE_HOVER = [[0, 0], [6, 0.4], [13, -2.7], [19, 0.2], [23, 0]]
export const SHACKLE_CLICK = [[0, 0], [7, 0.8], [17, -5.4], [24, -5.4, 'in'], [30, 0], [34, -0.7], [38, 0.15], [42, 0]]
export const BODY_CLICK = [[0, [1, 1]], [30, [1, 1], 'lin'], [32, [1.05, 0.92]], [37, [0.99, 1.02]], [42, [1, 1]]]
export default {
  name: 'lock',
  source: { library: 'lucide', name: 'lock' },
  credit: { github: 'patton174', agent: 'Claude Code' },
  svg: svg([
    { p: 'shackle', o: [12, 11], el: '<path d="M7 11V7a5 5 0 0 1 10 0v4"/>' },
    { p: 'body', o: [12, 22], el: '<rect width="18" height="11" x="3" y="11" rx="2" ry="2"/>' }
  ]),
  impact: [30],
  hover: [{ p: 'shackle', prop: 'y', k: SHACKLE_HOVER }],
  click: [
    { p: 'shackle', prop: 'y', k: SHACKLE_CLICK },
    { p: 'body', prop: 'scale', k: BODY_CLICK }
  ]
}
