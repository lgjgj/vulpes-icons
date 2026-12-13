// Icons written with the authoring kit live in sources/<library>/<name>.icon.mjs (readable, commented);
// this turns each into icons/<library>/<name>.json, the data the build reads. Runs as part of `npm run build`.
import fs from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'
import { register } from 'node:module'

const ROOT = path.resolve(import.meta.dirname, '..')
const SRC = path.join(ROOT, 'sources')
// 'vulpes-icons/kit' → the kit's TypeScript source (Node ≥ 22.18 strips its types), so a fresh clone needs no build first
const KIT = pathToFileURL(path.join(ROOT, 'packages/core/src/kit.ts')).href
register('data:text/javascript,' + encodeURIComponent(`export async function resolve(s, c, next) { return s === 'vulpes-icons/kit' ? { url: ${JSON.stringify(KIT)}, shortCircuit: true } : next(s, c) }`))
let n = 0
for (const lib of fs.existsSync(SRC) ? fs.readdirSync(SRC) : []) {
  const dir = path.join(SRC, lib)
  if (!fs.statSync(dir).isDirectory()) continue
  for (const f of fs.readdirSync(dir).filter((f) => f.endsWith('.icon.mjs')).sort()) {
    const def = (await import(pathToFileURL(path.join(dir, f)).href)).default
    if (def.name + '.icon.mjs' !== f) throw new Error(`${lib}/${f}: name is "${def.name}"`)
    fs.writeFileSync(path.join(ROOT, 'icons', lib, def.name + '.json'), JSON.stringify(def) + '\n')
    n++
  }
}
console.log(`sources: ${n} icons → icons/`)
