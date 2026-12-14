// languages: animated from Lucide "languages" (ISC).
// Story — switch the language: the two scripts trade seats. 文 and A wind back, then swing round the middle of the
// icon like two seats on a carousel (each staying upright) and land in each other's corners, where they sit for a
// moment — the switch. Then they carry on round, home, with an overshoot. Both shrink a little while they travel,
// as if lifted off their seats, and the A follows 文 a beat later.
import { svg, herm } from 'vulpes-icons/kit'

// the carousel turns round the midpoint between the two glyphs' centres (8, 8) and (17, 17)
const C = [12.5, 12.5]
const ARM = { zh: [8 - C[0], 8 - C[1]], en: [17 - C[0], 17 - C[1]] }
const r3 = (n) => Math.round(n * 1000) / 1000
/** where a glyph is after the carousel has turned `deg` clockwise, as a move from its place at rest */
const turned = (v, deg) => {
  const a = (deg * Math.PI) / 180
  return [v[0] * Math.cos(a) - v[1] * Math.sin(a), v[0] * Math.sin(a) + v[1] * Math.cos(a)]
}
const move = (v, deg) => {
  const [x, y] = turned(v, deg)
  return [r3(x - v[0]), r3(y - v[1])]
}
/** lifted while travelling: 88 % in the other corner (180°), full size at home */
const depth = (v, deg) => r3(100 - (12 * (1 - Math.cos((deg * Math.PI) / 180))) / 2)
/** a glyph's move and scale tracks from carousel angles [frame, degrees, ease?] */
const ride = (p, keys, delay = 0) => [
  { p, prop: 'move', delay, k: keys.map(([f, deg, e]) => (e ? [f, move(ARM[p], deg), e] : [f, move(ARM[p], deg)])) },
  { p, prop: 'scale', delay, k: keys.map(([f, deg, e]) => (e ? [f, depth(ARM[p], deg), e] : [f, depth(ARM[p], deg)])) }
]

// hover: the opening of the click, small — the pair winds back a little and returns
const HOVER = [[0, 0], [9, -32], [17, 6], [22, -1.5], [26, 0]]
// click: wind back (an ordinary eased key, so a hover in progress hands over gently), then herm samples every frame
// from [frame, degrees, degrees per frame]: swing round at 18°/frame, brake into the swapped corners (180°) and drift
// there for a few frames, then on round, past home to 372°, back to 356°, 361°, settle at 360° (a full turn: both
// glyphs home, upright, at their own size)
const CLICK = [[0, 0], ...herm([[7, -24, 0], [18, 150, 18], [25, 184, 1], [31, 190, 1], [43, 372, 0], [49, 356, 0], [53, 361, 0], [57, 360, 0]])]

export default {
  name: 'languages',
  source: { library: 'lucide', name: 'languages' },
  credit: { github: 'patton174', agent: 'Claude Code' },
  svg: svg([
    // 文: the top stroke, the dot over it, and the two sweeps
    { p: 'zh', o: [8, 8], el: '<path d="M2 5h12"/><path d="M7 2h1"/><path d="M4 14l6 -6l2 -3"/><path d="M5 8l6 6"/>' },
    // A: the legs and the bar
    { p: 'en', o: [17, 17], el: '<path d="M22 22l-5 -10l-5 10"/><path d="M14 18h6"/>' }
  ]),
  hover: [...ride('zh', HOVER), ...ride('en', HOVER, 2)],
  click: [...ride('zh', CLICK), ...ride('en', CLICK, 3)]
}
