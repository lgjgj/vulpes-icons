// What icon data may contain. An icon's markup ends up in innerHTML (React's dangerouslySetInnerHTML, Vue's innerHTML,
// the web component), so an icon contributed by anyone must not be able to carry anything but a drawing: plain shape
// elements with geometry and presentation attributes. No scripts, event handlers, links, external resources, text,
// entities or comments, and no ids that could clobber names on the host page.
//
// The markup must match this grammar exactly (not just "contain nothing bad"): every byte is accounted for, so a
// browser cannot read the string differently from this check. Track values are checked the same way, because `d`
// values become CSS path() strings.
const NUM = '-?(?:\\d+\\.?\\d*|\\.\\d+)(?:e[-+]?\\d+)?'
const isNum = (v: unknown): v is number => typeof v === 'number' && Number.isFinite(v)
const num = new RegExp(`^${NUM}$`, 'i')
const nums = new RegExp(`^\\s*${NUM}(?:[\\s,]+${NUM})*\\s*$`, 'i')
/** path data: commands, numbers, separators — nothing that can close a quote or a CSS path("…") */
const PATH = /^[MmLlHhVvCcSsQqTtAaZz\d\s.,eE+-]*$/
const TRANSFORM = new RegExp(`^(?:\\s*(?:matrix|translate|scale|rotate|skewX|skewY)\\(\\s*${NUM}(?:[\\s,]+${NUM})*\\s*\\)\\s*)+$`, 'i')
/** part names (data-p): used in selectors and keys */
const PART = /^[a-z][a-z0-9-]{0,39}$/i
/** element ids are only for clip paths, and carry a prefix so they cannot clobber a page global (window.config …) */
const CLIP_ID = /^mi-[a-z0-9-]{1,40}$/
const KEBAB = /^[a-z0-9]+(?:-[a-z0-9]+)*$/
/** a GitHub login: letters, digits and single hyphens, at most 39 characters */
export const GITHUB_LOGIN = /^[a-z\d](?:[a-z\d]|-(?=[a-z\d])){0,38}$/i
/** an agent's name, as people write it: "Claude Code", "Codex", "Gemini CLI", "Cursor 2.1" */
export const AGENT_NAME = /^[A-Za-z0-9][\w .+-]{0,39}$/

const TAGS = new Set(['g', 'path', 'rect', 'circle', 'ellipse', 'line', 'polyline', 'polygon', 'clipPath', 'defs'])
const word = (...w: string[]) => (v: string) => w.includes(v)
const ATTRS: Record<string, (v: string) => boolean> = {
  'data-p': (v) => PART.test(v),
  id: (v) => CLIP_ID.test(v),
  d: (v) => PATH.test(v),
  points: (v) => nums.test(v),
  pathLength: (v) => num.test(v),
  ...Object.fromEntries(['x', 'y', 'width', 'height', 'rx', 'ry', 'cx', 'cy', 'r', 'x1', 'y1', 'x2', 'y2', 'opacity', 'stroke-opacity', 'fill-opacity', 'stroke-width', 'stroke-dashoffset'].map((k) => [k, (v: string) => num.test(v)])),
  'stroke-dasharray': (v) => v === 'none' || nums.test(v),
  fill: word('none', 'currentColor'),
  stroke: word('none', 'currentColor'),
  'stroke-linecap': word('butt', 'round', 'square'),
  'stroke-linejoin': word('miter', 'round', 'bevel'),
  'fill-rule': word('nonzero', 'evenodd'),
  'clip-rule': word('nonzero', 'evenodd'),
  transform: (v) => TRANSFORM.test(v),
  'clip-path': (v) => /^url\(#mi-[a-z0-9-]{1,40}\)$/.test(v),
  style: (v) =>
    v
      .split(';')
      .filter((s) => s.trim())
      .every((decl) => {
        const m = /^\s*([a-z-]+)\s*:\s*(.*?)\s*$/.exec(decl)
        if (!m) return false
        if (m[1] === 'transform-box') return m[2] === 'view-box' || m[2] === 'fill-box'
        if (m[1] === 'transform-origin') return new RegExp(`^${NUM}(?:px)?\\s+${NUM}(?:px)?$`, 'i').test(m[2])
        return false
      })
}
const TOKEN = /\s*<(\/?)([A-Za-z]+)((?:\s+[A-Za-z][\w:-]*="[^"<>&]*")*)\s*(\/?)>/y

/** Problems with an icon's markup (empty: it is a plain drawing). */
export function checkMarkup(svg: string): string[] {
  const out: string[] = []
  if (svg.length > 50_000) return [`markup is ${svg.length} characters (at most 50000)`]
  const stack: string[] = []
  const ids = new Set<string>()
  const refs = new Set<string>()
  TOKEN.lastIndex = 0
  let at = 0
  while (at < svg.length) {
    TOKEN.lastIndex = at
    const m = TOKEN.exec(svg)
    if (!m) {
      if (svg.slice(at).trim()) out.push(`markup: unexpected "${svg.slice(at, at + 24).replace(/\s+/g, ' ')}…" at character ${at} (only elements with double-quoted attributes; no text, comments or entities)`)
      break
    }
    at = TOKEN.lastIndex
    const [, close, tag, attrs, self] = m
    if (!TAGS.has(tag)) {
      out.push(`markup: <${tag}> is not allowed (only ${[...TAGS].join(', ')})`)
      continue
    }
    if (close) {
      if (attrs || self) out.push(`markup: malformed </${tag}>`)
      if (stack.pop() !== tag) out.push(`markup: </${tag}> does not close the open element`)
      continue
    }
    const seen = new Set<string>()
    for (const a of attrs.matchAll(/([A-Za-z][\w:-]*)="([^"]*)"/g)) {
      const [, k, v] = a
      if (seen.has(k)) out.push(`markup: <${tag}> has ${k} twice`)
      seen.add(k)
      const ok = ATTRS[k]
      if (!ok) out.push(`markup: attribute ${k} is not allowed`)
      else if (!ok(v)) out.push(`markup: ${k}="${v.slice(0, 40)}" is not allowed`)
      if (k === 'id') {
        if (tag !== 'clipPath') out.push('markup: only a <clipPath> may have an id')
        ids.add(v)
      }
      if (k === 'clip-path') refs.add(v.slice(5, -1))
    }
    if (!self) stack.push(tag)
  }
  if (stack.length) out.push(`markup: <${stack.join('>, <')}> not closed`)
  for (const r of refs) if (!ids.has(r)) out.push(`markup: clip-path points to #${r}, which is not in the icon`)
  return out
}

const KEYS = new Set(['name', 'source', 'svg', 'hover', 'click', 'sym', 'handoff', 'impact', 'spin', 'strokeWidth', 'optical', 'credit', 'derive', 'derivedFrom'])
const PROPS = new Set(['rotate', 'scale', 'x', 'y', 'move', 'opacity', 'd', 'draw', 'width'])
const EASES = new Set(['io', 'out', 'in', 'lin'])
const LIBRARIES = new Set(['lucide', 'tabler', 'heroicons', 'iconoir', 'feather'])
const MAX_FRAME = 600
const isFrame = (f: unknown): boolean => isNum(f) && f >= 0 && f <= MAX_FRAME
const plainText = (v: unknown, max: number): boolean => typeof v === 'string' && v.length <= max && !/[<>"&\\`*\u0000-\u001f]/.test(v)

function checkTracks(kind: string, tracks: unknown, out: string[]): void {
  if (!Array.isArray(tracks)) return void out.push(`${kind} must be a list of tracks`)
  if (tracks.length > 200) out.push(`${kind} has ${tracks.length} tracks (at most 200)`)
  for (const t of tracks.slice(0, 200) as Array<Record<string, unknown>>) {
    if (!t || typeof t !== 'object') {
      out.push(`${kind}: a track is not an object`)
      continue
    }
    const where = `${kind} ${String(t.p).slice(0, 40)}.${String(t.prop).slice(0, 20)}`
    for (const k of Object.keys(t)) if (!['p', 'prop', 'k', 'delay'].includes(k)) out.push(`${where}: unknown field ${k.slice(0, 20)}`)
    if (typeof t.p !== 'string' || !PART.test(t.p)) out.push(`${where}: part name must match ${PART}`)
    if (typeof t.prop !== 'string' || !PROPS.has(t.prop)) out.push(`${where}: prop must be one of ${[...PROPS].join(', ')}`)
    if (t.delay !== undefined && !isFrame(t.delay)) out.push(`${where}: delay must be a frame count 0–${MAX_FRAME}`)
    if (!Array.isArray(t.k) || t.k.length > 400) {
      out.push(`${where}: keys must be a list of at most 400`)
      continue
    }
    for (const key of t.k as unknown[]) {
      if (!Array.isArray(key) || key.length < 2 || key.length > 3 || !isFrame(key[0])) {
        out.push(`${where}: a key must be [frame, value, ease?] with frame 0–${MAX_FRAME}`)
        break
      }
      const v = key[1]
      const okValue = t.prop === 'd' ? typeof v === 'string' && v.length <= 4000 && PATH.test(v) : isNum(v) || (Array.isArray(v) && v.length === 2 && v.every(isNum))
      if (!okValue) {
        out.push(`${where}: value at frame ${key[0]} is not allowed`)
        break
      }
      if (key.length === 3 && !EASES.has(key[2] as string)) {
        out.push(`${where}: ease must be one of ${[...EASES].join(', ')}`)
        break
      }
    }
  }
}

/** Problems with icon data as it arrives (a JSON file): unknown fields, wrong types, unsafe markup or values. */
export function checkData(def: unknown): string[] {
  const out: string[] = []
  if (!def || typeof def !== 'object' || Array.isArray(def)) return ['an icon must be an object']
  const d = def as Record<string, unknown>
  for (const k of Object.keys(d)) if (!KEYS.has(k)) out.push(`unknown field ${k.slice(0, 30)}`)
  if (typeof d.name !== 'string' || !KEBAB.test(d.name) || d.name.length > 60) out.push('name must be kebab-case (a-z, 0-9, single hyphens)')
  const src = d.source as Record<string, unknown> | undefined
  if (src !== undefined) {
    if (!src || typeof src !== 'object') out.push('source must be { library, name }')
    else {
      for (const k of Object.keys(src)) if (!['library', 'name', 'modified'].includes(k)) out.push(`source: unknown field ${k.slice(0, 20)}`)
      if (!LIBRARIES.has(src.library as string)) out.push(`source.library must be one of ${[...LIBRARIES].join(', ')}`)
      if (typeof src.name !== 'string' || !KEBAB.test(src.name)) out.push('source.name must be kebab-case')
      if (src.modified !== undefined && !plainText(src.modified, 200)) out.push('source.modified must be plain text (at most 200 characters)')
    }
  }
  const credit = d.credit as Record<string, unknown> | undefined
  if (credit !== undefined) {
    if (!credit || typeof credit !== 'object') out.push('credit must be { github, agent? }')
    else {
      for (const k of Object.keys(credit)) if (!['github', 'agent'].includes(k)) out.push(`credit: unknown field ${k.slice(0, 20)}`)
      if (typeof credit.github !== 'string' || !GITHUB_LOGIN.test(credit.github)) out.push('credit.github must be a GitHub login')
      if (credit.agent !== undefined && (typeof credit.agent !== 'string' || !AGENT_NAME.test(credit.agent))) out.push('credit.agent must be a short name (letters, digits, spaces, . + - _)')
    }
  }
  if (d.derive !== undefined) {
    const v = d.derive as Record<string, unknown>
    if (!v || typeof v !== 'object' || typeof v.from !== 'string' || !KEBAB.test(v.from)) out.push('derive must be { from, rotate?, mirror? }')
    else {
      for (const k of Object.keys(v)) if (!['from', 'rotate', 'mirror'].includes(k)) out.push(`derive: unknown field ${k.slice(0, 20)}`)
      if (v.rotate !== undefined && ![90, -90, 180, -180, 270].includes(v.rotate as number)) out.push('derive.rotate must be 90, -90, 180 or 270')
      if (v.mirror !== undefined && v.mirror !== 'x' && v.mirror !== 'y') out.push("derive.mirror must be 'x' or 'y'")
    }
    if (d.svg !== undefined || d.hover !== undefined || d.click !== undefined) out.push('a derived icon has no svg, hover or click of its own')
    return out
  }
  if (typeof d.svg !== 'string') out.push('svg must be a string')
  else out.push(...checkMarkup(d.svg))
  checkTracks('hover', d.hover, out)
  checkTracks('click', d.click, out)
  if (d.strokeWidth !== undefined && !(isNum(d.strokeWidth) && d.strokeWidth > 0 && d.strokeWidth <= 4)) out.push('strokeWidth must be a number 0–4')
  if (d.handoff !== undefined && typeof d.handoff !== 'boolean') out.push('handoff must be true or false')
  for (const k of ['impact', 'spin'] as const) if (d[k] !== undefined && !(Array.isArray(d[k]) && (d[k] as unknown[]).length <= 50 && (d[k] as unknown[]).every(isFrame))) out.push(`${k} must be a list of frames`)
  if (d.sym !== undefined && !(d.sym && typeof d.sym === 'object' && Object.entries(d.sym as object).every(([p, a]) => PART.test(p) && isNum(a)))) out.push('sym must map part names to angles')
  const o = d.optical as Record<string, unknown> | undefined
  if (o !== undefined && !(o && typeof o === 'object' && Object.keys(o).every((k) => ['s', 'dx', 'dy'].includes(k)) && isNum(o.s) && o.s > 0.5 && o.s < 2 && isNum(o.dx) && isNum(o.dy))) out.push('optical must be { s (0.5–2), dx, dy }')
  return out
}
