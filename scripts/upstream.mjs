// The official drawing of an icon, straight from its library's npm package (via jsDelivr), normalised the same way
// the motion-icon skill does it. Drawings are compared by shape, not bytes: older prototypes came from Iconify's
// re-optimised copies (paths merged, same lines), and the still check measures shapes anyway.
// Keep in step with vulpes-icons-skill/skills/motion-icon/scripts/_common.mjs (LIBRARIES.raw, normalise, wrapSvg).
//   node scripts/upstream.mjs <library>/<name> [--write]   print the official prototype (--write: save it in prototypes/)
//   node scripts/upstream.mjs --verify                     does every icon's still picture equal today's upstream drawing?
import fs from 'node:fs'
import path from 'node:path'
import { LIBRARIES } from './libraries.mjs'

export const RAW = {
  lucide: (n) => `lucide-static/icons/${n}.svg`,
  tabler: (n) => `@tabler/icons/icons/outline/${n}.svg`,
  heroicons: (n) => `heroicons/24/outline/${n}.svg`,
  iconoir: (n) => `iconoir/icons/regular/${n}.svg`,
  feather: (n) => `feather-icons/dist/icons/${n}.svg`
}
const PRESENTATION = /\s(?:fill="none"|stroke="currentColor"|stroke-width="[^"]*"|stroke-linecap="[^"]*"|stroke-linejoin="[^"]*"|color="[^"]*")/g
/** inner elements without the presentation attributes the <svg> sets, groups unwrapped, Tabler's background square dropped */
export function normalise(body) {
  return body
    .replace(/<path[^>]*stroke="none"[^>]*d="M0 0h24v24H0z"[^>]*\/>/g, '')
    .replace(/<path[^>]*d="M0 0h24v24H0z"[^>]*stroke="none"[^>]*\/>/g, '')
    .replace(/<\/?g\b[^>]*>/g, '')
    .replace(PRESENTATION, '')
    .replace(/\s+\/>/g, '/>')
    .replace(/>\s+</g, '><')
    .trim()
}
export const wrapSvg = (inner, strokeWidth) => `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${strokeWidth}" stroke-linecap="round" stroke-linejoin="round">${inner}</svg>\n`

/** The prototype file content for one icon, as published by its library today. */
export async function officialPrototype(library, name) {
  if (!RAW[library] || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(name)) throw new Error(`no such icon: ${library}/${name}`)
  const url = `https://cdn.jsdelivr.net/npm/${RAW[library](name)}`
  const r = await fetch(url, { signal: AbortSignal.timeout(20000) })
  if (r.status === 404) throw new Error(`${LIBRARIES[library].title} has no icon "${name}" (${url})`)
  if (!r.ok) throw new Error(`${r.status} from ${url}`)
  const svg = await r.text()
  const vb = /viewBox="([^"]+)"/.exec(svg)?.[1]
  if (vb && vb.trim().split(/[\s,]+/).map(Number).join(' ') !== '0 0 24 24') throw new Error(`${library}/${name} has viewBox ${vb}, not a 24-grid icon`)
  const body = svg.replace(/<!--[\s\S]*?-->/g, '').replace(/^[\s\S]*?<svg[^>]*>/, '').replace(/<\/svg>\s*$/, '')
  return wrapSvg(normalise(body), LIBRARIES[library].strokeWidth)
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const ROOT = path.resolve(import.meta.dirname, '..')
  const args = process.argv.slice(2)
  if (args[0] === '--verify') {
    const { checkIcon } = await import('../packages/core/dist/qa.js')
    const { loadIconsOnly } = await import('./load.mjs')
    let n = 0
    const redrawn = []
    for (const [lib, list] of Object.entries(loadIconsOnly())) {
      for (const def of list) {
        if (def.source?.modified) continue
        const r = checkIcon(def, { prototype: await officialPrototype(lib, def.source?.name ?? def.name), quick: true })
        n++
        if (r.still > 0.05) redrawn.push(`${lib}/${def.name} (${r.still} units)`)
      }
    }
    console.log(redrawn.length ? `upstream has redrawn ${redrawn.length} of ${n}: ${redrawn.join(', ')}` : `all ${n} still pictures equal today's upstream drawings`)
    process.exitCode = redrawn.length ? 1 : 0
  } else {
    const [lib, name] = (args[0] ?? '').split('/')
    const svg = await officialPrototype(lib, name)
    if (args.includes('--write')) fs.writeFileSync(path.join(ROOT, 'prototypes', lib, name + '.svg'), svg)
    process.stdout.write(svg)
  }
}
