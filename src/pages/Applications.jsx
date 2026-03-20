import { useState } from 'react'
import { loadMemory, saveMemory } from '../data/memory'

const STATUSES = ['Applied', 'Interview', 'Rejected', 'Offer']
const STATUS_COLORS = {
  Applied:   { bg: '#E6F1FB', color: '#185FA5' },
  Interview: { bg: '#E1F5EE', color: '#0F6E56' },
  Rejected:  { bg: '#FCEBEB', color: '#A32D2D' },
  Offer:     { bg: '#E1F5EE', color: '#0F6E56' },
}

export default function Applications() {
  const [memory, setMemory] = useState(loadMemory())
  const [company, setCompany] = useState('')
  const [role, setRole] = useState('')

  function addApp() {
    if (!company.trim()) return
    const newApp = { company: company.trim(), role: role.trim(), status: 'Applied' }
    const updated = { ...memory, applications: [...memory.applications, newApp] }
    saveMemory(updated)
    setMemory(updated)
    setCompany('')
    setRole('')
  }

  function updateStatus(index, status) {
    const apps = [...memory.applications]
    apps[index].status = status
    let updated = { ...memory, applications: apps }
    if (status === 'Rejected') {
      const reason = prompt(`Why were you rejected at ${apps[index].company}?`)
      if (reason) {
        updated.rejectionReasons = [...(memory.rejectionReasons || []),
          `${apps[index].company} — ${reason}`]
        updated.timestamps = [...(memory.timestamps || []),
          { event: `Rejected at ${apps[index].company}`, date: new Date().toLocaleDateString() }]
      }
    }
    saveMemory(updated)
    setMemory(updated)
  }

  return (
    <div style={{ maxWidth: 640 }}>
      <h2 style={{ fontSize: 16, fontWeight: 500, marginBottom: 16 }}>Applications</h2>
      <div style={{ display: 'flex', gap: 8, marginBottom: 20 }}>
        <input value={company} onChange={e => setCompany(e.target.value)}
          placeholder="Company" style={{ flex: 1, padding: '9px 12px',
            borderRadius: 8, border: '1px solid #ddd', fontSize: 13 }} />
        <input value={role} onChange={e => setRole(e.target.value)}
          placeholder="Role" style={{ flex: 1, padding: '9px 12px',
            borderRadius: 8, border: '1px solid #ddd', fontSize: 13 }} />
        <button onClick={addApp} style={{ padding: '9px 18px', background: '#534AB7',
          color: '#fff', border: 'none', borderRadius: 8, cursor: 'pointer', fontSize: 13 }}>
          Add
        </button>
      </div>
      {memory.applications.map((app, i) => (
        <div key={i} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          padding: '10px 14px', border: '0.5px solid #eee', borderRadius: 8, marginBottom: 8 }}>
          <div>
            <div style={{ fontSize: 13, fontWeight: 500 }}>{app.company}</div>
            <div style={{ fontSize: 12, color: '#888' }}>{app.role}</div>
          </div>
          <select value={app.status} onChange={e => updateStatus(i, e.target.value)}
            style={{ fontSize: 12, padding: '4px 8px', borderRadius: 20,
              border: 'none', cursor: 'pointer',
              background: STATUS_COLORS[app.status]?.bg || '#eee',
              color: STATUS_COLORS[app.status]?.color || '#333' }}>
            {STATUSES.map(s => <option key={s}>{s}</option>)}
          </select>
        </div>
      ))}
    </div>
  )
}