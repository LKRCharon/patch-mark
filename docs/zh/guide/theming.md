# 主题

五个预设取自 Tailwind CSS 调色板。用 `theme` 属性选一个，整个 UI（启动按钮、面板、选中高亮）都会重新着色以贴合站点品牌。

| 主题 | 强调色 | 适配场景 |
| --- | --- | --- |
| `blue`（默认） | <span class="pm-swatch" style="background:#0058d0"></span> `#0058d0` | 中性 SaaS 仪表盘 |
| `violet` | <span class="pm-swatch" style="background:#7c3aed"></span> `#7c3aed` | 创意 / AI 工具 |
| `emerald` | <span class="pm-swatch" style="background:#059669"></span> `#059669` | 文档、金融、后台 |
| `orange` | <span class="pm-swatch" style="background:#ea580c"></span> `#ea580c` | 营销站 |
| `rose` | <span class="pm-swatch" style="background:#e11d48"></span> `#e11d48` | 醒目消费品牌 |

```html
<patch-mark theme="emerald" visible></patch-mark>
```

```js
tool.themeName = 'rose';            // 运行时切预设
tool.theme = { accent: '#ff6d01' }; // 细粒度覆盖，优先级高于预设
```

## CSS 自定义属性

每个颜色令牌都是 CSS 自定义属性，宿主页可以用纯 CSS 重新着色，或注册自己的命名预设：

```css
patch-mark {
  --pm-accent: #ff6d01;
  --pm-accent-dark: #c25400;
}

/* 自定义预设，用作 <patch-mark theme="brand"> */
patch-mark[theme="brand"] {
  --pm-accent: #ff6d01;
}
```

一次性微调，可以内联或从自己的样式表设：

```html
<patch-mark style="--pm-accent: #0a84ff"></patch-mark>
```

## 选框填充

悬停和选中时，选框默认将强调色与透明色混合，强调色占 12%。
`--pm-accent-soft` 或 `theme.accentSoft` 只用于控件，传入实色也不会遮住目标。
不支持 `color-mix()` 的浏览器只显示轮廓。

可用 `--pm-highlight-color` 或 `theme.highlightColor` 单独指定填充颜色。
即使传入实色，组件仍会限制填充透明度。旧版使用 `accentSoft: 'transparent'`
只显示轮廓的项目，请将该设置移到 `highlightColor`。

```js
tool.theme = { accentSoft: '#dfe4ff', highlightColor: 'transparent' };
```

## 隔离配色

添加 `isolate-theme` 后，组件在 Shadow DOM 内使用内置预设。
宿主元素上的颜色覆盖会被忽略，包括内联样式、`!important` 规则及
`tool.theme`。未知主题名回退到蓝色。移除属性后，当前的自定义配色重新生效。

```html
<patch-mark visible theme="emerald" isolate-theme></patch-mark>
```

JavaScript 可设置 `tool.isolateTheme = true`，React 可用
`<PatchMark themeName="emerald" isolateTheme />`。该选项仅隔离配色。
页面仍能控制宿主元素的显示、布局和整体透明度，能访问 Shadow Root 的脚本也可以修改内部样式。

## 配色参考

| 变量 | 默认 | 控制 |
| --- | --- | --- |
| `--pm-accent` | <span class="pm-swatch" style="background:#0058d0"></span> `#0058d0` | 启动按钮、选中高亮、主按钮 |
| `--pm-accent-dark` | <span class="pm-swatch" style="background:#003f99"></span> `#003f99` | 启动按钮渐变终点、hover/active 态 |
| `--pm-accent-soft` | <span class="pm-swatch" style="background:rgba(0, 88, 208, 0.12)"></span> `rgba(0, 88, 208, 0.12)` | 控件背景、焦点环 |
| `--pm-highlight-color` | `var(--pm-accent)` | 悬停与选中时的填充基色 |
| `--pm-surface-muted` | <span class="pm-swatch" style="background:#eaf2ff"></span> `#eaf2ff` | 微妙 hover 面、提示条 |
| `--pm-line` / `--pm-line-strong` | <span class="pm-swatch" style="background:rgba(0, 54, 128, 0.14)"></span><span class="pm-swatch" style="background:rgba(0, 54, 128, 0.24)"></span> `rgba(0, 54, 128, 0.14 / 0.24)` | 细线和边框 |
| `--pm-panel-solid` | <span class="pm-swatch" style="background:#ffffff"></span> `#ffffff` | 面板背景 |
| `--pm-ink` / `--pm-muted` / `--pm-foreground` | <span class="pm-swatch" style="background:#0b1220"></span> `#0b1220` / <span class="pm-swatch" style="background:#506070"></span> `#506070` / <span class="pm-swatch" style="background:#111827"></span> `#111827` | 文字色 |
| `--pm-on-accent` | <span class="pm-swatch" style="background:#ffffff"></span> `#ffffff` | 强调色上的文字与图标 |
| `--pm-font-mono` | IBM Plex Mono 栈 | 等宽字体 |
