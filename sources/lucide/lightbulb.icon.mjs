// lightbulb: animated from Lucide "lightbulb" (ISC).
// Story — an idea. Press the glass into its socket, let the filament catch, then send light out through
// the sides. The two threads travel a little later than the glass.
import { svg, stagger } from 'vulpes-icons/kit'

const rays = ['M3.8 9H.8', 'M4.8 4.6L2.2 2.7', 'M19.2 4.6L21.8 2.7', 'M20.2 9H23.2']
const names = rays.map((_, i) => 'r' + i)

export default {
  name: 'lightbulb',
  source: { library: 'lucide', name: 'lightbulb' },
  credit: { github: 'patton174', agent: 'Codex' },
  svg: svg([
    { p: 'glass', o: [12, 14],
      el: '<path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"/>',
      kids: [{ p: 'wire', path: 'M12 13V10L9.8 7.6M12 10L14.2 7.6', len: true, rest0: true }]
    },
    { p: 'neck', o: [12, 18], el: '<path d="M9 18h6"/>' },
    { p: 'foot', o: [12, 22], el: '<path d="M10 22h4"/>' },
    ...rays.map((path, i) => ({ p: names[i], path, len: true, rest0: true }))
  ]),
  hover: [
    { p: 'glass', prop: 'scale', k: [[0, 100], [8, 84], [16, 105], [23, 100]] },
    { p: 'glass', prop: 'y', k: [[0, 0], [8, 1.3], [16, -.55], [23, 0]] },
    { p: 'neck', prop: 'y', k: [[0, 0], [10, .75], [17, -.3], [24, 0]] }
  ],
  click: [
    { p: 'glass', prop: 'scale', k: [[0, 100], [9, 68], [20, 108], [27, 97], [34, 101], [46, 100]] },
    { p: 'glass', prop: 'y', k: [[0, 0], [9, 1.9], [20, -.2], [26, .4], [32, 0]] },
    { p: 'neck', prop: 'y', k: [[0, 0], [11, 1.3], [21, -.9], [28, .35], [37, 0]] },
    { p: 'foot', prop: 'scale', k: [[0, [1, 1]], [12, [1.5, 1]], [22, [.85, 1]], [33, [1.08, 1]], [43, [1, 1]]] },
    { p: 'wire', prop: 'draw', k: [[0, 0], [9, 0], [19, 100], [37, 100], [48, 0], [50, 0]] },
    ...stagger(names, 'draw', [[0, 0], [15, 0], [22, 100], [31, 100], [41, 0]], 2)
  ],
  optical: { s: 1, dx: 0, dy: 0 }
}
