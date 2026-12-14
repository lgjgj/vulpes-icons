// vulpes-icons site: the tiles and every small icon are server-rendered by scripts/site.mjs; this script brings them
// to life (attachIcon) and runs the playground and its tour, the install box, search and groups, and the details dock.
import { attachIcon, playIcon, renderIcon, spanOf, FRAME_MS } from '../../packages/core/dist/index.js'
import { icons as lucide } from '../../packages/core/dist/icons/lucide.js'
import { icons as tabler } from '../../packages/core/dist/icons/tabler.js'
import { RUNTIME } from './i18n.mjs'

const LIBS = { lucide, tabler }
const LIB_TITLE = { lucide: 'Lucide (ISC)', tabler: 'Tabler Icons (MIT)' }
const $ = (s, el = document) => el.querySelector(s)
const $$ = (s, el = document) => [...el.querySelectorAll(s)]
const def = (lib, name) => LIBS[lib]?.[name]
const pascal = (n) => n.replace(/(^|-)(\w)/g, (_, __, c) => c.toUpperCase())
const exportName = (lib, name) => (lib === 'tabler' ? 'Icon' : '') + pascal(name)
const REPO = document.body.dataset.repo
const LANG = document.documentElement.lang.startsWith('zh') ? 'zh' : 'en'
const R = RUNTIME[LANG]

// —— every server-rendered icon plays: tiles, buttons, the logo ——
for (const svg of $$('svg[data-vi]:not([data-mark])')) {
  const [lib, name] = svg.dataset.vi.split(':')
  const d = def(lib, name)
  if (d) attachIcon(svg, d)
}

/** every icon on the page is drawn at a 1 px stroke (the library default is 2); the playground shows its icon at 128 px */
const STROKE = 1
const STAGE_SIZE = 128
const MOTION = !matchMedia('(prefers-reduced-motion: reduce)').matches

/** an icon turns gold while it acts out its click: `box` gets .lit for as long as the story runs */
function lit(box, d) {
  if (!MOTION || !box || !d) return
  box.classList.add('lit')
  clearTimeout(box._lit)
  box._lit = setTimeout(() => box.classList.remove('lit'), spanOf(d.click) * FRAME_MS + 120)
}
const state = { stage: { lib: 'lucide', name: $('.pick').dataset.name }, sel: null, fw: 'react' }

/**
 * Roll a word over to the next one, the way lucide-animated's install command rolls through icon names: the old
 * word drops 12 px while turning away about the x axis and blurs out, the new one turns in from above; 280 ms,
 * easing out. With `width` the box also eases to the new word's width, so the text after it glides, not jumps.
 */
const ROLL = { duration: 280, easing: 'cubic-bezier(0.61, 1, 0.88, 1)' }
function roll(box, text, animate = MOTION, width = false) {
  const cur = box.lastElementChild
  if (cur && !cur.classList.contains('out') && cur.textContent === text) return
  const word = document.createElement('span')
  word.textContent = text
  if (!animate) return box.replaceChildren(word)
  const from = box.offsetWidth
  for (const o of box.children) {
    if (o.classList.contains('out')) continue
    o.classList.add('out')
    const a = o.animate([{ opacity: 1, filter: 'blur(0px)', transform: 'none' }, { opacity: 0, filter: 'blur(2px)', transform: 'translateY(12px) rotateX(90deg)' }], { ...ROLL, fill: 'forwards' })
    a.onfinish = () => o.remove()
  }
  box.append(word)
  word.animate([{ opacity: 0, filter: 'blur(2px)', transform: 'translateY(-12px) rotateX(-90deg)' }, { opacity: 1, filter: 'blur(0px)', transform: 'none' }], ROLL)
  if (width) box.animate([{ width: `${from}px` }, { width: `${box.offsetWidth}px` }], ROLL)
}

// —— copying ——
const toast = $('#toast')
let toastTimer
function say(text) {
  toast.textContent = text
  toast.classList.add('show')
  clearTimeout(toastTimer)
  toastTimer = setTimeout(() => toast.classList.remove('show'), 1600)
}
async function copy(text, btn, message) {
  try {
    await navigator.clipboard.writeText(text)
  } catch {
    const t = Object.assign(document.createElement('textarea'), { value: text })
    document.body.append(t)
    t.select()
    document.execCommand('copy')
    t.remove()
  }
  say(message)
  if (!btn) return
  // the button shows its check icon for a moment, and the check plays its story
  btn.classList.add('done')
  const ok = $('svg[data-role="ok"]', btn)
  if (ok) playIcon(ok, 'click')
  clearTimeout(btn._t)
  btn._t = setTimeout(() => btn.classList.remove('done'), 1400)
}

// —— code for an icon with the chosen stroke (2 is every library's default, so it is left out) ——
function props(lib, size, fw) {
  const sw = STROKE
  const strokeName = lib === 'tabler' ? 'stroke' : fw === 'react' ? 'strokeWidth' : 'stroke-width'
  const p = []
  if (fw === 'react') {
    if (size !== 24) p.push(`size={${size}}`)
    if (sw !== 2) p.push(`${strokeName}={${sw}}`)
  } else if (fw === 'vue') {
    if (size !== 24) p.push(`:size="${size}"`)
    if (sw !== 2) p.push(`:${strokeName}="${sw}"`)
  } else {
    if (size !== 24) p.push(`size="${size}"`)
    if (sw !== 2) p.push(`stroke-width="${sw}"`)
  }
  return p.length ? ' ' + p.join(' ') : ''
}
function code(fw, { lib, name }) {
  const exp = exportName(lib, name)
  const sub = lib === 'lucide' ? '' : '/' + lib
  if (fw === 'react') return `import { ${exp} } from 'vulpes-icons-react${sub}'\n\n<${exp}${props(lib, 24, 'react')} />`
  if (fw === 'vue') return `<script setup>\nimport { ${exp} } from 'vulpes-icons-vue${sub}'\n</script>\n\n<template>\n  <${exp}${props(lib, 24, 'vue')} />\n</template>`
  if (fw === 'web') return `<script type="module">\n  import { defineIconElement, registerIcons } from 'vulpes-icons'\n  import { icons } from 'vulpes-icons/${lib}'\n  registerIcons(icons)\n  defineIconElement()\n</script>\n\n<vulpes-icon name="${name}"${props(lib, 24, 'web')}></vulpes-icon>`
  return renderIcon(def(lib, name), { size: 24, strokeWidth: STROKE })
}

// —— playground ——
// The icon cross-fades to the next one (the old one blurs and sinks, the new one settles) and plays its story as it
// lands; the name and the component name roll over like the install command; a pill slides to the chosen pick.
const stIcon = $('#st-icon')
const picksBox = $('.picks')
const pill = $('.pill', picksBox)
const picks = $$('.pick', picksBox)
let stOff
let layerN = 0
const snippet = ({ lib, name }) => `<${exportName(lib, name)}${props(lib, STAGE_SIZE, 'react')} />`
function movePill(instant) {
  const on = picks.find((p) => p.getAttribute('aria-pressed') === 'true')
  const wasHidden = pill.hidden
  pill.hidden = !on
  if (!on) return
  instant ||= wasHidden
  if (instant) pill.style.transition = 'none'
  pill.style.setProperty('--x', `${on.offsetLeft}px`)
  pill.style.setProperty('--w', `${on.offsetWidth}px`)
  if (instant) {
    void pill.offsetWidth
    pill.style.transition = ''
  }
}
// —— credits: who made the icon, with which agent (the tile carries it; logos come from the page's template) ——
const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')
function byline(lib, name) {
  const t = $(`.tile[data-lib="${lib}"][data-name="${name}"]`)
  const by = t?.dataset.by
  if (!by) return ''
  const agent = t.dataset.agent
  const logo = agent ? ($('#agent-logos').content.querySelector(`[data-agent="${CSS.escape(agent)}"]`)?.innerHTML ?? '') : ''
  return `<a class="by" href="https://github.com/${esc(by)}" target="_blank" rel="noopener" title="${esc(R.madeBy(by, agent))}"><img class="avatar" src="https://github.com/${esc(by)}.png?size=64" alt="" width="20" height="20" decoding="async"><span class="login">${esc(by)}</span>${agent ? `<span class="agent">${logo}<span>${esc(agent)}</span></span>` : ''}</a>`
}
function setByline(box, lib, name, animate) {
  const html = byline(lib, name)
  if (box.innerHTML === html) return
  box.innerHTML = html
  if (animate) box.animate([{ opacity: 0, filter: 'blur(2px)' }, { opacity: 1, filter: 'blur(0px)' }], ROLL)
}

function renderStage(play) {
  const { lib, name } = state.stage
  const d = def(lib, name)
  stOff?.()
  const layer = document.createElement('span')
  layer.className = 'stage-layer'
  layer.innerHTML = renderIcon(d, { size: STAGE_SIZE, strokeWidth: STROKE, optical: true, uid: `stage${++layerN}` })
  const svg = $('svg', layer)
  stOff = attachIcon(svg, d)
  const old = [...stIcon.querySelectorAll(':scope > .stage-layer')]
  stIcon.insertBefore(layer, $('.stage-hint', stIcon))
  const fade = play && MOTION && old.length > 0
  for (const o of old) {
    if (!fade) {
      o.remove()
      continue
    }
    const a = o.animate([{ opacity: 1, filter: 'blur(0px)', transform: 'none' }, { opacity: 0, filter: 'blur(6px)', transform: 'scale(0.92)' }], { duration: 220, easing: 'cubic-bezier(0.4, 0, 1, 1)', fill: 'forwards' })
    a.onfinish = () => o.remove()
  }
  if (fade) layer.animate([{ opacity: 0, filter: 'blur(6px)', transform: 'scale(1.06)' }, { opacity: 1, filter: 'blur(0px)', transform: 'none' }], { duration: 440, easing: 'cubic-bezier(0.16, 1, 0.3, 1)' })
  if (play) setTimeout(() => playIcon(svg, 'click') && lit(stIcon, d), fade ? 120 : 0)
  roll($('#st-name'), lib === 'lucide' ? name : `${name} · ${lib}`, fade)
  setByline($('#st-by'), lib, name, fade)
  roll($('#st-exp'), exportName(lib, name), fade, true)
  $('#st-props').textContent = props(lib, STAGE_SIZE, 'react')
  for (const p of picks) p.setAttribute('aria-pressed', String(lib === 'lucide' && p.dataset.name === name))
  movePill(!play)
}
for (const p of picks) {
  p.addEventListener('click', () => {
    stopTour()
    state.stage = { lib: 'lucide', name: p.dataset.name }
    renderStage(true)
  })
}
$('#st-copy').addEventListener('click', (e) => copy(snippet(state.stage), e.currentTarget, R.copiedComponent))
stIcon.addEventListener('click', () => lit(stIcon, def(state.stage.lib, state.stage.name)))
renderStage(false)
new ResizeObserver(() => movePill(true)).observe(picksBox)

// —— the tour: the playground plays through its picks on its own ——
// The short bar under the chosen pick fills up, then the next pick comes on. The bar (a CSS animation) is the clock:
// pausing it keeps its place, and a hidden tab stops it by itself. It waits while the pointer or keyboard focus is
// on the playground or the playground is off screen; picking an icon ends the tour; reduced motion never starts it.
const bar = $('.tour-bar', picksBox)
const hold = { hover: false, focus: false, away: false }
function tourHold() {
  if (picksBox.dataset.tour) picksBox.dataset.tour = hold.hover || hold.focus || hold.away ? 'paused' : 'on'
}
function stopTour() {
  delete picksBox.dataset.tour
}
bar.addEventListener('animationend', () => {
  const i = picks.findIndex((p) => p.getAttribute('aria-pressed') === 'true')
  state.stage = { lib: 'lucide', name: picks[(i + 1) % picks.length].dataset.name }
  renderStage(true)
  bar.style.animation = 'none'
  void bar.offsetWidth
  bar.style.animation = ''
})
const stage = $('#stage')
stage.addEventListener('pointerenter', () => ((hold.hover = true), tourHold()))
stage.addEventListener('pointerleave', () => ((hold.hover = false), tourHold()))
// only keyboard focus holds the tour: a mouse click leaves focus on the button long after the pointer has gone
stage.addEventListener('focusin', (e) => ((hold.focus = e.target.matches(':focus-visible')), tourHold()))
stage.addEventListener('focusout', () => ((hold.focus = false), tourHold()))
new IntersectionObserver(([e]) => ((hold.away = !e.isIntersecting), tourHold()), { threshold: 0.5 }).observe(stage)
if (MOTION) {
  picksBox.dataset.tour = 'on'
  setTimeout(() => hold.hover || (playIcon($('svg', stIcon), 'click') && lit(stIcon, def(state.stage.lib, state.stage.name))), 700)
}

// —— details dock ——
const dock = $('#dock')
let dockOff
function renderCode() {
  if (state.sel) $('#d-code').textContent = code(state.fw, state.sel)
}
function openDock(tile) {
  const { lib, name } = tile.dataset
  state.sel = { lib, name }
  for (const t of $$('.tile[aria-current]')) t.removeAttribute('aria-current')
  tile.setAttribute('aria-current', 'true')
  const d = def(lib, name)
  dockOff?.()
  $('#d-icon').innerHTML = renderIcon(d, { size: 64, strokeWidth: STROKE, uid: 'dock' })
  const svg = $('svg', $('#d-icon'))
  dockOff = attachIcon(svg, d)
  $('#d-name').textContent = name
  $('#d-sub').textContent = `${exportName(lib, name)} · ${LIB_TITLE[lib]}`
  setByline($('#d-by'), lib, name, false)
  $('#d-json').href = `${REPO}/blob/main/icons/${lib}/${name}.json`
  renderCode()
  dock.hidden = false
  document.body.classList.add('docked')
  if (playIcon(svg, 'click')) lit($('#d-icon'), d)
}
$('#d-icon').addEventListener('click', () => state.sel && lit($('#d-icon'), def(state.sel.lib, state.sel.name)))
function closeDock() {
  dock.hidden = true
  document.body.classList.remove('docked')
  for (const t of $$('.tile[aria-current]')) t.removeAttribute('aria-current')
  state.sel = null
}
$('#groups').addEventListener('click', (e) => {
  const tile = e.target.closest('.tile')
  if (!tile) return
  lit(tile, def(tile.dataset.lib, tile.dataset.name))
  openDock(tile)
})
$('#d-close').addEventListener('click', closeDock)
for (const t of $$('.tabs.sm .tab')) {
  t.addEventListener('click', () => {
    state.fw = t.dataset.fw
    for (const x of $$('.tabs.sm .tab')) x.setAttribute('aria-selected', String(x === t))
    renderCode()
  })
}
$('#d-copy').addEventListener('click', (e) => copy($('#d-code').textContent, e.currentTarget, R.copiedCode(e.currentTarget.closest('.dock').querySelector('.tabs.sm [aria-selected="true"]').textContent)))
$('#d-svg').addEventListener('click', (e) => copy(code('svg', state.sel), e.currentTarget, R.copiedSvg(state.sel.name)))
$('#d-try').addEventListener('click', () => {
  stopTour()
  state.stage = { ...state.sel }
  renderStage(true)
  $('#stage').scrollIntoView({ behavior: 'smooth', block: 'center' })
})

// —— search and groups ——
const q = $('#q')
const groups = $$('.group')
let only = ''
function filter() {
  const words = q.value.trim().toLowerCase().split(/\s+/).filter(Boolean)
  let total = 0
  for (const g of groups) {
    const inGroup = !only || g.dataset.group === only
    let shown = 0
    for (const t of $$('.tile', g)) {
      const hit = inGroup && words.every((w) => t.dataset.search.includes(w))
      t.hidden = !hit
      if (hit) shown++
    }
    g.hidden = shown === 0
    total += shown
  }
  $('#groups').classList.toggle('none', total === 0)
}
q.addEventListener('input', filter)
for (const c of $$('.fchip')) {
  c.addEventListener('click', () => {
    only = c.dataset.g
    for (const x of $$('.fchip')) x.setAttribute('aria-pressed', String(x === c))
    c.scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: MOTION ? 'smooth' : 'auto' })
    filter()
    const icons = $('#icons')
    if (scrollY > icons.offsetTop) icons.scrollIntoView()
  })
}
const isMac = /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent)
if (!isMac) $('#kbd').textContent = 'Ctrl K'
addEventListener('keydown', (e) => {
  const typing = e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement
  if (((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') || (e.key === '/' && !typing)) {
    e.preventDefault()
    q.focus()
    q.select()
    if (q.getBoundingClientRect().top < 0 || q.getBoundingClientRect().top > innerHeight) $('#icons').scrollIntoView()
  } else if (e.key === 'Escape') {
    if (!dock.hidden) closeDock()
    else if (document.activeElement === q && q.value) {
      q.value = ''
      filter()
    }
  }
})

// —— install box: the package rolls through React, Vue and the web component, like lucide-animated's icon names ——
const CMD = { pnpm: 'pnpm add', npm: 'npm i', yarn: 'yarn add', bun: 'bun add' }
const PKGS = ['vulpes-icons-react', 'vulpes-icons-vue', 'vulpes-icons']
const install = { pm: 'pnpm', pkg: 0, hover: false, focus: false }
function setPm(pm, animate) {
  install.pm = pm
  for (const t of $$('.install .tab')) t.setAttribute('aria-selected', String(t.dataset.pm === pm))
  roll($('#cmd-pm'), CMD[pm], animate, true)
  try {
    localStorage.setItem('pm', pm)
  } catch {}
}
for (const t of $$('.install .tab')) t.addEventListener('click', () => setPm(t.dataset.pm, MOTION))
try {
  const saved = localStorage.getItem('pm')
  if (saved in CMD) setPm(saved, false)
} catch {}
$('#copy-cmd').addEventListener('click', (e) => copy(`${CMD[install.pm]} ${PKGS[install.pkg]}`, e.currentTarget, R.copiedInstall))
// it holds still while you point at it or tab into it, so what you copy is what you read
const installBox = $('.install')
installBox.addEventListener('pointerenter', () => (install.hover = true))
installBox.addEventListener('pointerleave', () => (install.hover = false))
installBox.addEventListener('focusin', () => (install.focus = true))
installBox.addEventListener('focusout', () => (install.focus = false))
if (MOTION) {
  setInterval(() => {
    if (install.hover || install.focus || document.hidden) return
    install.pkg = (install.pkg + 1) % PKGS.length
    roll($('#cmd-pkg'), PKGS[install.pkg])
  }, 1340)
}

// —— theme ——
$('.theme').addEventListener('click', () => {
  const dark = document.documentElement.classList.toggle('dark')
  try {
    localStorage.setItem('theme', dark ? 'dark' : 'light')
  } catch {}
})

// —— GitHub stars ——
fetch(`https://api.github.com/repos/${REPO.split('github.com/')[1]}`)
  .then((r) => (r.ok ? r.json() : null))
  .then((j) => {
    if (j && typeof j.stargazers_count === 'number') {
      $('#stars').textContent = j.stargazers_count.toLocaleString('en-US')
      $('#stars').closest('a').setAttribute('aria-label', R.stars(j.stargazers_count))
    }
  })
  .catch(() => {})

// —— the groups' edges: whichever side has more chips behind it fades out ——
const chips = $('#chips')
const chipsWrap = $('#chips-wrap')
function chipEdges() {
  const more = chips.scrollWidth - chips.clientWidth
  chipsWrap.style.setProperty('--l', chips.scrollLeft > 2 ? '40px' : '0px')
  chipsWrap.style.setProperty('--r', more - chips.scrollLeft > 2 ? '40px' : '0px')
}
chips.addEventListener('scroll', chipEdges, { passive: true })
new ResizeObserver(chipEdges).observe(chips)

// —— the mark: its icon in the middle swaps to the next and acts out its click, one every few seconds ——
// It holds while off screen, while the tab is hidden, and under the pointer (so a hover plays the one you see).
const MARK_ICONS = ['bell', 'heart', 'settings', 'send', 'star', 'rocket', 'sun', 'trash-2', 'download', 'refresh-cw', 'mail', 'thumbs-up']
const MARK_EVERY = 3600
for (const core of $$('svg[data-mark]')) {
  const box = core.closest('.mark')
  const host = core.closest('a') ?? box
  const m = { i: 0, svg: core, off: attachIcon(core, lucide[MARK_ICONS[0]], { press: false }), seen: false, hover: false, n: 0 }
  host.addEventListener('pointerenter', () => (m.hover = true))
  host.addEventListener('pointerleave', () => (m.hover = false))
  new IntersectionObserver(([e]) => (m.seen = e.isIntersecting)).observe(box)
  if (!MOTION) continue
  setInterval(() => {
    if (!m.seen || m.hover || document.hidden) return
    m.i = (m.i + 1) % MARK_ICONS.length
    const d = lucide[MARK_ICONS[m.i]]
    const tmp = document.createElementNS('http://www.w3.org/2000/svg', 'g')
    tmp.innerHTML = renderIcon(d, { size: 15, strokeWidth: 2, uid: `mk${core.dataset.mark}${++m.n}` })
    const next = tmp.firstElementChild
    for (const a of ['x', 'y', 'data-mark']) next.setAttribute(a, m.svg.getAttribute(a))
    m.off?.()
    m.svg.replaceWith(next)
    m.svg = next
    m.off = attachIcon(next, d, { press: false })
    next.style.transformBox = 'fill-box'
    next.style.transformOrigin = 'center'
    next.animate([{ opacity: 0, scale: '0.55', filter: 'blur(1.5px)' }, { opacity: 1, scale: '1', filter: 'blur(0px)' }], { duration: 420, easing: 'cubic-bezier(0.34, 1.4, 0.64, 1)' })
    setTimeout(() => playIcon(next, 'click'), 260)
  }, MARK_EVERY)
}

// —— the skill's terminal: once it comes into view the ask is typed, the report comes in line by line, and the
// bell it made rings in gold; after that the bell rings again every few seconds while it is on screen ——
const term = $('#term')
const tBell = $('.t-bell', term)
const tBellBox = $('.term-bell', term)
function ring() {
  if (playIcon(tBell, 'click')) lit(tBellBox, tabler.bell)
}
if (MOTION) {
  document.documentElement.classList.add('js-term')
  const type = $('.t-type', term)
  const text = type.dataset.text
  type.textContent = ''
  let started = false
  let visible = false
  new IntersectionObserver(([e]) => {
    visible = e.isIntersecting
    if (!visible || started) return
    started = true
    term.classList.add('typing')
    const chars = [...text]
    let k = 0
    const tick = setInterval(() => {
      type.textContent = chars.slice(0, ++k).join('')
      if (k < chars.length) return
      clearInterval(tick)
      setTimeout(() => {
        term.classList.remove('typing')
        term.classList.add('done')
        setTimeout(ring, 4 * 420 + 300)
        setInterval(() => visible && !document.hidden && ring(), 5200)
      }, 380)
    }, LANG === 'zh' ? 70 : 34)
  }, { threshold: 0.45 }).observe(term)
}
tBellBox.addEventListener('click', ring)

// —— language: remember the choice, so the English page stops sending a Chinese browser to /zh/ ——
// The 文A icon acts out the switch (the two scripts trade corners); the page follows once both have landed, so the
// reader sees the swap instead of a cut. 文 reaches the A's corner at frame 22 of the click, the A 3 frames later.
const SWAP_MS = 25 * FRAME_MS
for (const a of $$('a[data-lang]')) {
  const prefetch = () => {
    if (a.hasAttribute('data-fetched')) return
    a.setAttribute('data-fetched', '')
    document.head.append(Object.assign(document.createElement('link'), { rel: 'prefetch', href: a.getAttribute('href') }))
  }
  a.addEventListener('pointerenter', prefetch)
  a.addEventListener('focus', prefetch)
  a.addEventListener('click', (e) => {
    try {
      localStorage.setItem('lang', a.dataset.lang.startsWith('zh') ? 'zh' : 'en')
    } catch {}
    const href = a.getAttribute('href').split('#')[0] + location.hash
    // a new tab or window (or no motion) needs no wait
    if (!MOTION || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return void (a.href = href)
    e.preventDefault()
    if (a.hasAttribute('data-going')) return
    a.setAttribute('data-going', '')
    setTimeout(() => location.assign(href), SWAP_MS)
  })
}
// coming back with the Back button restores this page from memory: let the link work again
addEventListener('pageshow', () => $$('a[data-lang]').forEach((a) => a.removeAttribute('data-going')))
