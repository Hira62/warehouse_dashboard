import { Chart as ChartJS, ArcElement, BarElement, CategoryScale, LinearScale, LineElement, PointElement, Tooltip } from 'chart.js'
import { Bar, Doughnut, Line } from 'react-chartjs-2'

ChartJS.register(ArcElement, BarElement, CategoryScale, LinearScale, LineElement, PointElement, Tooltip)

const chartTextColor = () => getComputedStyle(document.body).getPropertyValue('--muted-text').trim() || '#64748b'
const chartGridColor = () => getComputedStyle(document.body).getPropertyValue('--border').trim() || '#1e2d45'

const months = ['Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug']

export default function Analytics() {
  const color = chartTextColor()
  const gridColor = chartGridColor()
  const axisTicks = { color, font: { family: 'JetBrains Mono', size: 10 } }

  const turnoverData = { labels: months, datasets: [{ label: 'Turnover Rate', data: [4.1, 4.4, 3.9, 4.8, 5.1, 4.7, 5.3], borderColor: '#38bdf8', backgroundColor: 'rgba(56,189,248,0.08)', fill: true, tension: 0.4, borderWidth: 2.5, pointRadius: 4, pointBackgroundColor: '#38bdf8' }] }
  const turnoverOptions = { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } }, scales: { x: { ticks: axisTicks, grid: { color: gridColor } }, y: { ticks: axisTicks, grid: { color: gridColor }, min: 3, max: 6 } } }

  const accuracyData = { labels: months, datasets: [{ label: 'Accuracy %', data: [97.2, 98.1, 97.8, 98.6, 99.0, 98.8, 99.2], backgroundColor: 'rgba(16,185,129,0.7)', borderRadius: 3 }] }
  const accuracyOptions = { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } }, scales: { x: { ticks: axisTicks, grid: { color: gridColor } }, y: { ticks: axisTicks, grid: { color: gridColor }, min: 96, max: 100 } } }

  const throughputData = { labels: months, datasets: [
    { label: 'Received', data: [1820, 2100, 1960, 2340, 2580, 2410, 620], borderColor: '#38bdf8', backgroundColor: 'rgba(56,189,248,0.1)', fill: true, tension: 0.4, borderWidth: 2 },
    { label: 'Shipped', data: [1750, 2050, 1900, 2280, 2520, 2390, 601], borderColor: '#f59e0b', backgroundColor: 'rgba(245,158,11,0.08)', fill: true, tension: 0.4, borderWidth: 2 },
  ] }
  const throughputOptions = { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } }, scales: { x: { ticks: axisTicks, grid: { color: gridColor } }, y: { ticks: axisTicks, grid: { color: gridColor } } } }

  const processingData = { labels: ['<15m', '15–30m', '30–45m', '45–60m', '>60m'], datasets: [{ label: 'Orders', data: [42, 118, 87, 34, 9], backgroundColor: 'rgba(167,139,250,0.7)', borderRadius: 3 }] }
  const processingOptions = { responsive: true, maintainAspectRatio: false, indexAxis: 'y', plugins: { legend: { display: false } }, scales: { x: { ticks: axisTicks, grid: { color: gridColor } }, y: { ticks: axisTicks, grid: { color: gridColor } } } }

  const categoryData = { labels: ['Electronics', 'Clothing', 'Sports', 'Home & Garden'], datasets: [{ data: [38, 24, 19, 19], backgroundColor: ['#38bdf8', '#a78bfa', '#34d399', '#fb923c'], borderWidth: 2, borderColor: 'var(--card)' }] }
  const categoryOptions = { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } } }
  const categoryLegend = [
    { name: 'Electronics', color: '#38bdf8', pct: '38%' },
    { name: 'Clothing', color: '#a78bfa', pct: '24%' },
    { name: 'Sports', color: '#34d399', pct: '19%' },
    { name: 'Home & Garden', color: '#fb923c', pct: '19%' },
  ]

  return (
    <div>
      <div className="analytics-kpi-grid">
        <div className="kpi-card"><div className="kpi-label">Inventory Turnover</div><div className="kpi-value" style={{ color: 'var(--accent)' }}>5.3×</div><div className="kpi-sub">+12.8% vs last month</div></div>
        <div className="kpi-card"><div className="kpi-label">Order Accuracy</div><div className="kpi-value" style={{ color: 'var(--success)' }}>99.2%</div><div className="kpi-sub">3 errors in Aug so far</div></div>
        <div className="kpi-card"><div className="kpi-label">Avg Processing Time</div><div className="kpi-value" style={{ color: 'var(--warning)' }}>28m</div><div className="kpi-sub">Per order end-to-end</div></div>
        <div className="kpi-card"><div className="kpi-label">Return Rate</div><div className="kpi-value" style={{ color: 'var(--purple)' }}>1.8%</div><div className="kpi-sub">Down from 2.1% last month</div></div>
      </div>

      <div className="analytics-grid-1">
        <div className="card"><div className="chart-title">Inventory Turnover Rate</div><div className="chart-sub">Turns per month</div><div style={{ position: 'relative', height: 200 }}><Line data={turnoverData} options={turnoverOptions} /></div></div>
        <div className="card"><div className="chart-title">Order Accuracy</div><div className="chart-sub">Monthly accuracy %</div><div style={{ position: 'relative', height: 200 }}><Bar data={accuracyData} options={accuracyOptions} /></div></div>
      </div>

      <div className="analytics-grid-2">
        <div className="card"><div className="chart-title">Monthly Throughput</div><div className="chart-sub">Received vs shipped</div><div style={{ position: 'relative', height: 200 }}><Line data={throughputData} options={throughputOptions} /></div></div>
        <div className="card"><div className="chart-title">Processing Time</div><div className="chart-sub">Orders by time bracket</div><div style={{ position: 'relative', height: 200 }}><Bar data={processingData} options={processingOptions} /></div></div>
        <div className="card">
          <div className="chart-title">Category Mix</div><div className="chart-sub">Inventory by category</div>
          <div style={{ position: 'relative', height: 140 }}><Doughnut data={categoryData} options={categoryOptions} /></div>
          <div className="cat-legend" style={{ marginTop: 10 }}>
            {categoryLegend.map(c => (
              <div className="cat-legend-row" key={c.name}>
                <div className="cat-legend-left"><span className="cat-dot" style={{ background: c.color }}></span><span className="cat-name">{c.name}</span></div>
                <span className="cat-pct">{c.pct}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="ai-forecast">
        <div className="ai-icon">🤖</div>
        <div style={{ flex: 1 }}>
          <div className="ai-forecast-title">AI Demand Forecast — Next 30 Days</div>
          <div className="ai-forecast-text">
            Based on trailing 6-month velocity: <strong>Electronics demand expected +18% in Aug–Sep</strong>. Recommend pre-ordering ELC-0042 (×120), ELC-0099 (×200), ELC-0201 (×80) by Aug 10. Clothing (CLT-0055) showing overstock risk — consider markdown.
          </div>
        </div>
        <div className="ai-forecast-actions">
          <button className="btn-create-po">Create POs</button>
          <button className="btn-dismiss">Dismiss</button>
        </div>
      </div>
    </div>
  )
}
