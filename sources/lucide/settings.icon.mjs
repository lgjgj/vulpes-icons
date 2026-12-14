// settings: animated from Lucide "settings" (ISC).
// Story — tighten and spin: the gear twists back and gets pressed small; then it whips round a full turn with an
// overshoot (a full turn looks like rest), growing as it spins; the hub swells and shrinks against it, like an axle
// under load.
import { svg, herm } from 'vulpes-icons/kit'

export default {
  name: 'settings',
  source: { library: 'lucide', name: 'settings' },
  credit: { github: 'patton174', agent: 'Claude Code' },
  svg: svg([
    {
      p: 'gear',
      o: [12, 12],
      el: '<path d="M9.671 4.136a2.34 2.34 0 0 1 4.659 0a2.34 2.34 0 0 0 3.319 1.915a2.34 2.34 0 0 1 2.33 4.033a2.34 2.34 0 0 0 0 3.831a2.34 2.34 0 0 1-2.33 4.033a2.34 2.34 0 0 0-3.319 1.915a2.34 2.34 0 0 1-4.659 0a2.34 2.34 0 0 0-3.32-1.915a2.34 2.34 0 0 1-2.33-4.033a2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915"/>'
    },
    { p: 'hub', o: [12, 12], el: '<circle cx="12" cy="12" r="3"/>' }
  ]),
  hover: [
    // the twist back is eased in and out (an "out" curve more than doubled the speed at frame 7: a hard start)
    { p: 'gear', prop: 'rotate', k: [[0, 0], [5, -10], [18, 72], [23, 56], [27, 60]] },
    { p: 'hub', prop: 'scale', k: [[0, 100], [6, 130], [14, 85], [22, 100]] }
  ],
  click: [
    // twist back and stop → 7 frames to reach about 22°/frame → slow all the way past 360° to 372° → back to 354° →
    // 362° → 360° (sampled every frame; an "out" curve jumped from 1.19 to 3.26 units/frame at frame 11)
    // the first leg (the twist back) has zero speed at both ends: one eased key, so a hand-over from the hover eases
    // in instead of stepping frame by frame
    { p: 'gear', prop: 'rotate', k: [[0, 0], ...herm([[9, -28, 0], [16, 60, 22], [34, 372, 0], [42, 354, 0], [48, 362, 0], [53, 360, 0]])] },
    { p: 'gear', prop: 'scale', k: [[0, 100], [9, 86], [24, 114], [38, 104], [46, 98], [54, 100]] },
    { p: 'hub', prop: 'scale', k: [[0, 100], [9, 145], [22, 60], [36, 125], [44, 92], [52, 100]] }
  ],
  sym: { gear: 60 },
  optical: { s: 0.97, dx: 0, dy: 0 }
}
