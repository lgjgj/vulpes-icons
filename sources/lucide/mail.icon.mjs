// mail: animated from Lucide "mail" (ISC).
// Story — you've got mail: the flap folds up and over (the envelope opens), stays open a moment, then snaps shut
// (the envelope jolts) and settles.
import { svg } from 'vulpes-icons/kit'

export default {
  name: 'mail',
  source: { library: 'lucide', name: 'mail' },
  credit: { github: 'patton174', agent: 'Claude Code' },
  svg: svg([
    {
      p: 'env',
      o: [12, 20],
      el: '<rect x="2" y="4" width="20" height="16" rx="2"/>',
      // the flap folds over its top edge (y 7)
      kids: [{ p: 'flap', o: [12, 7], el: '<path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7"/>' }]
    }
  ]),
  impact: [32],
  hover: [{ p: 'flap', prop: 'scale', k: [[0, [1, 1]], [5, [1, 1.08]], [13, [1, 0.45]], [19, [1, 1.04]], [24, [1, 1]]] }],
  click: [
    { p: 'flap', prop: 'scale', k: [[0, [1, 1]], [6, [1, 1.2]], [17, [1, -0.9]], [26, [1, -0.9], 'in'], [32, [1, 1]], [36, [1, 0.82]], [41, [1, 1.06]], [45, [1, 1]]] },
    { p: 'env', prop: 'y', k: [[0, 0], [32, 0, 'lin'], [34, 0.7], [39, -0.2], [43, 0]] }
  ]
}
