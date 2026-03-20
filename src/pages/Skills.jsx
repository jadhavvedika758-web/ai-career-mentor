import { useState } from 'react'
import { loadMemory, saveMemory } from '../data/memory'

const SUGGESTED = ['Node.js', 'System Design', 'Docker', 'GraphQL', 'AWS', 'DSA']

const SKILL_COLORS = [
  { bg: '#EEEDFE', color: '#534AB7' },
  { bg: '#E1F5EE', color: '#0F6E56' },
  { bg: '#E6F1FB', color: '#185FA5' },
  { bg: '#FAEEDA', color: '#854F0B' },
  { bg: '#FCEBEB', color: '#A32D2D' },
]

export default function Skills({ theme }) {
  const [memory, setMemory] = useState(loadMemory())
  const [input, setInput] = useState('')

  function addSkill(skill) {
    const s = skill || input.trim()
    if (!s || memory.skills.includes(s)) return
    const updated = { ...memory, skills: [...memory.skills, s] }
    saveMemory(updated)
    setMemory(updated)
    setInput('')
  }

  function removeSkill(index) {
    const updated = { ...memory,
      skills: memory.skills.filter((_, i) => i !== index) }
    saveMemory(updated)
    setMemory(updated)
  }

  return (
    <div style={{ maxWidth: 600 }}>
      <h2 style={{ fontSize: 18, fontWeight: 500, marginBottom: 4 }}>Skills</h2>
      <p style={{ fontSize: 13, color: theme.textMuted, marginBottom: 20 }}>
        {memory.skills.length} skills tracked
      </p>

      {/* Skills grid */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 24 }}>
        {memory.skills.map((s, i) => {
          const c = SKILL_COLORS[i % SKILL_COLORS.length]
          return (
            <div key={i} style={{ display: 'flex', alignItems: 'center',
              gap: 6, background: c.bg, color: c.color,
              padding: '5px 12px', borderRadius: 20, fontSize: 13,
              fontWeight: 500 }}>
              {s}
              <span onClick={() => removeSkill(i)}
                style={{ cursor: 'pointer', opacity: 0.6,
                  fontSize: 14, lineHeight: 1 }}>×</span>
            </div>
          )
        })}
      </div>

      {/* Add skill input */}
      <div style={{ display: 'flex', gap: 8, marginBottom: 20 }}>
        <input value={input} onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && addSkill()}
          placeholder="Type a skill and press Enter..."
          style={{ flex: 1, padding: '10px 14px', borderRadius: 24,
            border: `1px solid ${theme.border}`, fontSize: 13,
            background: theme.card, color: theme.text, outline: 'none' }} />
        <button onClick={() => addSkill()}
          style={{ padding: '10px 20px', background: '#534AB7',
            color: '#fff', border: 'none', borderRadius: 24,
            cursor: 'pointer', fontSize: 13, fontWeight: 500 }}>
          Add
        </button>
      </div>

      {/* Suggested skills */}
      <div>
        <div style={{ fontSize: 12, color: theme.textMuted,
          marginBottom: 10, fontWeight: 500 }}>
          Suggested to add
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
          {SUGGESTED.filter(s => !memory.skills.includes(s)).map(s => (
            <div key={s} onClick={() => addSkill(s)}
              style={{ padding: '5px 12px', borderRadius: 20, fontSize: 12,
                border: `1px dashed ${theme.border}`, cursor: 'pointer',
                color: theme.textMuted, transition: 'all 0.15s' }}
              onMouseOver={e => {
                e.currentTarget.style.background = '#EEEDFE'
                e.currentTarget.style.color = '#534AB7'
                e.currentTarget.style.borderColor = '#534AB7'
              }}
              onMouseOut={e => {
                e.currentTarget.style.background = 'transparent'
                e.currentTarget.style.color = theme.textMuted
                e.currentTarget.style.borderColor = theme.border
              }}>
              + {s}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}