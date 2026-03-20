import { useState, useEffect } from 'react'
import Sidebar from './components/Sidebar'
import Dashboard from './pages/Dashboard'
import Mentor from './pages/Mentor'
import Skills from './pages/Skills'
import Applications from './pages/Applications'
import MemoryLog from './pages/MemoryLog'
import Projects from './pages/Projects'

export default function App() {
  const [page, setPage] = useState('dashboard')
  const [dark, setDark] = useState(false)

  useEffect(() => {
    document.body.style.background = dark ? '#0f0f0f' : '#ffffff'
    document.body.style.color = dark ? '#e8e8e8' : '#1a1a1a'
  }, [dark])

  const theme = {
    bg:         dark ? '#0f0f0f' : '#ffffff',
    sidebar:    dark ? '#141414' : '#fafafa',
    border:     dark ? '#2a2a2a' : '#eeeeee',
    text:       dark ? '#e8e8e8' : '#1a1a1a',
    textMuted:  dark ? '#888888' : '#666666',
    card:       dark ? '#1a1a1a' : '#ffffff',
    activeNav:  dark ? '#1e1a3a' : '#f5f4ff',
    activeBorder: '#534AB7',
  }

  const pages = {
    dashboard:    <Dashboard dark={dark} theme={theme} />,
    mentor:       <Mentor dark={dark} theme={theme} />,
    skills:       <Skills dark={dark} theme={theme} />,
    projects:     <Projects dark={dark} theme={theme} />,
    applications: <Applications dark={dark} theme={theme} />,
    memory:       <MemoryLog dark={dark} theme={theme} />
  }

  return (
    <div style={{ display: 'flex', height: '100vh',
      fontFamily: 'sans-serif', background: theme.bg,
      color: theme.text, transition: 'all 0.2s' }}>

      {/* Sidebar */}
      <div style={{ width: 200, borderRight: `1px solid ${theme.border}`,
  display: 'flex', flexDirection: 'column',
  background: theme.sidebar, transition: 'all 0.2s',
  position: 'relative' }}>

        {/* Logo + toggle */}
        <div style={{ padding: '16px 16px 12px',
          borderBottom: `1px solid ${theme.border}`,
          display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div>
            <div style={{ fontWeight: 600, fontSize: 14, color: theme.text }}>
              CareerMind
            </div>
            <div style={{ fontSize: 10, color: theme.textMuted }}>
              AI powered
            </div>
          </div>
          {/* Dark mode toggle */}
          <div onClick={() => setDark(!dark)}
            style={{ width: 36, height: 20, borderRadius: 10, cursor: 'pointer',
              background: dark ? '#534AB7' : '#ddd',
              position: 'relative', transition: 'background 0.2s', flexShrink: 0 }}>
            <div style={{ position: 'absolute', top: 2,
              left: dark ? 18 : 2, width: 16, height: 16,
              borderRadius: '50%', background: '#fff',
              transition: 'left 0.2s', fontSize: 9,
              display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              {dark ? '🌙' : '☀️'}
            </div>
          </div>
        </div>

        {/* Nav items */}
        <Sidebar active={page} onNav={setPage} theme={theme} />
      </div>

      {/* Main content */}
      <main style={{ flex: 1, overflowY: 'auto', padding: '28px 32px',
        background: theme.bg, transition: 'all 0.2s' }}>
        {pages[page]}
      </main>
    </div>
  )
}