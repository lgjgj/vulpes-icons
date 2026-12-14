// camera: animated from Lucide "camera" (ISC).
// Story — take a picture: the camera lifts as the lens zooms out, the shutter snaps shut (the lens closes to a dot)
// and opens again, and the camera comes back down.
import { svg } from 'vulpes-icons/kit'

export default {
  name: 'camera',
  source: { library: 'lucide', name: 'camera' },
  credit: { github: 'patton174', agent: 'Claude Code' },
  svg: svg([
    {
      p: 'body',
      o: [12, 20],
      el: '<path d="M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4z"/>',
      kids: [{ p: 'lens', o: [12, 13], el: '<circle cx="12" cy="13" r="3"/>' }]
    }
  ]),
  hover: [
    { p: 'lens', prop: 'scale', k: [[0, 100], [6, 92], [14, 160], [20, 96], [25, 100]] },
    { p: 'body', prop: 'y', k: [[0, 0], [6, 0.3], [14, -1], [20, 0.1], [25, 0]] }
  ],
  click: [
    { p: 'body', prop: 'y', k: [[0, 0], [7, 0.6], [16, -2.4], [30, -2.4], [38, 0.3], [43, 0]] },
    { p: 'body', prop: 'scale', k: [[0, [1, 1]], [7, [1.05, 0.94]], [16, [0.98, 1.03]], [30, [1, 1]], [36, [1.03, 0.97]], [43, [1, 1]]] },
    // zoom out, then the shutter: closes over 7 frames, stays shut, opens with an overshoot
    { p: 'lens', prop: 'scale', k: [[0, 100], [7, 90], [16, 200], [21, 200], [28, 18], [31, 18], [37, 110], [42, 96], [46, 100]] }
  ]
}
