// italic: animated from Lucide "italic" (ISC).
// Story — set italic type. First straighten the I. Its top serif breaks to the right and the foot
// pushes to the left a beat later. Both ends of the stem stay attached throughout the shear.
import { svg, H } from 'vulpes-icons/kit'

// All three paths are taken from one pose so both joins interpolate together, even during hand-over.
const pose = (top, foot) => [
  H(10 + top, 4, 19 + top), H(5 + foot, 20, 14 + foot),
  'M' + (15 + top) + ' 4L' + (9 + foot) + ' 20'
]
const parts = ['top', 'foot', 'stem']
const shear = keys => parts.map((p, i) => ({ p, prop: 'd', k: keys.map(([f, top, foot]) => [f, pose(top, foot)[i]]) }))

export default {
  name: 'italic',
  source: { library: 'lucide', name: 'italic' },
  credit: { github: 'patton174', agent: 'Codex' },
  svg: svg([
    ...parts.map((p, i) => ({ p, path: pose(0, 0)[i] })),
    { p: 'trail', path: 'M5.5 8L11.5 8', len: true, rest0: true },
    { p: 'echo', path: 'M6 11L9 11', len: true, rest0: true }
  ]),
  hover: shear([[0, 0, 0], [9, -3, 3], [17, .85, -.45], [24, 0, 0]]),
  click: [
    ...shear([[0, 0, 0], [9, -3.4, 2.6], [13, -3, 3], [23, 5.25, -2.4], [28, 3.2, -3.2], [34, 3.4, -2.4], [42, -.78, .34], [48, .22, -.1], [53, 0, 0]]),
    { p: 'trail', prop: 'draw', k: [[0, 0], [15, 0], [23, 100], [31, 0]] },
    { p: 'echo', prop: 'draw', k: [[0, 0], [18, 0], [26, 100], [34, 0]] }
  ],
  optical: { s: 1.05, dx: 0, dy: 0 }
}
