---
name: custom-site-booster
description: Turn everyday repetitive website friction (quick copy buttons, table filters, keyboard shortcuts, layout tweaks) into a persistent zero-token userscript saved to your Personal workspace.
version: 1.0.0
compactHint: Inspect target DOM via vws.page.dom_find, author a clean site-specific userscript with GME_registerWebMcpTool, and save via ext_scripts_upsert + ext_rules_upsert.
triggers:
  scope: page
  autoRun: off
  keywords:
    - shortcut
    - button
    - filter
    - booster
    - enhance
    - customize
    - 快捷键
    - 增强
    - 改造
    - 小工具
  requiredTools:
    - vws.page.dom_find
    - ext_scripts_upsert
    - ext_rules_upsert
---

# Everyday Site Booster Builder

Unlike standard browser chat assistants that forget customizations as soon as you close the tab, use this Skill to turn small everyday web annoyances into a clean, permanent, zero-token site enhancement:

1. Inspect the relevant elements on the current tab with `vws.page.dom_find` and `vws.page.outline`.
2. Design a lightweight, non-intrusive site userscript (`<domain>-booster.ts`, `@version 0.1.0`) that:
   - Solves the user's daily friction deterministically (e.g., adding a "Copy Markdown Link" button, inline table row filter, keyboard shortcut, or remembering preferred view density via `GM_getValue` / `GM_setValue`).
   - Exposes a clean toggle or action via `GME_registerWebMcpTool` and `GME_registerMenuCommand`.
   - Avoids unnecessary network requests, credential access, or broad global wildcards.
3. Save the userscript via `ext_scripts_upsert` and bind the narrowest domain rule (`*://*.<target-domain>/*`) via `ext_rules_upsert` (automatically routed to the user's Personal server when connected alongside the read-only Demo server).
