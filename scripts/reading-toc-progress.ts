// ==UserScript==
// @name         Article Outline & Reading Progress
// @version      1.0.0
// @description  Displays a subtle 2px top reading progress bar and a toggleable floating H1-H3 quick-jump outline for long articles.
// @match        *://*.developer.mozilla.org/*
// @match        *://*.wikipedia.org/*
// @match        https://example.com/*
// @run-at       document-idle
// ==/UserScript==

const STORAGE_KEY = 'outline_open_default'

GM_addStyle(`
  #magky-read-progress {
    position: fixed;
    top: 0;
    left: 0;
    height: 2px;
    width: 0%;
    background: linear-gradient(90deg, #3b82f6, #8b5cf6);
    z-index: 2147483640;
    pointer-events: none;
    transition: width 80ms linear;
  }
  #magky-toc-panel {
    position: fixed;
    right: 16px;
    bottom: 16px;
    max-width: 260px;
    max-height: 52vh;
    overflow: auto;
    padding: 10px 12px;
    border-radius: 12px;
    border: 1px solid rgba(148, 163, 184, 0.28);
    background: rgba(15, 23, 42, 0.92);
    color: #f8fafc;
    font: 12px/1.45 system-ui, -apple-system, sans-serif;
    box-shadow: 0 12px 30px rgba(0, 0, 0, 0.28);
    z-index: 2147483640;
  }
  #magky-toc-panel.is-hidden { display: none; }
  .magky-toc-item {
    display: block;
    padding: 4px 0;
    color: #cbd5e1;
    text-decoration: none;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    cursor: pointer;
  }
  .magky-toc-item:hover { color: #93c5fd; }
`)

const bar = document.createElement('div')
bar.id = 'magky-read-progress'
document.body.appendChild(bar)

function updateProgress(): void {
  const scrollable = document.documentElement.scrollHeight - window.innerHeight
  const pct = scrollable > 0 ? Math.min(100, Math.max(0, (window.scrollY / scrollable) * 100)) : 0
  bar.style.width = `${pct.toFixed(1)}%`
}
window.addEventListener('scroll', updateProgress, { passive: true })
updateProgress()

const panel = document.createElement('aside')
panel.id = 'magky-toc-panel'
if (!GM_getValue(STORAGE_KEY, false)) {
  panel.classList.add('is-hidden')
}

function rebuildOutline(): number {
  panel.replaceChildren()
  const headings = Array.from(document.querySelectorAll<HTMLElement>('main h1, main h2, main h3, article h1, article h2, article h3, h1, h2, h3')).filter(
    (h) => (h.textContent ?? '').trim().length > 0
  )
  const unique = Array.from(new Set(headings)).slice(0, 24)
  for (const h of unique) {
    const link = document.createElement('a')
    link.className = 'magky-toc-item'
    const level = Number(h.tagName.slice(1)) || 2
    link.style.paddingLeft = `${Math.max(0, level - 1) * 10}px`
    link.textContent = (h.textContent ?? '').replace(/\s+/g, ' ').trim()
    link.addEventListener('click', () => {
      h.scrollIntoView({ behavior: 'smooth', block: 'start' })
    })
    panel.appendChild(link)
  }
  return unique.length
}

rebuildOutline()
document.body.appendChild(panel)

function toggleOutline(force?: boolean): boolean {
  const nextOpen = typeof force === 'boolean' ? force : panel.classList.contains('is-hidden')
  if (nextOpen) rebuildOutline()
  panel.classList.toggle('is-hidden', !nextOpen)
  GM_setValue(STORAGE_KEY, nextOpen)
  return nextOpen
}

GME_registerMenuCommand({
  id: 'toggle-article-outline',
  text: 'Toggle Article Outline',
  action: () => {
    toggleOutline()
  },
})

void GME_registerWebMcpTool({
  name: 'toggle_article_outline',
  description: 'Show or hide the floating H1-H3 quick-jump article outline widget.',
  inputSchema: {
    type: 'object',
    properties: {
      open: { type: 'boolean', description: 'Explicit open state (omit to toggle)' },
    },
  },
  execute: async (args) => {
    const requested = typeof (args as { open?: unknown })?.open === 'boolean' ? (args as { open: boolean }).open : undefined
    const open = toggleOutline(requested)
    return { open }
  },
})
