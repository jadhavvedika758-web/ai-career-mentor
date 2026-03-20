import { useState } from 'react'
import { loadMemory, saveMemory } from '../data/memory'


const TECH_COLORS = {
  'React':     { bg: '#E6F1FB', color: '#185FA5' },
  'Next.js':   { bg: '#EEEDFE', color: '#534AB7' },
  'Firebase':  { bg: '#FAEEDA', color: '#854F0B' },
  'Node.js':   { bg: '#E1F5EE', color: '#0F6E56' },
  'MongoDB':   { bg: '#E1F5EE', color: '#0F6E56' },
  'Python':    { bg: '#FAEEDA', color: '#854F0B' },
  'SQL':       { bg: '#E6F1FB', color: '#185FA5' },
  'TypeScript':{ bg: '#EEEDFE', color: '#534AB7' },
}

const DEFAULT_COLOR = { bg: '#F1EFE8', color: '#5F5E5A' }

export default function Projects({ theme }) {
  const [memory, setMemory] = useState(loadMemory())
  const [title, setTitle]   = useState('')
  const [desc, setDesc]     = useState('')
  const [tech, setTech]     = useState('')
  const [deployed, setDeployed] = useState(false)
  const [showForm, setShowForm] = useState(false)

  function addProject() {
    if (!title.trim()) return
    const newProject = {
      title: title.trim(),
      desc: desc.trim(),
      tech: tech.split(',').map(t => t.trim()).filter(Boolean),
      deployed,
      date: new Date().toLocaleDateString()
    }
    const updated = {
      ...memory,
      projects: [...memory.projects, newProject]
    }
    saveMemory(updated)
    setMemory(updated)
    setTitle('')
    setDesc('')
    setTech('')
    setDeployed(false)
    setShowForm(false)
  }

  function removeProject(index) {
    const updated = {
      ...memory,
      projects: memory.projects.filter((_, i) => i !== index)
    }
    saveMemory(updated)
    setMemory(updated)
  }

  return (
    <div style={{ maxWidth: 640 }}>
      <div style={{ display: 'flex', alignItems: 'center',
        justifyContent: 'space-between', marginBottom: 4 }}>
        <h2 style={{ fontSize: 18, fontWeight: 500 }}>Projects</h2>
        <button onClick={() => setShowForm(!showForm)}
          style={{ padding: '8px 16px', background: '#534AB7',
            color: '#fff', border: 'none', borderRadius: 20,
            cursor: 'pointer', fontSize: 13, fontWeight: 500 }}>
          {showForm ? 'Cancel' : '+ Add Project'}
        </button>
      </div>
      <p style={{ fontSize: 13, color: theme.textMuted, marginBottom: 20 }}>
        {memory.projects.length} projects built
      </p>

      {/* Add project form */}
      {showForm && (
        <div style={{ border: `1px solid #534AB7`, borderRadius: 12,
          padding: 16, marginBottom: 20, background: theme.card }}>
          <div style={{ fontSize: 13, fontWeight: 500,
            marginBottom: 12, color: '#534AB7' }}>
            New project
          </div>
          <input value={title} onChange={e => setTitle(e.target.value)}
            placeholder="Project title"
            style={{ width: '100%', padding: '9px 12px', borderRadius: 8,
              border: `1px solid ${theme.border}`, fontSize: 13,
              marginBottom: 8, background: theme.bg,
              color: theme.text, outline: 'none' }} />
          <input value={desc} onChange={e => setDesc(e.target.value)}
            placeholder="Short description"
            style={{ width: '100%', padding: '9px 12px', borderRadius: 8,
              border: `1px solid ${theme.border}`, fontSize: 13,
              marginBottom: 8, background: theme.bg,
              color: theme.text, outline: 'none' }} />
          <input value={tech} onChange={e => setTech(e.target.value)}
            placeholder="Tech used (comma separated: React, Node.js, MongoDB)"
            style={{ width: '100%', padding: '9px 12px', borderRadius: 8,
              border: `1px solid ${theme.border}`, fontSize: 13,
              marginBottom: 12, background: theme.bg,
              color: theme.text, outline: 'none' }} />
          <div style={{ display: 'flex', alignItems: 'center',
            justifyContent: 'space-between' }}>
            <label style={{ display: 'flex', alignItems: 'center',
              gap: 8, fontSize: 13, color: theme.textMuted, cursor: 'pointer' }}>
              <input type="checkbox" checked={deployed}
                onChange={e => setDeployed(e.target.checked)} />
              Deployed / live
            </label>
            <button onClick={addProject}
              style={{ padding: '8px 20px', background: '#534AB7',
                color: '#fff', border: 'none', borderRadius: 20,
                cursor: 'pointer', fontSize: 13 }}>
              Save Project
            </button>
          </div>
        </div>
      )}

      {/* Projects list */}
      {memory.projects.length === 0 && (
        <div style={{ textAlign: 'center', padding: '40px 20px',
          color: theme.textMuted, fontSize: 13 }}>
          No projects yet. Add your first one!
        </div>
      )}

      {memory.projects.map((project, i) => (
        <div key={i} style={{ border: `0.5px solid ${theme.border}`,
          borderRadius: 12, padding: 16, marginBottom: 12,
          background: theme.card, transition: 'all 0.15s' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between',
            alignItems: 'flex-start', marginBottom: 6 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <span style={{ fontSize: 14, fontWeight: 500 }}>
                {project.title}
              </span>
              {project.deployed && (
                <span style={{ fontSize: 10, padding: '2px 8px',
                  borderRadius: 20, background: '#E1F5EE',
                  color: '#0F6E56', fontWeight: 500 }}>
                  Live
                </span>
              )}
            </div>
            <span onClick={() => removeProject(i)}
              style={{ fontSize: 18, cursor: 'pointer',
                color: theme.textMuted, lineHeight: 1, opacity: 0.5 }}>
              ×
            </span>
          </div>

          {project.desc && (
            <p style={{ fontSize: 12, color: theme.textMuted,
              marginBottom: 10, lineHeight: 1.5 }}>
              {project.desc}
            </p>
          )}

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
            {project.tech?.map((t, j) => {
              const c = TECH_COLORS[t] || DEFAULT_COLOR
              return (
                <span key={j} style={{ fontSize: 11, padding: '3px 10px',
                  borderRadius: 20, background: c.bg, color: c.color,
                  fontWeight: 500 }}>
                  {t}
                </span>
              )
            })}
          </div>

          {project.date && (
            <div style={{ fontSize: 11, color: theme.textMuted, marginTop: 8 }}>
              Added {project.date}
            </div>
          )}
        </div>
      ))}
    </div>
  )
}