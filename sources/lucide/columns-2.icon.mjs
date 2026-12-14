// columns-2: animated from Lucide "columns-2" (ISC).
// Story — add a column: the frame pulls in, then stretches wider to the right, the middle divider steps a little to
// the left, and a new divider is drawn on the right (three columns); a pause, the new line retracts and the frame
// shrinks back.
import { svg } from 'vulpes-icons/kit'

export default {
  name: 'columns-2',
  source: { library: 'lucide', name: 'columns-2' },
  credit: { github: 'patton174', agent: 'Claude Code' },
  // the frame animates the rect's width (CSS width: the corners don't stretch; a frame drawn as a path rasterises 50
  // pixels differently from the rect); an extra divider, not drawn at rest; the still picture is unchanged
  svg: '<rect data-p="frame" width="18" height="18" x="3" y="3" rx="2"/>' + svg([
    { p: 'div', o: [12, 12], el: '<path d="M12 3v18"/>' },
    { p: 'div2', path: 'M19 3L19 21', len: true, rest0: true }
  ]),
  hover: [{ p: 'div', prop: 'x', k: [[0, 0], [8, 2.7], [15, -0.6], [21, 0]] }],
  click: [
    { p: 'frame', prop: 'width', k: [[0, 18], [7, 17.2], [18, 24.3], [24, 23.9], [29, 24], [38, 17.6], [44, 18]] },
    { p: 'div', prop: 'x', k: [[0, 0], [7, 0.3], [18, -1.1], [29, -1], [38, 0.2], [44, 0]] },
    { p: 'div2', prop: 'draw', k: [[0, 0], [14, 0], [22, 100], [29, 100], [34, 0], [44, 0]] }
  ],
  optical: { s: 0.93, dx: 0, dy: 0 }
}
