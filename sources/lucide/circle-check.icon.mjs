// circle-check: animated from Lucide "circle-check" (ISC).
// Story — passed: tossed like a medal, it flips a full turn in the air (the check mirrored while the back faces us)
// and lands; the check is wiped and written again, and a ring ripples out.
import { svg, r3, herm } from 'vulpes-icons/kit'


// a turn around the vertical axis: angle θ → horizontal scale cos θ (every frame)
const turnX = (pts) => herm(pts).map(([f, th]) => [f, [r3(Math.cos(((th) * Math.PI) / 180)), 1], 'lin'])

export default {
  name: 'circle-check',
  source: { library: 'lucide', name: 'circle-check' },
  credit: { github: 'patton174', agent: 'Claude Code' },
  svg: svg([
    { p: 'coin', o: [12, 12], kids: [{ p: 'ring', o: [12, 12], el: '<circle cx="12" cy="12" r="10"/>' }, { p: 'tick', path: 'M8 12L10.5 14.5L16 9', len: true }] },
    { p: 'pulse', o: [12, 12], hidden: true, el: '<circle cx="12" cy="12" r="10"/>' }
  ]),
  hover: [
    { p: 'coin', prop: 'scale', k: turnX([[0, 0, 0], [8, 48, 0], [16, -22, 0], [22, 8, 0], [26, 0, 0]]) },
    { p: 'coin', prop: 'rotate', k: [[0, 0], [8, -8], [16, 4], [22, 0]] }
  ],
  click: [
    { p: 'coin', prop: 'scale', k: turnX([[0, 0, 0], [6, -25, 0], [28, 360, 0]]) },
    { p: 'coin', prop: 'y', k: [[0, 0], [6, 0.8], [17, -2.6], [28, 0], [31, 0.4], [35, 0]] },
    { p: 'tick', prop: 'draw', k: [[0, 100], [6, 100], [10, 0], [28, 0], [37, 100]] },
    { p: 'pulse', prop: 'opacity', k: [[0, 0], [28, 0], [29, 0.8], [42, 0]] },
    { p: 'pulse', prop: 'scale', k: [[0, [1, 1]], [28, [1, 1]], [42, [1.22, 1.22]]] }
  ],
  spin: [17, 19],
  optical: { s: 0.94, dx: 0, dy: 0 }
}
