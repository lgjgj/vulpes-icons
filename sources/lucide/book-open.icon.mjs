// book-open: animated from Lucide "book-open" (ISC).
// Story — turn the pages: the right page is pressed, a page lifts and turns faster and faster onto the left, followed
// straight away by another; the book is pressed down as each one lands.
import { svg, r3, herm } from 'vulpes-icons/kit'

// a turn around the vertical axis (a page): [frame, degrees, degrees per frame] sampled every frame, as horizontal
// scale cos θ
const flipK = (pts) => herm(pts).map(([f, th]) => [f, [r3(Math.cos(((th) * Math.PI) / 180)), 1], 'lin'])
const RIGHT_PAGE = 'M12 21a5 5 0 0 1 4-2H20.001A2 2 0 0 0 22 17V5a2 2 0 0 0-1.999-2L16 3.002A5 5 0 0 0 12 5'
// a page turning over: it lifts a little, then turns faster and faster and lands on the left (the landing shows in
// the book squashing; projected flat, it is slow just before it lands anyway)
const LEAF_FLIP = flipK([[0, 0, 0], [7, 28, 2], [20, 180, 10]])
const leaf = (p, delay) => [
  { p, prop: 'scale', k: [...LEAF_FLIP, [22, [-1, 1]], [23, [1, 1]]], delay },
  { p, prop: 'opacity', k: [[0, 0], [1, 1], [20, 1], [22, 0]], delay }
]

export default {
  name: 'book-open',
  source: { library: 'lucide', name: 'book-open' },
  credit: { github: 'patton174', agent: 'Claude Code' },
  // an extra page (leaf2), hidden at rest, so two pages turn
  svg: svg([
    {
      p: 'book',
      o: [12, 21],
      kids: [
        { p: 'left', path: 'M12 5a5 5 0 0 0-4-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 1.999 2H8a5 5 0 0 1 4 2' },
        { p: 'right', o: [12, 12], el: `<path d="${RIGHT_PAGE}"/>` },
        { p: 'leaf', o: [12, 12], hidden: true, el: `<path d="${RIGHT_PAGE}"/>` },
        { p: 'leaf2', o: [12, 12], hidden: true, el: `<path d="${RIGHT_PAGE}"/>` },
        { p: 'spine', path: 'M12 5L12 21' }
      ]
    }
  ]),
  hover: [
    { p: 'leaf', prop: 'scale', k: flipK([[0, 0, 0], [9, 50, 0], [17, -10, 0], [21, 0, 0]]) },
    { p: 'leaf', prop: 'opacity', k: [[0, 0], [1, 1], [21, 1], [22, 0]] }
  ],
  click: [
    { p: 'right', prop: 'scale', k: [[0, [1, 1]], [6, [0.96, 1]], [12, [1, 1]]] },
    ...leaf('leaf', 0),
    ...leaf('leaf2', 7),
    { p: 'book', prop: 'scale', k: [[0, [1, 1]], [5, [1.02, 0.97]], [12, [1, 1]], [19, [1, 1], 'lin'], [21, [1.025, 0.96]], [25, [1, 1]], [28, [1.02, 0.97]], [34, [0.995, 1.01]], [40, [1, 1]]] }
  ],
  optical: { s: 0.92, dx: 0, dy: -0.09 }
}
