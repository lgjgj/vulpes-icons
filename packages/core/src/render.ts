import type { IconDef } from './types.js'

export interface RenderOptions {
  /** width and height (number = px); default 24 */
  size?: number | string
  /** stroke colour; default currentColor */
  color?: string
  /** stroke width in the 24-unit grid; default: the prototype library's (2 for Lucide) */
  strokeWidth?: number | string
  /** keep the stroke width the same number of pixels at any size (like lucide's absoluteStrokeWidth) */
  absoluteStrokeWidth?: boolean
  /** suffix for ids inside the icon (clip paths), so several copies on one page do not clash */
  uid?: string
  /** extra class names */
  className?: string
  /** apply the icon's optical size (def.optical) so icons in a row look equally big; default false = exactly the prototype */
  optical?: boolean
}

let counter = 0
/** a fresh id suffix */
export const nextUid = (): string => `vi${(++counter).toString(36)}`

/** The icon's inner markup with clip-path ids made unique (and wrapped in the optical-size group when asked). */
export function iconBody(def: IconDef, uid?: string, optical = false): string {
  const body = !uid || !def.svg.includes('<clipPath') ? def.svg : def.svg.replace(/ id="([^"]+)"/g, ` id="$1-${uid}"`).replace(/url\(#([^)]+)\)/g, `url(#$1-${uid})`)
  const o = optical ? def.optical : undefined
  if (!o || (o.s === 1 && !o.dx && !o.dy)) return body
  // the stroke is scaled with the drawing: divide it back so it keeps the chosen width
  return `<g data-optical transform="translate(${12 + o.dx} ${12 + o.dy}) scale(${o.s}) translate(-12 -12)" style="stroke-width:calc(var(--vi-stroke) / ${o.s})">${body}</g>`
}

/** Attributes of the outer <svg>, Lucide-compatible. */
export function svgAttrs(def: IconDef, o: RenderOptions = {}): Record<string, string> {
  const size = o.size ?? 24
  const px = typeof size === 'number' ? size : parseFloat(size) || 24
  const sw = Number(o.strokeWidth ?? def.strokeWidth ?? 2)
  return {
    xmlns: 'http://www.w3.org/2000/svg',
    width: String(size),
    height: String(size),
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: o.color ?? 'currentColor',
    'stroke-width': String(o.absoluteStrokeWidth ? +((sw * 24) / px).toFixed(4) : sw),
    ...(o.optical && def.optical ? { style: `--vi-stroke:${o.absoluteStrokeWidth ? +((sw * 24) / px).toFixed(4) : sw}` } : {}),
    'stroke-linecap': 'round',
    'stroke-linejoin': 'round',
    // the story may draw past the 24 × 24 box (a layer falling in, an arrow leaving): never clip it
    overflow: 'visible',
    class: ['vulpes-icon', `vulpes-icon-${def.name}`, o.className].filter(Boolean).join(' '),
    'data-motion-icon': def.name,
    'aria-hidden': 'true'
  }
}

const esc = (s: string): string => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')
/** The whole icon as an SVG string (still picture; call attachIcon() on the element to animate it). */
export function renderIcon(def: IconDef, o: RenderOptions = {}): string {
  const a = svgAttrs(def, o)
  return `<svg ${Object.entries(a).map(([k, v]) => `${k}="${esc(v)}"`).join(' ')}>${iconBody(def, o.uid, o.optical)}</svg>`
}
