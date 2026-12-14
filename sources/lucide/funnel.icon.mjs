// funnel: animated from Lucide "funnel" (ISC).
// Story — filter: a drop appears in the mouth of the funnel, the funnel squeezes, and the drop is pushed down
// through the neck and out of the spout; the funnel springs back.
import { svg } from 'vulpes-icons/kit'

export default {
  name: 'funnel',
  source: { library: 'lucide', name: 'funnel' },
  credit: { github: 'patton174', agent: 'Claude Code' },
  svg: svg([
    {
      p: 'funnel',
      o: [12, 21],
      el: '<path d="M10 20a1 1 0 0 0 .553.895l2 1A1 1 0 0 0 14 21v-7a2 2 0 0 1 .517-1.341L21.74 4.67A1 1 0 0 0 21 3H3a1 1 0 0 0-.742 1.67l7.225 7.989A2 2 0 0 1 10 14z"/>'
    },
    { p: 'drop', o: [12, 7], hidden: true, el: '<circle cx="12" cy="7" r="1.1" fill="currentColor" stroke="none"/>' }
  ]),
  hover: [{ p: 'funnel', prop: 'scale', k: [[0, [1, 1]], [5, [1.04, 0.96]], [13, [0.8, 1.1]], [19, [1.02, 0.99]], [24, [1, 1]]] }],
  click: [
    { p: 'funnel', prop: 'scale', k: [[0, [1, 1]], [6, [1.06, 0.95]], [15, [0.76, 1.12]], [22, [1.05, 0.97]], [28, [0.97, 1.02]], [35, [1.01, 0.995]], [41, [1, 1]]] },
    { p: 'drop', prop: 'opacity', k: [[0, 0], [4, 0], [8, 1], [30, 1], [35, 0]] },
    { p: 'drop', prop: 'y', k: [[0, 0], [6, -1.5], [15, 6, 'in'], [19, 7], [30, 15], [35, 16], [36, 0]] }
  ]
}
