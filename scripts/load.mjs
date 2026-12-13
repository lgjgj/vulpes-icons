import fs from 'node:fs'
import path from 'node:path'
import { LIBRARIES } from './libraries.mjs'
const ROOT = path.resolve(import.meta.dirname, '..')
/** icons/<library>/*.json → { library: IconDef[] } */
export function loadIconsOnly() {
  const out = {}
  for (const lib of Object.keys(LIBRARIES)) {
    const dir = path.join(ROOT, 'icons', lib)
    if (!fs.existsSync(dir)) continue
    const files = fs.readdirSync(dir).filter((f) => f.endsWith('.json')).sort()
    if (files.length) out[lib] = files.map((f) => ({ strokeWidth: LIBRARIES[lib].strokeWidth, ...JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8')) }))
  }
  return out
}
