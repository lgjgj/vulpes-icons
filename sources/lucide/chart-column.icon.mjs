// chart-column: animated from Lucide "chart-column" (ISC).
// Story — sort the data: the tallest bar jumps over the top and a shorter one ducks underneath, so the three stand
// from short to tall; they pop up one after another, then each goes back to its place.
import { svg, r3 } from 'vulpes-icons/kit'

// a path (d) computed every frame: t runs from 0 to 1, slow at both ends and fast in the middle, and fn(t) gives that
// frame's path
const io = (t) => t * t * (3 - 2 * t)
const dFrames = (f0, f1, fn) => {
  const out = []
  for (let f = f0; f <= f1; f++) out.push([f, fn(io((f - f0) / (f1 - f0))), 'lin'])
  return out
}
const bar = (x, bottom, top) => `M${r3(x)} ${r3(bottom)}L${r3(x)} ${r3(top)}`
// two bars swap places: the tall one jumps over the top, the short one ducks under
const hop = (x0, x1, top, lift) => (t) => bar(x0 + (x1 - x0) * t, 17 - lift * Math.sin(Math.PI * t), top - lift * Math.sin(Math.PI * t))

export default {
  name: 'chart-column',
  source: { library: 'lucide', name: 'chart-column' },
  credit: { github: 'patton174', agent: 'Claude Code' },
  svg: svg([
    { p: 'axis', o: [12, 12], el: '<path d="M3 3L3 19A2 2 0 0 0 5 21L21 21"/>' },
    { p: 'a', path: bar(8, 17, 14) },
    { p: 'b', path: bar(13, 17, 5) },
    { p: 'c', path: bar(18, 17, 9) }
  ]),
  hover: [
    { p: 'a', prop: 'd', k: [[0, bar(8, 17, 14)], [6, bar(8, 17, 11.2)], [14, bar(8, 17, 14)]] },
    { p: 'b', prop: 'd', k: [[0, bar(13, 17, 5)], [6, bar(13, 17, 3)], [14, bar(13, 17, 5)]], delay: 5 },
    { p: 'c', prop: 'd', k: [[0, bar(18, 17, 9)], [6, bar(18, 17, 6.6)], [14, bar(18, 17, 9)]], delay: 10 }
  ],
  click: [
    // swap 6→18, each pops up 24→36, swap back 38→50
    { p: 'a', prop: 'd', k: [[0, bar(8, 17, 14)], [24, bar(8, 17, 14)], [29, bar(8, 17, 12.2)], [35, bar(8, 17, 14)], [52, bar(8, 17, 14)]] },
    {
      p: 'b',
      prop: 'd',
      k: [[0, bar(13, 17, 5)], ...dFrames(6, 18, (t) => hop(13, 18, 6.2 - 1.2 * t, 2)(t)), [21, bar(18, 17, 4.4)], [24, bar(18, 17, 5)], [30, bar(18, 17, 5)], [35, bar(18, 17, 3.2)], [39, bar(18, 17, 5)], ...dFrames(40, 51, hop(18, 13, 5, 2))]
    },
    {
      p: 'c',
      prop: 'd',
      k: [[0, bar(18, 17, 9)], ...dFrames(6, 18, (t) => hop(18, 13, 9.8 - 0.8 * t, -0.9)(t)), [27, bar(13, 17, 9)], [32, bar(13, 17, 7.2)], [37, bar(13, 17, 9)], [40, bar(13, 17, 9)], ...dFrames(41, 51, hop(13, 18, 9, -0.9))]
    }
  ],
  optical: { s: 0.98, dx: 0, dy: -0.45 }
}
