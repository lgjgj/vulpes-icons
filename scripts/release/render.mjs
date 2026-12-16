// The icon library and motion-icon skill share the same presentation and SVG engine.
import fs from 'node:fs'
import path from 'node:path'
import { buildSync } from 'esbuild'
import { agentLogo } from '../agents.mjs'
import { motion, banner, notes } from './markdown.mjs'

const lib = path.resolve(import.meta.dirname, '../..')
const read = file => fs.readFileSync(file, 'utf8')

export async function renderRelease(info, {root, offline = false}) {
  const { tag, rows, draft } = info
  const out = path.join(root, '.release', tag)
  const repoAssets = 'docs/releases/' + tag
  const dir = draft ? out : path.join(root, repoAssets)
  fs.mkdirSync(out, { recursive: true })
  fs.mkdirSync(dir + '/assets', { recursive: true })
  for (const r of rows) fs.writeFileSync(dir + '/' + r.file, motion(r))
  fs.writeFileSync(dir + '/assets/banner.svg', banner(info))
  const assetRoot = draft ? '' : `${info.url.replace("https://github.com/", "https://raw.githubusercontent.com/")}/${tag}/${repoAssets}/`
  for (const lang of ['zh-CN', 'en']) {
    const text = notes(info, lang, assetRoot)
    fs.writeFileSync(out + '/RELEASE.' + lang + '.md', text)
  }

  const people = [...new Set(rows.map(r => r.credit?.github).filter(Boolean))]
  const avatars = {}
  for (const user of people) {
    const cache = path.join(root, '.release/avatars', user + '.img')
    if (!fs.existsSync(cache) && !offline) {
      try {
        const res = await fetch('https://github.com/' + user + '.png?size=80', { signal: AbortSignal.timeout(4500) })
        const type = res.headers.get('content-type')
        if (res.ok && /^image\/(jpeg|png|webp)$/.test(type)) {
          fs.mkdirSync(path.dirname(cache), { recursive: true })
          fs.writeFileSync(cache, 'data:' + type + ';base64,' + Buffer.from(await res.arrayBuffer()).toString('base64'))
        }
      } catch { /* A missing avatar falls back to the contributor's initial. */ }
    }
    if (fs.existsSync(cache)) avatars[user] = read(cache)
  }
  info.avatars = avatars
  for (const row of rows) row.agentLogo = row.credit?.agent ? agentLogo(row.credit.agent) : null
  const engine = buildSync({
    stdin: { contents: "export { renderIcon, attachIcon, playIcon, stopIcon } from './packages/core/dist/index.js'", resolveDir: lib },
    bundle: true, format: 'iife', globalName: 'Vulpes', minify: true, write: false
  }).outputFiles[0].text
  const html = read(path.join(lib, 'scripts/release/page.html'))
    .replace('/* ENGINE */', () => engine)
    .replace('/* DATA */', () => JSON.stringify(info).replaceAll('<', '\\u003c'))
    .replace('/* NOTICES */', () => ['LICENSE', 'THIRD-PARTY.md', 'licenses/lobehub.txt'].map(f => read(path.join(lib, f))).join('\n').replaceAll('--', '—'))
  fs.writeFileSync(out + '/index.html', html)
  return { out, people }
}
