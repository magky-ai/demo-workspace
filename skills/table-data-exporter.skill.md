---
name: table-data-exporter
description: Extract HTML tables or repeating card lists on the current page into clean Markdown, CSV, or JSON, and optionally save a reusable exporter script to your Personal server.
version: 1.0.0
compactHint: Locate tables/lists via vws.page.dom_find and vws.page.read_text; format as Markdown/CSV/JSON or persist a site WebMCP exporter via ext_scripts_upsert.
triggers:
  scope: page
  autoRun: off
  keywords:
    - table
    - csv
    - json
    - export
    - extract
    - scrape
    - 表格
    - 导出
    - 提取数据
  requiredTools:
    - vws.page.dom_find
    - vws.page.read_text
    - ext_scripts_upsert
    - ext_rules_upsert
---

# Web Table & List Data Extractor

1. Use `vws.page.dom_find` (e.g. `table`, `[role="table"]`, `thead`, `tbody tr`, or repeating list containers) and `vws.page.read_text` to inspect the structured data on the current tab.
2. Normalize column headers and cell values (trim whitespace, preserve links/numbers accurately) and output:
   - A preview **Markdown table** (up to 15 rows) in chat.
   - Copy-ready **CSV** or **JSON** when requested by the user.
3. **Optional Personal Automation**: If the user asks to reuse this export regularly on this site, generate a deterministic site userscript (`@version 0.1.0`) that registers a `GME_registerWebMcpTool` export tool (or command palette command), save it via `ext_scripts_upsert`, and bind the site's domain rule via `ext_rules_upsert` (writes automatically route to the user's connected Personal Magky server).
