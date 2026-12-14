// keyboard: animated from Lucide "keyboard" (ISC).
// Story — typing: keys are pressed one by one, each on its own rhythm, and every press sends a character flying off
// the keyboard; the space bar finishes it off.
import { svg } from 'vulpes-icons/kit'

const KEYS = [
  ['k1', 6, 8],
  ['k5', 8, 12],
  ['k2', 10, 8],
  ['k6', 12, 12],
  ['k3', 14, 8],
  ['k7', 16, 12],
  ['k4', 18, 8]
]
const KEY_AT = Object.fromEntries(KEYS.map(([p, x, y]) => [p, [x, y]]))
// press once: the key sinks and shrinks
const press = (p, at) => [
  { p, prop: 'scale', k: [[0, [1, 1]], [2, [0.5, 0.5]], [7, [1, 1]]], delay: at },
  { p, prop: 'y', k: [[0, 0], [2, 0.6], [7, 0]], delay: at }
]
// the pressed key types a character: it flies off the key, over the top edge of the keyboard, fading as it goes
const fly = (p, at, top, dx, dur = 17) => {
  const rise = KEY_AT[p][1] - top
  return [
    { p: 'f' + p, prop: 'opacity', k: [[0, 0], [1, 1], [dur - 6, 1], [dur, 0]], delay: at },
    { p: 'f' + p, prop: 'scale', k: [[0, [1, 1]], [6, [1.8, 1.8]], [dur, [1.2, 1.2]]], delay: at },
    { p: 'f' + p, prop: 'move', k: [[0, [0, 0], 'out'], [dur, [dx, -rise]]], delay: at }
  ]
}

export default {
  name: 'keyboard',
  source: { library: 'lucide', name: 'keyboard' },
  credit: { github: 'patton174', agent: 'Claude Code' },
  svg: svg([
    {
      p: 'board',
      o: [12, 20],
      el: '<rect width="20" height="16" x="2" y="4" rx="2"/>',
      kids: [...KEYS.map(([p, x, y]) => ({ p, o: [x, y], el: `<path d="M${x} ${y}h.01"/>` })), { p: 'space', o: [12, 16], el: '<path d="M7 16L17 16"/>' }]
    },
    ...KEYS.map(([p, x, y]) => ({ p: 'f' + p, o: [x, y], hidden: true, el: `<path d="M${x} ${y}h.01"/>` }))
  ]),
  hover: [...press('k2', 0), ...fly('k2', 0, 4.6, -0.4), ...press('k3', 7), ...fly('k3', 7, 4.6, 0.4)],
  click: [
    ...(
      [
        ['k2', 0, -0.6],
        ['k6', 5, 0.3],
        ['k1', 9, -0.8],
        ['k3', 14, 0.5],
        ['k7', 18, -0.2],
        ['k4', 23, 0.8]
      ]
    ).flatMap(([p, at, dx]) => [...press(p, at), ...fly(p, at, 2, dx)]),
    { p: 'space', prop: 'scale', k: [[0, [1, 1]], [3, [0.82, 1]], [10, [1, 1]]], delay: 30 },
    { p: 'space', prop: 'y', k: [[0, 0], [3, 0.8], [10, 0]], delay: 30 }
  ],
  optical: { s: 1.046, dx: 0, dy: 0 }
}
