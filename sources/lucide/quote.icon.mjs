// quote: animated from Lucide "quote" (ISC).
// Story — quote a passage. The leading comma turns upside down and takes the opening corner. Its mate
// drops to the closing corner. Two lines of type fit between them until the marks come back together.
import { svg, stagger } from 'vulpes-icons/kit'

export default {
  name: 'quote',
  source: { library: 'lucide', name: 'quote' },
  credit: { github: 'patton174', agent: 'Codex' },
  svg: svg([
    { p: 'close', o: [17.5, 12], el: '<path d="M16 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z"/>' },
    { p: 'open', o: [6.5, 12], el: '<path d="M5 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z"/>' },
    { p: 'first', path: 'M9.5 9.75H20', len: true, rest0: true },
    { p: 'last', path: 'M4 14.25H14.5', len: true, rest0: true }
  ]),
  hover: [
    { p: 'open', prop: 'rotate', k: [[0, 0], [9, -17], [17, 4], [24, 0]] },
    { p: 'open', prop: 'move', k: [[0, [0, 0]], [9, [-.5, -2]], [17, [0, .4]], [24, [0, 0]]] },
    { p: 'close', prop: 'move', k: [[0, [0, 0]], [11, [.5, 1.6]], [19, [0, -.3]], [26, [0, 0]]] }
  ],
  click: [
    { p: 'open', prop: 'rotate', k: [[0, 0], [20, -186], [25, -180], [37, -180], [55, 4], [60, 0]] },
    { p: 'open', prop: 'move', k: [[0, [0, 0]], [17, [-2.2, -6.3]], [23, [-1.9, -5.5]], [37, [-1.9, -5.5]], [54, [.15, .55]], [60, [0, 0]]] },
    { p: 'close', prop: 'move', k: [[0, [0, 0]], [19, [1.9, 6.1]], [25, [1.9, 5.5]], [38, [1.9, 5.5]], [52, [-.1, -.55]], [59, [0, 0]]] },
    ...stagger(['open', 'close'], 'scale', [[0, 100], [14, 48], [21, 52], [38, 52], [53, 104], [58, 100]], 2),
    ...stagger(['first', 'last'], 'draw', [[0, 0], [14, 0], [23, 100], [32, 100], [40, 0]], 3)
  ],
  optical: { s: .91, dx: 0, dy: 0 }
}
