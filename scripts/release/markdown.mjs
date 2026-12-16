import { loop, iconSvg } from '../motion-svg.mjs'

const gold = '#ebc373'
const md = value => String(value).replaceAll('|', '\\|').replace(/\s+/g, ' ').trim()
const q = s => '\x60' + s + '\x60'
const still = '@media(prefers-reduced-motion:reduce){*{animation:none!important} .animated{display:none}.static{display:block!important}}'

// In GitHub's image renderer the motion is self-contained. No script, font,
// remote picture or user interaction is required to see the click.
export function motion(row) {
  const [hover, click] = row.frames
  const uid = 'story'
  const { css, body } = loop(row.icon, 'click', { uid, lead: 20, total: 20 + click + 35 })
  const svg = inner => iconSvg({ x: 11, y: 11, size: 42, strokeWidth: 1.55, cls: uid, stroke: gold, body: inner })
  return `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 64 64">
<title>${row.component} · ${hover} / ${click} f</title>
<style>${css}${still}</style><rect width="64" height="64" rx="14" fill="#151516"/>
<g class="animated">${svg(body)}</g><g class="static" display="none">${svg(row.icon.svg)}</g></svg>\n`
}

export function banner(info) {
  const sample = info.rows.filter(r => r.status !== 'removed').slice(0, 11)
  const total = 60 + 10 * sample.length + Math.max(0, ...sample.map(r => r.frames[1]))
  const width = Math.min(70, 826 / Math.max(1, sample.length))
  let css = '', icons = ''
  for (const [i, row] of sample.entries()) {
    const lead = 20 + 10 * i
    const uid = 'mark' + i
    const anim = loop(row.icon, 'click', { uid, lead, total })
    const pct = n => (100*n/total).toFixed(3) + '%'
    css += anim.css + `@keyframes ${uid}gold{0%,${pct(lead-3)},${pct(lead+row.frames[1]+8)},100%{color:#a7a7ae}${pct(lead+4)},${pct(lead+row.frames[1]-6)}{color:${gold}}}.${uid}{animation:${uid}gold ${total/60}s linear infinite}`
    icons += iconSvg({ x: 440 + (i-(sample.length-1)/2)*width - 21, y: 25, size: 42, cls: uid, stroke: 'currentColor', strokeWidth: 1.4, body: anim.body })
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" width="880" height="92" viewBox="0 0 880 92" color="#e4e4e7">
<title>Icon previews</title>
<style>${css}${still}</style>
<rect width="880" height="92" rx="16" fill="#101012"/>
${icons}</svg>\n`
}

function skillNotes(info, lang, assets) {
  const cn = lang === 'zh-CN'
  const text = (zh, en) => cn ? zh : en
  const link = file => info.url + '/blob/' + info.ref + '/' + file
  const lines = [
    `![${text('本版功能演示', 'Feature previews')}](${assets}assets/banner.svg)`, '',
    '## ' + info.title[cn ? 0 : 1], '', info.summary[cn ? 0 : 1], '',
    '**vulpes-icons-skill ' + info.tag + '** · ' + text('上个版本', 'Previous version') + ' v' + info.previous, '',
    '## ' + text('安装', 'Install'), ''
  ]
  if (info.draft) lines.push('> ' + (info.sample
    ? text('本地排版样例，内容取自已发布的 npm 版本。', 'Local preview using the existing npm release.')
    : text('草稿。请在发版后使用安装命令。', 'Draft. Use the install commands after publication.')), '')
  lines.push(text('| 范围 | 安装命令 |', '| Scope | Command |'), '| --- | --- |')
  for (const [i, label] of [text('当前用户', 'Current user'), text('当前项目', 'Current project')].entries())
    lines.push(`| ${label} | ${q(info.commands[i])} |`)
  lines.push('', '## ' + text('功能预览', 'Feature previews'), '',
    text('| 动画 | 功能 | 说明 | 贡献者 |', '| Preview | Feature | Details | Contributor |'), '| :---: | --- | --- | --- |')
  for (const row of info.rows) {
    const login = row.credit.github
    lines.push(`| <img width="48" height="48" alt="${md(row.key)}" src="${assets}${row.file}"> | [${md(cn ? row.description[0] : row.component)}](${link(row.path)}) | ${md(row.description[cn ? 1 : 2])} | [@${login}](https://github.com/${login}) |`)
  }
  const authors = [...new Set(info.rows.map(row => row.credit.github))]
  lines.push('', '## ' + text('贡献者', 'Contributors'), '', authors.map(u => `[@${u}](https://github.com/${u})`).join(' · '), '',
    `[${text('完整变更', 'Full changelog')}](${info.compare}) · [SKILL.md](${link('skills/motion-icon/SKILL.md')}) · [${text('许可','Licence')}](${link('LICENSE.md')})`, '')
  return lines.join('\n')
}

export function notes(info, lang, assets = '') {
  if (info.kind === 'skill') return skillNotes(info, lang, assets)
  const cn = lang === 'zh-CN'
  const tr = (zh, en) => cn ? zh : en
  const { tag, ref, version, rows, draft, url, count, was, compare } = info
  const doc = file => url + '/blob/' + ref + '/' + file
  const title = info.title[cn ? 0 : 1]
  const lines = [
    `![${tr('本版图标动画', 'Animated icon previews')}](${assets}assets/banner.svg)`, '',
    `## ${title}`, '', info.summary[cn ? 0 : 1], '',
    tr(`**${was} → ${count} 个图标** · 版本 ${tag} · 基于 ${info.previous}`,
       `**${was} → ${count} icons** · ${tag} · Since ${info.previous}`), '',
    '## ' + tr('安装', 'Install'), ''
  ]
  if (draft) lines.push('> ' + tr('草稿。此版本尚未发布，以下命令供发布后使用。', 'Draft. These commands will work once this version is published.'), '')
  lines.push('| ' + tr('使用环境 | 安装命令', 'Target | Command') + ' |', '| --- | --- |')
  for (const [i, label] of ['JavaScript / Web Components', 'React', 'Vue'].entries())
    lines.push(`| ${label} | ${q('npm i ' + info.packages[i] + '@' + version)} |`)
  for (const [status, zh, en] of [['added','新增图标','New icons'], ['changed','调整的图标','Updated icons'], ['removed','移除的图标','Removed icons']]) {
    const group = rows.filter(r=>r.status===status)
    if (!group.length) continue
    lines.push('', '## ' + tr(zh,en) + ' (' + group.length + ')', '',
      tr('| 预览 | 组件 | 点击动作 | 贡献者 | 使用工具 |', '| Preview | Component | On click | Contributor | Agent |'),
      '| :---: | --- | --- | --- | --- |')
    for (const r of group) {
      const author = r.credit?.github
      const link = url + '/blob/' + (status === 'removed' ? info.base : ref) + '/icons/' + r.key + '.json'
      lines.push(`| <img width="48" height="48" alt="${r.component}" src="${assets}${r.file}"> | [${q(r.component)}](${link}) | ${md(r.description[cn ? 1 : 2] || r.key)} | ${author ? '[@'+author+'](https://github.com/'+author+')' : '—'} | ${md(r.credit?.agent || '—')} |`)
    }
  }
  lines.push('', '## ' + tr('贡献者', 'Contributors'), '')
  const makers = new Set(rows.map(r=>r.credit?.github).filter(Boolean))
  for (const name of makers) {
    const num = rows.filter(r=>r.credit?.github===name).length
    lines.push(`- [@${name}](https://github.com/${name}) · ${num} ${tr('个图标',num===1?'icon':'icons')}`)
  }
  if (!makers.size) lines.push(tr('本次没有变更图标。','No icon changes.'))
  lines.push('', `[${tr('完整变更','Full changelog')}](${compare}) · [${tr('全部图标','All icons')}](${doc('ICONS.md')}) · [${tr('参与贡献','Contribute')}](${doc(cn?'CONTRIBUTING.zh-CN.md':'CONTRIBUTING.md')})`, '')
  return lines.join('\n')
}
