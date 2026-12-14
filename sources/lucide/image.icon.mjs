// image: animated from Lucide "image" (ISC).
// Story — next picture: the picture gives way to the right, then slides out of the frame to the left, faster and
// faster, and a new one slides in from the right, overshoots a little and settles; the sun lights up (grows) and the
// frame swells.
import { svg, r3 } from 'vulpes-icons/kit'

const clip = (id, shape) => `<clipPath id="${id}">${shape}</clipPath>`
const HILL = 'M21 15L17.914 11.914A2 2 0 0 0 15.086 11.914L6 21'
const hillAt = (dy) => `M21 15L17.914 ${r3(11.914 + dy)}A2 2 0 0 0 15.086 ${r3(11.914 + dy)}L6 21`
// the sun and the hill in one group, inside a clip the size of the frame
const IMG_SVG =
  svg([{ p: 'frame', o: [12, 12], el: '<rect width="18" height="18" x="3" y="3" rx="2" ry="2"/>' }]) +
  clip('mi-img', '<rect width="18" height="18" x="3" y="3" rx="2"/>') +
  '<g clip-path="url(#mi-img)">' +
  svg([{ p: 'scene', o: [12, 12], kids: [{ p: 'sun', o: [9, 9], el: '<circle cx="9" cy="9" r="2"/>' }, { p: 'hill', path: HILL }] }]) +
  '</g>'

export default {
  name: 'image',
  source: { library: 'lucide', name: 'image' },
  credit: { github: 'patton174', agent: 'Claude Code' },
  svg: IMG_SVG,
  hover: [
    { p: 'sun', prop: 'y', k: [[0, 0], [8, -3], [15, 0.5], [20, -0.1], [23, 0]] },
    { p: 'sun', prop: 'scale', k: [[0, 100], [8, 115], [15, 96], [21, 100]] },
    { p: 'hill', prop: 'd', k: [[0, HILL], [8, hillAt(0.6)], [15, hillAt(-0.2)], [21, HILL]] }
  ],
  click: [
    { p: 'scene', prop: 'x', k: [[0, 0], [8, 2, 'in'], [19, -19], [20, 19, 'out'], [34, -1.2], [39, 0.4], [44, 0]] },
    { p: 'scene', prop: 'opacity', k: [[0, 1], [16, 1], [19, 0], [20, 0], [23, 1], [44, 1]] },
    { p: 'sun', prop: 'scale', k: [[0, 100], [30, 100], [34, 125], [39, 95], [44, 100]] },
    { p: 'frame', prop: 'scale', k: [[0, 100], [8, 97], [16, 100], [34, 100], [37, 102], [42, 100]] }
  ],
  optical: { s: 0.93, dx: 0, dy: 0 }
}
