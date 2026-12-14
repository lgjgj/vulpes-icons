// book-marked: animated from Lucide "book-marked" (ISC).
// Story — open at the bookmark: the bookmark is yanked up to the top of the book, which tilts with it; let go, it
// drops faster and faster, past where it hangs, snaps taut, bounces twice and settles, and the book sinks with it.
import { svg, r3 } from 'vulpes-icons/kit'

const MARK = 'M10 2L10 10L13 7L16 10L16 2'
const markAt = (dy, notch = 3) => `M10 2L10 ${r3(10 + dy)}L13 ${r3(10 + dy - notch)}L16 ${r3(10 + dy)}L16 2`

export default {
  name: 'book-marked',
  source: { library: 'lucide', name: 'book-marked' },
  credit: { github: 'patton174', agent: 'Claude Code' },
  svg: svg([{ p: 'book', o: [12, 22], el: '<path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20"/>', kids: [{ p: 'mark', path: MARK }] }]),
  hover: [{ p: 'mark', prop: 'd', k: [[0, MARK], [8, markAt(3.4)], [15, markAt(-0.8)], [20, markAt(0.3)], [24, MARK]] }],
  click: [
    { p: 'mark', prop: 'd', k: [[0, MARK], [6, markAt(0.8)], [16, markAt(-7.2, 0.5)], [21, markAt(-7.2, 0.5), 'in'], [29, markAt(4.2, 3.4)], [34, markAt(-1.6)], [39, markAt(0.8)], [44, markAt(-0.25)], [48, MARK]] },
    { p: 'book', prop: 'rotate', k: [[0, 0], [8, 2], [18, -6], [24, -6], [32, 1.5], [38, -0.5], [44, 0]] },
    { p: 'book', prop: 'scale', k: [[0, [1, 1]], [6, [1.02, 0.97]], [14, [0.99, 1.02]], [22, [1, 1]], [29, [1, 1], 'lin'], [31, [1.02, 0.97]], [37, [1, 1]]] }
  ],
  impact: [29],
  optical: { s: 0.837, dx: 0, dy: 0 }
}
