const items = [
  { id: 'dashboard',    label: 'Dashboard',    icon: '▦' },
  { id: 'mentor',       label: 'AI Mentor',    icon: '◈' },
  { id: 'skills',       label: 'Skills',       icon: '★' },
  { id: 'projects',     label: 'Projects',     icon: '◻' },  
  { id: 'applications', label: 'Applications', icon: '◉' },
  { id: 'memory',       label: 'Memory Log',   icon: '◷' },
]
export default function Sidebar({ active, onNav, theme }) {
  return (
    <div style={{ flex: 1, paddingTop: 12 }}>
      <div style={{ padding: '0 12px 8px',
        fontSize: 10, color: theme.textMuted,
        letterSpacing: '0.08em', textTransform: 'uppercase' }}>
        Workspace
      </div>
      {items.map(item => (
        <div key={item.id} onClick={() => onNav(item.id)}
          style={{
            display: 'flex', alignItems: 'center', gap: 10,
            padding: '9px 14px', cursor: 'pointer', fontSize: 13,
            margin: '2px 8px', borderRadius: 8,
            borderLeft: active === item.id
              ? '3px solid #534AB7' : '3px solid transparent',
            background: active === item.id ? theme.activeNav : 'transparent',
            fontWeight: active === item.id ? 500 : 400,
            color: active === item.id ? '#534AB7' : theme.textMuted,
            transition: 'all 0.15s'
          }}
          onMouseOver={e => {
            if (active !== item.id)
              e.currentTarget.style.background = theme.activeNav
          }}
          onMouseOut={e => {
            if (active !== item.id)
              e.currentTarget.style.background = 'transparent'
          }}>
          <span style={{ fontSize: 14, opacity: 0.8 }}>{item.icon}</span>
          {item.label}
          {item.id === 'mentor' && (
            <span style={{ marginLeft: 'auto', width: 6, height: 6,
              borderRadius: '50%', background: '#1D9E75' }} />
          )}
        </div>
      ))}

      {/* Bottom user card */}
      <div style={{ position: 'absolute', bottom: 16, left: 8, right: 8,
        padding: '10px 12px', borderRadius: 10,
        background: theme.activeNav, border: `0.5px solid ${theme.border}` }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <div style={{ width: 28, height: 28, borderRadius: '50%',
            background: '#534AB7', display: 'flex', alignItems: 'center',
            justifyContent: 'center', fontSize: 11,
            fontWeight: 600, color: '#fff', flexShrink: 0 }}>
            V
          </div>
          <div>
            <div style={{ fontSize: 12, fontWeight: 500 }}>Vedika</div>
            <div style={{ fontSize: 10, color: theme.textMuted }}>
              SDE Intern seeker
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}