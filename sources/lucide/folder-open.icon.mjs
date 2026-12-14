// folder-open: animated from Lucide "folder-open" (ISC).
// Story — open: the front flap opens out a little, then snaps shut, faster and faster (the folder squashes); a pause,
// it flies open, past open, the folder hopping up, and bounces twice before it settles.
import { svg } from 'vulpes-icons/kit'

export default {
  name: 'folder-open',
  source: { library: 'lucide', name: 'folder-open' },
  credit: { github: 'patton174', agent: 'Claude Code' },
  // Lucide draws it in one stroke; it is split at the front flap's lower-right corner (18.45, 20), so the flap and
  // the folder behind are two pieces, same shape
  svg: svg([
    {
      p: 'folder',
      o: [12, 20],
      kids: [
        { p: 'back', path: 'M18.45 20H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2' },
        { p: 'flapG', o: [12, 20], kids: [{ p: 'flap', path: 'M6 14L7.5 11.1A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5L20.4 18.5A2 2 0 0 1 18.45 20' }] }
      ]
    }
  ]),
  hover: [{ p: 'flapG', prop: 'scale', k: [[0, [1, 1]], [8, [1, 0.72]], [16, [1, 1.08]], [21, [1, 0.98]], [24, [1, 1]]] }],
  click: [
    { p: 'flapG', prop: 'scale', k: [[0, [1, 1]], [4, [1, 1.08], 'in'], [11, [1, 0.25]], [15, [1, 0.3]], [25, [1, 1.22]], [31, [1, 0.92]], [37, [1, 1.04]], [42, [1, 1]]] },
    { p: 'folder', prop: 'scale', k: [[0, [1, 1]], [11, [1, 1], 'lin'], [13, [1.03, 0.94]], [19, [1, 1]]] },
    { p: 'folder', prop: 'y', k: [[0, 0], [15, 0], [24, -1.6], [32, 0.3], [38, 0]] }
  ],
  impact: [11],
  optical: { s: 0.985, dx: 0, dy: 0.492 }
}
