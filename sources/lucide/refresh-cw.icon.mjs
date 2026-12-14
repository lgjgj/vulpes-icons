// refresh-cw: animated from Lucide "refresh-cw" (ISC). The same motion as "rotate-cw" (read from its data), so the
// two match: a wind-back, a full clockwise turn with continuous speed, and both arrow tips popping at the end.
import { svg } from 'vulpes-icons/kit'
import rotateCw from '../../icons/lucide/rotate-cw.json' with { type: 'json' }

const tips = (tracks) => tracks.flatMap((t) => (t.p === 'tip' ? [t, { ...t, p: 'tip2' }] : [t]))
export default {
  name: 'refresh-cw',
  source: { library: 'lucide', name: 'refresh-cw' },
  credit: { github: 'patton174', agent: 'Claude Code' },
  svg: svg([
    {
      p: 'rot',
      o: [12, 12],
      el: '<path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/>',
      kids: [
        { p: 'tip', o: [18.5, 5.5], el: '<path d="M21 3v5h-5"/>' },
        { p: 'tip2', o: [5.5, 18.5], el: '<path d="M8 16H3v5"/>' }
      ]
    }
  ]),
  sym: { rot: 180 },
  hover: tips(rotateCw.hover),
  click: tips(rotateCw.click)
}
