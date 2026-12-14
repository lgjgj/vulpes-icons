// heart-pulse: animated from Lucide "heart-pulse" (ISC).
// Story — take a pulse: the line retracts and the heart shrinks; the line sweeps out from left to right and, as it
// passes, the heart beats twice, the peak shooting up high the first time and a little less the second.
import { svg, r3, herm } from 'vulpes-icons/kit'

const HEART = '<path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676a.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5"/>'
// the pulse line: Lucide's relative coordinates (l.5-1 l2 4.5 l2-7 l1.5 3.5) made absolute; a = how high the peaks
// are (a = 1 is the original)
const PULSE = (a = 1) => `M3.22 13H9.5L10 ${r3(13 - a)}L12 ${r3(13 + 3.5 * a)}L14 ${r3(13 - 3.5 * a)}L15.5 13H20.77`
// two heartbeats (a = peak height, s = size of the heart in %), on the same rhythm
const BEAT_A = herm([[0, 1, 0], [8, 0.3, 0], [13, 0.3, 0], [20, 2, 0], [26, 0.8, 0], [31, 1.6, 0], [36, 0.9, 0], [41, 1.05, 0], [45, 1, 0]])
const BEAT_S = herm([[0, 100, 0], [8, 90, 0], [13, 92, 0], [20, 118, 0], [26, 97, 0], [31, 113, 0], [36, 98, 0], [41, 101, 0], [45, 100, 0]])

export default {
  name: 'heart-pulse',
  source: { library: 'lucide', name: 'heart-pulse' },
  credit: { github: 'patton174', agent: 'Claude Code' },
  // the pulse line in the same shape with absolute coordinates, so the peaks can change height
  svg: svg([{ p: 'heart', o: [12, 13], el: HEART, kids: [{ p: 'pulse', path: PULSE(), len: true }] }]),
  hover: [
    { p: 'heart', prop: 'scale', k: [[0, 100], [6, 108], [11, 98], [16, 104], [24, 100]] },
    { p: 'pulse', prop: 'd', k: [[0, PULSE()], [6, PULSE(1.9)], [11, PULSE(0.85)], [16, PULSE(1.45)], [24, PULSE()]] }
  ],
  click: [
    { p: 'pulse', prop: 'draw', k: [[0, 100], [6, 0], [8, 0, 'lin'], [28, 100]] },
    // the two beats are sampled every frame (continuous speed): an eased 5-frame beat changes speed too much between
    // its first and last frames and reads as a hard start / hard stop
    { p: 'pulse', prop: 'd', k: BEAT_A.map(([f, a]) => [f, PULSE(a), 'lin']) },
    { p: 'heart', prop: 'scale', k: BEAT_S }
  ],
  optical: { s: 0.99, dx: 0, dy: -0.495 }
}
