// minus: animated from Lucide "minus" (ISC). The same motion as "plus" (read from its data), so the two match;
// a bar looks the same turned by 180°, so where "plus" turns a quarter, "minus" turns a half.
import { svg } from 'vulpes-icons/kit'
import plus from '../../icons/lucide/plus.json' with { type: 'json' }

// plus is symmetric every 90°, minus every 180°: double plus's rotation (its own steps are 90°)
const half = (tracks) => tracks.map((t) => ({ ...t, p: 'bar', k: t.prop === 'rotate' ? t.k.map(([f, v, e]) => (e ? [f, v * 2, e] : [f, v * 2])) : t.k }))
export default {
  name: 'minus',
  source: { library: 'lucide', name: 'minus' },
  credit: { github: 'patton174', agent: 'Claude Code' },
  svg: svg([{ p: 'bar', o: [12, 12], el: '<path d="M5 12h14"/>' }]),
  sym: { bar: 180 },
  hover: half(plus.hover),
  click: half(plus.click)
}
