// key-round: animated from Lucide "key-round" (ISC).
// Story — enter the key: three dots appear one by one at the lower right like a password field, the key nodding at
// each; the dots are sucked into the keyhole one after another, the hole lights up and the key turns.
import { svg, r3 } from 'vulpes-icons/kit'

const KEY = 'M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z'
const PW = [
  ['p1', 13.5, 2, 22],
  ['p2', 16.5, 7, 25],
  ['p3', 19.5, 12, 28]
]

export default {
  name: 'key-round',
  source: { library: 'lucide', name: 'key-round' },
  credit: { github: 'patton174', agent: 'Claude Code' },
  svg: svg([
    {
      p: 'key',
      o: [15.5, 8.5],
      el: `<path d="${KEY}"/>`,
      kids: [{ p: 'hole', o: [16.5, 7.5], el: '<circle cx="16.5" cy="7.5" r=".5" fill="currentColor"/>' }]
    },
    ...PW.map(([p, x]) => ({ p, o: [x, 19], hidden: true, el: `<circle cx="${x}" cy="19" r="1" fill="currentColor"/>` }))
  ]),
  hover: [
    { p: 'p2', prop: 'opacity', k: [[0, 0], [1, 1], [17, 1], [22, 0]] },
    { p: 'p2', prop: 'scale', k: [[0, [0.3, 0.3]], [4, [1.3, 1.3]], [8, [1, 1]]] },
    { p: 'p2', prop: 'move', k: [[0, [0, 0]], [6, [0, 0]], [11, [0, -2.9]], [16, [0, 0]], [19, [0, -0.5]], [22, [0, 0]]] },
    { p: 'key', prop: 'rotate', k: [[0, 0], [5, -4], [10, 3], [15, -1.5], [20, 0]] }
  ],
  click: [
    ...PW.flatMap(([p, x, a, b]) => [
      { p, prop: 'opacity', k: [[0, 0], [a, 0], [a + 1, 1], [b + 6, 1], [b + 8, 0]] },
      { p, prop: 'scale', k: [[0, [0.3, 0.3]], [a, [0.3, 0.3]], [a + 3, [1.35, 1.35]], [a + 6, [1, 1]], [b, [1, 1]], [b + 8, [0.4, 0.4]]] },
      { p, prop: 'move', k: [[0, [0, 0]], [b, [0, 0], 'in'], [b + 8, [r3(16.5 - x), -11.5]]] }
    ]),
    { p: 'hole', prop: 'scale', k: [[0, [1, 1]], [35, [1, 1]], [37, [3, 3]], [42, [0.9, 0.9]], [45, [1, 1]]] },
    { p: 'key', prop: 'rotate', k: [[0, 0], [3, 2], [6, 0], [8, 2], [11, 0], [13, 2], [16, 0], [36, 0], [43, 12], [49, -4], [53, 1], [56, 0]] }
  ],
  optical: { s: 1, dx: -0.025, dy: 0.025 }
}
