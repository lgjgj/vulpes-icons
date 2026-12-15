// bold: animated from Lucide "bold" (ISC).
// Story — press weight into the type. Both bowls squeeze towards the spine. As they spring back the
// ink travels around their inner contours in turn, making the letter heavier.
import { svg, stagger } from 'vulpes-icons/kit'

const inset = (p, path) => ({ p, path, len: true, rest0: true })

export default {
  name: 'bold',
  source: { library: 'lucide', name: 'bold' },
  credit: { github: 'patton174', agent: 'Codex' },
  svg: svg([
    // Keep the waist continuous. Only the inside strokes follow one another.
    { p: 'letter', o: [6, 12], el: '<path d="M6 12h9a4 4 0 0 1 0 8H7a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h7a4 4 0 0 1 0 8"/>',
      kids: [
        inset('topInk', 'M6.8 11.2V4.8H14a3.2 3.2 0 0 1 0 6.4H6.8'),
        inset('bottomInk', 'M6.8 12.8H15a3.2 3.2 0 0 1 0 6.4H6.8V12.8')
      ] }
  ]),
  hover: [{ p: 'letter', prop: 'scale', k: [[0, [1, 1]], [8, [.76, 1]], [16, [1.08, 1]], [24, [1, 1]]] }],
  click: [
    { p: 'letter', prop: 'scale', k: [[0, [1, 1]], [9, [.56, 1]], [21, [1.17, 1]], [28, [1.06, 1]], [33, [1.09, 1]], [42, [1.09, 1]], [49, [.97, 1]], [55, [1, 1]]] },
    ...stagger(['topInk', 'bottomInk'], 'draw', [[0, 0], [9, 0], [23, 100], [39, 100], [50, 0]], 4)
  ],
  optical: { s: 1.06, dx: -.53, dy: 0 }
}
