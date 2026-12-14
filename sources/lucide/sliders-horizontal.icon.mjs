// sliders-horizontal: animated from Lucide "sliders-horizontal" (ISC).
// Story — mixing desk: the three sliders rise and fall as if to music, each at its own speed and size, swinging less
// and less and stopping back in place one after another, each knob growing with a click as it stops.
import { svg, r3 } from 'vulpes-icons/kit'

const ROWS = [
  { y: 5, k: 14, gl: 4, gr: 0 },
  { y: 12, k: 8, gl: 0, gr: 4 },
  { y: 19, k: 16, gl: 4, gr: 0 }
]
const rowD = ({ y, gl, gr }, k, h = 2) => ({ l: `M3 ${y}L${r3(k - gl)} ${y}`, n: `M${r3(k)} ${r3(y - h)}L${r3(k)} ${r3(y + h)}`, r: `M21 ${y}L${r3(k + gr)} ${y}` })
// one row's slider: ks = [[frame, slider position, slider half height?]]
const slide = (i, ks) =>
  (['l', 'n', 'r']).map((s) => ({ p: s + (i + 1), prop: 'd', k: ks.map(([f, k, h]) => [f, rowD(ROWS[i], k, h ?? 2)[s]]) }))

export default {
  name: 'sliders-horizontal',
  source: { library: 'lucide', name: 'sliders-horizontal' },
  credit: { github: 'patton174', agent: 'Claude Code' },
  svg: svg(
    ROWS.flatMap((row, i) => {
      const d = rowD(row, row.k)
      return [{ p: 'l' + (i + 1), path: d.l }, { p: 'n' + (i + 1), path: d.n }, { p: 'r' + (i + 1), path: d.r }]
    })
  ),
  hover: [
    ...slide(0, [[0, 14], [9, 12.8], [16, 14.3], [21, 14]]),
    ...slide(1, [[0, 8], [8, 12.2], [14, 7.4], [19, 8.3], [23, 8]]),
    ...slide(2, [[0, 16], [10, 17.3], [17, 15.8], [22, 16]])
  ],
  click: [
    ...slide(0, [[0, 14], [7, 9.5], [14, 17.5], [21, 11], [28, 15.6], [34, 12.8], [39, 14], [41, 14, 2.8], [44, 14]]),
    ...slide(1, [[0, 8], [8, 15], [16, 6], [24, 13], [31, 7.4], [37, 9.6], [42, 8], [44, 8, 2.8], [47, 8]]),
    ...slide(2, [[0, 16], [5, 19.2], [12, 11.5], [19, 18], [26, 12.5], [33, 17.4], [39, 15], [44, 16], [46, 16, 2.8], [49, 16]])
  ],
  optical: { s: 0.95, dx: 0, dy: 0 }
}
