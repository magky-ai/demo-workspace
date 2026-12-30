---
name: page-summary-brief
description: Extract a structured executive summary, key takeaways, and action items from the active webpage.
version: 1.0.0
compactHint: Inspect page outline/snapshot/text via vws.page.* tools and return a concise structured brief in the user's language.
triggers:
  scope: page
  autoRun: off
  keywords:
    - summary
    - summarize
    - tldr
    - brief
    - takeaways
    - 总结
    - 摘要
    - 提炼
  requiredTools:
    - vws.page.outline
    - vws.page.read_text
---

# Page Summary & Key Takeaways

When invoked on any article, documentation page, issue thread, or report:

1. Call `vws.page.outline` first to understand the document hierarchy, then call `vws.page.read_text` on the main content container (avoid reading navigation menus, footers, or ads).
2. Produce a clean, high-signal brief in the user's preferred language:
   - **TL;DR**: 1–2 sentences stating the core thesis or purpose of the page.
   - **Key Takeaways**: 3–6 concise bullet points covering facts, decisions, numbers, or API details.
   - **Next Actions / Useful Snippets** *(optional)*: include only when the page contains actionable steps, commands, or code patterns.
3. Keep all claims strictly grounded in the extracted page text.
