import { useState, useRef, useEffect } from 'react'
import { askMentor } from '../api/groq'
import { loadMemory } from '../data/memory'
import Loader from '../components/Loader'

const CHIPS = [
  'Analyze my skill gaps',
  'Best internships for me',
  'What should I learn next?',
  'Review my resume',
]

export default function Mentor() {
  const [messages, setMessages] = useState([
    { from: 'ai', text: "Hi! I've reviewed your profile. You have strong frontend skills but I notice 2 rejections both mention backend gaps. Want me to build you a 2-week fix plan?" }
  ])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const bottomRef = useRef(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  async function send(text) {
    if (!text.trim() || loading) return
    const userMsg = { from: 'user', text }
    setMessages(prev => [...prev, userMsg])
    setInput('')
    setLoading(true)

    const memory = loadMemory()
    const history = messages.slice(-6).map(m => ({
      role: m.from === 'user' ? 'user' : 'assistant',
      content: m.text
    }))

    const reply = await askMentor(text, memory, history)
    setMessages(prev => [...prev, { from: 'ai', text: reply }])
    setLoading(false)
  }

  return (
    <div style={{ maxWidth: 640, display: 'flex',
      flexDirection: 'column', height: '82vh' }}>

      {/* Header */}
      <div style={{ marginBottom: 16 }}>
        <h2 style={{ fontSize: 18, fontWeight: 500, marginBottom: 4 }}>
          AI Mentor
        </h2>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <div style={{ width: 7, height: 7, borderRadius: '50%',
            background: '#1D9E75' }} />
          <span style={{ fontSize: 12, color: '#888' }}>
            Hindsight memory active
          </span>
        </div>
      </div>

      {/* Messages */}
      <div style={{ flex: 1, overflowY: 'auto', display: 'flex',
        flexDirection: 'column', gap: 12, paddingBottom: 8 }}>
        {messages.map((m, i) => (
          <div key={i} style={{
            display: 'flex',
            justifyContent: m.from === 'user' ? 'flex-end' : 'flex-start'
          }}>
            {m.from === 'ai' && (
              <div style={{ width: 28, height: 28, borderRadius: '50%',
                background: '#EEEDFE', display: 'flex', alignItems: 'center',
                justifyContent: 'center', fontSize: 12, fontWeight: 500,
                color: '#534AB7', marginRight: 8, flexShrink: 0, marginTop: 2 }}>
                AI
              </div>
            )}
            <div style={{
              maxWidth: '78%', padding: '10px 14px', borderRadius:
                m.from === 'user' ? '12px 12px 0 12px' : '0 12px 12px 12px',
              background: m.from === 'user' ? '#534AB7' : '#f5f4ff',
              color: m.from === 'user' ? '#fff' : '#1a1a1a',
              fontSize: 13, lineHeight: 1.6
            }}>
              {m.text}
            </div>
          </div>
        ))}

       {loading && (
  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
    <div style={{ width: 28, height: 28, borderRadius: '50%',
      background: '#EEEDFE', display: 'flex', alignItems: 'center',
      justifyContent: 'center', fontSize: 12, color: '#534AB7' }}>
      AI
    </div>
    <Loader />
  </div>
)}
        <div ref={bottomRef} />
      </div>

      {/* Quick chips */}
      <div style={{ display: 'flex', gap: 6, marginBottom: 10,
        flexWrap: 'wrap', paddingTop: 8 }}>
        {CHIPS.map(c => (
          <button key={c} onClick={() => send(c)}
            style={{ fontSize: 11, padding: '5px 12px', borderRadius: 20,
              border: '1px solid #ddd', background: 'transparent',
              cursor: 'pointer', color: '#555', transition: 'all 0.15s' }}
            onMouseOver={e => e.target.style.background = '#EEEDFE'}
            onMouseOut={e => e.target.style.background = 'transparent'}>
            {c}
          </button>
        ))}
      </div>

      {/* Input */}
      <div style={{ display: 'flex', gap: 8, borderTop: '1px solid #f0f0f0',
        paddingTop: 12 }}>
        <input value={input} onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && send(input)}
          placeholder="Ask your mentor anything..."
          style={{ flex: 1, padding: '10px 14px', borderRadius: 24,
            border: '1px solid #e0e0e0', fontSize: 13, outline: 'none',
            background: '#fafafa' }} />
        <button onClick={() => send(input)}
          disabled={loading}
          style={{ padding: '10px 20px', background: loading ? '#ccc' : '#534AB7',
            color: '#fff', border: 'none', borderRadius: 24,
            cursor: loading ? 'not-allowed' : 'pointer', fontSize: 13,
            fontWeight: 500 }}>
          Send
        </button>
      </div>
    </div>
  )
}