// Plays icons in the browser with the Web Animations API. No dependencies, no CSS file.
//  - hover / keyboard focus on the trigger (by default the nearest button, link, menu item or tab around the icon) plays the hover preview;
//  - click plays the story; pressing shrinks the icon a little and releasing springs it back;
//  - a playing motion is never restarted from scratch (that would jump); a click during the hover takes over with its position and velocity;
//  - with prefers-reduced-motion the icon stays still.
// Only styles of the parts change (no node is replaced), so a press and its release always land on the same element.
import { FRAME_MS, carryKeys, makeCarry, planRelay, planTracks, spanOf, type Css, type Effect, type Pin } from './plan.js'
import type { IconDef, Motion } from './types.js'

export type Trigger = 'auto' | 'self' | 'none'
export interface AttachOptions {
  /** auto: the nearest button / link / menu item / tab (or the icon itself); self: only the icon; none: only playIcon() */
  trigger?: Trigger
  /** shrink on press (default true) */
  press?: boolean
}
interface Ctl {
  def: IconDef
  playing: Motion | null
  anims: Animation[]
  pinned: Array<[SVGElement, string]>
  timer: ReturnType<typeof setTimeout> | undefined
  hoverEffects: Effect[]
}
const CTL = new WeakMap<SVGSVGElement, Ctl>()
const reduced = (): boolean => typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches
const camel = (css: Css): string => css.replace(/-([a-z])/g, (_, c: string) => c.toUpperCase())
const partOf = (svg: SVGSVGElement, p: string): SVGElement | null => svg.querySelector<SVGElement>(`[data-p="${p}"]`)

function apply(svg: SVGSVGElement, effects: Effect[]): Animation[] {
  const out: Animation[] = []
  for (const e of effects) {
    const el = partOf(svg, e.p)
    if (!el) continue
    const kf = e.frames.map((f) => ({ [camel(e.css)]: f.value, offset: f.offset, easing: f.easing }))
    out.push(el.animate(kf, { duration: e.duration * FRAME_MS, delay: e.delay * FRAME_MS, fill: e.fill }))
  }
  return out
}
function stop(st: Ctl): void {
  clearTimeout(st.timer)
  st.anims.forEach((a) => a.cancel())
  st.anims = []
  st.pinned.forEach(([el, p]) => el.style.removeProperty(p))
  st.pinned = []
  st.playing = null
}
function run(st: Ctl, motion: Motion, anims: Animation[], frames: number): void {
  st.anims = anims
  st.playing = motion
  // done after the frame count (simpler than awaiting every animation's finished promise, which rejects on cancel)
  st.timer = setTimeout(() => stop(st), frames * FRAME_MS + 40)
}

/** Plays the hover preview or the click story on an attached icon. Returns false if nothing was started. */
export function playIcon(svg: SVGSVGElement, motion: Motion): boolean {
  const st = CTL.get(svg)
  if (!st || reduced()) return false
  const def = st.def
  if (motion === 'hover') {
    if (st.playing) return false
    st.hoverEffects = planTracks(def.hover)
    run(st, 'hover', apply(svg, st.hoverEffects), spanOf(def.hover))
    return true
  }
  if (st.playing === 'click') return false
  if (st.playing === 'hover') {
    // the hover is still playing: read every part's value now and one frame earlier, then hand over
    clearTimeout(st.timer)
    const anims = st.anims
    const read = (): Map<string, string> => new Map(carryKeys(st.hoverEffects).map(([p, css]) => [`${p}|${css}`, partOf(svg, p) ? getComputedStyle(partOf(svg, p)!).getPropertyValue(css) : '']))
    const now = read()
    const ts = anims.map((a) => Number(a.currentTime ?? 0))
    anims.forEach((a, i) => (a.currentTime = Math.max(0, ts[i] - FRAME_MS)))
    const before = read()
    anims.forEach((a, i) => (a.currentTime = ts[i]))
    const carry = makeCarry(carryKeys(st.hoverEffects), (p, c) => now.get(`${p}|${c}`) ?? '', (p, c) => before.get(`${p}|${c}`) ?? '')
    anims.forEach((a) => a.cancel())
    st.anims = []
    const plan = planRelay(def.hover, def.click, carry, def.sym)
    pin(svg, st, plan.pins)
    run(st, 'click', apply(svg, plan.effects), plan.frames)
    return true
  }
  run(st, 'click', apply(svg, planTracks(def.click)), spanOf(def.click))
  return true
}
function pin(svg: SVGSVGElement, st: Ctl, pins: Pin[]): void {
  for (const { p, css, value } of pins) {
    const el = partOf(svg, p)
    if (!el) continue
    el.style.setProperty(css, value)
    st.pinned.push([el, css])
  }
}
/** Stops whatever is playing and returns the icon to its still picture. */
export function stopIcon(svg: SVGSVGElement): void {
  const st = CTL.get(svg)
  if (st) stop(st)
}

const ROW = 'button, a, [role="button"], [role="menuitem"], [role="tab"], [role="option"], [role="link"], label, summary'
/**
 * Makes an icon element interactive. Call after the SVG (renderIcon / iconBody) is in the document.
 * Returns a cleanup function.
 */
export function attachIcon(svg: SVGSVGElement, def: IconDef, o: AttachOptions = {}): () => void {
  const prev = CTL.get(svg)
  if (prev) stop(prev)
  const st: Ctl = { def, playing: null, anims: [], pinned: [], timer: undefined, hoverEffects: [] }
  CTL.set(svg, st)
  const trigger = o.trigger ?? 'auto'
  if (trigger === 'none') {
    return () => {
      stop(st)
      if (CTL.get(svg) === st) CTL.delete(svg)
    }
  }
  const host: Element = trigger === 'auto' ? (svg.closest(ROW) ?? svg) : svg
  const press = o.press !== false
  const setPress = (on: boolean): void => {
    if (!press) return
    if (on && reduced()) return
    svg.style.transition = on ? 'scale .09s cubic-bezier(.2,.7,.3,1)' : 'scale .26s cubic-bezier(.34,1.35,.64,1)'
    svg.style.scale = on ? '0.84' : ''
  }
  const enter = (): void => void playIcon(svg, 'hover')
  const focusIn = (): void => {
    if (host.matches(':focus-visible')) playIcon(svg, 'hover')
  }
  const down = (): void => setPress(true)
  const up = (): void => setPress(false)
  const click = (): void => void playIcon(svg, 'click')
  const ev: Array<[string, EventListener]> = [
    ['pointerenter', enter],
    ['pointerleave', up],
    ['focusin', focusIn],
    ['focusout', up],
    ['pointerdown', down],
    ['pointerup', up],
    ['pointercancel', up],
    ['click', click]
  ]
  for (const [n, f] of ev) host.addEventListener(n, f)
  return () => {
    stop(st)
    for (const [n, f] of ev) host.removeEventListener(n, f)
    setPress(false)
    svg.style.transition = ''
    if (CTL.get(svg) === st) CTL.delete(svg)
  }
}
