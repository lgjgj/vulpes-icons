import fs from 'node:fs'
import path from 'node:path'
import { LIBRARIES } from './libraries.mjs'
import { resolveDerived } from './derive.mjs'
// the data checks run on the TypeScript source (Node ≥ 22.18 strips types), so they apply before anything is built
import { checkData } from '../packages/core/src/safe.ts'
const ROOT = path.resolve(import.meta.dirname, '..')
/** icons/<library>/*.json → { library: IconDef[] }, checked and with derived icons resolved */
export function loadIconData() {
  const out = {}
  for (const lib of Object.keys(LIBRARIES)) {
    const dir = path.join(ROOT, 'icons', lib)
    if (!fs.existsSync(dir)) continue
    const files = fs.readdirSync(dir).filter((f) => f.endsWith('.json')).sort()
    const raw = files.map((f) => {
      const def = JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8'))
      const bad = checkData(def)
      if (bad.length) throw new Error(`icons/${lib}/${f} is not plain icon data:\n  ${bad.join('\n  ')}`)
      if (def.name + '.json' !== f) throw new Error(`icons/${lib}/${f}: name is "${def.name}"`)
      return def
    })
    if (files.length) out[lib] = resolveDerived(raw, lib)
  }
  return out
}
/** the same, with each library's default stroke width filled in */
export const loadIconsOnly = () => Object.fromEntries(Object.entries(loadIconData()).map(([lib, list]) => [lib, list.map((d) => ({ strokeWidth: LIBRARIES[lib].strokeWidth, ...d }))]))
