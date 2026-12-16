# vulpes-icons 发版指南

[English](#release-checklist) · [本次排版样例](./releases/0.2.1.json)

三个 npm 包共用一个版本号。一次正式发版对应一个带注释的 `vX.Y.Z` 标签和一条同名 GitHub Release。普通推送不触发发版。

## 本地预览

以 `0.2.1` 为例。在仓库根目录运行以下命令。

```bash
npm ci
npm run build
npm run release:preview -- 0.2.1
```

打开 `.release/v0.2.1/index.html`。同目录有中英文 Markdown 和 `assets/`，可以整体打包给其他人审阅。静态文档使用相对路径，移动时保留整个目录。`--offline` 只用已经缓存的头像。预览不修改版本号，不生成标签，不创建 GitHub Release，也不上传包。

下次把 `docs/releases/0.2.1.json` 复制为新的版本号文件，填写上一个已发布的标签、标题、简介和图标说明。例子里的基线来自 [npm 0.1.0 的 gitHead](https://registry.npmjs.org/vulpes-icons/0.1.0)，因为当时没有标签。以后的 `base` 可以直接写 `v0.2.1` 等已发布的标签。

| 字段 | 填写方式 |
| --- | --- |
| 文件名 | `X.Y.Z.json` 同时决定版本号、标签和安装命令 |
| `base` | 上次正式发布对应的 Git 标签或完整提交号 |
| `title`、`summary` | 每项依次填中文、英文 |
| `icons` | 键是 `库名/图标名`。值依次为中文名称、中文动作说明、英文动作说明。首个有效图标放在主视觉中 |

预览按版本信息、安装、图标动作、贡献者、完整变更的顺序排版。生成器对比已提交的图标数据，识别新增、调整和移除，忽略单纯的署名及 JSON 排版变更。方向变体随基础图标一起比较。图标名、贡献者、工具、帧数和预览都从源码数据生成。遗漏文案的图标仍会列出，请在发布前补齐。

## 正式发版

以下操作单独执行。`VERSION` 是不含 v 的版本号。

1. 同步 `packages/core`、`packages/react` 和 `packages/vue` 的包版本，同时更新 React 与 Vue 对 `vulpes-icons` 的依赖下限及锁文件。检查各包的 README 和导出。Shields.io 会自动更新 README 里的 npm 版本和 GitHub Star 数。下面的脚本只更新插图和导航。
2. 确认图标代码已提交。在同一个候选版本上完成构建、测试和说明生成。

   ```bash
   VERSION=0.2.1
   TAG="v$VERSION"
   npm run build && npm run check && npm test && npm run site
   node scripts/motion-svg.mjs --readme
   npm run release:preview -- "$VERSION" --final
   ```

   `--final` 检查三个包及依赖版本，并将图片写进 `docs/releases/vX.Y.Z/assets/`。生成的 Markdown 使用标签固定的绝对图片地址。该命令只生成文件。将版本变更和图片一起提交，推送，等待 CI 通过。确认发布说明中的图片都在该提交里。

3. 在核对过的发布提交上创建带注释的标签。先确认同名标签不存在。已有同名标签时核对提交，勿覆盖或强推。

   ```bash
   git tag -a "$TAG" -m "vulpes-icons $TAG" HEAD
   git push origin "refs/tags/$TAG"
   ```

4. 在同一提交上先发布核心包，再发 React、Vue。沿用 npm 双重验证，分别确认三个精确版本都可以安装。若某个包已成功，重试时只处理缺失的包。
5. 确认标签指向该提交。使用生成的英文或中文 Markdown 创建 GitHub Release，并检查版本、预览、署名和安装命令。`--verify-tag` 避免 GitHub 默认按当前分支另建标签。参见 [GitHub CLI](https://cli.github.com/manual/gh_release_create)。

   ```bash
   gh release create "$TAG" --verify-tag --title "vulpes-icons $TAG" \
     --notes-file ".release/$TAG/RELEASE.en.md"
   gh release view "$TAG" --json tagName,url,isDraft
   ```

6. 复核 [Releases](https://github.com/patton174/vulpes-icons/releases) 与 npm 的版本一致，再按网站的部署流程更新官网。独立的 `vulpes-icons-skill` 不随图标库自动发版。

## Release checklist

1. Copy the [version spec](./releases/0.2.1.json) and set `base` to the previous release tag. Write Chinese and English titles, summaries and one short story per changed icon. Run `npm run build` and `npm run release:preview -- X.Y.Z`. Review the interactive page, both Markdown files and per-icon attribution in `.release/vX.Y.Z/`.
2. For a release, align core, React, Vue, their dependency ranges and the lockfile. Build, check, test, rebuild README artwork and navigation and run `npm run release:preview -- X.Y.Z --final`. Commit the generated images in `docs/releases/vX.Y.Z/assets/` with the version changes. Wait for CI.
3. Push an annotated `vX.Y.Z` tag for the tested commit. Publish and verify the three exact npm versions from it, starting with core. Create the matching GitHub Release using `gh release create vX.Y.Z --verify-tag --notes-file .release/vX.Y.Z/RELEASE.en.md`. Verify its images and install commands, then update the website separately.
