// list-tree: animated from Lucide "list-tree" (ISC).
// Story — collapse and expand: the two children fold up into the first row and the branches retract; a pause, then
// the children drop back one after another (faster and faster, overshooting and catching), the branches growing back
// with them.
import { svg, stagger, herm } from 'vulpes-icons/kit'

export default {
  name: 'list-tree',
  source: { library: 'lucide', name: 'list-tree' },
  credit: { github: 'patton174', agent: 'Claude Code' },
  svg: svg([
    { p: 'top', path: 'M8 5L21 5' },
    { p: 'trunk', path: 'M3 5v12a2 2 0 0 0 2 2h3', len: true },
    { p: 'br', path: 'M3 10a2 2 0 0 0 2 2h3', len: true },
    { p: 'mid', path: 'M13 12L21 12', len: true },
    { p: 'bot', path: 'M13 19L21 19', len: true }
  ]),
  hover: [
    { p: 'top', prop: 'x', k: [[0, 0], [7, 0.8], [14, -0.2], [20, 0]] },
    ...stagger(['mid', 'bot'], 'x', [[0, 0], [8, 2.6], [15, -0.5], [20, 0.1], [23, 0]], 4)
  ],
  click: [
    { p: 'mid', prop: 'y', k: herm([[0, 0, 0], [6, 0.6, 0], [16, -7, 0], [21, -7, 0], [30, 0, 0.9], [34, 0.7, 0], [38, -0.2, 0], [42, 0, 0]]) },
    { p: 'bot', prop: 'y', k: herm([[0, 0, 0], [6, 0.8, 0], [17, -14, 0], [23, -14, 0], [34, 0, 1.4], [38, 0.9, 0], [42, -0.25, 0], [46, 0, 0]]) },
    // the branches retract first, then the trunk (retracting together, halfway through they leave a stroke and a dot
    // that read as "!")
    { p: 'br', prop: 'draw', k: [[0, 100], [2, 100], [8, 0], [22, 0], [30, 100]] },
    { p: 'trunk', prop: 'draw', k: [[0, 100], [6, 100], [14, 0], [24, 0], [34, 100]] },
    { p: 'top', prop: 'x', k: [[0, 0], [12, 0], [17, 1], [23, -0.2], [27, 0]] }
  ],
  optical: { s: 1.06, dx: 0, dy: -0.95 }
}
