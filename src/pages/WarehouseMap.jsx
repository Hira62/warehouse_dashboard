import { useState } from 'react'
import { shelfZones } from '../data/mockData.js'
import { occColor, occLabel } from '../data/constants.js'

const SCALE = 20

export default function WarehouseMap() {
  const [heatmapOn, setHeatmapOn] = useState(true)
  const [selectedZone, setSelectedZone] = useState(null)

  const zone = shelfZones.find(z => z.id === selectedZone)

  return (
    <div className="map-layout">
      <div className="map-main">
        <div className="map-controls">
          <div>
            <div className="section-title">Warehouse Floor Map</div>
            <div className="section-sub">Interactive — click zones for details</div>
          </div>
          <button className={'btn-toggle' + (heatmapOn ? ' on' : '')} onClick={() => setHeatmapOn(v => !v)}>
            {heatmapOn ? 'Heat Map ON' : 'Heat Map OFF'}
          </button>
        </div>
        <div className="map-svg-wrap">
          <svg viewBox="0 0 680 640" preserveAspectRatio="xMidYMid meet">
            <rect width="680" height="640" fill="var(--bg)" />
            <g id="zones-group">
              {shelfZones.map(z => {
                const x = z.x * SCALE, y = z.y * SCALE, w = z.w * SCALE, h = z.h * SCALE
                const color = heatmapOn ? occColor(z.occupancy) : '#38bdf8'
                const isSelected = selectedZone === z.id
                const opacity = isSelected ? 0.7 : 0.35
                const fontSize = Math.min(w, h) < 60 ? 7 : 9
                return (
                  <g key={z.id} style={{ cursor: 'pointer' }} onClick={() => setSelectedZone(selectedZone === z.id ? null : z.id)}>
                    <rect x={x + 1} y={y + 1} width={w - 2} height={h - 2} rx="3"
                      fill={color} fillOpacity={opacity}
                      stroke={isSelected ? 'var(--primary)' : color} strokeWidth={isSelected ? 2 : 1} strokeOpacity={isSelected ? 1 : 0.6} />
                    <text x={x + w / 2} y={y + h / 2 - 4} textAnchor="middle" fill="var(--text)" fontSize={fontSize} fontFamily="JetBrains Mono" fontWeight="600" style={{ pointerEvents: 'none' }}>{z.label}</text>
                    <text x={x + w / 2} y={y + h / 2 + 10} textAnchor="middle" fill={color} fillOpacity="0.9" fontSize="8" fontFamily="JetBrains Mono" style={{ pointerEvents: 'none' }}>{z.occupancy}%</text>
                  </g>
                )
              })}
            </g>
            <g transform="translate(628,16)">
              <circle cx="14" cy="14" r="13" fill="var(--card)" stroke="var(--border)" strokeWidth="1" fillOpacity="0.85" />
              <text x="14" y="10" textAnchor="middle" fill="var(--muted-text)" fontSize="7" fontFamily="JetBrains Mono">N</text>
              <text x="14" y="22" textAnchor="middle" fill="var(--muted-text)" fontSize="7" fontFamily="JetBrains Mono">S</text>
              <text x="4" y="16" textAnchor="middle" fill="var(--muted-text)" fontSize="7" fontFamily="JetBrains Mono">W</text>
              <text x="24" y="16" textAnchor="middle" fill="var(--muted-text)" fontSize="7" fontFamily="JetBrains Mono">E</text>
            </g>
          </svg>
        </div>
        <div className="map-legend">
          <span className="map-legend-label">OCCUPANCY:</span>
          <div className="map-legend-item"><span className="legend-swatch" style={{ background: '#10b981' }}></span><span style={{ fontSize: 11, color: 'var(--muted-text)' }}>Low (&lt;40%)</span></div>
          <div className="map-legend-item"><span className="legend-swatch" style={{ background: '#38bdf8' }}></span><span style={{ fontSize: 11, color: 'var(--muted-text)' }}>Moderate (40–70%)</span></div>
          <div className="map-legend-item"><span className="legend-swatch" style={{ background: '#f59e0b' }}></span><span style={{ fontSize: 11, color: 'var(--muted-text)' }}>High (70–90%)</span></div>
          <div className="map-legend-item"><span className="legend-swatch" style={{ background: '#ef4444' }}></span><span style={{ fontSize: 11, color: 'var(--muted-text)' }}>Critical (&gt;90%)</span></div>
        </div>
      </div>
      <div className="map-side">
        <div className="card" style={{ padding: 16 }}>
          <div className="detail-title">Zone Summary</div>
          <div className="zone-list">
            {shelfZones.map(z => {
              const color = occColor(z.occupancy)
              return (
                <div key={z.id} className={'zone-row' + (selectedZone === z.id ? ' selected' : '')} onClick={() => setSelectedZone(selectedZone === z.id ? null : z.id)}>
                  <span className="zone-row-dot" style={{ background: color }}></span>
                  <span className="zone-row-name">{z.label}</span>
                  <span className="zone-row-pct" style={{ color }}>{z.occupancy}%</span>
                </div>
              )
            })}
          </div>
        </div>
        {!zone && (
          <div className="card" style={{ padding: 20, textAlign: 'center' }}>
            <div style={{ fontSize: 12, color: 'var(--muted-text)' }}>Click a zone on the map to see details</div>
          </div>
        )}
        {zone && (
          <div className="zone-detail">
            <div className="zd-title">{zone.label}</div>
            <div className="zd-cat">{zone.category}</div>
            <div className="zd-occ-row"><span className="zd-occ-label">Occupancy</span><span className="zd-occ-val" style={{ color: occColor(zone.occupancy) }}>{zone.occupancy}% — {occLabel(zone.occupancy)}</span></div>
            <div className="progress-bar-bg"><div className="progress-bar" style={{ width: `${zone.occupancy}%`, background: occColor(zone.occupancy) }}></div></div>
            {zone.temperature && <div className="cold-badge">🌡 Cold chain: {zone.temperature}</div>}
            {zone.items.length > 0 && (
              <>
                <div className="zone-items-label">Contents</div>
                {zone.items.map(i => <span className="zone-item-pill" key={i}>{i}</span>)}
              </>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
