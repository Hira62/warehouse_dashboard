import { useMemo, useState } from 'react'
import { reports as initialReports } from '../data/mockData.js'

const types = ['All', 'Inventory', 'Orders', 'Employees', 'Warehouse']

const typeColor = {
  Inventory: '#38bdf8',
  Orders: '#f59e0b',
  Employees: '#a78bfa',
  Warehouse: '#10b981',
}

export default function Reports() {
  const [reports, setReports] = useState(initialReports)
  const [typeFilter, setTypeFilter] = useState('All')
  const [generating, setGenerating] = useState(false)

  const filtered = useMemo(
    () => reports.filter(r => typeFilter === 'All' || r.type === typeFilter),
    [reports, typeFilter]
  )

  function generateReport() {
    setGenerating(true)
    setTimeout(() => {
      const id = 'r' + (reports.length + 1)
      setReports(list => [{
        id,
        name: 'Custom Report — ' + new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
        type: types[Math.floor(Math.random() * (types.length - 1)) + 1],
        generated: '2026-08-05',
        size: Math.round(40 + Math.random() * 280) + ' KB',
        format: Math.random() > 0.5 ? 'PDF' : 'CSV',
      }, ...list])
      setGenerating(false)
    }, 900)
  }

  return (
    <div>
      <div className="orders-header">
        <div>
          <div className="section-title">Reports</div>
          <div className="section-sub">{reports.length} reports available · generated from live warehouse data</div>
        </div>
        <button className="btn-create-po" onClick={generateReport} disabled={generating}>
          {generating ? 'Generating…' : '+ Generate Report'}
        </button>
      </div>

      <div className="filter-row" style={{ marginBottom: 16 }}>
        {types.map(t => (
          <button key={t} className={'filter-btn' + (typeFilter === t ? ' active' : '')} onClick={() => setTypeFilter(t)}>{t}</button>
        ))}
      </div>

      <div className="reports-grid">
        {filtered.map(r => (
          <div className="card report-card" key={r.id}>
            <div className="report-card-top">
              <span className="badge" style={{ background: `${typeColor[r.type]}1a`, color: typeColor[r.type] }}>{r.type}</span>
              <span className="report-format">{r.format}</span>
            </div>
            <div className="report-name">{r.name}</div>
            <div className="report-meta">Generated {r.generated} · {r.size}</div>
            <div className="report-actions">
              <button className="btn-po">Download</button>
              <button className="btn-print">Preview</button>
            </div>
          </div>
        ))}
        {filtered.length === 0 && (
          <div className="oc-empty" style={{ gridColumn: '1 / -1' }}>No reports in this category yet.</div>
        )}
      </div>
    </div>
  )
}
