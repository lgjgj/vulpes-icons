// eye-off: animated from Lucide "eye-off" (ISC). The same motion as "eye" (read from its data), so the two match:
// the eye blinks and looks around — and here the slash lifts away while it looks, then is drawn back across.
import { svg } from 'vulpes-icons/kit'
import eye from '../../icons/lucide/eye.json' with { type: 'json' }

export default {
  name: 'eye-off',
  source: { library: 'lucide', name: 'eye-off' },
  credit: { github: 'patton174', agent: 'Claude Code' },
  svg: svg([
    {
      p: 'eye',
      o: [12, 12],
      el: '<path d="M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49"/><path d="M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143"/>',
      kids: [{ p: 'pupil', o: [12, 12], el: '<path d="M14.084 14.158a3 3 0 0 1-4.242-4.242"/>' }]
    },
    { p: 'slash', path: 'M2 2L22 22', len: true }
  ]),
  hover: eye.hover,
  click: [...eye.click, { p: 'slash', prop: 'draw', k: [[0, 100], [13, 100], [20, 0], [40, 0], [50, 100]] }]
}
