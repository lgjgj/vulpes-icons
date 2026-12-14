// circle-slash: animated from Lucide "circle-slash" (ISC).
// Story — skip it: a little ball rolls in from the left, crouches, leaps over the slash (bigger in the air), lands on
// the other side with a squash and rolls away; the slash wobbles from the kick.
import { svg, r3 } from 'vulpes-icons/kit'

// every frame: fn(f) for each frame f0..f1, straight lines between frames
const frames = (f0, f1, fn) => {
  const out = []
  for (let f = f0; f <= f1; f++) out.push([f, fn(f), 'lin'])
  return out
}
// a little ball jumps over the slash
const ballAt = (f) => {
  if (f <= 6) return [0, 0]
  if (f <= 12) return [r3(3 * ((f - 6) / 6) ** 1.6), 0]
  if (f <= 24) {
    const t = (f - 12) / 12
    return [r3(3 + 9.5 * t), r3(-6.5 * Math.sin(Math.PI * t))]
  }
  if (f <= 34) return [r3(12.5 + 2.5 * (1 - (1 - (f - 24) / 10) ** 2)), 0]
  return [15, 0]
}

export default {
  name: 'circle-slash',
  source: { library: 'lucide', name: 'circle-slash' },
  credit: { github: 'patton174', agent: 'Claude Code' },
  svg: svg([
    { p: 'ring', o: [12, 12], el: '<circle cx="12" cy="12" r="10"/>' },
    { p: 'slash', o: [12, 12], el: '<path d="M9 15L15 9"/>' },
    { p: 'ball', o: [5.5, 12], hidden: true, el: '<circle cx="5.5" cy="12" r="1.3" fill="currentColor"/>' }
  ]),
  hover: [
    { p: 'ball', prop: 'opacity', k: [[0, 0], [3, 1], [18, 1], [24, 0]] },
    { p: 'ball', prop: 'scale', k: [[0, [0.4, 0.4]], [4, [1, 1]]] },
    { p: 'ball', prop: 'move', k: [[0, [0, 0]], [4, [0, 0]], [11, [3.6, 0]], [17, [1.2, 0]], [23, [0.6, 0]]] },
    { p: 'slash', prop: 'rotate', k: [[0, 0], [11, 0], [14, 7], [18, -2.5], [22, 0]] }
  ],
  click: [
    { p: 'ball', prop: 'opacity', k: [[0, 0], [3, 1], [34, 1], [41, 0]] },
    { p: 'ball', prop: 'scale', k: [[0, [0.4, 0.4]], [5, [1, 1]], [9, [1, 1]], [12, [1.2, 0.8]], [15, [0.9, 1.15]], [18, [1.3, 1.3]], [23, [1.05, 1.05]], [24, [1.25, 0.8]], [29, [1, 1]]] },
    { p: 'ball', prop: 'move', k: frames(0, 41, ballAt) },
    { p: 'slash', prop: 'rotate', k: [[0, 0], [12, 0], [15, -9], [20, 5], [26, -2], [31, 0]] },
    { p: 'ring', prop: 'scale', k: [[0, [1, 1]], [24, [1, 1]], [26, [1.03, 1.03]], [30, [1, 1]]] }
  ],
  impact: [12, 24],
  optical: { s: 0.94, dx: 0, dy: 0 }
}
