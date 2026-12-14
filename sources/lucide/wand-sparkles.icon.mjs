// wand-sparkles: animated from Lucide "wand-sparkles" (ISC).
// Story — cast a spell: the wand swings back, the stars drawn into its tip, then whips forward and three stars burst
// out of the tip, spinning as they fly, each swelling once as it reaches its place; the wand swings past and springs
// back.
import { svg, stagger, r3, herm } from 'vulpes-icons/kit'

export default {
  name: 'wand-sparkles',
  source: { library: 'lucide', name: 'wand-sparkles' },
  credit: { github: 'patton174', agent: 'Claude Code' },
  // the three stars are in the wand's group: when the wand swings back its tip moves, and the stars follow it, so
  // they really are drawn into the tip
  svg: svg([
    {
      p: 'wand',
      o: [3.5, 20.5],
      el: '<path d="M21.64 3.64l-1.28-1.28a1.21 1.21 0 0 0-1.72 0L2.36 18.64a1.21 1.21 0 0 0 0 1.72l1.28 1.28a1.2 1.2 0 0 0 1.72 0L21.64 5.36a1.2 1.2 0 0 0 0-1.72"/><path d="M14 7l3 3"/>',
      kids: [
        { p: 'sA', o: [5, 8], el: '<path d="M5 6v4"/><path d="M7 8H3"/>' },
        { p: 'sC', o: [10, 3], el: '<path d="M10 2v2"/><path d="M11 3H9"/>' },
        { p: 'sB', o: [19, 16], el: '<path d="M19 14v4"/><path d="M21 16h-4"/>' }
      ]
    }
  ]),
  hover: [
    // the wand starts from rest eased in and out (an "out" curve moved it 1.26 units on the first frame: a hard
    // start)
    { p: 'wand', prop: 'rotate', k: [[0, 0], [7, -14], [14, 5], [20, 0]] },
    ...stagger(['sC', 'sA', 'sB'], 'scale', [[0, 100, 'out'], [6, 160], [12, 85], [18, 100]], 3, 2),
    ...stagger(['sC', 'sA', 'sB'], 'rotate', [[0, 0, 'out'], [12, 90], [18, 90]], 3, 2)
  ],
  // smoothed: the swing used to speed into its front-most point and stop dead in the air (6.56 → 0.92 units in one
  // frame), and the stars stopped moving before they had shrunk (5.73 → 0.51),
  // and burst out from zero speed, then suddenly fast. Now everything is sampled every frame: the swing slows to a
  // stop at the front and springs back; the stars move and shrink together, vanishing exactly at the tip; they burst
  // out with speed and slow all the way
  click: (() => {
    const TIP = { sA: [15.5, -4.5], sC: [10.5, 0.5], sB: [1.5, -12.5] } // how far each star is from the wand's tip (20.5, 3.5) (the stars are in the wand's group and turn with it)
    const tracks = [
      // swing back to 15° (stop) → 6 frames of speeding up past rest (no more than about 0.6 units faster per frame,
      // at most about 8.5°/frame) → 4 frames slowing to a stop at −22° → spring back 5° → small swings to settle
      // the first leg (the swing back) has zero speed at both ends: one eased key (a hand-over eases in from the
      // hover)
      { p: 'wand', prop: 'rotate', k: [[0, 0], ...herm([[9, 15, 0], [15, -8, -8.5], [19, -22, 0], [26, 5, 0], [32, -1.8, 0], [37, 0.5, 0], [42, 0, 0]])] }
    ]
    ;['sC', 'sA', 'sB'].forEach((p, i) => {
      const [dx, dy] = TIP[p]
      // how far towards the tip: 0 = in place, 1 = at the tip. In: drawn into the tip with the swing back, shrinking
      // to nothing; out: as the wand passes rest (frame 14) they leave the tip at zero size but with speed, slowing
      // all the way, a little past their place and back
      const at = [...herm([[0, 0, 0], [8, 1, 0]]), ...herm([[14, 1, -0.2], [24, -0.05, 0], [28, 0, 0]])]
      tracks.push({ p, prop: 'move', delay: i, k: at.map(([f, v]) => [f, [r3(dx * (v)), r3(dy * (v))], 'lin']) })
      tracks.push({ p, prop: 'scale', delay: i, k: [[0, 100], [8, 0, 'lin'], ...herm([[14, 0, 30], [20, 150, 0], [25, 88, 0], [30, 104, 0], [34, 100, 0]])] })
      tracks.push({ p, prop: 'rotate', delay: i, k: [[0, 0], ...herm([[14, 0, 22], [28, 180, 0]])] })
    })
    return tracks
  })(),
  optical: { s: 0.94, dx: 0, dy: 0 }
}
