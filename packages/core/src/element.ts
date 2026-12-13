// <vulpes-icon name="arrow-up"> — a custom element for plain HTML, Svelte, Angular, or anything else.
import { attachIcon, type Trigger } from './engine.js'
import { iconBody, nextUid, svgAttrs } from './render.js'
import type { IconDef } from './types.js'

const REGISTRY = new Map<string, IconDef>()
/** Makes icons available to <vulpes-icon name="…">, keyed by their kebab-case name. */
export function registerIcons(icons: Record<string, IconDef> | IconDef[]): void {
  for (const d of Array.isArray(icons) ? icons : Object.values(icons)) REGISTRY.set(d.name, d)
}

/**
 * Defines the custom element (default tag: vulpes-icon). Attributes: name, size, color, stroke-width,
 * absolute-stroke-width, optical, trigger (auto | self | none), no-press.
 */
export function defineIconElement(tag = 'vulpes-icon'): void {
  if (typeof customElements === 'undefined' || customElements.get(tag)) return
  class VulpesIcon extends HTMLElement {
    static observedAttributes = ['name', 'size', 'color', 'stroke-width', 'absolute-stroke-width', 'trigger', 'no-press', 'optical']
    private off: (() => void) | null = null
    private uid = nextUid()
    connectedCallback(): void {
      this.render()
    }
    disconnectedCallback(): void {
      this.off?.()
      this.off = null
    }
    attributeChangedCallback(): void {
      if (this.isConnected) this.render()
    }
    private render(): void {
      this.off?.()
      this.off = null
      const def = REGISTRY.get(this.getAttribute('name') ?? '')
      if (!def) {
        this.innerHTML = ''
        return
      }
      if (!this.style.display) this.style.display = 'inline-flex'
      const attrs = svgAttrs(def, {
        size: this.getAttribute('size') ?? undefined,
        color: this.getAttribute('color') ?? undefined,
        strokeWidth: this.getAttribute('stroke-width') ?? undefined,
        absoluteStrokeWidth: this.hasAttribute('absolute-stroke-width'),
        optical: this.hasAttribute('optical')
      })
      const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
      for (const [k, v] of Object.entries(attrs)) if (k !== 'xmlns') svg.setAttribute(k, v)
      svg.innerHTML = iconBody(def, this.uid, this.hasAttribute('optical'))
      this.replaceChildren(svg)
      const trigger = (this.getAttribute('trigger') as Trigger | null) ?? 'auto'
      this.off = attachIcon(svg, def, { trigger, press: !this.hasAttribute('no-press') })
    }
  }
  customElements.define(tag, VulpesIcon)
}
