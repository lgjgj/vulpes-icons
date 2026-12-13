import { createElement, forwardRef, useCallback, useEffect, useId, useMemo, useRef, type ForwardRefExoticComponent, type Ref, type RefAttributes, type SVGProps } from 'react'
import { attachIcon, iconBody, svgAttrs, type IconDef, type Trigger } from 'vulpes-icons'

export interface IconProps extends Omit<SVGProps<SVGSVGElement>, 'ref' | 'children'> {
  /** width and height; default 24 */
  size?: number | string
  /** stroke colour; default currentColor */
  color?: string
  /** stroke width in the 24-unit grid; default: the prototype library's */
  strokeWidth?: number | string
  /** keep the stroke the same number of pixels at any size */
  absoluteStrokeWidth?: boolean
  /** what plays the motions: the nearest button / link / menu item / tab (auto), the icon itself (self), or only playIcon() (none) */
  trigger?: Trigger
  /** shrink a little while pressed; default true */
  press?: boolean
  /** use the icon's optical size so icons in a row look equally big; default false (exactly the prototype) */
  optical?: boolean
}
export interface MotionIconProps extends IconProps {
  icon: IconDef
}
export type IconComponent = ForwardRefExoticComponent<IconProps & RefAttributes<SVGSVGElement>>

const REACT_NAMES: Record<string, string> = { class: 'className', 'stroke-width': 'strokeWidth', 'stroke-linecap': 'strokeLinecap', 'stroke-linejoin': 'strokeLinejoin' }
function setRef<T>(ref: Ref<T> | undefined, v: T | null): void {
  if (typeof ref === 'function') ref(v)
  else if (ref) (ref as { current: T | null }).current = v
}

/** Any icon definition (your own included) as a React component. The ref is the <svg> element. */
export const MotionIcon = forwardRef<SVGSVGElement, MotionIconProps>(function MotionIcon({ icon, size, color, strokeWidth, absoluteStrokeWidth, trigger = 'auto', press = true, optical = false, className, style, ...rest }, ref) {
  const uid = useId().replace(/[^\w-]/g, '')
  const local = useRef<SVGSVGElement | null>(null)
  const html = useMemo(() => ({ __html: iconBody(icon, uid, optical) }), [icon, uid, optical])
  useEffect(() => {
    const el = local.current
    if (!el) return
    return attachIcon(el, icon, { trigger, press })
  }, [icon, trigger, press, html])
  const setRefs = useCallback(
    (el: SVGSVGElement | null) => {
      local.current = el
      setRef(ref, el)
    },
    [ref]
  )
  const attrs: Record<string, unknown> = {}
  let css: Record<string, string> = {}
  for (const [k, v] of Object.entries(svgAttrs(icon, { size, color, strokeWidth, absoluteStrokeWidth, className, optical }))) {
    if (k === 'style') css = Object.fromEntries(v.split(';').filter(Boolean).map((d) => d.split(':') as [string, string]))
    else attrs[REACT_NAMES[k] ?? k] = v
  }
  if (Object.keys(css).length || style) attrs.style = { ...css, ...style }
  // labelled icons are not decorative
  if (Object.keys(rest).some((k) => k.startsWith('aria-') || k === 'role' || k === 'title')) delete attrs['aria-hidden']
  return createElement('svg', { ...attrs, ...rest, ref: setRefs, dangerouslySetInnerHTML: html })
})

/** One icon as a component (used by the generated per-library modules). */
export function createIcon(def: IconDef, displayName: string, o: { strokeProp?: boolean } = {}): IconComponent {
  const C = forwardRef<SVGSVGElement, IconProps>(function Icon(props, ref) {
    // Tabler's components take the stroke width as `stroke`
    // (take it out of the props entirely: a `stroke: undefined` left in would overwrite stroke="currentColor")
    if (o.strokeProp && props.stroke !== undefined && props.strokeWidth === undefined) {
      const { stroke, ...p } = props
      return createElement(MotionIcon, { ...p, strokeWidth: stroke as number | string, icon: def, ref })
    }
    return createElement(MotionIcon, { ...props, icon: def, ref })
  })
  C.displayName = displayName
  return C
}
