// square: animated from Lucide "square" (ISC).
// Story — press stop: the square lifts a little (bigger, tighter corners), then is pushed down, faster and faster, to
// about 60%, its corners softening like a rubber button; it holds for a moment, springs back, overshoots a little and
// settles.
import { svg } from 'vulpes-icons/kit'

// a rounded square (3..21) with a variable corner radius r: the same structure before and after, so it can morph
const rr = (r) => `M${3 + r} 3h${18 - 2 * r}a${r} ${r} 0 0 1 ${r} ${r}v${18 - 2 * r}a${r} ${r} 0 0 1 -${r} ${r}H${3 + r}a${r} ${r} 0 0 1 -${r} -${r}V${3 + r}a${r} ${r} 0 0 1 ${r} -${r}z`

export default {
  name: 'square',
  source: { library: 'lucide', name: 'square' },
  credit: { github: 'patton174', agent: 'Claude Code' },
  svg: svg([{ p: 'sq', o: [12, 12], kids: [{ p: 'shape', path: rr(2) }] }]),
  hover: [
    { p: 'sq', prop: 'scale', k: [[0, 100], [7, 82], [15, 106], [20, 98], [24, 100]] },
    { p: 'shape', prop: 'd', k: [[0, rr(2)], [7, rr(4)], [16, rr(1.6)], [24, rr(2)]] }
  ],
  click: [
    { p: 'sq', prop: 'scale', k: [[0, 100], [7, 110, 'in'], [15, 62], [19, 62], [29, 108], [36, 97], [42, 101], [47, 100]] },
    { p: 'shape', prop: 'd', k: [[0, rr(2)], [7, rr(1.4), 'in'], [15, rr(5.5)], [19, rr(5.5)], [29, rr(1.5)], [36, rr(2.3)], [42, rr(2)]] }
  ],
  impact: [15],
  optical: { s: 0.93, dx: 0, dy: 0 }
}
