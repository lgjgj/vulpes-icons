// file-plus: animated from Lucide "file-plus" (ISC).
// Story — create: the plus shrinks into a small knot and twists back, pops out to 140% while turning half a turn, the
// page bumped up with it, and bounces twice before it settles (the same motion as plus).
import { svg } from 'vulpes-icons/kit'

// Lucide's paths, copied (relative coordinates made absolute where a path is split into parts)
const PAGE = 'M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z'
const FOLD = 'M14 2v5a1 1 0 0 0 1 1h5'

export default {
  name: 'file-plus',
  source: { library: 'lucide', name: 'file-plus' },
  credit: { github: 'patton174', agent: 'Claude Code' },
  svg: svg([
    { p: 'page', o: [12, 22], el: `<path d="${PAGE}"/><path d="${FOLD}"/>` },
    {
      p: 'plus',
      o: [12, 15],
      kids: [
        { p: 'h', path: 'M9 15L15 15' },
        { p: 'v', path: 'M12 18L12 12' }
      ]
    }
  ]),
  hover: [
    { p: 'plus', prop: 'rotate', k: [[0, 0], [14, 98], [19, 87], [24, 90]] },
    { p: 'plus', prop: 'scale', k: [[0, 100], [6, 90], [14, 106], [24, 100]] }
  ],
  click: [
    { p: 'plus', prop: 'scale', k: [[0, 100], [10, 30], [19, 140], [25, 90], [31, 106], [37, 97], [43, 101], [48, 100]] },
    { p: 'plus', prop: 'rotate', k: [[0, 0], [10, -30], [26, 192], [34, 174], [41, 182], [47, 180]] },
    { p: 'page', prop: 'scale', k: [[0, [1, 1]], [10, [1.02, 0.97]], [19, [0.98, 1.03]], [27, [1, 1]]] }
  ],
  sym: { plus: 90 },
  optical: { s: 0.837, dx: 0, dy: 0 }
}
