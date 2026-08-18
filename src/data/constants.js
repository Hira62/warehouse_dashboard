export const statusConfig = {
  ok:       { label:'In Stock',  color:'#10b981', bg:'rgba(16,185,129,0.1)' },
  low:      { label:'Low Stock', color:'#f59e0b', bg:'rgba(245,158,11,0.1)' },
  critical: { label:'Critical',  color:'#ef4444', bg:'rgba(239,68,68,0.1)' },
  overstock:{ label:'Overstock', color:'#a78bfa', bg:'rgba(167,139,250,0.1)' },
}

export const stockBarColor = { ok:'#10b981', low:'#f59e0b', critical:'#ef4444', overstock:'#a78bfa' }

export const priorityConfig = {
  critical:{ color:'#ef4444', bg:'rgba(239,68,68,0.1)', label:'CRITICAL' },
  high:    { color:'#f59e0b', bg:'rgba(245,158,11,0.1)', label:'HIGH' },
  medium:  { color:'#38bdf8', bg:'rgba(56,189,248,0.1)', label:'MEDIUM' },
  low:     { color:'#64748b', bg:'rgba(100,116,139,0.1)', label:'LOW' },
}

export const columns = [
  { id:'pending', label:'Pending', color:'#64748b' },
  { id:'picking', label:'Picking', color:'#38bdf8' },
  { id:'packing', label:'Packing', color:'#f59e0b' },
  { id:'shipped', label:'Shipped', color:'#10b981' },
  { id:'returned', label:'Returned', color:'#ef4444' },
]

export const shiftColors = {
  morning:   { color:'#f59e0b', bg:'rgba(245,158,11,0.15)', abbr:'AM' },
  afternoon: { color:'#38bdf8', bg:'rgba(56,189,248,0.15)', abbr:'PM' },
  night:     { color:'#a78bfa', bg:'rgba(167,139,250,0.15)', abbr:'NT' },
}

export const statusDotColor = { active:'#10b981', break:'#f59e0b', off:'#64748b' }

export const days = ['Mon','Tue','Wed','Thu','Fri','Sat','Sun']

export function occColor(pct) {
  if (pct >= 90) return '#ef4444'
  if (pct >= 70) return '#f59e0b'
  if (pct >= 40) return '#38bdf8'
  return '#10b981'
}

export function occLabel(pct) {
  if (pct >= 90) return 'Critical'
  if (pct >= 70) return 'High'
  if (pct >= 40) return 'Moderate'
  return 'Low'
}

export function timeUntil(dueStr) {
  const due = new Date(dueStr), now = new Date('2026-08-03T08:50:00Z')
  const diff = (due - now) / 60000
  if (diff < 0) return { label:'OVERDUE', urgent:true }
  if (diff < 60) return { label:`${Math.round(diff)}m left`, urgent:true }
  return { label:`${Math.round(diff/60)}h left`, urgent:false }
}

export const aiResponses = {
  restock: '⚠️ 2 SKUs at critical levels:\n\n• ELC-0099 (Smart LED Bulb) — 3 units, threshold 40. Supplier: LumiTech GmbH. Est. lead time 4 days.\n• HOM-0023 (Water Bottle) — 6 units, threshold 30. Supplier: HydroLife Inc. Est. lead time 3 days.\n\nAlso low: ELC-0042, ELC-0201, CLT-0078. I can generate purchase orders for all 5 if needed.',
  orderStatus: '📦 Aug 3, 2026 — 08:50 AM\n\n• Pending: 2 orders (ORD-8841 critical, ORD-8842 high)\n• Picking: 2 orders in progress\n• Packing: 2 orders (ORD-8829 approaching SLA!)\n• Shipped: 3 orders dispatched\n• Returned: 2 pending inspection\n\n1 order (ORD-8829) is at risk of missing its 09:00 SLA — currently being packed by Yuki Tanaka.',
  sla: '🚨 1 SLA breach risk identified:\n\nORD-8829 — TechHub Distribution, San Francisco\n• Status: Packing (Yuki Tanaka)\n• Due: 09:00 today (10 minutes remaining)\n• 20 items, 11.4 kg\n• Priority: Critical\n\nRecommendation: Escalate to supervisor Amara Diallo immediately.',
  utilization: '🏭 Current warehouse utilization: 54%\n\n• Zone B-01 at 95% — nearing capacity (Clothing)\n• Zone A-01 at 88% — Electronics hot zone\n• Cold Storage at 50% — normal\n• Zones C-01 and D-07 have lowest occupancy (<30%)\n\nOverall health: Good. Zone B-01 should be reviewed for restacking.',
}
