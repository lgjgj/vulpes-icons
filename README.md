<div align="center">

# vulpes-icons

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./docs/images/hero-dark.svg">
  <img src="./docs/images/hero-light.svg" alt="Nine of the icons playing their click stories: wand, search, bell, settings, layers, heart, download, sun, rocket" width="732">
</picture>

**Line icons that act out what they do.**

[Website](https://patton174.github.io/vulpes-icons/) · [All icons](./ICONS.md) · [Make your own](https://github.com/patton174/vulpes-icons-skill) · [Contribute](./CONTRIBUTING.md) · [中文](./README.zh-CN.md)

[![npm](https://img.shields.io/npm/v/vulpes-icons-react?label=vulpes-icons-react)](https://www.npmjs.com/package/vulpes-icons-react)
[![npm](https://img.shields.io/npm/v/vulpes-icons-vue?label=vulpes-icons-vue)](https://www.npmjs.com/package/vulpes-icons-vue)
[![npm](https://img.shields.io/npm/v/vulpes-icons?label=vulpes-icons)](https://www.npmjs.com/package/vulpes-icons)
[![licence](https://img.shields.io/badge/licence-MIT-blue)](./LICENSE)

</div>

At rest each icon is **exactly** the icon you already know from Lucide, Tabler, Heroicons, Iconoir or Feather. On hover
(or keyboard focus) it plays a short preview; on click it acts out a small story about what the button does: the trash
lid swings open and something drops in, the send arrow shoots off the top and comes back from below, the gear twists
and whips round.

- **Drop-in.** The same names, props and `<svg>` attributes as `lucide-react`, `@tabler/icons-react`,
  `@heroicons/react`, `iconoir-react` and `react-feather`. Switching is usually an import path.
- **React, Vue and everything else.** Components for React and Vue, a `<vulpes-icon>` web component and plain
  functions for the rest.
- **No dependencies.** The Web Animations API does the playing. The runtime is about 5 KB gzipped, each icon 0.5–2 KB,
  and unused icons tree-shake away.
- **Measured, not eyeballed.** Every icon passes the same checks: hover lasts at least 20 frames and moves at least 2.5
  grid units, click at least 40 frames and 5 units, with no hard stops or starts. A click in the middle of a hover
  blends on, because position and velocity carry over. The still picture equals the original drawing to within 0.05
  units.
- **Polite.** A playing motion is never restarted, the icon shrinks slightly while pressed, and nothing moves under
  `prefers-reduced-motion`.
- **Signed.** Every icon names the person who made it and the agent they used. [Add yours.](#make-your-own-and-send-it-in)

## Contents

- [Install](#install)
- [React](#react) · [Vue](#vue) · [Anything else](#anything-else)
- [Props](#props)
- [Using your own icons](#using-your-own-icons)
- [Make your own and send it in](#make-your-own-and-send-it-in)
- [Who made the icons](#who-made-the-icons)
- [Licence](#licence)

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

## Make your own and send it in

Missing an icon? The [motion-icon skill](https://github.com/patton174/vulpes-icons-skill) lets Claude Code, Codex,
Cursor, Gemini CLI and 70-odd other agents animate any icon from these five libraries, against the same checks as every
icon here:

```bash
npx vulpes-icons-skill
# then ask your agent: "animate lucide:anchor — it's the button that pins a note"
```

When you like it, ask the agent to contribute it. It opens a pull request with two files (the icon as plain JSON and
the original drawing), credited to your GitHub account and the agent. A review bot checks that the data is safe, that
the picture at rest is the library's real drawing, and the quality bar, then comments with a looping preview. A
maintainer watches the story and merges. The details are in [CONTRIBUTING.md](./CONTRIBUTING.md).

The skill is free to use but not to sell (MIT with the Commons Clause); the icons you make with it are yours,
commercial use included.

## Who made the icons

Every icon carries a credit: a GitHub login, and the agent used to make it.

```json
"credit": { "github": "patton174", "agent": "Claude Code" }
```

The website shows the maker's avatar and the agent's logo with each icon, and [ICONS.md](./ICONS.md) lists them in its
"by" column. The credit stays in this repository: the npm packages do not ship it.

## Licence

The code and animation data are MIT. The still drawings come from their libraries and keep those libraries' licences
(ISC for Lucide; MIT for Tabler, Heroicons, Iconoir and Feather). The notices are in
[THIRD-PARTY.md](./THIRD-PARTY.md) and ship in every package. The agent logos on the website are from
[LobeHub Icons](https://github.com/lobehub/lobe-icons) (MIT); the marks belong to their makers.
