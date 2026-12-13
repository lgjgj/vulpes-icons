// Runs the quality checks (packages/core/src/qa.ts, built) on every icon and compares each still picture with its prototype.
// Usage: node scripts/check.mjs [name …] [--quick] [--json]
import fs from 'node:fs'
import path from 'node:path'
import { checkIcon, formatReport } from '../packages/core/dist/qa.js'
import { loadIconsOnly } from './load.mjs'

const args = process.argv.slice(2)
const only = args.filter((a) => !a.startsWith('--'))
const quick = args.includes('--quick')
const ROOT = path.resolve(import.meta.dirname, '..')
const reports = []
for (const [lib, icons] of Object.entries(loadIconsOnly())) {
  for (const def of icons) {
    if (only.length && !only.includes(def.name)) continue
    const proto = path.join(ROOT, 'prototypes', lib, def.name + '.svg')
    const r = checkIcon(def, { prototype: fs.existsSync(proto) ? fs.readFileSync(proto, 'utf8') : undefined, quick })
    reports.push({ lib, ...r })
    if (!args.includes('--json')) console.log(formatReport(r))
  }
}
const bad = reports.filter((r) => !r.ok)
if (args.includes('--json')) console.log(JSON.stringify(reports.map(({ lib, name, ok, hover, click, relay, still, end, problems }) => ({ lib, name, ok, hover: { frames: hover.frames, peak: hover.peak }, click: { frames: click.frames, peak: click.peak }, relay: relay.length, still, end, problems }))))
else console.log(`\n${reports.length} icons · ${reports.length - bad.length} pass${bad.length ? ` · ${bad.length} fail: ${bad.map((r) => r.name).join(', ')}` : ''}`)
process.exitCode = bad.length ? 1 : 0
