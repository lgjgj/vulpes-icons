// layers: animated from Lucide "layers" (ISC).
// Story — something new comes in, the oldest is pushed out: a new layer drops in from above and, as it touches the
// stack, pushes it all down one step, layer by layer a frame apart, so the bottom layer is pushed out and fades; the
// upper half of the top layer gets out of the way before the new one lands; afterwards there are exactly three layers
// again.
import { svg, stagger, herm, herm2 } from 'vulpes-icons/kit'

// the top layer (Lucide's diamond) is split into an upper and a lower half at its points (2,7) and (22,7); the lower
// half = the middle layer moved up 5 units
const UP = 'M2 7a1 1 0 0 1 .6-.92L11.17 2.18a2 2 0 0 1 1.66 0l8.58 3.91a1 1 0 0 1 .59.91'
const LO = 'M2 7a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 7'

export default {
  name: 'layers',
  source: { library: 'lucide', name: 'layers' },
  credit: { github: 'patton174', agent: 'Claude Code' },
  // the top layer is split into an upper and a lower half (at its two points): the lower half has the middle layer's
  // shape, 5 units higher, so pushed down one step it becomes the middle layer;
  // the middle layer pushed down one step becomes the bottom one. At the end every part stops in a swapped place that
  // together equals the still picture, and the original parts come back when the motion ends, with no visible change
  // (handoff)
  svg: svg([
    { p: 'bot', o: [12, 19.5], el: '<path d="M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17"/>' },
    { p: 'mid', o: [12, 14.5], el: '<path d="M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12"/>' },
    { p: 'top', o: [12, 7], kids: [{ p: 'topUp', path: UP }, { p: 'topLo', path: LO }] },
    { p: 'drop', o: [12, 7], el: `<path d="${UP}"/><path d="${LO}"/>`, hidden: true }
  ]),
  hover: [
    ...stagger(['top', 'mid'], 'y', [[0, 0], [7, -3], [14, 0.6], [20, 0]], 2),
    { p: 'top', prop: 'scale', k: [[0, [1, 1]], [7, [1.06, 0.94]], [14, [0.98, 1.02]], [20, [1, 1]]] }
  ],
  click: (() => {
    const C = 14 // the frame they touch
    const F = 44 // every part ends on the same frame (they all switch back together at the hand-off)
    // how far the stack is pushed down: it arrives with speed, slows all the way, overshoots a little and comes back
    const push = [[C, 0, 0.95], [C + 9, 5.7, 0], [C + 16, 4.75, 0], [C + 22, 5.12, 0], [C + 27, 5, 0]]
    const layer = (p, lag) => ({ p, prop: 'y', delay: lag, k: [[0, 0, 'lin'], ...herm(push).slice(0), [F - lag, 5]] })
    return [
      // the new layer: fades in, drops faster and faster, and once it touches, is pushed down with the stack (it sits
      // on top: its position = −5 + the push)
      { p: 'drop', prop: 'opacity', k: [[0, 0, 'lin'], [6, 1], [F, 1]] },
      { p: 'drop', prop: 'y', k: [...herm([[0, -16, 0.3], [C, -5, 1.27]]), ...herm(push.map(([f, v, d]) => [f, v - 5, d])).slice(1), [F, 0]] },
      { p: 'drop', prop: 'scale', k: [[0, [1, 1], 'lin'], ...herm2([[C, [1, 1], [0, 0]], [C + 3, [1.1, 0.8], [0, 0]], [C + 10, [0.98, 1.04], [0, 0]], [C + 15, [1, 1], [0, 0]]]), [F, [1, 1]]] },
      layer('top', 0),
      layer('mid', 1),
      layer('bot', 2),
      // the top layer's upper half gets out of the way (fades) before the new layer touches it, or the two diamonds
      // would cross into an X; the bottom layer is pushed out
      { p: 'topUp', prop: 'opacity', k: [[0, 1], [6, 1], [C - 1, 0], [F, 0]] },
      { p: 'bot', prop: 'opacity', k: [[0, 1], [C + 1, 1, 'lin'], [C + 14, 0], [F - 2, 0]], delay: 2 }
    ]
  })(),
  handoff: true,
  optical: { s: 0.93, dx: 0, dy: 0 }
}
