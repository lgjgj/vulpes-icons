// clock: animated from Lucide "clock" (ISC).
// Story — fast forward: the minute hand spins faster and faster for two full turns, then slows down, overshooting a
// little as it settles; the hour hand goes round once, and the face swells gently at the end. No twist back: the
// hover already turns the minute hand forwards, and the click carries straight on.
import { svg, herm } from 'vulpes-icons/kit'

export default {
  name: 'clock',
  source: { library: 'lucide', name: 'clock' },
  credit: { github: 'patton174', agent: 'Claude Code' },
  svg: svg([
    { p: 'face', o: [12, 12], el: '<circle cx="12" cy="12" r="10"/>' },
    { p: 'hr', o: [12, 12], el: '<path d="M12 12L16 14"/>' },
    { p: 'min', o: [12, 12], el: '<path d="M12 12L12 6"/>' }
  ]),
  hover: [{ p: 'min', prop: 'rotate', k: [[0, 0], [5, -14], [19, 372], [24, 360]] }],
  click: [
    { p: 'min', prop: 'rotate', k: herm([[0, 0, 0], [24, 735, 0], [30, 714, 0], [35, 722, 0], [40, 720, 0]]) },
    { p: 'hr', prop: 'rotate', k: [[0, 0], [26, 366], [32, 357], [37, 361], [42, 360]] },
    { p: 'face', prop: 'scale', k: [[0, 100], [24, 100], [28, 105], [34, 98], [40, 100]] }
  ],
  sym: { min: 360 },
  optical: { s: 0.94, dx: 0, dy: 0 }
}
