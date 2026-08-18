import { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { useApp } from '../context/AppContext.jsx'

const pageNames = {
  '/': 'DASHBOARD',
  '/inventory': 'INVENTORY',
  '/orders': 'ORDERS',
  '/map': 'WAREHOUSE MAP',
  '/employees': 'EMPLOYEES',
  '/analytics': 'ANALYTICS',
  '/reports': 'REPORTS',
  '/settings': 'SETTINGS',
}

export default function Topbar() {
  const { aiPanelOpen, toggleAiPanel } = useApp()
  const location = useLocation()
  const [clock, setClock] = useState('')

  useEffect(() => {
    function tick() {
      const now = new Date()
      setClock(now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }) + ' · Sun Aug 3, 2026')
    }
    tick()
    const id = setInterval(tick, 1000)
    return () => clearInterval(id)
  }, [])

  return (
    <header id="topbar">
      <span className="breadcrumb">WAREHOUSE / {pageNames[location.pathname] || ''}</span>
      <div className="topbar-right">
        <div className="live-indicator"><span className="live-dot"></span> LIVE</div>
        <span className="topbar-time">{clock}</span>
        <button className={'btn-ai' + (aiPanelOpen ? ' active' : '')} onClick={toggleAiPanel}>🤖 AI Assistant</button>
        <button className="btn-bell">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>
          <span className="bell-dot"></span>
        </button>
      </div>
    </header>
  )
}
