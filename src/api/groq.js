const GROQ_KEY = import.meta.env.VITE_GROQ_KEY
const PRIMARY   = 'qwen-qwq-32b'
const FALLBACK  = 'llama-3.3-70b-versatile'

function buildSystemPrompt(memory) {
  return `You are CareerMind, an AI career advisor with hindsight memory.
Skills: ${memory.skills?.join(', ')}
Projects: ${memory.projects?.map(p => p.title).join(', ')}
Applications: ${memory.applications?.map(a => `${a.company} (${a.status})`).join(', ')}
Rejection reasons: ${memory.rejectionReasons?.join(', ')}
Be specific, detect patterns, keep replies under 100 words.`
}

async function callGroq(messages, model) {
  const res = await fetch('https://api.groq.com/openai/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${GROQ_KEY}`
    },
    body: JSON.stringify({ model, messages, max_tokens: 300, temperature: 0.7 })
  })
  if (!res.ok) throw new Error(`HTTP ${res.status}`)
  const data = await res.json()
  if (!data.choices?.[0]?.message?.content) throw new Error('Empty response')
  return data.choices[0].message.content
}

export async function askMentor(userMessage, memory, history = []) {
  const messages = [
    { role: 'system', content: buildSystemPrompt(memory) },
    ...history.slice(-6),
    { role: 'user', content: userMessage }
  ]
  try {
    return await callGroq(messages, PRIMARY)
  } catch {
    try {
      return await callGroq(messages, FALLBACK)
    } catch {
      return "Connection issue — check your Groq API key and try again."
    }
  }
}