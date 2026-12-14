// arrow-up: animated from Lucide "arrow-up" (ISC).
// Story — send it off: the arrow crouches (shaft shorter, head opened wider); then it shoots off, dragging a long
// tail, out through the top, fading; it comes back up from below, overshoots a little, and the head squashes as it
// settles.
import { svg } from 'vulpes-icons/kit'

// the arrow's two pieces: they shorten in the wind-up and stretch into a tail in flight
const HEAD = (w = 7, top = 5) => `M${12 - w} ${top + 7}L12 ${top}L${12 + w} ${top + 7}`
const SHAFT = (tail = 19, top = 5) => `M12 ${tail}L12 ${top}`
// crouch (shaft shorter, head wider), shoot off dragging a long tail, leave through the top and fade, then rise from
// below and settle
const SEND_LIGHT = [
  { p: 'arrow', prop: 'y', k: [[0, 0, 'out'], [8, -3.2], [15, 0.8], [20, 0]] },
  { p: 'head', prop: 'd', k: [[0, HEAD()], [8, HEAD(6, 4.5)], [15, HEAD(7.6, 5.3)], [20, HEAD()]] },
  { p: 'shaft', prop: 'd', k: [[0, SHAFT()], [8, SHAFT(20.5)], [15, SHAFT(18.6)], [20, SHAFT()]] }
]
const SEND_STRONG = [
  { p: 'arrow', prop: 'y', k: [[0, 0], [9, 3.4, 'in'], [20, -13], [21, 13, 'out'], [36, -2.6], [41, 0.9], [46, -0.3], [50, 0]] },
  { p: 'arrow', prop: 'opacity', k: [[0, 1], [15, 1], [20, 0], [22, 0], [28, 1], [50, 1]] },
  { p: 'head', prop: 'd', k: [[0, HEAD()], [9, HEAD(8.4, 6.5)], [17, HEAD(5.4, 4.2)], [28, HEAD(6, 4.6)], [37, HEAD(8, 5.8)], [44, HEAD()]] },
  { p: 'shaft', prop: 'd', k: [[0, SHAFT()], [9, SHAFT(17.5, 6.5)], [17, SHAFT(25, 4.2)], [28, SHAFT(22, 4.6)], [37, SHAFT(18.4, 5.8)], [44, SHAFT()]] }
]

export default {
  name: 'arrow-up',
  source: { library: 'lucide', name: 'arrow-up' },
  credit: { github: 'patton174', agent: 'Claude Code' },
  svg: svg([
    {
      p: 'arrow',
      o: [12, 12],
      kids: [
        { p: 'head', path: 'M5 12L12 5L19 12' },
        { p: 'shaft', path: 'M12 19L12 5' }
      ]
    }
  ]),
  hover: SEND_LIGHT,
  click: SEND_STRONG,
  optical: { s: 1.23, dx: 0, dy: 0 }
}
