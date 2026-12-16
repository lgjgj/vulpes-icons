# 参与贡献

[English](./CONTRIBUTING.md)

谁都可以往图标库里加图标。用你的 agent 加上 [motion-icon 技能](https://github.com/patton174/vulpes-icons-skill)做出来，提一个 pull request；合并之后图标上就署你的名字，[官网](https://patton174.github.io/vulpes-icons/)和 [ICONS.md](./ICONS.md) 里都会显示，旁边标着你用的 agent。

- [加一个图标](#加一个图标)
- [审核机器人查什么](#审核机器人查什么)
- [什么样的图标会被合并](#什么样的图标会被合并)
- [署名](#署名)
- [其他改动](#其他改动)
- [维护者流程](#维护者流程)
- [贡献内容的许可](#贡献内容的许可)

## 加一个图标

### 用技能做（推荐）

1. 把技能装进你的 agent：`npx vulpes-icons-skill`。
2. 告诉它要哪个图标、按钮是干什么的，比如「把 lucide:anchor 做成动态的，它是置顶便签的按钮」。agent 会先想一个小故事，再写动作、跑检查，直到通过。
3. 看技能生成的预览页：故事和按钮的用途对得上吗？对不上就直接说，让 agent 重做。
4. 让 agent 提交。它会运行：

   ```bash
   node scripts/contribute.mjs anchor.icon.mjs --agent "Claude Code" --story "落下、绕着环摆两下、停稳"
   ```

   这一步要装好 [GitHub CLI](https://cli.github.com/) 并登录（`gh auth login`）。脚本会再检查一遍图标，确认库里还没有它，然后 fork 本仓库、在新分支上加两个文件、开 pull request，全程不用克隆仓库。

   没有 `gh` 的话加上 `--dry-run`：两个文件会写到 `./vulpes-icons-pr/`，手动加到你的 fork 里就行。

### 手动提交

一个图标的 pull request 只加两个文件：

| 文件 | 内容 |
|---|---|
| `icons/<图标库>/<名字>.json` | 图标本身：分块、悬停和点击的动画轨道、署名。只是数据，不含代码 |
| `prototypes/<图标库>/<名字>.svg` | 原图标，和图标库发布的一样 |

`<图标库>` 是 `lucide`、`tabler`、`heroicons`、`iconoir` 或 `feather`，`<名字>` 是图标在原库里的名字。格式见技能的 [reference/format.md](https://github.com/patton174/vulpes-icons-skill/blob/main/skills/motion-icon/reference/format.md)。

不要改自动生成的文件：`ICONS.md`、`THIRD-PARTY.md` 和 `packages/*/src/icons/` 每次合并后都会重新生成。

### 同一家族的图标

库里已有图标换个方向或镜像，不用重新做动画，指向原图标即可：

```json
{ "name": "arrow-left", "source": { "library": "lucide", "name": "arrow-left" }, "credit": { "github": "你的账号" }, "derive": { "from": "arrow-up", "rotate": -90 } }
```

`rotate` 可以是 90、-90、180、-180 或 270；`"mirror": "x"` 或 `"y"` 表示镜像。原图照常一起提交，机器人会核对转过来的原图确实是图标库里的那张。画法不同的兄弟图标（user 和 users、lock 和 lock-open、同一个图标在两个库里）要各自做动画，但动作应该一致。机器人会把库里已有的亲戚列出来。

## 审核机器人查什么

凡是改到 `icons/` 或 `prototypes/` 的 pull request，审核机器人都会留一条评论，每次推送后更新。评论里有每个图标的循环动图（原图 · 悬停 · 点击 · 24 和 16 像素），以及下面这些检查的结果：

| 检查 | 含义 |
|---|---|
| **数据安全** | JSON 里只能有已知字段，图形只能用普通 SVG 形状（`path`、`circle`、`rect`、`line` 等）和普通属性。不能有脚本、链接、事件，样式只允许设变换原点。检查器不认识的一律拒绝。 |
| **位置对** | 文件名、`name`、`source` 三者一致。贡献者只能新增图标；改动、改名、删除已有图标由维护者来做。 |
| **署名** | 新图标的署名必须是开这个 pull request 的 GitHub 账号。 |
| **原图是真的** | 机器人从图标库自己的 npm 包取原图，按形状比对：提交的原图和图标的静止画面都要和它相差不超过 0.05 格。图标没法偷偷改画面。 |
| **质量标准** | 悬停至少 20 帧、移动至少 2.5 格；点击至少 40 帧、移动至少 5 格。不能急停急起；悬停到一半点击要接得上；结束时回到原样。和 `npm run check` 是同一套数字。 |
| **家族** | 列出库里的亲戚，方便维护者对照。 |

机器人从不运行 pull request 里的代码：它把这两个文件当数据读，用库自己的检查器检查，再把预览图传上去。

推送前想在自己电脑上跑同样的审核：

```bash
npm ci && npm run build
node scripts/pr-review.mjs --local --author <你的账号>   # 结果写到 .review/comment.md 和预览 SVG
```

## 什么样的图标会被合并

动作好不好由机器量，故事对不对由人看。维护者合并的标准：

- **故事说的是按钮的用途。** 垃圾桶：掀盖、有东西掉进去。发送：纸飞机飞走、新的一架飞回来。下载：箭头落进托盘。放在哪个图标上都行的动作（晃一晃、转一圈、弹一下）不算故事。
- **悬停是点击的预告，** 方向不能和点击相反。
- **小尺寸下不乱。** 看 16 像素的预览，图标还要认得出来。
- **和家族一致。** 箭头转的方向一样，兄弟图标动作相通。
- **静止时不加东西。** 额外的笔画（火花、声波、飘落的纸）只在播放时出现。

## 署名

每个图标都写明是谁做的：

```json
"credit": { "github": "你的账号", "agent": "Claude Code" }
```

- `github` 是你的 GitHub 账号。新图标必须是开 pull request 的那个账号。
- `agent` 可以不写，写的话就是你做图标时用的 agent（"Claude Code"、"Codex"、"Cursor"、"Gemini CLI" 等），字母、数字、空格和 `. + - _`，最多 40 个字符。常见的 agent 在官网上会显示它的 logo（[列表](./scripts/agents.mjs)），其他的显示一个小机器人。
- 库里已有图标的署名不能通过 pull request 修改。

官网上每个你做的图标旁边都会显示你的 GitHub 头像和账号，还有一栏列出所有做过图标的人。

## 其他改动

- **给已有图标换一个更好的动作：** 先开 issue 说说故事应该是什么。除非整个重做，图标保留原来的署名。
- **bug、文档、运行时或组件：** 欢迎 pull request；大的改动请先开 issue。
- **安全问题：** 请不要开 issue，见 [SECURITY.md](./SECURITY.md)。

改代码：

仓库里每个图标都有一份可读的源文件 `sources/<图标库>/<名字>.icon.mjs`，用编写工具写成，注释里讲它的故事；`npm run build` 把它编译成 `icons/<图标库>/<名字>.json`。要改库里已有的图标，改它的源文件，不要直接改 JSON。例外是只把另一个图标转个方向或镜像的图标：它们的 JSON 里只有一个 `derive`。

```bash
npm ci
npm run build      # sources/ → icons/*.json → 各个包、ICONS.md、THIRD-PARTY.md
npm run check      # 每个图标过质量标准
npm test           # 构建产物、安全检查、预览图
npm run gallery    # 看所有图标的页面，也能拿浏览器的数字和 Node 的对照
npm run site       # 官网，输出到 site/dist/
```

需要 Node ≥ 22.18（脚本直接导入 TypeScript 写的检查器）。

## 维护者流程

1. 等机器人的评论。检查没过的一律不合并，请贡献者修好。
2. 看动图，按[上面的标准](#什么样的图标会被合并)判断故事。
3. Squash 合并。`refresh` 工作流会重新生成 `ICONS.md` 和 `THIRD-PARTY.md` 并提交。
4. 先预览[发布说明](./docs/RELEASING.md)。正式发版时，三个 npm 包、带注释的 Git 标签和 GitHub Release 使用同一版本号。
5. 更新官网：`npm run site`，再把 `site/dist` 推到 `gh-pages` 分支。

`node scripts/upstream.mjs --verify` 会拿每张原图和图标库现在的画法比对。图标库重画了某个图标时，更新原图（`node scripts/upstream.mjs <图标库>/<名字> --write`），再看动作是否还合适。

机器人的工作流（`.github/workflows/icon-review.yml`）用 `pull_request_target` 触发，这样才能给 fork 来的 pull request 留评论。它只检出 `main`、不带凭据，pull request 的文件通过 API 当数据读。请保持这样：这个工作流里永远不要检出或运行 pull request 的代码。

## 贡献内容的许可

提交 pull request 即表示你同意动画数据（JSON）按本仓库的 [MIT 许可证](./LICENSE)发布。`prototypes/` 里的静止原图沿用各图标库的许可证（Lucide 是 ISC，其余是 MIT），见 [THIRD-PARTY.md](./THIRD-PARTY.md)。
