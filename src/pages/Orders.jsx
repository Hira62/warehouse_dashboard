import { useState } from 'react'
import { orders } from '../data/mockData.js'
import { columns, priorityConfig, timeUntil } from '../data/constants.js'

const filters = ['all', 'critical', 'high', 'medium', 'low']

export default function Orders() {
  const [priorityFilter, setPriorityFilter] = useState('all')
  const [selectedId, setSelectedId] = useState(null)

  const selected = orders.find(o => o.id === selectedId)

  return (
    <div>
      <div className="orders-header">
        <div>
          <div className="section-title">Order Pipeline</div>
          <div className="section-sub">11 total orders · 2 critical priority</div>
        </div>
        <div className="orders-filter-row">
          {filters.map(f => (
            <button key={f} className={'priority-filter-btn' + (priorityFilter === f ? ' active' : '')} onClick={() => setPriorityFilter(f)}>{f.toUpperCase()}</button>
          ))}
        </div>
      </div>
      <div style={{ display: 'flex', gap: 12, height: 'calc(100vh - 220px)' }}>
        <div className="kanban-layout" style={{ flex: 1, display: 'grid', gridTemplateColumns: 'repeat(5,1fr)', gap: 12 }}>
          {columns.map(col => {
            const colOrders = orders.filter(o => o.status === col.id && (priorityFilter === 'all' || o.priority === priorityFilter))
            return (
              <div className="kanban-col" key={col.id}>
                <div className="col-header" style={{ borderBottom: `2px solid ${col.color}` }}>
                  <span className="col-title">{col.label}</span>
                  <span className="col-count" style={{ color: col.color, background: `${col.color}18` }}>{colOrders.length}</span>
                </div>
                <div className="col-cards">
                  {colOrders.length === 0 && <div className="oc-empty">Empty</div>}
                  {colOrders.map(o => {
                    const pr = priorityConfig[o.priority]
                    const t = timeUntil(o.dueBy)
                    return (
                      <div key={o.id} className={'order-card' + (selectedId === o.id ? ' selected' : '')} onClick={() => setSelectedId(selectedId === o.id ? null : o.id)}>
                        <div className="oc-header"><span className="oc-id">{o.id}</span><span className="oc-priority" style={{ background: pr.bg, color: pr.color }}>{pr.label}</span></div>
                        <div className="oc-customer">{o.customer}</div>
                        <div className="oc-meta">{o.items} items · {o.weight} · {o.destination}</div>
                        <div className="oc-footer">
                          <span className="oc-assignee">{o.assignedTo}</span>
                          <span className="oc-time" style={{ color: t.urgent ? '#ef4444' : 'var(--muted-text)', fontWeight: t.urgent ? 700 : 400 }}>{t.label}</span>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>
            )
          })}
        </div>
        {selected && (
          <div className="order-detail">
            <div>
              <div className="od-id">{selected.id}</div>
              <div className="od-customer">{selected.customer}</div>
            </div>
            <div className="od-badges">
              <span className="badge" style={{ background: priorityConfig[selected.priority].bg, color: priorityConfig[selected.priority].color }}>{selected.priority.toUpperCase()}</span>
              <span className="badge" style={{ background: 'var(--secondary)', color: 'var(--accent)' }}>{selected.status.toUpperCase()}</span>
            </div>
            <div className="divider">
              {[
                ['Customer', selected.customer],
                ['Items', selected.items],
                ['Weight', selected.weight],
                ['Destination', selected.destination],
                ['Assigned To', selected.assignedTo],
                ['Created', new Date(selected.created).toLocaleString('en-US', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })],
                ['Due By', new Date(selected.dueBy).toLocaleString('en-US', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })],
              ].map(([l, v]) => (
                <div className="od-field" key={l}><div className="od-field-label">{l}</div><div className="od-field-val">{v}</div></div>
              ))}
            </div>
            <div>
              <div className="od-section-label">SKUs in order</div>
              {selected.skus.map(s => <span className="sku-pill" key={s}>{s}</span>)}
            </div>
            <div className="od-actions">
              <button className="btn-advance">Advance Status</button>
              <button className="btn-print">Print Label</button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
