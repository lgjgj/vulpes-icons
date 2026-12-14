// ellipsis: animated from Lucide "ellipsis" (ISC).
// Story — show more: the outer dots gather in (all three crouch and squash), then spring apart; the three jump high
// one after another like a wave (4.5 units), fall faster and faster, squash as they land, bounce once and settle.
import { svg, stagger } from 'vulpes-icons/kit'

export default {
  name: 'ellipsis',
  source: { library: 'lucide', name: 'ellipsis' },
  credit: { github: 'patton174', agent: 'Claude Code' },
  // each dot has two layers: the outer moves sideways (gather, spread), the inner jumps and grows
  // Lucide's dots are r=1 hollow circles that a 2 px stroke fills; a thinner stroke leaves a hole in the middle
  // (visible when enlarged), so they are filled
  svg: svg([
    { p: 's0', o: [5, 12], kids: [{ p: 'd0', o: [5, 12], el: '<circle cx="5" cy="12" r="1" fill="currentColor"/>' }] },
    { p: 's1', o: [12, 12], kids: [{ p: 'd1', o: [12, 12], el: '<circle cx="12" cy="12" r="1" fill="currentColor"/>' }] },
    { p: 's2', o: [19, 12], kids: [{ p: 'd2', o: [19, 12], el: '<circle cx="19" cy="12" r="1" fill="currentColor"/>' }] }
  ]),
  hover: stagger(['d0', 'd1', 'd2'], 'y', [[0, 0], [6, -2.4], [12, 0.3], [16, 0]], 3),
  click: [
    { p: 's0', prop: 'x', k: [[0, 0], [7, 1.8], [15, -1.2], [22, 0.3], [27, 0]] },
    { p: 's2', prop: 'x', k: [[0, 0], [7, -1.8], [15, 1.2], [22, -0.3], [27, 0]] },
    // crouch → jump to the top (speed 0) → fall faster and faster and land (the hit) → small bounce → settle
    // the hover moves y too, so no delays: each dot's keys start 4 frames later, its first leg (the crouch) stretched
    // to match
    ...['d0', 'd1', 'd2'].map((p, i) => ({ p, prop: 'y', k: [[0, 0], [7 + 4 * i, 0.6], [16 + 4 * i, -4.5, 'in'], [23 + 4 * i, 0], [27 + 4 * i, -0.7], [31 + 4 * i, 0]] })),
    ...stagger(['d0', 'd1', 'd2'], 'scale', [[0, [1, 1]], [7, [1.25, 0.8]], [12, [0.85, 1.18]], [16, [1, 1]], [22, [0.9, 1.12], 'lin'], [24, [1.35, 0.7]], [28, [0.95, 1.05]], [32, [1, 1]]], 4)
  ],
  impact: [23, 27, 31],
  optical: { s: 1.18, dx: 0, dy: 0 }
}
