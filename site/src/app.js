// vulpes-icons site: the tiles and every small icon are server-rendered by scripts/site.mjs; this script brings them
// to life (attachIcon) and runs the playground, the global stroke / colour, search and groups, and the details dock.
import { attachIcon, playIcon, renderIcon } from '../../packages/core/dist/index.js'
import { icons as lucide } from '../../packages/core/dist/icons/lucide.js'
import { icons as tabler } from '../../packages/core/dist/icons/tabler.js'

const LIBS = { lucide, tabler }
const LIB_TITLE = { lucide: 'Lucide (ISC)', tabler: 'Tabler Icons (MIT)' }
const $ = (s, el = document) => el.querySelector(s)
const $$ = (s, el = document) => [...el.querySelectorAll(s)]
const def = (lib, name) => LIBS[lib]?.[name]
const pascal = (n) => n.replace(/(^|-)(\w)/g, (_, __, c) => c.toUpperCase())
const exportName = (lib, name) => (lib === 'tabler' ? 'Icon' : '') + pascal(name)
const REPO = document.body.dataset.repo

// —— every server-rendered icon plays: tiles, buttons, the logo ——
for (const svg of $$('svg[data-vi]')) {
  const [lib, name] = svg.dataset.vi.split(':')
  const d = def(lib, name)
  if (d) attachIcon(svg, d)
}

/** what the visitor has chosen: playground size, stroke and colour for every icon, the code tab */
/** what the visitor has chosen: the stroke for every icon (the playground shows icons at 128 px), the code tab */
const STAGE_SIZE = 128
const state = { sw: 1, stage: { lib: 'lucide', name: $('.pick').dataset.name }, sel: null, fw: 'react' }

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
  const { sw } = state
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
  return renderIcon(def(lib, name), { size: 24, strokeWidth: state.sw })
}

// —— playground ——
const stIcon = $('#st-icon')
let stOff
function renderStage(play) {
  const { lib, name } = state.stage
  const d = def(lib, name)
  stOff?.()
  stIcon.innerHTML = renderIcon(d, { size: STAGE_SIZE, strokeWidth: state.sw, uid: 'stage' })
  const svg = $('svg', stIcon)
  stOff = attachIcon(svg, d)
  $('#st-name').textContent = lib === 'lucide' ? name : `${name} · ${lib}`
  $('#st-code').textContent = `<${exportName(lib, name)}${props(lib, STAGE_SIZE, 'react')} />`
  for (const p of $$('.pick')) p.setAttribute('aria-pressed', String(lib === 'lucide' && p.dataset.name === name))
  if (play) playIcon(svg, 'click')
}
for (const p of $$('.pick')) {
  p.addEventListener('click', () => {
    stopTour()
    state.stage = { lib: 'lucide', name: p.dataset.name }
    renderStage(true)
  })
}
$('#c-sw').addEventListener('input', (e) => {
  state.sw = +e.target.value
  $('#o-sw').textContent = state.sw
  // the stroke is the same on every icon on the page
  for (const svg of $$('.tile svg, .dock-preview svg')) svg.setAttribute('stroke-width', String(state.sw))
  renderStage(false)
  renderCode()
})
$('#st-copy').addEventListener('click', (e) => copy($('#st-code').textContent, e.currentTarget, 'Copied the component'))
renderStage(false)

// —— the playground tours its picks on its own: one story every few seconds ——
// It waits while the pointer or focus is on the playground, the playground is off screen or the tab
// is hidden, and stops for good once the visitor picks an icon. Reduced motion: no tour at all.
const TOUR_MS = 3200
const tour = { on: !matchMedia('(prefers-reduced-motion: reduce)').matches, hover: false, focus: false, seen: true, timer: 0 }
const picks = $$('.pick')
function tourNext() {
  const i = picks.findIndex((p) => state.stage.lib === 'lucide' && p.dataset.name === state.stage.name)
  state.stage = { lib: 'lucide', name: picks[(i + 1) % picks.length].dataset.name }
  renderStage(true)
}
function tourSchedule() {
  clearTimeout(tour.timer)
  const waiting = tour.hover || tour.focus || !tour.seen || document.hidden
  if (tour.on && !waiting) tour.timer = setTimeout(() => (tourNext(), tourSchedule()), TOUR_MS)
}
function stopTour() {
  tour.on = false
  clearTimeout(tour.timer)
}
const stage = $('#stage')
stage.addEventListener('pointerenter', () => ((tour.hover = true), tourSchedule()))
stage.addEventListener('pointerleave', () => ((tour.hover = false), tourSchedule()))
// only keyboard focus holds the tour: a mouse click leaves focus on the button long after the pointer has gone
stage.addEventListener('focusin', (e) => ((tour.focus = e.target.matches(':focus-visible')), tourSchedule()))
stage.addEventListener('focusout', () => ((tour.focus = false), tourSchedule()))
document.addEventListener('visibilitychange', tourSchedule)
new IntersectionObserver(([e]) => ((tour.seen = e.isIntersecting), tourSchedule()), { threshold: 0.5 }).observe(stage)
setTimeout(() => {
  if (tour.on && !tour.hover) playIcon($('svg', stIcon), 'click')
  tourSchedule()
}, 700)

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
  $('#d-icon').innerHTML = renderIcon(d, { size: 64, strokeWidth: state.sw, uid: 'dock' })
  const svg = $('svg', $('#d-icon'))
  dockOff = attachIcon(svg, d)
  $('#d-name').textContent = name
  $('#d-sub').textContent = `${exportName(lib, name)} · ${LIB_TITLE[lib]}`
  $('#d-json').href = `${REPO}/blob/main/icons/${lib}/${name}.json`
  renderCode()
  dock.hidden = false
  document.body.classList.add('docked')
  playIcon(svg, 'click')
}
function closeDock() {
  dock.hidden = true
  document.body.classList.remove('docked')
  for (const t of $$('.tile[aria-current]')) t.removeAttribute('aria-current')
  state.sel = null
}
$('#groups').addEventListener('click', (e) => {
  const tile = e.target.closest('.tile')
  if (tile) openDock(tile)
})
$('#d-close').addEventListener('click', closeDock)
for (const t of $$('.tabs.sm .tab')) {
  t.addEventListener('click', () => {
    state.fw = t.dataset.fw
    for (const x of $$('.tabs.sm .tab')) x.setAttribute('aria-selected', String(x === t))
    renderCode()
  })
}
$('#d-copy').addEventListener('click', (e) => copy($('#d-code').textContent, e.currentTarget, `Copied ${e.currentTarget.closest('.dock').querySelector('.tabs.sm [aria-selected="true"]').textContent} code`))
$('#d-svg').addEventListener('click', (e) => copy(code('svg', state.sel), e.currentTarget, `Copied ${state.sel.name}.svg`))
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

// —— install box ——
const CMD = { pnpm: 'pnpm add', npm: 'npm i', yarn: 'yarn add', bun: 'bun add' }
const cmd = $('#cmd')
function setPm(pm) {
  for (const t of $$('.install .tab')) t.setAttribute('aria-selected', String(t.dataset.pm === pm))
  cmd.textContent = `${CMD[pm]} vulpes-icons-react`
  try {
    localStorage.setItem('pm', pm)
  } catch {}
}
for (const t of $$('.install .tab')) t.addEventListener('click', () => setPm(t.dataset.pm))
try {
  const saved = localStorage.getItem('pm')
  if (saved in CMD) setPm(saved)
} catch {}
$('#copy-cmd').addEventListener('click', (e) => copy(cmd.textContent, e.currentTarget, 'Copied install command'))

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
      $('#stars').closest('a').setAttribute('aria-label', `Star on GitHub (${j.stargazers_count} stars)`)
    }
  })
  .catch(() => {})
