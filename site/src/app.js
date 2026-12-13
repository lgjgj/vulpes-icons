// vulpes-icons site: the cards and every small icon on the page are server-rendered by scripts/site.mjs;
// this script brings them to life (attachIcon), and runs search, copy, the install box and the theme.
import { attachIcon, playIcon, renderIcon } from '../../packages/core/dist/index.js'
import { icons as lucide } from '../../packages/core/dist/icons/lucide.js'
import { icons as tabler } from '../../packages/core/dist/icons/tabler.js'

const LIBS = { lucide, tabler }
const $ = (s, el = document) => el.querySelector(s)
const $$ = (s, el = document) => [...el.querySelectorAll(s)]
const def = (key) => {
  const [lib, name] = key.split(':')
  return LIBS[lib]?.[name]
}

// —— every icon on the page plays: cards, buttons, the logo ——
for (const svg of $$('svg[data-vi]')) {
  const d = def(svg.dataset.vi)
  if (d) attachIcon(svg, d)
}

// —— toast ——
const toast = $('#toast')
let toastTimer
function say(text) {
  toast.textContent = text
  toast.classList.add('show')
  clearTimeout(toastTimer)
  toastTimer = setTimeout(() => toast.classList.remove('show'), 1600)
}
async function copy(text) {
  try {
    await navigator.clipboard.writeText(text)
  } catch {
    const t = Object.assign(document.createElement('textarea'), { value: text })
    document.body.append(t)
    t.select()
    document.execCommand('copy')
    t.remove()
  }
}
// a copy button shows its check icon for a moment, and the check plays its story
function done(btn) {
  btn.classList.add('done')
  const ok = $('svg[data-role="ok"]', btn)
  if (ok) requestAnimationFrame(() => playIcon(ok, 'click'))
  clearTimeout(btn._t)
  btn._t = setTimeout(() => btn.classList.remove('done'), 1400)
}

// —— cards: one toolbar, moved into the card under the pointer or keyboard focus ——
const REPO = document.body.dataset.repo
const tools = $('#tools')
tools.hidden = true
function moveTools(card) {
  if (!card || tools.parentElement === card) return
  card.append(tools)
  tools.hidden = false
  const { lib, name } = card.dataset
  $('[data-do="source"]', tools).href = `${REPO}/blob/main/icons/${lib}/${name}.json`
  for (const b of $$('.tool', tools)) {
    b.classList.remove('done')
    b.setAttribute('aria-label', `${b.title}: ${name}`)
  }
}
$('#grid').addEventListener('pointerover', (e) => moveTools(e.target.closest('.card')))
$('#grid').addEventListener('focusin', (e) => moveTools(e.target.closest('.card')))
// copy the import, copy the SVG (the source link just opens)
$('#grid').addEventListener('click', async (e) => {
  const btn = e.target.closest('.tool')
  if (!btn) return
  const card = btn.closest('.card')
  const { lib, name, export: exp } = card.dataset
  const fw = lib === 'lucide' ? '' : '/' + lib
  if (btn.dataset.do === 'import') {
    await copy(`import { ${exp} } from 'vulpes-icons-react${fw}'`)
    say(`Copied import { ${exp} }`)
  } else if (btn.dataset.do === 'svg') {
    await copy(renderIcon(def(lib + ':' + name), { size: 24 }))
    say(`Copied ${name}.svg`)
  } else return
  done(btn)
  playIcon($('svg[data-vi]', card), 'click')
})

// —— search (⌘F / Ctrl+F / "/") ——
const top = $('.top')
const q = $('#q')
const cards = $$('.card')
const grid = $('#grid')
const count = $('#count')
const total = cards.length
function filter(text) {
  const words = text.trim().toLowerCase().split(/\s+/).filter(Boolean)
  let shown = 0
  for (const c of cards) {
    const hit = words.every((w) => c.dataset.search.includes(w))
    c.hidden = !hit
    if (hit) shown++
  }
  grid.classList.toggle('none', shown === 0)
  count.textContent = words.length ? `${shown} of ${total} icons` : `${total} icons`
}
function openSearch() {
  top.classList.add('searching')
  q.focus()
  q.select()
}
function closeSearch() {
  top.classList.remove('searching')
  q.value = ''
  filter('')
}
q.addEventListener('input', () => filter(q.value))
$('#q-open').addEventListener('click', openSearch)
$('#q-close').addEventListener('click', closeSearch)
const isMac = /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent)
if (!isMac) $('#mod').textContent = 'Ctrl'
addEventListener('keydown', (e) => {
  const typing = e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'f') {
    e.preventDefault()
    openSearch()
  } else if (e.key === '/' && !typing) {
    e.preventDefault()
    openSearch()
  } else if (e.key === 'Escape' && top.classList.contains('searching')) {
    closeSearch()
  }
})

// —— install box: package manager tabs, a cycling icon name with its live icon ——
const CMD = { pnpm: 'pnpm add', npm: 'npm i', yarn: 'yarn add', bun: 'bun add' }
const cmd = $('#cmd')
let pm = localStorage.getItem('pm') in CMD ? localStorage.getItem('pm') : 'pnpm'
function setPm(next) {
  pm = next
  for (const t of $$('.tab')) t.setAttribute('aria-selected', String(t.dataset.pm === pm))
  cmd.textContent = `${CMD[pm]} vulpes-icons-react`
  try {
    localStorage.setItem('pm', pm)
  } catch {}
}
for (const t of $$('.tab')) t.addEventListener('click', () => setPm(t.dataset.pm))
setPm(pm)
$('#copy-cmd').addEventListener('click', async (e) => {
  await copy(cmd.textContent)
  say('Copied install command')
  done(e.currentTarget)
})

const DEMO = ['bell', 'trash-2', 'send', 'settings', 'heart', 'rocket', 'download', 'lock', 'mail', 'sparkles']
const demoName = $('#demo-name')
const demoIcon = $('#demo-icon')
const pascal = (n) => n.replace(/(^|-)(\w)/g, (_, __, c) => c.toUpperCase())
const reduced = matchMedia('(prefers-reduced-motion: reduce)')
let demo = 0
function showDemo(i) {
  const name = DEMO[i % DEMO.length]
  demoIcon.innerHTML = renderIcon(lucide[name], { size: 20, uid: 'demo' })
  const svg = $('svg', demoIcon)
  attachIcon(svg, lucide[name], { trigger: 'none' })
  return { name, svg }
}
async function type(text) {
  if (reduced.matches) return void (demoName.textContent = text)
  for (let n = demoName.textContent.length; n > 0; n--) {
    demoName.textContent = demoName.textContent.slice(0, -1)
    await new Promise((r) => setTimeout(r, 28))
  }
  for (let n = 1; n <= text.length; n++) {
    demoName.textContent = text.slice(0, n)
    await new Promise((r) => setTimeout(r, 45))
  }
}
showDemo(0)
setInterval(async () => {
  if (document.hidden) return
  const { name, svg } = showDemo(++demo)
  await type(pascal(name))
  playIcon(svg, 'click')
}, 3200)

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
