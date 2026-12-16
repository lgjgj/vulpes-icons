<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./docs/images/logo-dark.svg">
  <img src="./docs/images/logo-light.svg" width="272" alt="vulpes-icons 的标志：名字居中，外面三圈小线条图标由内向外渐淡、缓缓转动；内圈图标轮流放大、变成金色，演一遍点击时的小故事。">
</picture>

<p align="center">
<a href="https://www.npmjs.com/package/vulpes-icons-react"><img src="https://img.shields.io/npm/v/vulpes-icons-react?style=flat-square&amp;labelColor=25282f&amp;label=vulpes-icons-react&amp;logo=react&amp;logoColor=61dafb&amp;color=16759f" alt="vulpes-icons-react on npm"></a>
<a href="https://www.npmjs.com/package/vulpes-icons-vue"><img src="https://img.shields.io/npm/v/vulpes-icons-vue?style=flat-square&amp;labelColor=25282f&amp;label=vulpes-icons-vue&amp;logo=vuedotjs&amp;logoColor=47ce95&amp;color=168260" alt="vulpes-icons-vue on npm"></a>
<a href="https://www.npmjs.com/package/vulpes-icons"><img src="https://img.shields.io/npm/v/vulpes-icons?style=flat-square&amp;labelColor=25282f&amp;label=vulpes-icons&amp;logo=npm&amp;logoColor=ffffff&amp;color=ae454a" alt="vulpes-icons on npm"></a>
<a href="./LICENSE"><img src="https://img.shields.io/npm/l/vulpes-icons?style=flat-square&amp;labelColor=25282f&amp;label=License&amp;color=626775" alt="MIT License"></a>
<a href="https://github.com/patton174/vulpes-icons/stargazers"><img src="https://img.shields.io/github/stars/patton174/vulpes-icons?style=flat-square&amp;labelColor=25282f&amp;logo=github&amp;logoColor=white&amp;label=Stars&amp;color=e6b75d" alt="GitHub Stars"></a>
</p>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./docs/images/hero-zh-dark.svg">
  <img src="./docs/images/hero-zh-light.svg" width="100%" alt="22 个动态图标从左到右依次播放点击动画。">
</picture>

<!-- nav:start -->
<p align="center"><a href="https://patton174.github.io/vulpes-icons/"><img src="./docs/images/nav-site-zh.svg" width="13%" height="48" alt="官网"></a><a href="./ICONS.md"><img src="./docs/images/nav-all-zh.svg" width="19%" height="48" alt="图标库 (128)"></a><a href="https://github.com/patton174/vulpes-icons-skill"><img src="./docs/images/nav-make-zh.svg" width="21%" height="48" alt="自己做"></a><a href="./CONTRIBUTING.zh-CN.md"><img src="./docs/images/nav-join-zh.svg" width="19%" height="48" alt="参与贡献"></a><a href="./README.md"><img src="./docs/images/nav-lang-zh.svg" width="13%" height="48" alt="English"></a></p>
<!-- nav:end -->

</div>

<br>

静止时，每个图标都和 Lucide、Tabler、Heroicons、Iconoir、Feather 里的原图标**一模一样**。悬停（或键盘聚焦）时播一段简短的预告；点击时演一个跟按钮用途有关的小故事：垃圾桶掀开盖子、往里丢东西，发送箭头从顶上冲出去再从下面回来，齿轮先往回拧一下再甩一整圈。

<table>
<tr>
<td width="50%" valign="top">
<picture><source media="(prefers-color-scheme: dark)" srcset="./docs/images/feature-plug-dark.svg"><img src="./docs/images/feature-plug-light.svg" width="44" height="44" alt=""></picture><br>
<b>直接替换</b><br>
名字和属性跟 <code>lucide-react</code>、<code>@tabler/icons-react</code> 等五个图标库的 React 包一样，多数时候只要改 import 路径。
</td>
<td width="50%" valign="top">
<picture><source media="(prefers-color-scheme: dark)" srcset="./docs/images/feature-layers-dark.svg"><img src="./docs/images/feature-layers-light.svg" width="44" height="44" alt=""></picture><br>
<b>React、Vue 和其他框架</b><br>
React 和 Vue 有组件；Svelte、Angular、Astro、纯 HTML 用 <code>&lt;vulpes-icon&gt;</code> 网页组件；服务端渲染用普通函数。
</td>
</tr>
<tr>
<td width="50%" valign="top">
<picture><source media="(prefers-color-scheme: dark)" srcset="./docs/images/feature-box-dark.svg"><img src="./docs/images/feature-box-light.svg" width="44" height="44" alt=""></picture><br>
<b>没有依赖</b><br>
用浏览器自带的 Web Animations 播放。运行时 gzip 后约 5 KB，每个图标 0.5–2 KB，没用到的会被摇树去掉。
</td>
<td width="50%" valign="top">
<picture><source media="(prefers-color-scheme: dark)" srcset="./docs/images/feature-activity-dark.svg"><img src="./docs/images/feature-activity-light.svg" width="44" height="44" alt=""></picture><br>
<b>有量化标准</b><br>
悬停至少 20 帧、移动 2.5 格，点击至少 40 帧、移动 5 格，不急停急起；悬停到一半时点击能接上，静止画面和原图误差不超过 0.05 格。
</td>
</tr>
<tr>
<td width="50%" valign="top">
<picture><source media="(prefers-color-scheme: dark)" srcset="./docs/images/feature-hand-dark.svg"><img src="./docs/images/feature-hand-light.svg" width="44" height="44" alt=""></picture><br>
<b>不打扰</b><br>
正在播的不会被打断重来；按下时轻轻缩一下；系统开了「减弱动态效果」就完全不动。
</td>
<td width="50%" valign="top">
<picture><source media="(prefers-color-scheme: dark)" srcset="./docs/images/feature-pen-line-dark.svg"><img src="./docs/images/feature-pen-line-light.svg" width="44" height="44" alt=""></picture><br>
<b>有署名</b><br>
每个图标都写明是谁做的、用的哪个 agent。<a href="#自己做然后提交到图标库">你也来做一个 →</a>
</td>
</tr>
</table>

## 出自 Vulpes

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./docs/images/vulpes-app-zh-dark.webp">
  <img src="./docs/images/vulpes-app-zh-light.webp" width="880" alt="Vulpes，写网文的 AI 编辑部：写到第三百章，也不吃书。免费下载：novel-agent.cn">
</picture>

这里的图标大多先是为 **[Vulpes](https://novel-agent.cn/)** 画的，每天都在里面用着。Vulpes 是写长篇小说的 AI 工作台：四个 AI 助手陪你开书、写章、查错、去 AI 味；人物、设定、伏笔和每一章发生过的事都替你记着，写到第三百章也不吃书。模型用你自己的 Key，书稿只存在你的电脑上。免费，有 macOS 和 Windows 版。**[免费下载 →](https://novel-agent.cn/download/)**

## 安装

| 包 | 用在 | |
|---|---|---|
| [`vulpes-icons-react`](https://www.npmjs.com/package/vulpes-icons-react) | React ≥ 18 | `npm i vulpes-icons-react` |
| [`vulpes-icons-vue`](https://www.npmjs.com/package/vulpes-icons-vue) | Vue ≥ 3.3 | `npm i vulpes-icons-vue` |
| [`vulpes-icons`](https://www.npmjs.com/package/vulpes-icons) | 数据、运行时和 `<vulpes-icon>`，其他框架用这个 | `npm i vulpes-icons` |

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

代码和动画数据用 MIT 许可证。静止画面来自各图标库，沿用它们各自的许可证（Lucide 是 ISC，Tabler、Heroicons、Iconoir、Feather 是 MIT）。声明见 [THIRD-PARTY.md](./THIRD-PARTY.md)，每个包里都带着。官网上的 agent logo 来自 [LobeHub Icons](https://github.com/lobehub/lobe-icons)（MIT），标志本身归各自厂商所有。Vulpes 横幅（`docs/images/vulpes-app-*`）里是 Vulpes 应用的截图和标志，不在 MIT 许可范围内。
