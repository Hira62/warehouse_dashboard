import { useState } from 'react'
import { employees, shiftSchedule } from '../data/mockData.js'
import { days, shiftColors, statusDotColor } from '../data/constants.js'

const shiftFullLabel = { AM: 'Morning 06:00–14:00', PM: 'Afternoon 14:00–22:00', NT: 'Night 22:00–06:00' }

export default function Employees() {
  const [selectedId, setSelectedId] = useState(employees[0].id)
  const e = employees.find(x => x.id === selectedId)
  const sc = shiftColors[e.shift]
  const pct = Math.round((e.tasksCompleted / e.tasksTotal) * 100)
  const accColor = e.accuracy > 99 ? '#10b981' : e.accuracy > 97 ? '#38bdf8' : '#f59e0b'

  return (
    <div className="emp-layout">
      <div className="emp-list">
        <div className="emp-list-title">Team ({employees.length})</div>
        <div>
          {employees.map(emp => {
            const c = shiftColors[emp.shift]
            return (
              <div key={emp.id} className={'emp-card-item' + (selectedId === emp.id ? ' selected' : '')} onClick={() => setSelectedId(emp.id)}>
                <div className="emp-item-inner">
                  <div className="emp-avatar-wrap">
                    <div className="emp-avatar">{emp.avatar}</div>
                    <span className="emp-status-dot" style={{ background: statusDotColor[emp.status] }}></span>
                  </div>
                  <div style={{ flex: 1 }}>
                    <div className="emp-name">{emp.name}</div>
                    <div className="emp-role-text">{emp.role}</div>
                  </div>
                  <span className="shift-badge" style={{ background: c.bg, color: c.color }}>{emp.shift}</span>
                </div>
              </div>
            )
          })}
        </div>
      </div>
      <div className="emp-main">
        <div className="emp-detail-card">
          <div className="emp-detail-header">
            <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
              <div className="emp-detail-avatar">{e.avatar}</div>
              <div>
                <h3 className="emp-detail-name">{e.name}</h3>
                <div className="emp-detail-sub">{e.role} · {e.zone}</div>
                <div className="emp-status-row">
                  <span style={{ width: 7, height: 7, borderRadius: '50%', background: statusDotColor[e.status], display: 'inline-block' }}></span>
                  <span className="emp-status-label" style={{ color: statusDotColor[e.status] }}>{e.status.toUpperCase()}</span>
                  <span className="emp-shift-label" style={{ color: sc.color }}>{shiftFullLabel[sc.abbr]}</span>
                </div>
              </div>
            </div>
          </div>
          <div className="metrics-grid">
            <div className="metric-cell"><div className="metric-label">Tasks Today</div><div className="metric-val" style={{ color: e.tasksCompleted / e.tasksTotal > 0.8 ? '#10b981' : '#f59e0b' }}>{e.tasksCompleted}/{e.tasksTotal}</div><div className="metric-sub">completed</div></div>
            <div className="metric-cell"><div className="metric-label">Pick Accuracy</div><div className="metric-val" style={{ color: accColor }}>{e.accuracy}%</div><div className="metric-sub">this month</div></div>
            <div className="metric-cell"><div className="metric-label">Orders Processed</div><div className="metric-val" style={{ color: 'var(--accent)' }}>{e.ordersProcessed}</div><div className="metric-sub">this month</div></div>
            <div className="metric-cell"><div className="metric-label">Completion Rate</div><div className="metric-val">{pct}%</div><div className="metric-sub">today</div></div>
          </div>
          <div className="task-progress">
            <div className="task-progress-header"><span className="task-progress-label">Task Progress</span><span className="task-progress-val">{e.tasksCompleted} of {e.tasksTotal}</span></div>
            <div className="progress-bar-bg"><div className="progress-bar" style={{ width: `${pct}%`, background: 'var(--success)' }}></div></div>
          </div>
        </div>
        <div className="schedule-card">
          <div className="schedule-title">Weekly Shift Schedule — Aug 3–9, 2026</div>
          <div style={{ overflowX: 'auto' }}>
            <table className="schedule-table">
              <thead>
                <tr>
                  <th className="sched-th-name">Employee</th>
                  {days.map((d, i) => <th key={d} className={'sched-th' + (i === 0 ? ' today' : '')}>{d}<br /><span style={{ fontWeight: 400, fontSize: 10 }}>{3 + i}/8</span></th>)}
                </tr>
              </thead>
              <tbody>
                {employees.map(emp => {
                  const c = shiftColors[emp.shift]
                  const sched = shiftSchedule[emp.id]
                  return (
                    <tr className="sched-tr" key={emp.id}>
                      <td className="sched-td-name">
                        <div className="sched-emp-inner">
                          <div className="sched-mini-avatar">{emp.avatar}</div>
                          <div><div className="sched-emp-name">{emp.name}</div><div className="sched-emp-role">{emp.role}</div></div>
                        </div>
                      </td>
                      {sched.map((works, i) => (
                        <td className="sched-td" key={i}>
                          {works
                            ? <div className="shift-pill" style={{ background: c.bg, border: `1px solid ${c.color}40` }}><span className="shift-pill-text" style={{ color: c.color }}>{c.abbr}</span></div>
                            : <span className="sched-dash">—</span>}
                        </td>
                      ))}
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
          <div className="schedule-legend">
            <div className="sched-legend-item"><span className="sched-legend-swatch" style={{ background: 'rgba(245,158,11,0.15)', border: '1px solid rgba(245,158,11,0.4)' }}></span>Morning 06:00–14:00</div>
            <div className="sched-legend-item"><span className="sched-legend-swatch" style={{ background: 'rgba(56,189,248,0.15)', border: '1px solid rgba(56,189,248,0.4)' }}></span>Afternoon 14:00–22:00</div>
            <div className="sched-legend-item"><span className="sched-legend-swatch" style={{ background: 'rgba(167,139,250,0.15)', border: '1px solid rgba(167,139,250,0.4)' }}></span>Night 22:00–06:00</div>
          </div>
        </div>
      </div>
    </div>
  )
}
