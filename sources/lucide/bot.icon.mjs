// bot: animated from Lucide "bot" (ISC).
// Story — a message arrives: two waves rise from the tip of the antenna, which trembles; the little robot tilts its
// head to look, blinks, and its eyes smile into two arcs.
import { svg } from 'vulpes-icons/kit'

const EYE = ['M9 13L9 14L9 15', 'M15 13L15 14L15 15']
const LOOK = (dx) => [`M${9 + dx} 13L${9 + dx} 14L${9 + dx} 15`, `M${15 + dx} 13L${15 + dx} 14L${15 + dx} 15`]
const SHUT = ['M8 14L9 14L10 14', 'M14 14L15 14L16 14']
const HAPPY = ['M7.8 14.6L9 13.3L10.2 14.6', 'M13.8 14.6L15 13.3L16.2 14.6']
const eyeTrack = (ks) => [0, 1].map((i) => ({ p: i ? 'eyeR' : 'eyeL', prop: 'd', k: ks.map(([f, v, e]) => (e ? [f, v[i], e] : [f, v[i]])) }))

export default {
  name: 'bot',
  source: { library: 'lucide', name: 'bot' },
  credit: { github: 'patton174', agent: 'Claude Code' },
  svg: svg([
    {
      p: 'bot',
      o: [12, 20],
      kids: [
        { p: 'ant', o: [12, 8], el: '<path d="M12 8L12 4L8 4"/>', kids: [{ p: 'waves', o: [8, 4], hidden: true, el: '<path d="M6.44 5.56A2.2 2.2 0 0 1 6.44 2.44M5.31 6.69A3.8 3.8 0 0 1 5.31 1.31"/>' }] },
        { p: 'head', o: [12, 14], el: '<rect width="16" height="12" x="4" y="8" rx="2"/><path d="M2 14L4 14M20 14L22 14"/>' },
        { p: 'eyeL', path: EYE[0] },
        { p: 'eyeR', path: EYE[1] }
      ]
    }
  ]),
  hover: [
    { p: 'bot', prop: 'rotate', k: [[0, 0], [7, -10], [15, 3.5], [20, -1], [24, 0]] },
    { p: 'ant', prop: 'rotate', k: [[0, 0], [3, 0], [10, 17], [17, -7], [22, 2], [26, 0]] },
    ...eyeTrack([[0, EYE], [6, LOOK(-1.3)], [16, LOOK(-1.3)], [22, EYE]])
  ],
  click: [
    { p: 'waves', prop: 'opacity', k: [[0, 0], [2, 1], [14, 1], [20, 0]] },
    { p: 'waves', prop: 'scale', k: [[0, [0.4, 0.4]], [10, [1.2, 1.2]], [20, [1.6, 1.6]]] },
    { p: 'ant', prop: 'rotate', k: [[0, 0], [3, -12], [8, 10], [13, -6], [18, 3], [22, 0]] },
    { p: 'bot', prop: 'rotate', k: [[0, 0], [10, 0], [20, -14, 'out'], [34, -13], [43, 4], [49, 0]] },
    { p: 'bot', prop: 'y', k: [[0, 0], [10, 0], [18, -1.6], [34, -1.6], [43, 0.4], [49, 0]] },
    ...eyeTrack([[0, EYE], [22, EYE], [25, SHUT], [28, EYE], [31, HAPPY], [41, HAPPY], [46, EYE]])
  ],
  optical: { s: 0.99, dx: 0, dy: 0.45 }
}
