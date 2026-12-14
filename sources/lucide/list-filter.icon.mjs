// list-filter: animated from Lucide "list-filter" (ISC).
// Story — filter down: the three lines narrow one after another from the top, like a funnel, and the bottom one
// shrinks to a dot and drops out, faster and faster; then the lines spring back to full length from the top,
// overshooting a little, and the dropped one grows back from its middle.
import { svg, stagger, H } from 'vulpes-icons/kit'

export default {
  name: 'list-filter',
  source: { library: 'lucide', name: 'list-filter' },
  credit: { github: 'patton174', agent: 'Claude Code' },
  svg: svg([
    { p: 'l1', path: H(2, 5, 22) },
    { p: 'l2', path: H(6, 12, 18) },
    { p: 'l3', path: H(9, 19, 15) },
    { p: 'drop', o: [12, 19], hidden: true, el: '<path d="M12 19h.01"/>' }
  ]),
  hover: [
    { p: 'l1', prop: 'd', k: [[0, H(2, 5, 22)], [8, H(4.8, 5, 19.2)], [16, H(1.4, 5, 22.6)], [22, H(2, 5, 22)]] },
    { p: 'l2', prop: 'd', k: [[0, H(6, 12, 18)], [8, H(8.2, 12, 15.8)], [16, H(5.5, 12, 18.5)], [22, H(6, 12, 18)]], delay: 2 },
    { p: 'l3', prop: 'd', k: [[0, H(9, 19, 15)], [8, H(10.6, 19, 13.4)], [16, H(8.6, 19, 15.4)], [22, H(9, 19, 15)]], delay: 4 }
  ],
  click: [
    { p: 'l1', prop: 'd', k: [[0, H(2, 5, 22)], [10, H(8, 5, 16)], [20, H(8, 5, 16)], [28, H(0.6, 5, 23.4)], [34, H(2.5, 5, 21.5)], [40, H(2, 5, 22)]] },
    { p: 'l2', prop: 'd', k: [[0, H(6, 12, 18)], [10, H(10.5, 12, 13.5)], [20, H(10.5, 12, 13.5)], [28, H(5, 12, 19)], [34, H(6.4, 12, 17.6)], [40, H(6, 12, 18)]], delay: 3 },
    // the bottom line: shrinks to a dot → drops out, faster and faster, fading → back in place while invisible →
    // grows from a dot to full length
    { p: 'l3', prop: 'd', k: [[0, H(9, 19, 15)], [9, H(12, 19, 12)], [26, H(12, 19, 12)], [33, H(8.3, 19, 15.7)], [38, H(9.3, 19, 14.7)], [42, H(9, 19, 15)]], delay: 6 },
    { p: 'l3', prop: 'y', k: [[0, 0], [9, 0, 'in'], [20, 6.5], [21, 0], [42, 0]], delay: 6 },
    { p: 'l3', prop: 'opacity', k: [[0, 1], [13, 1], [19, 0], [22, 0], [25, 1], [42, 1]], delay: 6 },
    // the whole group sinks as it is filtered
    ...stagger(['l1', 'l2'], 'y', [[0, 0], [10, 1.2], [22, -0.5], [30, 0]], 3)
  ],
  optical: { s: 1.06, dx: 0, dy: -0.95 }
}
