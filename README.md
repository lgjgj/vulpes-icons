# vulpes-icons

**[Browse and try every icon →](https://patton174.github.io/vulpes-icons/)**

Animated line icons. At rest each icon is **exactly** the icon you already know from Lucide, Tabler, Heroicons, Iconoir
or Feather. On hover (or keyboard focus) it plays a short preview, and on click it acts out a small story about what the
button does: the trash lid swings open and something drops in, the send arrow shoots off the top and comes back from
below, the gear twists and whips round.

- **Drop-in:** the same names, props and `<svg>` attributes as `lucide-react` / `@tabler/icons-react` /
  `@heroicons/react` / `iconoir-react` / `react-feather`. Switching usually means changing an import path.
- **React, Vue, and everything else:** components for React and Vue, plus a `<vulpes-icon>` web component and plain
  functions for any other framework.
- **No dependencies:** the Web Animations API does the playing. The runtime is about 5 KB gzipped, each icon about
  0.5–2 KB, and unused icons tree-shake away.
- **Measured, not eyeballed:** every icon passes the same checks (`npm run check`, part of `npm test`). Hover lasts at least 20 frames and moves at
  least 2.5 grid units; click lasts at least 40 frames and moves at least 5 units. There are no hard stops or starts.
  Clicking in the middle of a hover blends smoothly, because position and velocity carry over. The still picture
  equals the original drawing (to within 0.05 units).
- **Polite:** a playing motion is never restarted, the icon shrinks slightly while pressed, and nothing moves under
  `prefers-reduced-motion`.

See [ICONS.md](./ICONS.md) for the full list. To make your own, use the
[motion-icon skill](https://github.com/patton174/vulpes-icons-skill), which lets an AI agent animate any icon from these
libraries against the same checks. The skill is free to use but not to sell (MIT with the Commons Clause); the icons
you make with it are yours, commercial use included.

## Install

```bash
npm i vulpes-icons-react   # React ≥ 18
npm i vulpes-icons-vue     # Vue ≥ 3.3
npm i vulpes-icons         # data, runtime and <vulpes-icon>, for anything else
```

## React

```jsx
import { Trash2, Settings } from 'vulpes-icons-react'           // Lucide names (also Trash2Icon)
import { IconBell } from 'vulpes-icons-react/tabler'            // Tabler names; `stroke` = stroke width

<button onClick={remove}>
  <Trash2 size={18} /> Delete
</button>
<IconBell size={20} stroke={1.5} />
```

## Vue

```vue
<script setup>
import { Trash2 } from 'vulpes-icons-vue'
import { IconBell } from 'vulpes-icons-vue/tabler'
</script>

<template>
  <button @click="remove"><Trash2 :size="18" /> Delete</button>
  <IconBell :size="20" :stroke="1.5" />
</template>
```

## Anything else

The `<vulpes-icon>` custom element works in Svelte, Angular, Astro, plain HTML and anywhere else:

```js
import { defineIconElement, registerIcons } from 'vulpes-icons'
import { icons } from 'vulpes-icons/lucide'

registerIcons(icons)
defineIconElement()  // <vulpes-icon name="trash-2" size="18"></vulpes-icon>
```

Or a single script tag:

```html
<script src="https://cdn.jsdelivr.net/npm/vulpes-icons/dist/vulpes-icons.global.js"></script>
<script>
  VulpesIcons.registerIcons(VulpesIcons.lucide)
  VulpesIcons.defineIconElement()
</script>
<button><vulpes-icon name="settings"></vulpes-icon> Settings</button>
```

To render the markup yourself (for example on a server), use `renderIcon(icon, options)` to get the `<svg>` string,
then call `attachIcon(svg, icon)` in the browser.

## Props

| prop | default | |
|---|---|---|
| `size` | `24` | width and height |
| `color` | `currentColor` | stroke colour |
| `strokeWidth` | the original library's (2, or 1.5 for Heroicons and Iconoir) | `stroke` on Tabler components |
| `absoluteStrokeWidth` | `false` | keep the stroke the same number of pixels at any size |
| `trigger` | `'auto'` | `'auto'`: the nearest button, link, menu item, tab or label around the icon plays it. `'self'`: only the icon itself. `'none'`: only `playIcon` |
| `press` | `true` | shrink slightly while pressed |
| `optical` | `false` | apply the icon's optical-size correction, so icons in a row look equally big. Off by default, so the icon stays pixel-identical to the original |

Other props (such as `className`, `style`, `aria-*` and event handlers) go to the `<svg>`. An icon that has an
`aria-label`, `role` or `title` is no longer `aria-hidden`.

A story can draw outside the icon's box for a moment: a new layer falls in from above, an arrow leaves and comes back.
Most icons reach about 4 px past a 24 px box, and a few reach up to 16 px. The `<svg>` has `overflow="visible"`, so
make sure the icon's container does not clip it (`overflow: hidden`).

To play an icon from code, for example when a keyboard shortcut does what the button does:

```js
import { playIcon } from 'vulpes-icons-react'   // or 'vulpes-icons-vue' / 'vulpes-icons'
playIcon(svgElement, 'click')                    // or 'hover'
```

## Using your own icons

`MotionIcon` plays any icon definition, including one made with the skill:

```jsx
import { MotionIcon } from 'vulpes-icons-react'
import bell from './bell.json'

<MotionIcon icon={bell} size={20} />
```

The format is documented in the skill's
[reference/format.md](https://github.com/patton174/vulpes-icons-skill/blob/main/skills/motion-icon/reference/format.md).
`vulpes-icons/qa` exports the same checker that CI runs (`checkIcon`).

## Contributing an icon

1. Make it with the [motion-icon skill](https://github.com/patton174/vulpes-icons-skill), or by hand, and put the
   source in `sources/<library>/<name>.icon.mjs` and the original SVG in `prototypes/<library>/<name>.svg`.
2. Keep families consistent. A different direction or mirror image of an existing icon is not animated again: put
   `{ "name", "source", "derive": { "from": "arrow-up", "rotate": -90 } }` in `icons/<library>/<name>.json`
   (`mirror: "x"` or `"y"` for mirror images). Siblings such as user and users, lock-open and lock, or the same icon
   in two libraries reuse each other's tracks: see `sources/lucide/minus.icon.mjs`.
3. Run `npm run build && npm run check && npm test`, then look at it with `npm run gallery`. The gallery page can also
   check the browser's numbers against Node's.

## Licence

The code and animation data are MIT. The still drawings come from their libraries and keep those libraries' licences
(ISC for Lucide; MIT for Tabler, Heroicons, Iconoir and Feather). The notices are in
[THIRD-PARTY.md](./THIRD-PARTY.md) and ship in every package.
