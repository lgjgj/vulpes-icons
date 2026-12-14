// activity: animated from Lucide "activity" (ISC).
// Story — refresh the reading: the waveform jolts up, flattens into a line, retracts and is drawn again from left to
// right, jumping back to its peaks as it goes, overshooting a little and trembling twice before it settles.
import { svg } from 'vulpes-icons/kit'

export default {
  name: 'activity',
  source: { library: 'lucide', name: 'activity' },
  credit: { github: 'patton174', agent: 'Claude Code' },
  // Lucide draws it from right to left (M22 12 … H2); to run forwards in time it starts from the left, written
  // backwards, same shape (the arcs' sweep flags flipped)
  svg: svg([
    {
      p: 'wave',
      o: [12, 12],
      kids: [{ p: 'line', path: 'M2 12H4.49A2 2 0 0 0 6.41 10.54L8.76 2.18A.25 .25 0 0 1 9.24 2.18L14.76 21.82A.25 .25 0 0 0 15.24 21.82L17.59 13.46A2 2 0 0 1 19.52 12H22', len: true }]
    }
  ]),
  hover: [{ p: 'wave', prop: 'scale', k: [[0, [1, 1]], [7, [1, 0.7]], [14, [1, 1.12]], [19, [1, 0.97]], [24, [1, 1]]] }],
  click: [
    { p: 'wave', prop: 'scale', k: [[0, [1, 1]], [6, [1, 1.08]], [15, [1, 0.1]], [19, [1, 0.1]], [30, [1, 1.2]], [35, [1, 0.9]], [40, [1, 1.05]], [45, [1, 1]]] },
    { p: 'line', prop: 'draw', k: [[0, 100], [13, 100], [17, 0], [19, 0], [33, 100]] }
  ],
  optical: { s: 1.03, dx: 0, dy: 0 }
}
