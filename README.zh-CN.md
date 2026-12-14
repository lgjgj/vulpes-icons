# vulpes-icons

**[在线浏览、试玩全部图标 →](https://patton174.github.io/vulpes-icons/)**

**动态线条图标。** 静止时和 Lucide、Tabler、Heroicons、Iconoir、Feather 的原图标一模一样。悬停（或键盘聚焦）时会播一段简短的预告；点击时演一个跟按钮用途有关的小故事，比如垃圾桶掀盖、往里丢东西，发送箭头从顶上冲出去再从下面回来，齿轮先拧一下再甩一圈。

- **直接替换：** 名字、属性和 `<svg>` 属性都跟 `lucide-react`、`@tabler/icons-react`、`@heroicons/react`、`iconoir-react`、`react-feather` 一样，多数时候只要改 import 路径。
- **React、Vue 和其他框架：** React 和 Vue 有组件，其他框架用 `<vulpes-icon>` 网页组件或普通函数。
- **没有依赖：** 用浏览器自带的 Web Animations 播放。运行时 gzip 后约 5 KB，每个图标 0.5–2 KB，没用到的会被摇树去掉。
- **有量化标准：** 每个图标都过同一套检查（`npm run check`，`npm test` 也会跑）：
  - 悬停至少 20 帧、移动至少 2.5 格；
  - 点击至少 40 帧、移动至少 5 格；
  - 不能急停急起；
  - 悬停到一半时点击，位置和速度接得上；
  - 静止画面和原图误差不超过 0.05 格。
- **不打扰：** 正在播的不会被打断重来；按下时图标会轻轻缩一下；系统开了「减弱动态效果」就完全不动。

完整图标清单见 [ICONS.md](./ICONS.md)。想自己做，可以用 [motion-icon 技能](https://github.com/patton174/vulpes-icons-skill)：AI agent 能拿上面这几个库里任意一个图标做成动态图标，并且用同一套标准检查。技能可以免费用，但不能拿它卖钱（MIT 加 Commons Clause）；用它做出来的图标归你，可以商用。

## 安装与使用

```bash
npm i vulpes-icons-react   # 或 vulpes-icons-vue，其他框架用 vulpes-icons
```

```jsx
import { Trash2 } from 'vulpes-icons-react'             // Lucide 命名
import { IconBell } from 'vulpes-icons-react/tabler'    // Tabler 命名，stroke 即线宽

<button onClick={remove}><Trash2 size={18} /> 删除</button>
```

属性：

- `size`：默认 24。
- `color`：默认 `currentColor`。
- `strokeWidth`：默认用原图标库的线宽。
- `absoluteStrokeWidth`：放大缩小时保持线宽的像素数不变。
- `trigger`：
  - `'auto'`：由外层最近的按钮、链接、菜单项或标签页触发；
  - `'self'`：只由图标本身触发；
  - `'none'`：只能用 `playIcon` 触发。
- `press`：按下时缩一下。
- `optical`：做视觉大小校正，让一排图标看起来一样大。默认关闭，保持和原图逐像素一致。

动画过程中，图标会短暂画到自己的格子外面，比如新的一层从上方落下来，或者箭头飞出去再回来。按 24px 的图标算，多数会超出 4px 左右，个别最多超出 16px。`<svg>` 已经设了 `overflow="visible"`，外层容器不要用 `overflow: hidden` 把它裁掉。

Vue 用法、网页组件、CDN 一行脚本、自己做的图标怎么用，见英文 [README](./README.md)。

## 许可证

代码和动画数据用 MIT 许可证。静止画面来自各图标库，沿用它们各自的许可证（Lucide 是 ISC，Tabler、Heroicons、Iconoir、Feather 是 MIT）。声明见 [THIRD-PARTY.md](./THIRD-PARTY.md)，每个包里都带着。
