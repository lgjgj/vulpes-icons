// play: animated from Lucide "play" (ISC).
// Story — go: the triangle squashes back to wind up, lunges forward, stretching, steps back a little and forward once
// more — two beats, like starting to walk.
import { svg } from 'vulpes-icons/kit'

export default {
  name: 'play',
  source: { library: 'lucide', name: 'play' },
  credit: { github: 'patton174', agent: 'Claude Code' },
  svg: svg([
    {
      p: 'go',
      o: [12, 12],
      kids: [{ p: 'tri', o: [5, 12], el: '<path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z"/>' }]
    }
  ]),
  hover: [
    { p: 'go', prop: 'x', k: [[0, 0], [7, -0.8], [15, 2], [20, -0.3], [24, 0]] },
    { p: 'tri', prop: 'scale', k: [[0, [1, 1]], [7, [0.88, 1.04]], [15, [1.08, 0.97]], [22, [1, 1]]] }
  ],
  click: [
    { p: 'go', prop: 'x', k: [[0, 0], [8, -1.6], [17, 3.4], [24, -0.8], [30, 1.2], [36, -0.3], [42, 0]] },
    { p: 'tri', prop: 'scale', k: [[0, [1, 1]], [8, [0.82, 1.08]], [17, [1.14, 0.92]], [24, [0.94, 1.04]], [30, [1.05, 0.97]], [36, [0.99, 1.01]], [42, [1, 1]]] }
  ],
  optical: { s: 1.06, dx: -1.06, dy: 0 }
}
