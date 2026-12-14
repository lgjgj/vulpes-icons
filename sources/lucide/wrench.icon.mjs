// wrench: animated from Lucide "wrench" (ISC).
// Story — tighten the nut: a nut sits in the jaw; the wrench pulls down and the nut turns with it, pulls back and the
// nut stays — once, twice, three times, the third the hardest; tight, a few sparks fly, and the wrench lets go and
// goes back.
import { svg, r3 } from 'vulpes-icons/kit'

const WRENCH = 'M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.106-3.105c.32-.322.863-.22.983.218a6 6 0 0 1-8.259 7.057l-7.91 7.91a1 1 0 0 1-2.999-3l7.91-7.91a6 6 0 0 1 7.057-8.259c.438.12.54.662.219.984z'
// the nut sits in the wrench's jaw: the jaws are the parallel lines x+y=21 and x+y=27, the bottom of the jaw is
// x-y=7; the nut's centre is halfway between the jaws
const NUT = [16.8, 7.2]
const NUT_D = (() => {
  const R = 3.4 / Math.sqrt(3)
  const v = [0, 1, 2, 3, 4, 5].map((k) => {
    const a = ((15 + 60 * k) * Math.PI) / 180
    return `${r3(NUT[0] + R * Math.cos(a))} ${r3(NUT[1] + R * Math.sin(a))}`
  })
  return `M${v.join('L')}Z`
})()
const NUT_SPARK = [-75, -45, -18]
  .map((deg) => {
    const a = (deg * Math.PI) / 180
    return `M${r3(NUT[0] + 3 * Math.cos(a))} ${r3(NUT[1] + 3 * Math.sin(a))}L${r3(NUT[0] + 4.4 * Math.cos(a))} ${r3(NUT[1] + 4.4 * Math.sin(a))}`
  })
  .join('')

export default {
  name: 'wrench',
  source: { library: 'lucide', name: 'wrench' },
  credit: { github: 'patton174', agent: 'Claude Code' },
  svg: svg([
    { p: 'wrench', o: NUT, el: `<path d="${WRENCH}"/>` },
    { p: 'nut', o: NUT, hidden: true, el: `<path d="${NUT_D}"/>` },
    { p: 'spark', o: NUT, hidden: true, el: `<path d="${NUT_SPARK}"/>` }
  ]),
  hover: [{ p: 'wrench', prop: 'rotate', k: [[0, 0], [4, -4], [11, 14], [17, -2], [21, 0]] }],
  click: [
    { p: 'wrench', prop: 'rotate', k: [[0, 0], [4, -2], [12, 18], [18, -2], [26, 18], [32, -2], [41, 18], [47, -3], [51, 1], [54, 0]] },
    { p: 'nut', prop: 'opacity', k: [[0, 0], [3, 1], [46, 1], [52, 0]] },
    { p: 'nut', prop: 'scale', k: [[0, [0.6, 0.6]], [4, [1, 1]]] },
    { p: 'nut', prop: 'rotate', k: [[0, 0], [4, 0], [12, 20], [18, 20], [26, 40], [32, 40], [41, 60], [54, 60]] },
    { p: 'spark', prop: 'opacity', k: [[0, 0], [40, 0], [42, 1], [46, 1], [50, 0]] },
    { p: 'spark', prop: 'scale', k: [[0, [0.6, 0.6]], [40, [0.6, 0.6]], [48, [1.2, 1.2]]] }
  ],
  sym: { nut: 60 },
  optical: { s: 1.03, dx: 0, dy: 0 }
}
