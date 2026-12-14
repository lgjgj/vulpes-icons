// star: animated from Lucide "star" (ISC).
// Story — starred: the star winds back and shrinks, then whips round a full turn while it grows, overshoots and
// settles (a full turn looks the same as rest).
import { svg, herm } from 'vulpes-icons/kit'

export default {
  name: 'star',
  source: { library: 'lucide', name: 'star' },
  credit: { github: 'patton174', agent: 'Claude Code' },
  svg: svg([
    {
      p: 'star',
      o: [12, 12.55],
      el: '<path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"/>'
    }
  ]),
  sym: { star: 360 },
  hover: [
    { p: 'star', prop: 'rotate', k: [[0, 0], [6, -6], [14, 18], [20, -3], [25, 0]] },
    { p: 'star', prop: 'scale', k: [[0, 100], [6, 94], [14, 108], [25, 100]] }
  ],
  click: [
    { p: 'star', prop: 'rotate', k: [[0, 0], ...herm([[8, -22, 0], [15, 60, 24], [32, 372, 0], [40, 354, 0], [46, 362, 0], [51, 360, 0]])] },
    { p: 'star', prop: 'scale', k: [[0, 100], [8, 82], [20, 116], [34, 104], [42, 98], [50, 100]] }
  ]
}
