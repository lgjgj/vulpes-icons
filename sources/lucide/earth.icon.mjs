// earth: animated from Lucide "earth" (ISC).
// Story — spin the globe: the map twists left to wind up, then rolls right faster and faster, a new turn coming in
// from the left and the axis tilting; a full turn, a little overshoot, it settles and the globe swells.
import { svg, r3, herm } from 'vulpes-icons/kit'

const clip = (id, shape) => `<clipPath id="${id}">${shape}</clipPath>`
const LAND = '<path d="M21.54 15H17a2 2 0 0 0-2 2v4.54M7 3.34V5a3 3 0 0 0 3 3a2 2 0 0 1 2 2c0 1.1.9 2 2 2a2 2 0 0 0 2-2c0-1.1.9-2 2-2h3.17M11 21.95V18a2 2 0 0 0-2-2a2 2 0 0 1-2-2v-1a2 2 0 0 0-2-2H2.05"/>'
// two copies of the continents (the second hidden at rest, a full turn to the left) inside a round clip; the whole
// globe, clip included, can tilt
// the clip's radius 10.9 is the outer edge of the circle's stroke, so line ends on the circle are not cut (a radius
// of 10 loses 6 pixels of the stroke's antialiasing)
const WORLD_SVG =
  clip('mi-earth', '<circle cx="12" cy="12" r="10.9"/>') +
  '<g data-p="globe" style="transform-box:view-box;transform-origin:12px 12px"><circle cx="12" cy="12" r="10"/><g clip-path="url(#mi-earth)">' +
  svg([{ p: 'land', o: [12, 12], el: LAND }, { p: 'land2', o: [12, 12], hidden: true, el: LAND }]) +
  '</g></g>'
// one turn of the globe: the map scrolls 22 units right (the diameter, 20, plus 2, so the line ends of the copy that
// leaves land outside the clip), the second copy following from the left; one extra frame at the end, so the last
// frame matches pixel for pixel
const GAP = 22
const SPIN = [...herm([[0, 0, 0], [8, -2.5, 0], [30, 23.3, 0], [36, 21.5, 0], [41, 22.2, 0], [45, 22, 0]]), [46, 22]]
const SPIN_H = herm([[0, 0, 0], [9, 3.2, 0], [17, -0.6, 0], [22, 0, 0]])
const shifted = (ks) => ks.map(([f, v, e]) => (e ? [f, r3((v) - GAP), e] : [f, r3((v) - GAP)]))

export default {
  name: 'earth',
  source: { library: 'lucide', name: 'earth' },
  credit: { github: 'patton174', agent: 'Claude Code' },
  svg: WORLD_SVG,
  hover: [
    { p: 'land', prop: 'x', k: SPIN_H },
    { p: 'land2', prop: 'x', k: shifted(SPIN_H) },
    { p: 'land2', prop: 'opacity', k: [[0, 0], [1, 1], [21, 1], [22, 0]] },
    { p: 'globe', prop: 'rotate', k: [[0, 0], [9, -4], [17, 1.5], [22, 0]] }
  ],
  click: [
    { p: 'land', prop: 'x', k: SPIN },
    { p: 'land2', prop: 'x', k: shifted(SPIN) },
    { p: 'land2', prop: 'opacity', k: [[0, 0], [1, 1], [46, 1]] },
    { p: 'globe', prop: 'rotate', k: [[0, 0], [8, 5], [20, -10], [32, -10], [40, 2], [46, 0]] },
    { p: 'globe', prop: 'scale', k: [[0, 100], [8, 95], [20, 102], [30, 100], [34, 105], [40, 99], [46, 100]] }
  ],
  // after a full turn the first copy is outside the clip and the second sits in its place: together they equal the
  // still picture (compared pixel by pixel); when the motion ends it goes back to the still structure
  handoff: true,
  optical: { s: 0.94, dx: 0, dy: 0 }
}
