import { useState, useEffect } from 'react'
import { loadMemory } from '../data/memory'
import { askMentor } from '../api/groq'

export default function Dashboard() {
  const [memory, setMemory] = useState(loadMemory())
  const [insight, setInsight] = useState('')
  const [loadingInsight, setLoadingInsight] = useState(false)

  const rejected = memory.applications.filter(a => a.status === 'Rejected').length
  const interviews = memory.applications.filter(a => a.status === 'Interview').length
  const offers = memory.applications.filter(a => a.status === 'Offer').length

  useEffect(() => {
    if (rejected > 0) {
      setLoadingInsight(true)
      askMentor('In one short paragraph, what pattern do you see in my rejections and what is the single most important thing I should fix this week?', memory)
        .then(r => { setInsight(r); setLoadingInsight(false) })
    }
  }, [])

  const skills = [
    { name: 'React / Next.js', pct: 85, color: '#534AB7' },
    { name: 'System Design',   pct: 30, color: '#E24B4A' },
    { name: 'Python / ML',     pct: 55, color: '#EF9F27' },
    { name: 'SQL / Databases', pct: 60, color: '#1D9E75' },
  ]

  return (
    <div style={{ maxWidth: 680 }}>

      <div style={{ marginBottom: 24 }}>
        <h2 style={{ fontSize: 18, fontWeight: 500, marginBottom: 4 }}>
          Welcome back, {memory.name}
        </h2>
        <p style={{ fontSize: 13, color: '#888' }}>
          Here's your career snapshot
        </p>
      </div>

      {/* Stat cards */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr 1fr',
        gap: 12, marginBottom: 24 }}>
        {[
          { label: 'Skills',       value: memory.skills.length,          color: '#534AB7', bg: '#EEEDFE' },
          { label: 'Applications', value: memory.applications.length,    color: '#185FA5', bg: '#E6F1FB' },
          { label: 'Interviews',   value: interviews,                     color: '#0F6E56', bg: '#E1F5EE' },
          { label: 'Rejections',   value: rejected,                       color: '#A32D2D', bg: '#FCEBEB' },
        ].map(card => (
          <div key={card.label} style={{ padding: '14px 16px',
            background: card.bg, borderRadius: 12 }}>
            <div style={{ fontSize: 11, color: card.color,
              fontWeight: 500, marginBottom: 4 }}>{card.label}</div>
            <div style={{ fontSize: 28, fontWeight: 500,
              color: card.color }}>{card.value}</div>
          </div>
        ))}
      </div>

      {/* Hindsight insight box */}
      {rejected > 0 && (
        <div style={{ background: '#EEEDFE', borderRadius: 12,
          padding: 16, marginBottom: 24 }}>
          <div style={{ fontSize: 11, fontWeight: 500,
            color: '#534AB7', marginBottom: 6 }}>
            Hindsight insight
          </div>
          <p style={{ fontSize: 13, color: '#3C3489', lineHeight: 1.7, margin: 0 }}>
            {loadingInsight ? 'Analyzing your rejection patterns...' : insight}
          </p>
        </div>
      )}

      {/* Skill gap bars */}
      <div style={{ border: '0.5px solid #eee', borderRadius: 12,
        padding: 16, marginBottom: 24 }}>
        <div style={{ fontSize: 13, fontWeight: 500, marginBottom: 14 }}>
          Skill gaps for target roles
        </div>
        {skills.map(skill => (
          <div key={skill.name} style={{ marginBottom: 12 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between',
              fontSize: 12, marginBottom: 4 }}>
              <span style={{ color: '#333' }}>{skill.name}</span>
              <span style={{ color: '#888' }}>{skill.pct}%</span>
            </div>
            <div style={{ height: 5, background: '#f0f0f0', borderRadius: 3 }}>
              <div style={{ height: 5, width: skill.pct+'%',
                background: skill.color, borderRadius: 3,
                transition: 'width 0.6s ease' }} />
            </div>
          </div>
        ))}
      </div>

      {/* Recent applications */}
      <div style={{ border: '0.5px solid #eee', borderRadius: 12, padding: 16 }}>
        <div style={{ fontSize: 13, fontWeight: 500, marginBottom: 14 }}>
          Recent applications
        </div>
        {memory.applications.slice(-4).reverse().map((app, i) => {
          const colors = {
            Applied:   { bg: '#E6F1FB', color: '#185FA5' },
            Interview: { bg: '#E1F5EE', color: '#0F6E56' },
            Rejected:  { bg: '#FCEBEB', color: '#A32D2D' },
            Offer:     { bg: '#E1F5EE', color: '#0F6E56' },
          }
          const c = colors[app.status] || colors.Applied
          return (
            <div key={i} style={{ display: 'flex', justifyContent: 'space-between',
              alignItems: 'center', paddingBottom: 10, marginBottom: 10,
              borderBottom: i < 3 ? '0.5px solid #f0f0f0' : 'none' }}>
              <div>
                <div style={{ fontSize: 13, fontWeight: 500 }}>{app.company}</div>
                <div style={{ fontSize: 11, color: '#888' }}>{app.role}</div>
              </div>
              <span style={{ fontSize: 11, padding: '3px 10px',
                borderRadius: 20, background: c.bg, color: c.color }}>
                {app.status}
              </span>
            </div>
          )
        })}
      </div>

    </div>
  )
}