import { useState } from 'react'
import { useApp } from '../context/AppContext.jsx'

export default function Settings() {
  const { darkMode, toggleDarkMode } = useApp()
  const [profile, setProfile] = useState({ name: 'Amara Diallo', role: 'Supervisor', email: 'amara.diallo@nexawms.com' })
  const [notifications, setNotifications] = useState({
    criticalStock: true,
    slaBreach: true,
    dailySummary: false,
    newOrders: true,
  })
  const [warehouse, setWarehouse] = useState({ name: 'NexaWMS Central', reorderBuffer: 15, timezone: 'America/Chicago' })
  const [saved, setSaved] = useState(false)

  function handleSave(e) {
    e.preventDefault()
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  return (
    <div className="settings-layout">
      <form className="card settings-card" onSubmit={handleSave}>
        <div className="chart-title">Profile</div>
        <div className="chart-sub" style={{ marginBottom: 16 }}>Your account details</div>

        <label className="settings-label">Full Name</label>
        <input className="search-input settings-input" type="text" value={profile.name}
          onChange={e => setProfile(p => ({ ...p, name: e.target.value }))} />

        <label className="settings-label">Role</label>
        <input className="search-input settings-input" type="text" value={profile.role}
          onChange={e => setProfile(p => ({ ...p, role: e.target.value }))} />

        <label className="settings-label">Email</label>
        <input className="search-input settings-input" type="email" value={profile.email}
          onChange={e => setProfile(p => ({ ...p, email: e.target.value }))} />

        <div className="chart-title" style={{ marginTop: 24 }}>Appearance</div>
        <div className="chart-sub" style={{ marginBottom: 12 }}>Interface theme</div>
        <div className="settings-toggle-row">
          <span className="settings-toggle-label">Dark Mode</span>
          <button type="button" className={'settings-switch' + (darkMode ? ' on' : '')} onClick={toggleDarkMode}>
            <span className="settings-switch-knob" />
          </button>
        </div>

        <div className="chart-title" style={{ marginTop: 24 }}>Notifications</div>
        <div className="chart-sub" style={{ marginBottom: 12 }}>Choose what triggers an alert</div>
        {[
          ['criticalStock', 'Critical stock alerts'],
          ['slaBreach', 'SLA breach warnings'],
          ['dailySummary', 'Daily summary email'],
          ['newOrders', 'New order notifications'],
        ].map(([key, label]) => (
          <div className="settings-toggle-row" key={key}>
            <span className="settings-toggle-label">{label}</span>
            <button type="button" className={'settings-switch' + (notifications[key] ? ' on' : '')}
              onClick={() => setNotifications(n => ({ ...n, [key]: !n[key] }))}>
              <span className="settings-switch-knob" />
            </button>
          </div>
        ))}

        <div className="chart-title" style={{ marginTop: 24 }}>Warehouse Configuration</div>
        <div className="chart-sub" style={{ marginBottom: 12 }}>Operational defaults</div>

        <label className="settings-label">Warehouse Name</label>
        <input className="search-input settings-input" type="text" value={warehouse.name}
          onChange={e => setWarehouse(w => ({ ...w, name: e.target.value }))} />

        <label className="settings-label">Reorder Buffer (%)</label>
        <input className="search-input settings-input" type="number" min="0" max="100" value={warehouse.reorderBuffer}
          onChange={e => setWarehouse(w => ({ ...w, reorderBuffer: Number(e.target.value) }))} />

        <label className="settings-label">Timezone</label>
        <select className="select-input settings-input" value={warehouse.timezone}
          onChange={e => setWarehouse(w => ({ ...w, timezone: e.target.value }))}>
          <option value="America/Chicago">America/Chicago</option>
          <option value="America/New_York">America/New_York</option>
          <option value="America/Los_Angeles">America/Los_Angeles</option>
          <option value="Europe/London">Europe/London</option>
        </select>

        <div style={{ display: 'flex', gap: 10, marginTop: 24, alignItems: 'center' }}>
          <button type="submit" className="btn-create-po">Save Changes</button>
          {saved && <span style={{ fontSize: 12, color: 'var(--success)' }}>Saved ✓</span>}
        </div>
      </form>

      <div className="card settings-card">
        <div className="chart-title">Preview</div>
        <div className="chart-sub" style={{ marginBottom: 16 }}>How your profile appears in the sidebar</div>
        <div className="user-card" style={{ maxWidth: 260 }}>
          <div className="user-avatar">{profile.name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase()}</div>
          <div>
            <div className="user-name">{profile.name}</div>
            <div className="user-role">{profile.role}</div>
          </div>
        </div>
        <div className="detail-row" style={{ marginTop: 20 }}><span className="detail-label">Email</span><span className="detail-val mono">{profile.email}</span></div>
        <div className="detail-row"><span className="detail-label">Warehouse</span><span className="detail-val mono">{warehouse.name}</span></div>
        <div className="detail-row"><span className="detail-label">Reorder Buffer</span><span className="detail-val mono">{warehouse.reorderBuffer}%</span></div>
        <div className="detail-row"><span className="detail-label">Timezone</span><span className="detail-val mono">{warehouse.timezone}</span></div>
      </div>
    </div>
  )
}
