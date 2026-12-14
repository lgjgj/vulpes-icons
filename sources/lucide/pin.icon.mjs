// pin: animated from Lucide "pin" (ISC).
// Story — pin it: the pin sinks, is pulled up and out, tilting (the needle shorter); after a pause it stabs down,
// faster and faster, the head squashing and the needle stretching as it goes in; it wobbles twice and settles.
import { svg } from 'vulpes-icons/kit'

export default {
  name: 'pin',
  source: { library: 'lucide', name: 'pin' },
  credit: { github: 'patton174', agent: 'Claude Code' },
  svg: svg([
    {
      p: 'pinAll',
      o: [12, 22],
      kids: [
        {
          p: 'head',
          o: [12, 17],
          el: '<path d="M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1a2 2 0 0 0 0-4H8a2 2 0 0 0 0 4a1 1 0 0 1 1 1z"/>'
        },
        { p: 'needle', path: 'M12 17L12 22' }
      ]
    }
  ]),
  hover: [{ p: 'pinAll', prop: 'rotate', k: [[0, 0], [7, -12], [15, 8], [20, -2], [24, 0]] }],
  click: [
    { p: 'pinAll', prop: 'y', k: [[0, 0], [7, 1], [17, -4.5], [22, -4.5, 'in'], [28, 1], [32, -0.5], [37, 0.2], [41, 0]] },
    { p: 'pinAll', prop: 'rotate', k: [[0, 0], [7, 2], [17, -10], [22, -10, 'in'], [28, 0], [33, 2], [38, -0.6], [42, 0]] },
    { p: 'head', prop: 'scale', k: [[0, [1, 1]], [7, [1.06, 0.94]], [17, [0.95, 1.05]], [27, [1, 1], 'lin'], [29, [1.12, 0.88]], [35, [0.98, 1.02]], [41, [1, 1]]] },
    { p: 'needle', prop: 'd', k: [[0, 'M12 17L12 22'], [17, 'M12 17L12 20.5'], [27, 'M12 17L12 20.5', 'lin'], [29, 'M12 17L12 23'], [36, 'M12 17L12 22']] }
  ],
  impact: [28],
  optical: { s: 1.01, dx: 0, dy: 1.73 }
}
