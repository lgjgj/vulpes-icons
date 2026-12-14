// paperclip: animated from Lucide "paperclip" (ISC).
// Story — clip it on: the paperclip presses down to wind up, then slides out to the upper right along its own
// direction, tilting; after a pause it clips back in, faster and faster (a sudden stop), and wobbles twice before it
// settles.
import { svg } from 'vulpes-icons/kit'

export default {
  name: 'paperclip',
  source: { library: 'lucide', name: 'paperclip' },
  credit: { github: 'patton174', agent: 'Claude Code' },
  svg: svg([{ p: 'clip', o: [12, 12], kids: [{ p: 'wire', path: 'm16 6l-8.414 8.586a2 2 0 0 0 2.829 2.829l8.414-8.586a4 4 0 1 0-5.657-5.657l-8.379 8.551a6 6 0 1 0 8.485 8.485l8.379-8.551', len: true }] }]),
  hover: [{ p: 'clip', prop: 'rotate', k: [[0, 0], [7, -18], [15, 10], [20, -3], [24, 0]] }],
  click: [
    { p: 'clip', prop: 'move', k: [[0, [0, 0]], [8, [-0.7, 0.7]], [19, [3, -3]], [23, [3, -3], 'in'], [30, [-0.5, 0.5]], [35, [0.25, -0.25]], [40, [0, 0]]] },
    { p: 'clip', prop: 'rotate', k: [[0, 0], [8, 5], [19, -16], [23, -16, 'in'], [30, 2], [35, -1], [40, 0]] }
  ],
  impact: [30],
  optical: { s: 1, dx: -0.325, dy: 0 }
}
