// files: animated from Lucide "files" (ISC).
// Story — pull one out to look: the front sheet presses down, then slides out to the upper right and pauses, tilted,
// while the back one steps forward; then the front one slides back in, faster and faster (a sudden stop), pushing the
// back one back into place.
import { svg } from 'vulpes-icons/kit'

export default {
  name: 'files',
  source: { library: 'lucide', name: 'files' },
  credit: { github: 'patton174', agent: 'Claude Code' },
  svg: svg([
    { p: 'back', o: [9, 14], el: '<path d="M5 7a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h8a2 2 0 0 0 1.732-1"/>' },
    {
      p: 'front',
      o: [15, 9.5],
      el: '<path d="M15 2h-4a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V8"/><path d="M16.706 2.706A2.4 2.4 0 0 0 15 2v5a1 1 0 0 0 1 1h5a2.4 2.4 0 0 0-.706-1.706z"/>'
    }
  ]),
  hover: [
    { p: 'front', prop: 'move', k: [[0, [0, 0]], [8, [2.2, -2.2]], [16, [-0.4, 0.4]], [21, [0.1, -0.1]], [25, [0, 0]]] },
    { p: 'front', prop: 'rotate', k: [[0, 0], [8, 5], [16, -1], [22, 0]] },
    { p: 'back', prop: 'move', k: [[0, [0, 0]], [8, [-0.8, 0.8]], [16, [0.2, -0.2]], [22, [0, 0]]], delay: 2 }
  ],
  click: [
    { p: 'front', prop: 'move', k: [[0, [0, 0]], [8, [-0.8, 0.8]], [20, [4.6, -4.6]], [27, [4.8, -4.8], 'in'], [34, [-0.5, 0.5]], [39, [0.2, -0.2]], [44, [0, 0]]] },
    { p: 'front', prop: 'rotate', k: [[0, 0], [8, -3], [20, 13], [27, 14, 'in'], [34, -2], [39, 0.7], [44, 0]] },
    { p: 'back', prop: 'move', k: [[0, [0, 0]], [12, [0, 0]], [24, [1.8, -1.8]], [30, [1.8, -1.8]], [36, [-0.5, 0.5]], [41, [0.15, -0.15]], [46, [0, 0]]] }
  ],
  impact: [34],
  optical: { s: 0.837, dx: 0, dy: 0 }
}
