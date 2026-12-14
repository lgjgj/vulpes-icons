// menu: animated from Lucide "menu" (ISC).
// Story — open the menu: the outer bars swing into an X while the middle one shrinks away (the menu is open),
// hold, then the X unfolds back into three bars with a small overshoot.
import { svg, r3 } from 'vulpes-icons/kit'

const L = (a, b, t) => a + (b - a) * t
const seg = (x0, y0, x1, y1) => `M${r3(x0)} ${r3(y0)}L${r3(x1)} ${r3(y1)}`
// t = 0: the bar; t = 1: the X's stroke
const TOP = (t) => seg(L(4, 6, t), L(5, 6, t), L(20, 18, t), L(5, 18, t))
const BOT = (t) => seg(L(4, 6, t), L(19, 18, t), L(20, 18, t), L(19, 6, t))
const MID = (t) => seg(L(4, 12, Math.min(t, 0.9)), 12, L(20, 12, Math.min(t, 0.9)), 12)
const keys = (f, ks) => ks.map(([fr, t, e]) => (e ? [fr, f(t), e] : [fr, f(t)]))
const HOVER = [[0, 0], [5, -0.03], [13, 0.22], [19, -0.02], [24, 0]]
const CLICK = [[0, 0], [7, -0.06], [18, 1.04], [22, 1], [30, 1], [40, -0.05], [45, 0.015], [50, 0]]

export default {
  name: 'menu',
  source: { library: 'lucide', name: 'menu' },
  credit: { github: 'patton174', agent: 'Claude Code' },
  svg: svg([
    { p: 'top', path: TOP(0) },
    { p: 'mid', path: MID(0) },
    { p: 'bot', path: BOT(0) }
  ]),
  hover: [
    { p: 'top', prop: 'd', k: keys(TOP, HOVER) },
    { p: 'bot', prop: 'd', k: keys(BOT, HOVER) },
    { p: 'mid', prop: 'd', k: keys(MID, HOVER) }
  ],
  click: [
    { p: 'top', prop: 'd', k: keys(TOP, CLICK) },
    { p: 'bot', prop: 'd', k: keys(BOT, CLICK) },
    { p: 'mid', prop: 'd', k: keys(MID, CLICK) },
    { p: 'mid', prop: 'opacity', k: [[0, 1], [9, 1], [15, 0], [31, 0], [37, 1], [50, 1]] }
  ]
}
