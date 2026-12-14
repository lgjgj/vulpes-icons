// plus: animated from Lucide "plus" (ISC).
// Story — something new pops out: the plus shrinks into a small knot and twists back; then it pops out to 135% while
// turning half a turn, and bounces twice before it settles (turned 180° it looks like rest).
import { svg } from 'vulpes-icons/kit'

export default {
  name: 'plus',
  source: { library: 'lucide', name: 'plus' },
  credit: { github: 'patton174', agent: 'Claude Code' },
  svg: svg([
    {
      p: 'plus',
      o: [12, 12],
      kids: [
        { p: 'h', path: 'M5 12L19 12' },
        { p: 'v', path: 'M12 5L12 19' }
      ]
    }
  ]),
  hover: [
    { p: 'plus', prop: 'rotate', k: [[0, 0], [14, 98], [19, 86], [24, 90]] },
    { p: 'plus', prop: 'scale', k: [[0, 100], [6, 84], [14, 116], [24, 100]] }
  ],
  click: [
    { p: 'plus', prop: 'scale', k: [[0, 100], [10, 30], [19, 135], [25, 90], [31, 106], [37, 97], [43, 101], [48, 100]] },
    // 10 frames of wind-up: a click while the hover has it at 98° must twist all the way back to −30°; shorter, and
    // it starts with a jolt
    { p: 'plus', prop: 'rotate', k: [[0, 0], [10, -30], [26, 192], [34, 174], [41, 182], [47, 180]] }
  ],
  sym: { plus: 90 },
  optical: { s: 1.14, dx: 0, dy: 0 }
}
