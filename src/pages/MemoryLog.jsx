import { loadMemory } from '../data/memory'

export default function MemoryLog() {
  const memory = loadMemory()

  const entries = [
    ...memory.skills.map(s => ({ text: `Skill added: ${s}`, color: '#534AB7' })),
    ...memory.projects.map(p => ({ text: `Project: ${p.title}`, color: '#1D9E75' })),
    ...(memory.rejectionReasons || []).map(r => ({ text: `Rejection: ${r}`, color: '#E24B4A' })),
    ...(memory.timestamps || []).map(t => ({ text: t.event, date: t.date, color: '#EF9F27' })),
  ]

  return (
    <div style={{ maxWidth: 600 }}>
      <h2 style={{ fontSize: 16, fontWeight: 500, marginBottom: 16 }}>Memory Log</h2>
      <p style={{ fontSize: 12, color: '#888', marginBottom: 16 }}>
        Everything the AI remembers about you
      </p>
      {entries.map((e, i) => (
        <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10,
          padding: '8px 10px', border: '0.5px solid #eee', borderRadius: 8, marginBottom: 6 }}>
          <div style={{ width: 8, height: 8, borderRadius: '50%',
            background: e.color, flexShrink: 0 }} />
          <span style={{ fontSize: 13, flex: 1 }}>{e.text}</span>
          {e.date && <span style={{ fontSize: 11, color: '#aaa' }}>{e.date}</span>}
        </div>
      ))}
    </div>
  )
}