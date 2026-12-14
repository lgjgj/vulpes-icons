// check: animated from Lucide "check" (ISC).
// Story — tick it off: the check undraws backwards and the whole thing twists back; then it is drawn in one go from
// the left stroke, flicking to the upper right, growing to 124% with a little hop, and bounces once as it lands.
import { svg } from 'vulpes-icons/kit'

export default {
  name: 'check',
  source: { library: 'lucide', name: 'check' },
  credit: { github: 'patton174', agent: 'Claude Code' },
  // Lucide draws it from the upper right (M20 6L9 17l-5-5); to draw in stroke order it starts from the left, written
  // backwards, same shape
  svg: svg([{ p: 'ck', o: [12, 12], kids: [{ p: 'mark', path: 'M4 12L9 17L20 6', len: true }] }]),
  hover: [
    { p: 'ck', prop: 'scale', k: [[0, 100], [6, 80], [14, 115], [20, 97], [24, 100]] },
    { p: 'ck', prop: 'rotate', k: [[0, 0], [6, -10], [14, 6], [24, 0]] }
  ],
  click: [
    { p: 'mark', prop: 'draw', k: [[0, 100], [7, 0], [11, 0], [23, 100]] },
    { p: 'ck', prop: 'scale', k: [[0, 100], [7, 84], [11, 80], [23, 124], [30, 94], [36, 103], [42, 100]] },
    { p: 'ck', prop: 'rotate', k: [[0, 0], [7, -10], [11, -16], [23, 10], [30, -3], [36, 1], [41, 0]] },
    { p: 'ck', prop: 'y', k: [[0, 0], [11, 1], [22, -2.5], [29, 0.6], [35, 0]] }
  ],
  optical: { s: 1.15, dx: 0, dy: 0.575 }
}
