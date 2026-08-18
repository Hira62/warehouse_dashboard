import { useEffect, useRef, useState } from 'react'
import { useApp } from '../context/AppContext.jsx'
import { aiResponses } from '../data/constants.js'

const quickPrompts = [
  'Which SKUs need immediate restock?',
  "Summarize today's order status",
  'Any SLA at risk?',
  'Show warehouse utilization',
]

function buildResponse(text) {
  const lower = text.toLowerCase()
  if (lower.includes('restock') || lower.includes('sku') || lower.includes('stock')) return aiResponses.restock
  if (lower.includes('order') || lower.includes('status') || lower.includes('summar')) return aiResponses.orderStatus
  if (lower.includes('sla') || lower.includes('delay') || lower.includes('risk')) return aiResponses.sla
  if (lower.includes('utiliz') || lower.includes('warehouse') || lower.includes('zone')) return aiResponses.utilization
  return "I've processed your query. For specific answers, try asking about:\n• Stock levels or restock needs\n• Order SLA status\n• Warehouse utilization\n• Shift productivity"
}

export default function AIPanel() {
  const { aiPanelOpen, toggleAiPanel } = useApp()
  const [messages, setMessages] = useState([
    { role: 'assistant', text: "Hello Amara. I'm monitoring your warehouse in real time. How can I help you today?" },
  ])
  const [input, setInput] = useState('')
  const [thinking, setThinking] = useState(false)
  const scrollRef = useRef(null)

  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight
  }, [messages, thinking])

  function send(text) {
    if (!text.trim()) return
    setMessages(m => [...m, { role: 'user', text }])
    setInput('')
    setThinking(true)
    setTimeout(() => {
      setThinking(false)
      setMessages(m => [...m, { role: 'assistant', text: buildResponse(text) }])
    }, 800 + Math.random() * 500)
  }

  if (!aiPanelOpen) return null

  return (
    <aside id="ai-panel" style={{ display: 'flex', flexDirection: 'column' }}>
      <div className="ai-header">
        <div className="ai-header-icon">🤖</div>
        <div>
          <div className="ai-header-title">AI Assistant</div>
          <div className="ai-header-sub"><span className="live-dot"></span> Connected to live warehouse data</div>
        </div>
        <button className="ai-close" onClick={toggleAiPanel}>✕</button>
      </div>
      <div className="ai-messages" ref={scrollRef}>
        {messages.map((m, i) => (
          <div key={i} className={'ai-msg' + (m.role === 'user' ? ' user' : '')}>
            <div className={'ai-bubble ' + m.role}>{m.text}</div>
          </div>
        ))}
        {thinking && (
          <div className="ai-thinking"><span className="thinking-dot"></span><span className="thinking-dot"></span><span className="thinking-dot"></span></div>
        )}
      </div>
      <div className="ai-quick">
        {quickPrompts.map(q => (
          <button key={q} className="ai-quick-btn" onClick={() => send(q)}>{q}</button>
        ))}
      </div>
      <div className="ai-input-row">
        <input
          className="ai-input"
          type="text"
          placeholder="Ask about inventory, orders, staff…"
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => { if (e.key === 'Enter') send(input) }}
        />
        <button className="ai-send" onClick={() => send(input)}>Send</button>
      </div>
    </aside>
  )
}
