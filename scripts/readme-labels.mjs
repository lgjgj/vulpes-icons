import fs from 'node:fs'
import path from 'node:path'

// 60 fps. Cue the logo, the individual navigation links, then the icon
// wave (library) or typing demo (skill). Each link rests for 34 frames.
export const HEADER = {
  frames: 1080, logo: 126, nav: 240, navStep: 102, navLength: 68, wave: 762, terminal: 702
}
export const LABEL_HEIGHT = 48

export function replaceBlock(root, file, key, links) {
  if (!root) return
  const target = path.join(root, file)
  const before = fs.readFileSync(target, 'utf8')
  const start = '<!-- ' + key + ':start -->', end = '<!-- ' + key + ':end -->'
  const a = before.indexOf(start), b = before.indexOf(end)
  if (a < 0 || b <= a) throw new Error(`Missing ${key} markers in ${file}`)
  const after = before.slice(0, a + start.length) + `\n<p align="center">${links}</p>\n` + before.slice(b)
  if (before !== after) fs.writeFileSync(target, after)
}
