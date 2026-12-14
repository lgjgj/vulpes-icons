// chevrons-right: animated from Lucide "chevrons-right" (ISC).
// Story — move along to the right: the chevrons crouch, shoot off to the right one after the other, the front one
// first, and come back in.
import { svg, r3 } from 'vulpes-icons/kit'

// the chevrons: tx = where the tip is, w = how far the arms are from the tip, h = half height (w = h = 5 is the
// original)
const VL = (tx, w, h) => `M${r3(tx + w)} ${r3(12 + h)}L${tx} 12L${r3(tx + w)} ${r3(12 - h)}`
const VR = (tx, w, h) => `M${r3(tx - w)} ${r3(12 + h)}L${tx} 12L${r3(tx - w)} ${r3(12 - h)}`
function chevrons(dir) {
  const V = dir < 0 ? VL : VR
  // the one in front leaves first: the left one (c1) going left, the right one (c2) going right
  const order = dir < 0 ? [['c1', 'v1', 6], ['c2', 'v2', 13]] : [['c2', 'v2', 18], ['c1', 'v1', 11]]
  const light = order.flatMap(([g], i) => [{ p: g, prop: 'x', k: [[0, 0], [7, -0.9 * dir], [15, 2.3 * dir], [20, -0.5 * dir], [24, 0]], delay: i * 3 }])
  const strong = order.flatMap(([g, v, tx], i) => [
    { p: g, prop: 'x', k: [[0, 0], [8, -2 * dir, 'in'], [18, 8 * dir], [19, -8 * dir, 'out'], [32, 0.9 * dir], [38, -0.3 * dir], [44, 0]], delay: i * 4 },
    { p: g, prop: 'opacity', k: [[0, 1], [13, 1], [18, 0], [19, 0], [25, 1], [44, 1]], delay: i * 4 },
    // crouching they get narrower and taller, shot off they stretch flat, coming back they are a little taller, then
    // settle back
    { p: v, prop: 'd', k: [[0, V(tx, 5, 5)], [8, V(tx, 4.2, 6)], [16, V(tx, 6.5, 3.4)], [19, V(tx, 6.5, 3.4)], [30, V(tx, 4.2, 5.8)], [38, V(tx, 5, 5)]], delay: i * 4 }
  ])
  return { hover: light, click: strong }
}

export default {
  name: 'chevrons-right',
  source: { library: 'lucide', name: 'chevrons-right' },
  credit: { github: 'patton174', agent: 'Claude Code' },
  svg: svg([
    { p: 'c1', o: [8.5, 12], kids: [{ p: 'v1', path: 'M6 17L11 12L6 7' }] },
    { p: 'c2', o: [15.5, 12], kids: [{ p: 'v2', path: 'M13 17L18 12L13 7' }] }
  ]),
  ...chevrons(1),
  optical: { s: 1.24, dx: 0, dy: 0 }
}
