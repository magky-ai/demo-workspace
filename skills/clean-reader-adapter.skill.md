---
name: clean-reader-adapter
description: Build and save a zero-token distraction-free reader mode script for the current website into your Personal Magky server.
version: 1.0.0
compactHint: Inspect noisy sidebars/banners via vws.page.dom_find, then save a toggleable reader-mode userscript + domain URL rule to the user's Personal server.
triggers:
  scope: page
  autoRun: off
  keywords:
    - reader
    - clean
    - clutter
    - distraction
    - 閱讀模式
    - 阅读模式
    - 净化页面
    - 去干扰
  requiredTools:
    - vws.page.dom_find
    - ext_scripts_upsert
    - ext_rules_upsert
---

# Clean Reader Site Adapter Builder

When the user wants a cleaner reading layout on an article, blog, or documentation site:

1. Inspect the live page structure with `vws.page.dom_find` and `vws.page.outline` to identify:
   - The primary article/content container (must remain untouched and readable).
   - Non-essential visual clutter (sticky promo bars, floating popups, noisy side rails).
2. Author a clean, reversible site-specific userscript (`<domain>-clean-reader.ts`, `@version 0.1.0`) that:
   - Injects scoped CSS via `GM_addStyle` toggled by a `data-magky-clean-reader="on"` attribute on `document.documentElement` (enabled by default, reversible anytime).
   - Registers a WebMCP tool via `GME_registerWebMcpTool` (`toggle_clean_reader`) and a menu command via `GME_registerMenuCommand` so the user or Agent can toggle reader mode on/off instantly at zero LLM cost.
3. Persist the script via `ext_scripts_upsert` and bind `*://*.<target-domain>/*` via `ext_rules_upsert`. When connected alongside the read-only Team Demo server, Magky automatically saves the generated script and URL rule into the user's own Personal server.
