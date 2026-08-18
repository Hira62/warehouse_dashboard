import { useNavigate } from 'react-router-dom'
import { Chart as ChartJS, ArcElement, CategoryScale, LineElement, LinearScale, PointElement, Tooltip } from 'chart.js'
import { Doughnut, Line } from 'react-chartjs-2'

ChartJS.register(ArcElement, CategoryScale, LineElement, LinearScale, PointElement, Tooltip)

const activity = [
  { action: 'Order shipped', time: '08:44', detail: 'ORD-8818 → Nordic Apparel Ltd', user: 'Devon Park' },
  { action: 'Restock received', time: '08:31', detail: 'ELC-0107 +200 units via INB-438', user: 'Layla Brooks' },
  { action: 'Packing started', time: '08:15', detail: 'ORD-8829 — TechHub Distribution', user: 'Yuki Tanaka' },
  { action: 'Return processed', time: '07:58', detail: 'ORD-8803 — 7 items inspected', user: 'Layla Brooks' },
  { action: 'Pick list generated', time: '07:42', detail: 'ORD-8835 — HomeStyle Direct', user: 'System' },
]

const systemAlerts = [
  { color: '#ef4444', msg: 'SKU ELC-0099 — 3 units remaining, reorder threshold 40', t: '6 min ago' },
  { color: '#ef4444', msg: 'SKU HOM-0023 — 6 units remaining, fulfillment at risk', t: '14 min ago' },
  { color: '#f59e0b', msg: 'ORD-8829 approaching SLA — due 09:00, currently packing', t: '22 min ago' },
  { color: '#f59e0b', msg: 'Zone B-01 shelf utilization at 95% — consider restacking', t: '38 min ago' },
  { color: '#38bdf8', msg: 'Inbound INB-441 from WoolWorks NZ expected 10:30 — 12 pallets', t: '1 hr ago' },
]

const statusRows = [
  { color: '#64748b', label: 'Pending', count: 2 },
  { color: '#38bdf8', label: 'Picking', count: 2 },
  { color: '#f59e0b', label: 'Packing', count: 2 },
  { color: '#10b981', label: 'Shipped', count: 3 },
  { color: '#ef4444', label: 'Returned', count: 2 },
]

const chartTextColor = () => getComputedStyle(document.body).getPropertyValue('--muted-text').trim() || '#64748b'
const chartGridColor = () => getComputedStyle(document.body).getPropertyValue('--border').trim() || '#1e2d45'

export default function Dashboard() {
  const navigate = useNavigate()

  const throughputData = {
    labels: ['Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug'],
    datasets: [
      { label: 'Received', data: [1820, 2100, 1960, 2340, 2580, 2410, 620], borderColor: '#38bdf8', backgroundColor: 'rgba(56,189,248,0.1)', fill: true, tension: 0.4, borderWidth: 2, pointRadius: 3 },
      { label: 'Shipped', data: [1750, 2050, 1900, 2280, 2520, 2390, 601], borderColor: '#f59e0b', backgroundColor: 'rgba(245,158,11,0.1)', fill: true, tension: 0.4, borderWidth: 2, pointRadius: 3 },
    ],
  }
  const throughputOptions = {
    responsive: true, maintainAspectRatio: false,
    plugins: { legend: { display: false }, tooltip: { bodyFont: { family: 'JetBrains Mono', size: 11 } } },
    scales: {
      x: { ticks: { color: chartTextColor(), font: { family: 'JetBrains Mono', size: 10 } }, grid: { color: chartGridColor() } },
      y: { ticks: { color: chartTextColor(), font: { family: 'JetBrains Mono', size: 10 } }, grid: { color: chartGridColor() } },
    },
  }

  const statusData = {
    labels: ['Pending', 'Picking', 'Packing', 'Shipped', 'Returned'],
    datasets: [{ data: [2, 2, 2, 3, 2], backgroundColor: ['#64748b', '#38bdf8', '#f59e0b', '#10b981', '#ef4444'], borderWidth: 2, borderColor: 'var(--card)' }],
  }
  const statusOptions = { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } } }

  return (
    <div>
      <div className="alert-banner">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#ef4444" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0, marginTop: 1 }}><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" /><line x1="12" y1="9" x2="12" y2="13" /><line x1="12" y1="17" x2="12.01" y2="17" /></svg>
        <div style={{ flex: 1 }}>
          <div className="alert-title">2 Critical Stock Alerts</div>
          <div className="alert-items">
            <span className="alert-item"><span>ELC-0099</span> — 3 units left (Smart LED Bulb 4-Pack)</span>
            <span className="alert-item"><span>HOM-0023</span> — 6 units left (Stainless Steel Water Bottle)</span>
          </div>
        </div>
        <button className="btn-view" onClick={() => navigate('/inventory')}>View Inventory</button>
      </div>

      <div className="kpi-grid">
        <div className="kpi-card"><div className="kpi-label">Total SKUs in Stock</div><div className="kpi-value">1,072</div><div className="kpi-sub">Across 12 active SKUs</div></div>
        <div className="kpi-card"><div className="kpi-label">Orders Today</div><div className="kpi-value" style={{ color: 'var(--accent)' }}>11</div><div className="kpi-sub" style={{ color: 'var(--success)' }}>↑ 3 vs yesterday</div></div>
        <div className="kpi-card"><div className="kpi-label">Delayed Shipments</div><div className="kpi-value" style={{ color: 'var(--warning)' }}>4</div><div className="kpi-sub" style={{ color: 'var(--danger)' }}>2 approaching SLA breach</div></div>
        <div className="kpi-card"><div className="kpi-label">Warehouse Utilization</div><div className="kpi-value" style={{ color: 'var(--success)' }}>54%</div><div className="kpi-sub">Of total bin capacity</div></div>
      </div>

      <div className="dash-grid">
        <div className="card">
          <div className="chart-title">Monthly Throughput</div>
          <div className="chart-sub">Units received vs shipped</div>
          <div style={{ position: 'relative', height: 180 }}><Line data={throughputData} options={throughputOptions} /></div>
          <div className="chart-legend">
            <div className="legend-item"><span className="legend-line" style={{ background: '#38bdf8' }}></span>Received</div>
            <div className="legend-item"><span className="legend-line" style={{ background: '#f59e0b' }}></span>Shipped</div>
          </div>
        </div>
        <div className="card">
          <div className="chart-title">Orders by Status</div>
          <div className="chart-sub">Current pipeline</div>
          <div style={{ position: 'relative', height: 160 }}><Doughnut data={statusData} options={statusOptions} /></div>
          <div className="status-rows" style={{ marginTop: 12 }}>
            {statusRows.map(r => (
              <div className="status-row" key={r.label}>
                <div><span className="status-dot" style={{ background: r.color }}></span><span className="status-label">{r.label}</span></div>
                <span className="status-count">{r.count}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="card">
          <div className="chart-title">Live Activity</div>
          <div className="chart-sub" style={{ marginBottom: 14 }}>Warehouse event stream</div>
          <div className="activity-list">
            {activity.map((a, i) => (
              <div className="activity-item" key={i}>
                <div className="activity-header"><span className="activity-action">{a.action}</span><span className="activity-time">{a.time}</span></div>
                <div className="activity-detail">{a.detail}</div>
                <div className="activity-user">{a.user}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="dash-bottom">
        <div className="card">
          <div className="chart-title" style={{ marginBottom: 14 }}>System Alerts</div>
          <div className="alerts-list">
            {systemAlerts.map((a, i) => (
              <div className="alert-row" key={i} style={{ background: `${a.color}0d`, border: `1px solid ${a.color}26` }}>
                <span className="alert-dot" style={{ background: a.color }}></span>
                <span className="alert-msg">{a.msg}</span>
                <span className="alert-t">{a.t}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="quick-grid">
          <button className="quick-card" onClick={() => navigate('/orders')}><div className="quick-val" style={{ color: '#38bdf8' }}>5</div><div className="quick-label">Open Orders</div><div className="quick-sub">In pipeline</div></button>
          <button className="quick-card" onClick={() => navigate('/inventory')}><div className="quick-val" style={{ color: '#ef4444' }}>5</div><div className="quick-label">Low Stock</div><div className="quick-sub">Need restock</div></button>
          <button className="quick-card" onClick={() => navigate('/employees')}><div className="quick-val" style={{ color: '#10b981' }}>5</div><div className="quick-label">Active Staff</div><div className="quick-sub">On floor now</div></button>
          <button className="quick-card" onClick={() => navigate('/map')}><div className="quick-val" style={{ color: '#f59e0b' }}>13</div><div className="quick-label">Map View</div><div className="quick-sub">Zones active</div></button>
        </div>
      </div>
    </div>
  )
}
