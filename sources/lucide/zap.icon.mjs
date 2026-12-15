// zap: animated from Lucide "zap" (ISC).
// Story — complete the sentence. Charge the bolt, fire it down into the left margin, then type three
// lines to its right. The caret rides the last line, blinks, and the bolt springs back.
import { svg } from 'vulpes-icons/kit'

const text = ['M12.5 7H22', 'M12.5 12H19.5', 'M12.5 17H17']
const names = text.map((_, i) => 'row' + i)

export default {
  name: 'zap',
  source: { library: 'lucide', name: 'zap' },
  credit: { github: 'patton174', agent: 'Codex' },
  svg: svg([
    { p: 'bolt', o: [12, 12], el: '<path d="M15.914 4a1.5 1.5 0 0 0-2.474-1.561l-9 9A1.5 1.5 0 0 0 5.5 14h4.002a.5.5 0 0 1 .471.666L8.086 20a1.5 1.5 0 0 0 2.475 1.56l9-9A1.5 1.5 0 0 0 18.5 10h-3.997a.5.5 0 0 1-.472-.667z"/>' },
    ...text.map((path, i) => ({ p: names[i], path, len: true, rest0: true })),
    { p: 'caret', el: '<path d="M20 15.2v3.6"/>', hidden: true }
  ]),
  hover: [
    { p: 'bolt', prop: 'move', k: [[0, [0, 0]], [8, [1.25, -2.5]], [16, [-.65, .8]], [23, [0, 0]]] },
    { p: 'bolt', prop: 'scale', k: [[0, 100], [8, 89], [16, 105], [23, 100]] }
  ],
  click: [
    { p: 'bolt', prop: 'move', k: [[0, [0, 0]], [8, [1.5, -3.2]], [19, [-6.6, 1.5]], [25, [-6.1, -.3]], [30, [-6.25, 0]], [42, [-6.25, 0]], [54, [.6, -.6]], [60, [0, 0]]] },
    { p: 'bolt', prop: 'scale', k: [[0, 100], [8, 83], [18, 46], [24, 55], [29, 52], [42, 52], [54, 107], [60, 100]] },
    // Erase bottom-up, clearing the way before the bolt crosses the last word.
    ...names.map((p, i) => ({ p, prop: 'draw', k: [[0, 0], [16 + 4 * i, 0], [23 + 4 * i, 100], [39 - i, 100], [45 - i, 0]] })),
    { p: 'caret', prop: 'x', k: [[0, 0], [23, -4.5], [31, 0]] },
    { p: 'caret', prop: 'opacity', k: [[0, 0], [23, 0], [25, 1], [30, 1], [32, 0], [35, 0], [37, 1], [38, 1], [40, 0]] }
  ],
  optical: { s: .98, dx: 0, dy: 0 }
}
