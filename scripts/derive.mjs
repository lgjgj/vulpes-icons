// Icons that are another direction of an existing one (arrow-left = arrow-up turned) are not animated again:
// icons/<library>/<name>.json says { name, source, derive: { from, rotate?, mirror? } } and gets the base icon's
// parts and motion, wrapped in one static transform around the centre — so the two always move the same way.
//   rotate: degrees clockwise (90, -90, 180) · mirror: 'x' (left ↔ right) or 'y' (top ↔ bottom), applied before rotate
const r6 = (v) => Math.round(v * 1e6) / 1e6
export function transformOf({ rotate = 0, mirror }) {
  const parts = []
  // quarter turns as exact matrices: rotate(90) leaves cos 90° ≈ 6e-17 behind, enough to shift anti-aliasing
  const EXACT = { 90: 'matrix(0 1 -1 0 24 0)', '-90': 'matrix(0 -1 1 0 0 24)', 180: 'matrix(-1 0 0 -1 24 24)', '-180': 'matrix(-1 0 0 -1 24 24)', 270: 'matrix(0 -1 1 0 0 24)' }
  if (rotate) parts.push(EXACT[rotate] ?? `rotate(${rotate} 12 12)`)
  if (mirror === 'x') parts.push('matrix(-1 0 0 1 24 0)')
  else if (mirror === 'y') parts.push('matrix(1 0 0 -1 0 24)')
  else if (mirror) throw new Error(`mirror must be 'x' or 'y', not ${mirror}`)
  return parts.join(' ')
}
/** the linear part of the transform applied to a vector */
function turnVec([x, y], { rotate = 0, mirror }) {
  if (mirror === 'x') x = -x
  if (mirror === 'y') y = -y
  const r = (rotate * Math.PI) / 180
  return [r6(x * Math.cos(r) - y * Math.sin(r)), r6(x * Math.sin(r) + y * Math.cos(r))]
}
export function deriveIcon(base, def) {
  const how = def.derive
  if (base.derive) throw new Error(`${def.name}: derive from ${base.name}, which is itself derived — use its base`)
  const out = { ...base, name: def.name, source: def.source ?? { library: base.source?.library, name: def.name }, svg: `<g transform="${transformOf(how)}">${base.svg}</g>`, credit: def.credit ?? base.credit, derivedFrom: { name: base.name, ...how } }
  if (base.optical) {
    const [dx, dy] = turnVec([base.optical.dx, base.optical.dy], how)
    out.optical = { ...base.optical, dx, dy }
  }
  for (const k of ['strokeWidth']) if (def[k] !== undefined) out[k] = def[k]
  return out
}
/** resolves every { derive } entry of one library's list against the others */
export function resolveDerived(list, library) {
  const byName = new Map(list.map((d) => [d.name, d]))
  return list.map((d) => {
    if (!d.derive) return d
    const base = byName.get(d.derive.from)
    if (!base) throw new Error(`${library}/${d.name}: derive.from "${d.derive.from}" is not an icon of ${library}`)
    return deriveIcon(base, d)
  })
}
