// ==UserScript==
// @name         Smart Table Filter & CSV Copy
// @version      1.0.0
// @description  Adds an instant row filter box and one-click Copy CSV button above data tables, plus a WebMCP table export tool.
// @match        *://*.developer.mozilla.org/*
// @match        *://*.wikipedia.org/*
// @run-at       document-idle
// ==/UserScript==

const ENHANCED_ATTR = 'data-magky-table-enhanced'

GM_addStyle(`
  .magky-table-bar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    margin: 8px 0 4px;
    padding: 6px 10px;
    border-radius: 8px;
    border: 1px solid rgba(148, 163, 184, 0.3);
    background: rgba(15, 23, 42, 0.04);
    font: 12px/1.4 system-ui, -apple-system, sans-serif;
  }
  .magky-table-filter {
    flex: 1;
    max-width: 240px;
    padding: 4px 8px;
    border-radius: 6px;
    border: 1px solid rgba(148, 163, 184, 0.4);
    background: transparent;
    color: inherit;
    font-size: 12px;
  }
  .magky-table-copy-btn {
    padding: 4px 10px;
    border-radius: 6px;
    border: 1px solid rgba(59, 130, 246, 0.4);
    background: rgba(59, 130, 246, 0.1);
    color: inherit;
    cursor: pointer;
    font-size: 12px;
    font-weight: 600;
  }
`)

function tableToCsv(table: HTMLTableElement): string {
  const rows = Array.from(table.querySelectorAll('tr')).filter((tr) => tr.style.display !== 'none')
  return rows
    .map((tr) =>
      Array.from(tr.querySelectorAll('th, td'))
        .map((cell) => `"${(cell.textContent ?? '').replace(/\s+/g, ' ').trim().replace(/"/g, '""')}"`)
        .join(',')
    )
    .join('\n')
}

function enhanceTables(): number {
  let count = 0
  const tables = Array.from(document.querySelectorAll<HTMLTableElement>('table'))
  for (const table of tables) {
    if (table.hasAttribute(ENHANCED_ATTR)) continue
    const bodyRows = Array.from(table.querySelectorAll<HTMLTableRowElement>('tbody tr'))
    if (bodyRows.length < 3) continue
    table.setAttribute(ENHANCED_ATTR, '1')

    const bar = document.createElement('div')
    bar.className = 'magky-table-bar'

    const input = document.createElement('input')
    input.type = 'search'
    input.className = 'magky-table-filter'
    input.placeholder = 'Filter table rows…'
    input.addEventListener('input', () => {
      const q = input.value.trim().toLowerCase()
      for (const row of bodyRows) {
        const text = (row.textContent ?? '').toLowerCase()
        row.style.display = !q || text.includes(q) ? '' : 'none'
      }
    })

    const copyBtn = document.createElement('button')
    copyBtn.type = 'button'
    copyBtn.className = 'magky-table-copy-btn'
    copyBtn.textContent = 'Copy CSV'
    copyBtn.addEventListener('click', () => {
      const csv = tableToCsv(table)
      void navigator.clipboard.writeText(csv).then(() => {
        copyBtn.textContent = 'Copied!'
        window.setTimeout(() => {
          copyBtn.textContent = 'Copy CSV'
        }, 1400)
      })
    })

    bar.append(input, copyBtn)
    table.parentElement?.insertBefore(bar, table)
    count += 1
  }
  return count
}

enhanceTables()

void GME_registerWebMcpTool({
  name: 'export_page_tables',
  description: 'Return CSV snapshots of visible data tables on the current page at zero token cost.',
  annotations: { readOnlyHint: true },
  inputSchema: { type: 'object', properties: {} },
  execute: async () => {
    const tables = Array.from(document.querySelectorAll<HTMLTableElement>('table')).filter((t) => t.querySelectorAll('tr').length >= 2)
    return {
      tableCount: tables.length,
      tables: tables.slice(0, 5).map((t, index) => ({ index, csv: tableToCsv(t) })),
    }
  },
})
