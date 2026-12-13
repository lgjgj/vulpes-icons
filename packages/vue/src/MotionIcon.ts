import { defineComponent, h, onBeforeUnmount, onMounted, ref, watch, type FunctionalComponent, type PropType } from 'vue'
import { attachIcon, iconBody, nextUid, svgAttrs, type IconDef, type Trigger } from 'vulpes-icons'

const iconProps = {
  /** width and height; default 24 */
  size: [Number, String] as PropType<number | string>,
  /** stroke colour; default currentColor */
  color: String,
  /** stroke width in the 24-unit grid; default: the prototype library's */
  strokeWidth: [Number, String] as PropType<number | string>,
  /** keep the stroke the same number of pixels at any size */
  absoluteStrokeWidth: Boolean,
  /** auto: the nearest button / link / menu item / tab; self: the icon itself; none: only playIcon() */
  trigger: { type: String as PropType<Trigger>, default: 'auto' },
  /** shrink a little while pressed */
  press: { type: Boolean, default: true },
  /** use the icon's optical size so icons in a row look equally big (default: exactly the prototype) */
  optical: Boolean
}

/** Any icon definition (your own included) as a Vue component. */
export const MotionIcon = defineComponent({
  name: 'MotionIcon',
  props: { icon: { type: Object as PropType<IconDef>, required: true }, ...iconProps },
  setup(props) {
    const el = ref<SVGSVGElement | null>(null)
    const uid = nextUid()
    let off: (() => void) | null = null
    const attach = (): void => {
      off?.()
      off = el.value ? attachIcon(el.value, props.icon, { trigger: props.trigger, press: props.press }) : null
    }
    onMounted(attach)
    watch(() => [props.icon, props.trigger, props.press], attach, { flush: 'post' })
    onBeforeUnmount(() => off?.())
    return () =>
      h('svg', {
        ...svgAttrs(props.icon, { size: props.size, color: props.color, strokeWidth: props.strokeWidth, absoluteStrokeWidth: props.absoluteStrokeWidth, optical: props.optical }),
        ref: el,
        innerHTML: iconBody(props.icon, uid, props.optical)
      })
  }
})

export interface IconProps {
  size?: number | string
  color?: string
  strokeWidth?: number | string
  absoluteStrokeWidth?: boolean
  trigger?: Trigger
  press?: boolean
  optical?: boolean
}
export type IconComponent = FunctionalComponent<IconProps>
const PROP_NAMES = ['size', 'color', 'strokeWidth', 'absoluteStrokeWidth', 'trigger', 'press', 'optical']

/** One icon as a component (used by the generated per-library modules). */
export function createIcon(def: IconDef, name: string, o: { strokeProp?: boolean } = {}): IconComponent {
  const C: FunctionalComponent<IconProps & { stroke?: number | string }> = (props, { attrs }) => {
    const { stroke, ...rest } = props
    // Tabler's components take the stroke width as `stroke`
    return h(MotionIcon, { ...attrs, ...rest, strokeWidth: rest.strokeWidth ?? (o.strokeProp ? stroke : undefined), icon: def })
  }
  C.props = o.strokeProp ? [...PROP_NAMES, 'stroke'] : PROP_NAMES
  C.displayName = name
  return C as IconComponent
}
