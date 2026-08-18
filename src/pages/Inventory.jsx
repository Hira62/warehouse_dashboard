import { useMemo, useState } from 'react'
import { products } from '../data/mockData.js'
import { statusConfig, stockBarColor } from '../data/constants.js'

const categories = ['All', 'Electronics', 'Home & Garden', 'Sports', 'Clothing']

export default function Inventory() {
  const [search, setSearch] = useState('')
  const [cat, setCat] = useState('All')
  const [status, setStatus] = useState('all')
  const [selectedId, setSelectedId] = useState(null)

  const filtered = useMemo(() => products.filter(p =>
    (cat === 'All' || p.category === cat) &&
    (status === 'all' || p.status === status) &&
    (search === '' || p.name.toLowerCase().includes(search.toLowerCase()) || p.sku.toLowerCase().includes(search.toLowerCase()))
  ), [search, cat, status])

  const restockItems = products.filter(p => p.status === 'critical' || p.status === 'low')
  const selected = products.find(p => p.id === selectedId)

  return (
    <div className="inv-layout">
      <div className="inv-main">
        <div className="filter-row">
          <input className="search-input" type="text" placeholder="Search by name or SKU…" value={search} onChange={e => setSearch(e.target.value)} />
          {categories.map(c => (
            <button key={c} className={'filter-btn' + (cat === c ? ' active' : '')} onClick={() => setCat(c)}>{c}</button>
          ))}
          <select className="select-input" value={status} onChange={e => setStatus(e.target.value)}>
            <option value="all">All Status</option>
            <option value="ok">In Stock</option>
            <option value="low">Low Stock</option>
            <option value="critical">Critical</option>
            <option value="overstock">Overstock</option>
          </select>
        </div>
        <div className="table-wrap">
          <table>
            <thead><tr><th>SKU</th><th>Product</th><th>Category</th><th>Location</th><th>Stock Level</th><th>Status</th><th>Last Restocked</th></tr></thead>
            <tbody>
              {filtered.length === 0 && (
                <tr><td colSpan={7} style={{ padding: 40, textAlign: 'center', color: 'var(--muted-text)' }}>No products match the current filters.</td></tr>
              )}
              {filtered.map(p => {
                const pct = Math.round((p.stock / p.capacity) * 100)
                const st = statusConfig[p.status]
                const color = stockBarColor[p.status]
                return (
                  <tr key={p.id} className={selectedId === p.id ? 'selected' : ''} onClick={() => setSelectedId(selectedId === p.id ? null : p.id)}>
                    <td className="td-sku">{p.sku}</td>
                    <td className="td-name">{p.name}</td>
                    <td className="td-cat">{p.category}</td>
                    <td className="td-loc">{p.location}</td>
                    <td className="td-stock">
                      <div className="stock-bar-wrap">
                        <div className="stock-bar-bg"><div className="stock-bar" style={{ width: `${pct}%`, background: color }}></div></div>
                        <span className="stock-count">{p.stock}/{p.capacity}</span>
                      </div>
                    </td>
                    <td><span className="badge" style={{ background: st.bg, color: st.color }}>{st.label}</span></td>
                    <td className="td-date">{p.lastRestocked}</td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>
      <div className="inv-side">
        <div className="restock-card">
          <div className="restock-title"><span className="restock-dot"></span>AI Restock Suggestions</div>
          <div className="restock-list">
            {restockItems.map(p => (
              <div className="restock-item" key={p.id}>
                <div className="ri-header"><span className="ri-sku">{p.sku}</span><span className="ri-status" style={{ color: p.status === 'critical' ? '#ef4444' : '#f59e0b' }}>{p.status.toUpperCase()}</span></div>
                <div className="ri-name">{p.name}</div>
                <div className="ri-info">{p.stock} units · Reorder at {p.reorderPoint}</div>
                <div className="ri-info">Supplier: {p.supplier}</div>
                <button className="btn-po">Create PO</button>
              </div>
            ))}
          </div>
        </div>
        {selected && (
          <div className="detail-card">
            <div className="detail-title">Product Detail</div>
            {[['SKU', selected.sku], ['Barcode', selected.barcode], ['Location', selected.location], ['Unit Cost', '$' + selected.unitCost.toFixed(2)], ['Supplier', selected.supplier], ['Reorder At', selected.reorderPoint + ' units']].map(([l, v]) => (
              <div className="detail-row" key={l}><span className="detail-label">{l}</span><span className="detail-val mono">{v}</span></div>
            ))}
            <div className="barcode-wrap">
              <div className="barcode-bars">
                {Array.from({ length: 40 }, (_, i) => (
                  <div key={i} style={{ width: i % 3 === 0 ? 2 : 1, height: '100%', background: i % 7 === 0 ? '#000' : i % 3 === 0 ? '#333' : '#555' }}></div>
                ))}
              </div>
              <div className="barcode-num">{selected.barcode}</div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
