// volume-2: animated from Lucide "volume-2" (ISC).
// Story — sound on: the speaker pumps and pushes its two sound waves outward until they fade away, then the waves
// are drawn back in place, inner one first.
import { svg } from 'vulpes-icons/kit'

const WAVE = (dx) => [[0, 0], [6, -0.6], [16, dx], [17, 0]]
const FADE = [[0, 1], [10, 1], [16, 0], [18, 0], [19, 1]]
const REDRAW = [[0, 100], [17, 100], [18, 0], [22, 0], [34, 100]]
export default {
  name: 'volume-2',
  source: { library: 'lucide', name: 'volume-2' },
  credit: { github: 'patton174', agent: 'Claude Code' },
  svg: svg([
    {
      p: 'spk',
      o: [6.5, 12],
      el: '<path d="M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"/>'
    },
    { p: 'w1', o: [16.5, 12], kids: [{ p: 'w1p', path: 'M16 9a5 5 0 0 1 0 6', len: true }] },
    { p: 'w2', o: [20.7, 12], kids: [{ p: 'w2p', path: 'M19.364 18.364a9 9 0 0 0 0-12.728', len: true }] }
  ]),
  hover: [
    { p: 'spk', prop: 'scale', k: [[0, 100], [5, 95], [11, 104], [17, 100]] },
    { p: 'w1', prop: 'x', k: [[0, 0], [4, -0.3], [10, 2.6], [16, -0.3], [20, 0]] },
    { p: 'w2', prop: 'x', k: [[0, 0], [4, -0.3], [10, 2.6], [16, -0.3], [20, 0]], delay: 3 }
  ],
  click: [
    { p: 'spk', prop: 'scale', k: [[0, 100], [5, 90], [10, 112], [16, 96], [22, 104], [30, 98], [36, 102], [42, 100]] },
    { p: 'w1', prop: 'x', k: WAVE(6) },
    { p: 'w1', prop: 'opacity', k: FADE },
    { p: 'w1p', prop: 'draw', k: REDRAW },
    { p: 'w2', prop: 'x', k: WAVE(6.5), delay: 4 },
    { p: 'w2', prop: 'opacity', k: FADE, delay: 4 },
    { p: 'w2p', prop: 'draw', k: REDRAW, delay: 4 }
  ]
}
