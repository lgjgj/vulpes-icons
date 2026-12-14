// triangle-exclamation-point: animated from Lucide "triangle-exclamation-point" (ISC).
// Story — shout: the exclamation mark shrinks to take a breath, then swells up to the top of the sign, exclamation
// lines bursting out on both sides; it keeps trembling as it shouts, the sign shrinks from the jolt, and it all calms
// down.
import { svg } from 'vulpes-icons/kit'

const TRI = 'M21.73 18l-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3'

export default {
  name: 'triangle-exclamation-point',
  source: { library: 'lucide', name: 'triangle-exclamation-point' },
  credit: { github: 'patton174', agent: 'Claude Code' },
  svg: svg([
    { p: 'sign', o: [12, 21], el: `<path d="${TRI}"/>` },
    { p: 'bang', o: [12, 13], el: '<path d="M12 9L12 13M12 17L12.01 17"/>' },
    { p: 'shock', o: [12, 4.5], hidden: true, el: '<path d="M8.6 4.4L7 3M12 1.8L12 0.6M15.4 4.4L17 3"/>' }
  ]),
  hover: [
    { p: 'bang', prop: 'scale', k: [[0, [1, 1]], [5, [1.1, 0.85]], [11, [1.35, 1.35]], [15, [1.3, 1.3]], [21, [1, 1]]] },
    { p: 'bang', prop: 'y', k: [[0, 0], [5, 0.6], [11, -1.3], [15, -1.2], [21, 0]] }
  ],
  click: [
    { p: 'bang', prop: 'scale', k: [[0, [1, 1]], [6, [1.12, 0.8]], [14, [1.7, 1.7]], [24, [1.7, 1.7]], [33, [0.92, 0.92]], [38, [1.03, 1.03]], [42, [1, 1]]] },
    { p: 'bang', prop: 'move', k: [[0, [0, 0]], [6, [0, 0.8]], [14, [0, -2.4]], [16, [0.5, -2.4]], [18, [-0.5, -2.4]], [20, [0.45, -2.4]], [22, [-0.3, -2.4]], [24, [0, -2.4]], [33, [0, 0.5]], [38, [0, -0.1]], [42, [0, 0]]] },
    { p: 'sign', prop: 'scale', k: [[0, [1, 1]], [6, [1.02, 0.97]], [13, [0.95, 1.04]], [19, [1.01, 0.99]], [25, [1, 1]]] },
    { p: 'shock', prop: 'opacity', k: [[0, 0], [11, 0], [13, 1], [21, 1], [27, 0]] },
    { p: 'shock', prop: 'scale', k: [[0, [0.7, 0.7]], [11, [0.7, 0.7]], [19, [1.05, 1.05]], [27, [1.1, 1.1]]] }
  ],
  optical: { s: 1.01, dx: 0, dy: -0.72 }
}
