// hand: animated from Lucide "hand" (ISC).
// Story — wait a moment: the hand pulls back a little, then rises and grows, waves twice from side to side while held
// up, like signalling stop, and comes down to settle.
import { svg } from 'vulpes-icons/kit'

export default {
  name: 'hand',
  source: { library: 'lucide', name: 'hand' },
  credit: { github: 'patton174', agent: 'Claude Code' },
  svg: svg([
    {
      p: 'hand',
      o: [12, 22],
      el: '<path d="M18 11V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2m0 4V4a2 2 0 0 0-2-2a2 2 0 0 0-2 2v2m0 4.5V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2v8"/><path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15"/>'
    }
  ]),
  hover: [{ p: 'hand', prop: 'rotate', k: [[0, 0], [6, -10], [14, 8], [20, -2], [24, 0]] }],
  click: [
    { p: 'hand', prop: 'y', k: [[0, 0], [7, 1], [16, -2.4], [36, -2.4], [43, 0.3], [48, 0]] },
    { p: 'hand', prop: 'scale', k: [[0, 100], [7, 94], [16, 114], [36, 110], [43, 98], [48, 100]] },
    { p: 'hand', prop: 'rotate', k: [[0, 0], [7, -3], [16, 0], [21, -10], [27, 9], [33, -6], [38, 3], [43, 0]] }
  ],
  optical: { s: 0.9, dx: 0.045, dy: -0.63 }
}
