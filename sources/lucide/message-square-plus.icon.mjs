// message-square-plus: animated from Lucide "message-square-plus" (ISC).
// Story — the bubble springs open from its tail, as in message-circle-more. Its plus turns like
// file-plus, then the two strokes part to become two lines of a new comment.
import { svg } from 'vulpes-icons/kit'
import bubble from './message-circle-more.icon.mjs'
import filePlus from './file-plus.icon.mjs'

const V = 'M12 8L12 14'
const H = 'M9 11L15 11'

export default {
  name: 'message-square-plus',
  source: { library: 'lucide', name: 'message-square-plus' },
  credit: { github: 'patton174', agent: 'Codex' },
  svg: svg([
    { p: 'bub', o: [3, 21],
      el: '<path d="M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z"/>',
      kids: [{ p: 'plus', o: [12, 11], kids: [{ p: 'v', path: V }, { p: 'h', path: H }] }]
    }
  ]),
  hover: filePlus.hover,
  click: [
    ...bubble.click.filter(t => t.p === 'bub'),
    ...filePlus.click.filter(t => t.p === 'plus'),
    // The plus now faces the opposite way. Its local lower stroke is the top line.
    { p: 'v', prop: 'd', k: [[0, V], [23, V], [33, 'M7 13L17 13'], [44, 'M7 13L17 13'], [55, V]] },
    { p: 'h', prop: 'd', k: [[0, H], [25, H], [35, 'M10 9L17 9'], [45, 'M10 9L17 9'], [53, H]] }
  ],
  sym: filePlus.sym,
  optical: { s: .9, dx: 0, dy: .45 }
}
