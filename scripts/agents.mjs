// Agent names → their logos, for the credits on the website. The logos are LobeHub Icons (MIT,
// @lobehub/icons-static-svg); the marks themselves belong to their makers and only say which agent was used.
// A credit's agent is free text ("Claude Code", "Cursor 2.1"): it is matched lower-case, without a trailing version.
import fs from 'node:fs'
import path from 'node:path'

const DIR = path.resolve(import.meta.dirname, '../node_modules/@lobehub/icons-static-svg/icons')
export const AGENTS = {
  'claude code': 'claudecode-color',
  claude: 'claude-color',
  codex: 'codex-color',
  'openai codex': 'codex-color',
  'codex cli': 'codex-color',
  cursor: 'cursor',
  'gemini cli': 'geminicli-color',
  gemini: 'gemini-color',
  'github copilot': 'githubcopilot',
  copilot: 'githubcopilot',
  windsurf: 'windsurf',
  trae: 'trae-color',
  'qwen code': 'qwen-color',
  qwen: 'qwen-color',
  kimi: 'kimi-color',
  'kimi cli': 'kimi-color',
  'kimi code': 'kimi-color',
  opencode: 'opencode',
  cline: 'cline',
  kiro: 'kiro-color',
  'roo code': 'roocode',
  amp: 'amp-color',
  junie: 'junie-color',
  antigravity: 'antigravity-color',
  codebuddy: 'codebuddy-color',
  qoder: 'qoder-color',
  goose: 'goose',
  deepseek: 'deepseek-color'
}
export const agentKey = (name) => name.toLowerCase().replace(/\s+v?\d[\w.]*$/, '').replace(/\s+/g, ' ').trim()

let n = 0
/** the agent's logo as inline <svg> (no fixed size or title; ids made unique), or null when there is none */
export function agentLogo(name) {
  const file = AGENTS[agentKey(name)]
  if (!file) return null
  const id = `ag${++n}`
  return fs
    .readFileSync(path.join(DIR, file + '.svg'), 'utf8')
    .replace(/<title>[\s\S]*?<\/title>/, '')
    .replace(/\s(?:width|height)="1em"/g, '')
    .replace(/\sstyle="[^"]*"/, '')
    .replace('<svg ', '<svg class="agent-logo" aria-hidden="true" focusable="false" ')
    .replace(/id="([^"]+)"/g, `id="${id}-$1"`)
    .replace(/url\(#([^)]+)\)/g, `url(#${id}-$1)`)
    .trim()
}
