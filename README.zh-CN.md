<div align="center">

# vulpes-icons

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./docs/images/hero-dark.svg">
  <img src="./docs/images/hero-light.svg" alt="九个图标在演点击时的小故事：魔杖、搜索、铃铛、齿轮、图层、爱心、下载、太阳、火箭" width="732">
</picture>

**会把按钮用途演出来的线条图标。**

[官网](https://patton174.github.io/vulpes-icons/) · [全部图标](./ICONS.md) · [自己做](https://github.com/patton174/vulpes-icons-skill) · [参与贡献](./CONTRIBUTING.zh-CN.md) · [English](./README.md)

[![npm](https://img.shields.io/npm/v/vulpes-icons-react?label=vulpes-icons-react)](https://www.npmjs.com/package/vulpes-icons-react)
[![npm](https://img.shields.io/npm/v/vulpes-icons-vue?label=vulpes-icons-vue)](https://www.npmjs.com/package/vulpes-icons-vue)
[![npm](https://img.shields.io/npm/v/vulpes-icons?label=vulpes-icons)](https://www.npmjs.com/package/vulpes-icons)
[![licence](https://img.shields.io/badge/licence-MIT-blue)](./LICENSE)

</div>

静止时，每个图标都和 Lucide、Tabler、Heroicons、Iconoir、Feather 里的原图标**一模一样**。悬停（或键盘聚焦）时播一段简短的预告；点击时演一个跟按钮用途有关的小故事，比如垃圾桶掀盖、往里丢东西，发送箭头从顶上冲出去再从下面回来，齿轮先拧一下再甩一圈。

- **直接替换。** 名字、属性和 `<svg>` 属性都跟 `lucide-react`、`@tabler/icons-react`、`@heroicons/react`、`iconoir-react`、`react-feather` 一样，多数时候只要改 import 路径。
- **React、Vue 和其他框架。** React 和 Vue 有组件，其他框架用 `<vulpes-icon>` 网页组件或普通函数。
- **没有依赖。** 用浏览器自带的 Web Animations 播放。运行时 gzip 后约 5 KB，每个图标 0.5–2 KB，没用到的会被摇树去掉。
- **有量化标准。** 每个图标都过同一套检查：
  - 悬停至少 20 帧、移动至少 2.5 格；
  - 点击至少 40 帧、移动至少 5 格；
  - 不能急停急起；
  - 悬停到一半时点击，位置和速度接得上；
  - 静止画面和原图误差不超过 0.05 格。
- **不打扰。** 正在播的不会被打断重来；按下时图标会轻轻缩一下；系统开了「减弱动态效果」就完全不动。
- **有署名。** 每个图标都写明是谁做的、用的哪个 agent。[你也可以加一个。](#自己做然后提交到图标库)

## 目录

- [安装](#安装)
- [React](#react) · [Vue](#vue) · [其他框架](#其他框架)
- [属性](#属性)
- [用你自己做的图标](#用你自己做的图标)
- [自己做，然后提交到图标库](#自己做然后提交到图标库)
- [图标是谁做的](#图标是谁做的)
- [许可证](#许可证)

## 安装

```bash
npm i vulpes-icons-react   # React ≥ 18
npm i vulpes-icons-vue     # Vue ≥ 3.3
npm i vulpes-icons         # 数据、运行时和 <vulpes-icon>，其他框架用这个
```

## React

```jsx
import { Trash2, Settings } from 'vulpes-icons-react'           // Lucide 命名（也可以写 Trash2Icon）
import { IconBell } from 'vulpes-icons-react/tabler'            // Tabler 命名，stroke 即线宽

<button onClick={remove}>
  <Trash2 size={18} /> 删除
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
  <button @click="remove"><Trash2 :size="18" /> 删除</button>
  <IconBell :size="20" :stroke="1.5" />
</template>
```

## 其他框架

`<vulpes-icon>` 自定义元素在 Svelte、Angular、Astro、纯 HTML 等任何地方都能用：

```js
import { defineIconElement, registerIcons } from 'vulpes-icons'
import { icons } from 'vulpes-icons/lucide'

registerIcons(icons)
defineIconElement()  // <vulpes-icon name="trash-2" size="18"></vulpes-icon>
```

也可以只用一个 script 标签：

```html
<script src="https://cdn.jsdelivr.net/npm/vulpes-icons/dist/vulpes-icons.global.js"></script>
<script>
  VulpesIcons.registerIcons(VulpesIcons.lucide)
  VulpesIcons.defineIconElement()
</script>
<button><vulpes-icon name="settings"></vulpes-icon> 设置</button>
```

想自己生成标记（比如在服务端渲染），用 `renderIcon(icon, options)` 拿到 `<svg>` 字符串，再在浏览器里调用 `attachIcon(svg, icon)`。

## 属性

| 属性 | 默认值 | 说明 |
|---|---|---|
| `size` | `24` | 宽和高 |
| `color` | `currentColor` | 线条颜色 |
| `strokeWidth` | 原图标库的线宽（2；Heroicons 和 Iconoir 是 1.5） | Tabler 组件上叫 `stroke` |
| `absoluteStrokeWidth` | `false` | 放大缩小时保持线宽的像素数不变 |
| `trigger` | `'auto'` | `'auto'`：由外层最近的按钮、链接、菜单项、标签页或 label 触发。`'self'`：只由图标本身触发。`'none'`：只能用 `playIcon` 触发 |
| `press` | `true` | 按下时轻轻缩一下 |
| `optical` | `false` | 做视觉大小校正，让一排图标看起来一样大。默认关闭，保持和原图逐像素一致 |

其他属性（`className`、`style`、`aria-*`、事件等）都会传给 `<svg>`。带了 `aria-label`、`role` 或 `title` 的图标不再是 `aria-hidden`。

动画过程中，图标会短暂画到自己的格子外面，比如新的一层从上方落下来，或者箭头飞出去再回来。按 24px 的图标算，多数会超出 4px 左右，个别最多超出 16px。`<svg>` 已经设了 `overflow="visible"`，外层容器不要用 `overflow: hidden` 把它裁掉。

想用代码播放（比如快捷键做了按钮同样的事）：

```js
import { playIcon } from 'vulpes-icons-react'   // 或 'vulpes-icons-vue' / 'vulpes-icons'
playIcon(svgElement, 'click')                    // 或 'hover'
```

## 用你自己做的图标

`MotionIcon` 能播放任何图标定义，包括用技能做出来的：

```jsx
import { MotionIcon } from 'vulpes-icons-react'
import bell from './bell.json'

<MotionIcon icon={bell} size={20} />
```

格式说明见技能的 [reference/format.md](https://github.com/patton174/vulpes-icons-skill/blob/main/skills/motion-icon/reference/format.md)。`vulpes-icons/qa` 导出了 CI 用的同一个检查器（`checkIcon`）。

## 自己做，然后提交到图标库

缺图标？[motion-icon 技能](https://github.com/patton174/vulpes-icons-skill)能让 Claude Code、Codex、Cursor、Gemini CLI 等七十多个 agent 把这五个图标库里的任意图标做成动态的，用的是和这里每个图标同一套检查：

```bash
npx vulpes-icons-skill
# 然后跟 agent 说：「把 lucide:anchor 做成动态的，它是置顶便签的按钮」
```

满意了，就让 agent 提交。它会开一个 pull request，只有两个文件（纯 JSON 的图标数据和原图），署名是你的 GitHub 账号加你用的 agent。审核机器人会检查数据是否安全、静止画面是不是图标库的真原图、是否达到质量标准，然后留一条带循环动图的评论。维护者看故事对不对，再合并。细节见 [CONTRIBUTING.zh-CN.md](./CONTRIBUTING.zh-CN.md)。

技能可以免费用，但不能拿它卖钱（MIT 加 Commons Clause）；用它做出来的图标归你，可以商用。

## 图标是谁做的

每个图标都带着署名：GitHub 账号，以及做它时用的 agent。

```json
"credit": { "github": "patton174", "agent": "Claude Code" }
```

官网上每个图标旁边显示做图者的头像和 agent 的 logo，[ICONS.md](./ICONS.md) 的「by」一栏也列着。署名只留在这个仓库里，npm 包里不带。

## 许可证

代码和动画数据用 MIT 许可证。静止画面来自各图标库，沿用它们各自的许可证（Lucide 是 ISC，Tabler、Heroicons、Iconoir、Feather 是 MIT）。声明见 [THIRD-PARTY.md](./THIRD-PARTY.md)，每个包里都带着。官网上的 agent logo 来自 [LobeHub Icons](https://github.com/lobehub/lobe-icons)（MIT），标志本身归各自厂商所有。
