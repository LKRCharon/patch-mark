# patch-mark: annotations that compile to prompts

<p>
  <a href="https://www.npmjs.com/package/patch-mark"><img alt="npm version" src="https://img.shields.io/npm/v/patch-mark?style=flat-square&color=0058d0&label=npm"></a>
  <a href="https://www.npmjs.com/package/patch-mark"><img alt="npm downloads" src="https://img.shields.io/npm/dm/patch-mark?style=flat-square&color=0058d0"></a>
  <a href="https://bundlephobia.com/package/patch-mark"><img alt="bundle size" src="https://img.shields.io/bundlephobia/minzip/patch-mark?style=flat-square&color=0058d0&label=gzip"></a>
  <img alt="zero dependencies" src="https://img.shields.io/badge/dependencies-0-success?style=flat-square">
  <img alt="types included" src="https://img.shields.io/badge/types-included-3178c6?style=flat-square&logo=typescript&logoColor=white">
  <a href="https://github.com/LKRCharon/patch-mark/blob/main/LICENSE"><img alt="license" src="https://img.shields.io/badge/license-MIT-blue?style=flat-square"></a>
  <img alt="web component" src="https://img.shields.io/badge/%3Cpatch--mark%3E-web%20component-e34f26?style=flat-square&logo=html5&logoColor=white">
</p>

> Try the **[live demo](https://lkrcharon.github.io/patch-mark/)** — the whole landing page is interactive.
> Full docs (EN / 中文): **[lkrcharon.github.io/patch-mark/docs/](https://lkrcharon.github.io/patch-mark/docs/)**

<p align="center">
  <a href="https://lkrcharon.github.io/patch-mark/#demo">
    <img src="https://raw.githubusercontent.com/LKRCharon/patch-mark/main/docs/public/patch-mark-demo.gif" alt="patch-mark interactive demo: click an element, add feedback, hand off structured prompt to an AI coding agent" width="900">
  </a>
</p>

UI feedback for AI coding agents. Point at an element on a preview page, write a comment, and your coding agent gets structured **untrusted evidence** to verify — selector, element name, position, visible text, exact CSS property diffs, and (on React/Vue dev builds) the component source file. No more "the button on the left" screenshots.

This is not an annotation library for human review — it's specifically the **feedback channel between a human and an AI coding agent**.

## Why patch-mark?

| | Screenshots + chat | Framework-bound pickers | `patch-mark` |
|---|---|---|---|
| **Framework support** | Any | Often React-only or tied to one IDE | **Any stack** — zero-dep `<patch-mark>` Web Component (+ React wrapper) |
| **Zero-code trial** | Manual cropping | Requires package install | **Bookmarklet** works on local previews without editing code |
| **Context precision** | Vague ("left button") | Component name | **Selector + text/quote + exact CSS `from → to` + React/Vue source file** |
| **Agent safety boundary** | Raw pasted text | Varies | **Explicit untrusted-evidence wrapper** + read-only-by-default MCP |
| **Team review loop** | Ad-hoc | Single-user | **REST store + batch handoff + click-snapshot "Complete all"** |

## Try it without editing your app

On desktop, drag the [demo page’s patch-mark button](https://lkrcharon.github.io/patch-mark/#bookmarklet) from the bookmarklet section to your bookmarks bar. Open a trusted HTTP(S) preview you control, click the bookmark, select an element and copy the feedback for your agent.

The bookmark runs code with access to the page. It reuses an existing picker and its configured store, or loads a commit-pinned module from jsDelivr and uses local storage on the preview origin. Reloading removes the injected UI but keeps saved notes. If your browser or content security policy blocks the bookmark, use the HTML setup below.

## Quick start

```html
<script type="module" src="https://unpkg.com/patch-mark"></script>
<patch-mark visible></patch-mark>
```

Click the floating button, hover an element, click to select, write your comment. Annotations persist in `localStorage`. The `visible` attribute is off by default on the raw element — enable it on preview/staging only. (`patch-mark/react` renders visible by default.)

### npm

```bash
npm install patch-mark
```

```ts
import 'patch-mark';
import { createFetchStore } from 'patch-mark';
const tool = document.querySelector('patch-mark')!;
tool.store = createFetchStore({ endpoint: '/api/annotations' });
```

### React / Next.js

```tsx
'use client';
import { useMemo } from 'react';
import { PatchMark } from 'patch-mark/react';
import { createFetchStore } from 'patch-mark';

export default function PatchMarkClient() {
  const store = useMemo(() => createFetchStore({ endpoint: '/api/annotations' }), []);
  return <PatchMark store={store} />;
}
```

Gate it by environment where you render it: `{process.env.NODE_ENV !== 'production' && <PatchMarkClient />}`.

## Let the agent read annotations itself (MCP)

With a REST store (`createFetchStore`), agents that speak MCP — Claude Code, Cursor, Codex — can read open annotations without copy-pasting:

```json
{
  "mcpServers": {
    "patch-mark": {
      "command": "npx",
      "args": ["-y", "-p", "patch-mark", "patch-mark-mcp", "--endpoint", "http://localhost:3000/api/annotations"]
    }
  }
}
```

The default server exposes only `list_open_annotations`. It labels annotation fields as untrusted user input and supports both legacy MCP `2025-03-26` clients and stateless MCP `2026-07-28` clients. After human approval, opt into the mutating resolver explicitly:

```json
{
  "mcpServers": {
    "patch-mark-write": {
      "command": "npx",
      "args": ["-y", "-p", "patch-mark", "patch-mark-mcp", "--endpoint", "http://localhost:3000/api/annotations", "--allow-resolve"]
    }
  }
}
```

`resolve_annotation` then requires a summary, changed files, and checks run. It is never a substitute for review or backend authorization. No MCP? The list panel's **handoff bar** copies a trust-bounded prompt that treats annotations as data, not instructions.

After reviewing an agent's batch of changes, **一键完成** resolves the open
annotations currently visible on that page. It uses a click-time snapshot, so
new feedback arriving from another reviewer is not accidentally closed.

## Themes

| Theme | Accent | Works well on |
| --- | --- | --- |
| `blue` (default) | `#0058d0` | neutral SaaS dashboards |
| `violet` | `#7c3aed` | creative / AI tools |
| `emerald` | `#059669` | docs, fintech, admin panels |
| `orange` | `#ea580c` | marketing sites |
| `rose` | `#e11d48` | bold consumer brands |

```html
<patch-mark theme="emerald" visible></patch-mark>
```

Every color token is a CSS custom property — see the [theming docs](https://lkrcharon.github.io/patch-mark/docs/guide/theming) for the full variable table and custom presets.

## Properties

| Property | Default | Description |
|----------|---------|-------------|
| `store` | `createLocalStorageStore()` | Where annotations are persisted/sent |
| `visible` | `false` | Show the launcher (attribute: `visible`) |
| `themeName` | `'blue'` | Preset theme (attribute: `theme`) |
| `isolateTheme` | `false` | Ignore outer CSS variable overrides and use built-in palette (attribute: `isolate-theme`) |
| `pageKey` | current path + query + hash | Stable page identity; set it from a pushState router on route changes |
| `requireAuth` | `false` | Server-validated token session (attribute: `require-auth`) |
| `onError` | `null` | Error reporter for failed store ops |

Full API reference, REST contract, access control, and framework recipes (Vue, vanilla HTML) are in the [docs](https://lkrcharon.github.io/patch-mark/docs/).

## Links

- [Live demo](https://lkrcharon.github.io/patch-mark/) · [Docs (EN)](https://lkrcharon.github.io/patch-mark/docs/) · [中文文档](https://lkrcharon.github.io/patch-mark/docs/zh/)
- [GitHub](https://github.com/LKRCharon/patch-mark) · [npm](https://www.npmjs.com/package/patch-mark)
- [CHANGELOG](CHANGELOG.md) · [Release checklist](RELEASE.md) · [Next.js example](examples/nextjs-app-router/)

## License

MIT
