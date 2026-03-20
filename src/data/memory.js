const DEFAULT_MEMORY = {
  name: 'Vedika',
  skills: ['React', 'TypeScript', 'SQL'],
  projects: [
    { title: 'E-commerce App', tech: ['React', 'Firebase'], deployed: true },
    { title: 'Portfolio Site', tech: ['Next.js'], deployed: true }
  ],
  applications: [
    { company: 'Google', role: 'SWE Intern', status: 'Interview' },
    { company: 'Stripe', role: 'Engineering Intern', status: 'Rejected' },
    { company: 'Razorpay', role: 'SDE Intern', status: 'Rejected' }
  ],
  rejectionReasons: [
    'Stripe — weak system design',
    'Razorpay — no backend project'
  ],
  feedbackLog: [],
  timestamps: []
}

export function loadMemory() {
  try {
    const saved = localStorage.getItem('career_memory')
    return saved ? JSON.parse(saved) : DEFAULT_MEMORY
  } catch {
    return DEFAULT_MEMORY
  }
}

export function saveMemory(data) {
  localStorage.setItem('career_memory', JSON.stringify(data))
}

export function updateMemory(key, value) {
  const mem = loadMemory()
  mem[key] = value
  saveMemory(mem)
  return mem
}