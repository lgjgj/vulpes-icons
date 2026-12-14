// globe: animated from Lucide "globe" (ISC).
// Story — go online: a satellite comes out from behind the left of the globe, passes in front, goes round the back
// and comes back, leaving a faint orbit behind it; the globe turns once with it and tilts gently.
import { svg, r3, herm } from 'vulpes-icons/kit'


// a turn around the vertical axis: angle θ → horizontal scale cos θ (every frame)
const turnX = (pts) => herm(pts).map(([f, th]) => [f, [r3(Math.cos(((th) * Math.PI) / 180)), 1], 'lin'])
// a path (d) computed every frame: t runs from 0 to 1, slow at both ends and fast in the middle, and fn(t) gives that
// frame's path
const io = (t) => t * t * (3 - 2 * t)
// every frame: fn(f) for each frame f0..f1, straight lines between frames
const frames = (f0, f1, fn) => {
  const out = []
  for (let f = f0; f <= f1; f++) out.push([f, fn(f), 'lin'])
  return out
}
// a satellite going round once
const ORB = { cx: 12, cy: 12, rx: 11.2, ry: 3.6, tilt: (-22 * Math.PI) / 180 }
const orbitAt = (phi) => {
  const x = ORB.rx * Math.cos(phi), y = ORB.ry * Math.sin(phi)
  return [ORB.cx + x * Math.cos(ORB.tilt) - y * Math.sin(ORB.tilt), ORB.cy + x * Math.sin(ORB.tilt) + y * Math.cos(ORB.tilt)]
}
const PHI0 = Math.PI + 0.35
const ORB_N = 96
const ORB_PTS = Array.from({ length: ORB_N + 1 }, (_, k) => {
  const phi = PHI0 - (2 * Math.PI * k) / ORB_N
  return { phi, p: orbitAt(phi) }
})
const ORB_LEN = [0]
for (let k = 1; k <= ORB_N; k++) ORB_LEN.push(ORB_LEN[k - 1] + Math.hypot(ORB_PTS[k].p[0] - ORB_PTS[k - 1].p[0], ORB_PTS[k].p[1] - ORB_PTS[k - 1].p[1]))
const ORB_D = 'M' + ORB_PTS.map(({ p }) => `${r3(p[0])} ${r3(p[1])}`).join('L')
// where the satellite is after travelling s along its orbit (0 to 1, by length), and whether it is behind the globe
const along = (s) => {
  const target = Math.max(0, Math.min(1, s)) * ORB_LEN[ORB_N]
  let k = 1
  while (k < ORB_N && ORB_LEN[k] < target) k++
  const t = (target - ORB_LEN[k - 1]) / (ORB_LEN[k] - ORB_LEN[k - 1] || 1)
  const a = ORB_PTS[k - 1], b = ORB_PTS[k]
  return { p: [a.p[0] + (b.p[0] - a.p[0]) * t, a.p[1] + (b.p[1] - a.p[1]) * t], phi: a.phi + (b.phi - a.phi) * t }
}
const SAT0 = orbitAt(PHI0)
// behind the globe and inside its disc: it fades (hidden by the globe)
const satAlpha = (s) => {
  const { p, phi } = along(s)
  const front = Math.max(0, Math.min(1, (Math.sin(phi) + 0.25) / 0.5))
  const inside = Math.max(0, Math.min(1, (10.5 - Math.hypot(p[0] - 12, p[1] - 12)) / 1))
  return 1 - 0.82 * inside * (1 - front)
}
const satTracks = (f0, f1, s0, s1, fadeIn, fadeOut) => {
  const S = (f) => s0 + (s1 - s0) * io((f - f0) / (f1 - f0))
  const pre = f0 > 0 ? [[0, [0, 0]]] : []
  const preO = f0 > 0 ? [[0, 0]] : []
  return [
    { p: 'sat', prop: 'move', k: [...pre, ...frames(f0, f1, (f) => { const { p } = along(S(f)); return [r3(p[0] - SAT0[0]), r3(p[1] - SAT0[1])] })] },
    {
      p: 'sat',
      prop: 'opacity',
      k: [...preO, ...frames(f0, f1, (f) => r3(satAlpha(S(f)) * Math.min(1, (f - f0) / fadeIn, (f1 - f) / fadeOut)))]
    }
  ]
}

export default {
  name: 'globe',
  source: { library: 'lucide', name: 'globe' },
  credit: { github: 'patton174', agent: 'Claude Code' },
  svg: svg([
    {
      p: 'globe',
      o: [12, 12],
      el: '<circle cx="12" cy="12" r="10"/><path d="M2 12L22 12"/>',
      kids: [{ p: 'mer', o: [12, 12], el: '<path d="M12 2a14.5 14.5 0 0 0 0 20a14.5 14.5 0 0 0 0-20"/>' }]
    },
    { p: 'trail', o: [12, 12], hidden: true, kids: [{ p: 'orbit', path: ORB_D, len: true, rest0: true }] },
    { p: 'sat', o: [r3(SAT0[0]), r3(SAT0[1])], hidden: true, el: `<circle cx="${r3(SAT0[0])}" cy="${r3(SAT0[1])}" r="1.15" fill="currentColor"/>` }
  ]),
  hover: [
    { p: 'mer', prop: 'scale', k: turnX([[0, 0, 0], [9, 75, 0], [18, -6, 0], [22, 0, 0]]) },
    { p: 'globe', prop: 'rotate', k: [[0, 0], [8, -8], [16, 3], [22, 0]] },
    { p: 'trail', prop: 'opacity', k: [[0, 0], [1, 0.45], [14, 0.45], [21, 0]] },
    { p: 'orbit', prop: 'draw', k: [[0, 0], [13, 34], [21, 34]] }
  ],
  click: [
    ...satTracks(4, 42, 0, 1, 3, 3),
    { p: 'trail', prop: 'opacity', k: [[0, 0], [4, 0], [5, 0.5], [42, 0.5], [50, 0]] },
    { p: 'orbit', prop: 'draw', k: [[0, 0], ...frames(4, 42, (f) => r3(100 * io((f - 4) / 38)))] },
    { p: 'mer', prop: 'scale', k: turnX([[0, 0, 0], [6, -15, 0], [44, 360, 0]]) },
    { p: 'globe', prop: 'rotate', k: [[0, 0], [6, -8], [24, 4], [40, -2], [48, 0]] }
  ],
  optical: { s: 0.94, dx: 0, dy: 0 }
}
