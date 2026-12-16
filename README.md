<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./docs/images/logo-dark.svg">
  <img src="./docs/images/logo-light.svg" width="272" alt="The vulpes-icons logo: the name in the middle of three rings of small line icons that fade outwards and slowly turn; one at a time an inner icon swells, turns gold and acts out its click.">
</picture>

<p align="center">
<a href="https://www.npmjs.com/package/vulpes-icons-react"><img src="https://img.shields.io/npm/v/vulpes-icons-react?style=flat-square&amp;labelColor=25282f&amp;label=vulpes-icons-react&amp;logo=react&amp;logoColor=61dafb&amp;color=16759f" alt="vulpes-icons-react on npm"></a>
<a href="https://www.npmjs.com/package/vulpes-icons-vue"><img src="https://img.shields.io/npm/v/vulpes-icons-vue?style=flat-square&amp;labelColor=25282f&amp;label=vulpes-icons-vue&amp;logo=vuedotjs&amp;logoColor=47ce95&amp;color=168260" alt="vulpes-icons-vue on npm"></a>
<a href="https://www.npmjs.com/package/vulpes-icons"><img src="https://img.shields.io/npm/v/vulpes-icons?style=flat-square&amp;labelColor=25282f&amp;label=vulpes-icons&amp;logo=npm&amp;logoColor=ffffff&amp;color=ae454a" alt="vulpes-icons on npm"></a>
<a href="./LICENSE"><img src="https://img.shields.io/npm/l/vulpes-icons?style=flat-square&amp;labelColor=25282f&amp;label=License&amp;color=626775" alt="MIT License"></a>
<a href="https://github.com/patton174/vulpes-icons/stargazers"><img src="https://img.shields.io/github/stars/patton174/vulpes-icons?style=flat-square&amp;labelColor=25282f&amp;logo=github&amp;logoColor=white&amp;label=Stars&amp;color=e6b75d" alt="GitHub Stars"></a>
</p>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./docs/images/hero-en-dark.svg">
  <img src="./docs/images/hero-en-light.svg" width="100%" alt="Twenty-two vulpes-icons animations play in a wave from left to right.">
</picture>

<!-- nav:start -->
<p align="center"><a href="https://patton174.github.io/vulpes-icons/"><img src="./docs/images/nav-site-en.svg" width="13%" height="48" alt="Website"></a><a href="./ICONS.md"><img src="./docs/images/nav-all-en.svg" width="19%" height="48" alt="All icons (128)"></a><a href="https://github.com/patton174/vulpes-icons-skill"><img src="./docs/images/nav-make-en.svg" width="21%" height="48" alt="Make your own"></a><a href="./CONTRIBUTING.md"><img src="./docs/images/nav-join-en.svg" width="19%" height="48" alt="Contribute"></a><a href="./README.zh-CN.md"><img src="./docs/images/nav-lang-en.svg" width="13%" height="48" alt="中文"></a></p>
<!-- nav:end -->

</div>

<br>

At rest, every icon is **exactly** the one you already know from Lucide, Tabler, Heroicons, Iconoir or Feather. Hover
it (or focus it with the keyboard) and it plays a short preview; click it and it acts out a small story about what the
button does. The trash lid swings open and something drops in; the send arrow shoots off the top and comes back from
below; the gear twists back and whips round.

<table>
<tr>
<td width="50%" valign="top">
<picture><source media="(prefers-color-scheme: dark)" srcset="./docs/images/feature-plug-dark.svg"><img src="./docs/images/feature-plug-light.svg" width="44" height="44" alt=""></picture><br>
<b>Drop-in</b><br>
The same names and props as <code>lucide-react</code>, <code>@tabler/icons-react</code> and the other three libraries' React packages. Switching is usually an import path.
</td>
<td width="50%" valign="top">
<picture><source media="(prefers-color-scheme: dark)" srcset="./docs/images/feature-layers-dark.svg"><img src="./docs/images/feature-layers-light.svg" width="44" height="44" alt=""></picture><br>
<b>React, Vue and the rest</b><br>
Components for React and Vue, a <code>&lt;vulpes-icon&gt;</code> web component for Svelte, Angular, Astro or plain HTML, and plain functions for server rendering.
</td>
</tr>
<tr>
<td width="50%" valign="top">
<picture><source media="(prefers-color-scheme: dark)" srcset="./docs/images/feature-box-dark.svg"><img src="./docs/images/feature-box-light.svg" width="44" height="44" alt=""></picture><br>
<b>No dependencies</b><br>
The browser's Web Animations API does the playing. The runtime is about 5 KB gzipped, each icon 0.5–2 KB, and unused icons tree-shake away.
</td>
<td width="50%" valign="top">
<picture><source media="(prefers-color-scheme: dark)" srcset="./docs/images/feature-activity-dark.svg"><img src="./docs/images/feature-activity-light.svg" width="44" height="44" alt=""></picture><br>
<b>Measured, not eyeballed</b><br>
Hover lasts at least 20 frames and moves 2.5 grid units, click at least 40 frames and 5 units, with no hard stops. A click mid-hover blends on, and the still picture matches the original to 0.05 units.
</td>
</tr>
<tr>
<td width="50%" valign="top">
<picture><source media="(prefers-color-scheme: dark)" srcset="./docs/images/feature-hand-dark.svg"><img src="./docs/images/feature-hand-light.svg" width="44" height="44" alt=""></picture><br>
<b>Polite</b><br>
A playing motion is never restarted, the icon dips slightly while pressed, and nothing moves under <code>prefers-reduced-motion</code>.
</td>
<td width="50%" valign="top">
<picture><source media="(prefers-color-scheme: dark)" srcset="./docs/images/feature-pen-line-dark.svg"><img src="./docs/images/feature-pen-line-light.svg" width="44" height="44" alt=""></picture><br>
<b>Signed</b><br>
Every icon names the person who made it and the agent they used. <a href="#make-your-own-and-send-it-in">Add yours →</a>
</td>
</tr>
</table>

## Born in Vulpes

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./docs/images/vulpes-app-en-dark.webp">
  <img src="./docs/images/vulpes-app-en-light.webp" width="880" alt="Vulpes, an AI writers' room for web fiction: Chapter 300, still on canon. Free download at novel-agent.cn">
</picture>

Most of these icons were first drawn for **[Vulpes](https://novel-agent.cn/)**, a desktop workbench for writing long
novels with AI, and play in it every day. Four assistants plan the book, draft chapters, check each one for
contradictions and the AI tone, and keep track of who knows what and which threads are still open, so chapter 300
still agrees with chapter 3. Your manuscripts stay on your computer and you bring your own model key. Free for macOS
and Windows; the interface is in Chinese. **[Download →](https://novel-agent.cn/download/)**

## Install

| package | for | |
|---|---|---|
| [`vulpes-icons-react`](https://www.npmjs.com/package/vulpes-icons-react) | React ≥ 18 | `npm i vulpes-icons-react` |
| [`vulpes-icons-vue`](https://www.npmjs.com/package/vulpes-icons-vue) | Vue ≥ 3.3 | `npm i vulpes-icons-vue` |
| [`vulpes-icons`](https://www.npmjs.com/package/vulpes-icons) | the data, the runtime and `<vulpes-icon>`, for anything else | `npm i vulpes-icons` |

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
[LobeHub Icons](https://github.com/lobehub/lobe-icons) (MIT); the marks belong to their makers. The Vulpes banner
(`docs/images/vulpes-app-*`) shows the Vulpes app and its logo and is not covered by the MIT licence.
