/** Easing of one keyframe segment (from this key to the next): io = ease-in-out (default), out, in, lin = linear. */
export type Ease = 'io' | 'out' | 'in' | 'lin'
export type Value = number | string | [number, number]
/** [frame (60 fps), value, easing?] */
export type Key = [number, Value] | [number, Value, Ease]
/**
 * What a track animates on its part:
 * - rotate: degrees · scale: percent (100 = rest) or [sx, sy] factors · x / y: grid units · move: [x, y]
 * - opacity: 0–1 · d: path data (same command structure as the rest shape) · draw: how much of the stroke is drawn, 0–100 (part needs `len`)
 * - width: rect width in grid units
 */
export type Prop = 'rotate' | 'scale' | 'x' | 'y' | 'move' | 'opacity' | 'd' | 'draw' | 'width'
export interface Track {
  /** part id (`data-p` in the SVG) */
  p: string
  prop: Prop
  k: Key[]
  /** start after this many frames */
  delay?: number
}
/** Prototype libraries the reference drawings come from. */
export type Library = 'lucide' | 'tabler' | 'heroicons' | 'iconoir' | 'feather'
export interface IconSource {
  library: Library
  /** the icon's name in that library */
  name: string
  /** set when the still drawing deliberately differs from the original (what changed) */
  modified?: string
}
/** Who made the motion: a GitHub login, and the agent they made it with (if any). Shown on the website and in ICONS.md. */
export interface IconCredit {
  github: string
  agent?: string
}
export interface IconDef {
  /** kebab-case name, same as the prototype's name in its library */
  name: string
  source?: IconSource
  /** inner SVG markup in a 24×24 grid (no <svg> wrapper): the prototype split into parts with `data-p` */
  svg: string
  /** hover / focus: a short preview (≥ 20 frames) */
  hover: Track[]
  /** click: the full story (≥ 40 frames) */
  click: Track[]
  /** parts that look identical when rotated by this many degrees (plus: 90, gear: 60) */
  sym?: Record<string, number>
  /** the click ends with parts swapped into each other's places (the picture still equals the rest drawing) */
  handoff?: boolean
  /** frames where a part deliberately hits something and stops dead (exempt from the hard-stop check) */
  impact?: number[]
  /** frames where a part turning around the vertical axis faces front / back (exempt from the hard-stop check) */
  spin?: number[]
  /** default stroke width of the prototype library (lucide / tabler / feather 2, heroicons / iconoir 1.5) */
  strokeWidth?: number
  /**
   * Optical size: scale s about the centre, then shift (dx, dy), so a row of icons looks equally big
   * (a small glyph like a check grows, a full frame shrinks). Used when rendering with { optical: true },
   * and the checks measure motion at this size.
   */
  optical?: { s: number; dx: number; dy: number }
  /** who made it (library data; the packages leave it out) */
  credit?: IconCredit
}
export type Motion = 'hover' | 'click'
