import { useState } from 'react'
import { Send, Bot, User } from 'lucide-react'

const subjects = ['General', 'Maths', 'Science', 'English', 'History', 'Computer Science']

function AITutor() {
  const [subject, setSubject] = useState('General')
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [messages, setMessages] = useState([
    { role: 'ai', text: 'Hi! I am your AI tutor. Ask me anything about your studies.' },
  ])

  async function sendMessage(e) {
    e.preventDefault()
    if (!input.trim() || loading) return
    const question = input.trim()
    setMessages((prev) => [...prev, { role: 'user', text: question }])
    setInput('')
    setLoading(true)

    try {
      const res = await fetch('http://localhost:5000/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: question, subject }),
      })
      const data = await res.json()
      setMessages((prev) => [...prev, { role: 'ai', text: data.reply }])
    } catch {
      setMessages((prev) => [
        ...prev,
        { role: 'ai', text: 'Sorry, I could not reach the server. Is the backend running?' },
      ])
    }
    setLoading(false)
  }

  return (
    <div className="flex h-[calc(100vh-73px)] flex-col p-6 md:p-10">
      <div className="mb-4 flex items-center justify-between">
        <h1 className="text-3xl font-bold">
          AI <span className="text-violet-400">Tutor</span>
        </h1>
        <select
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          className="rounded-xl border border-white/10 bg-[#241C3D] px-4 py-2 text-violet-100 outline-none"
        >
          {subjects.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
      </div>

      <div className="flex-1 space-y-4 overflow-y-auto rounded-2xl border border-white/10 bg-[#1b1530] p-6">
        {messages.map((m, i) => (
          <div key={i} className={`flex gap-3 ${m.role === 'user' ? 'justify-end' : ''}`}>
            {m.role === 'ai' && <Bot className="mt-1 shrink-0 text-sky-400" />}
            <p
              className={`max-w-xl rounded-2xl px-4 py-3 ${
                m.role === 'user' ? 'bg-violet-500 text-white' : 'bg-[#241C3D]'
              }`}
            >
              {m.text}
            </p>
            {m.role === 'user' && <User className="mt-1 shrink-0 text-violet-300" />}
          </div>
        ))}
        {loading && (
          <div className="flex gap-3">
            <Bot className="mt-1 shrink-0 text-sky-400" />
            <p className="rounded-2xl bg-[#241C3D] px-4 py-3 text-violet-200/70">Thinking...</p>
          </div>
        )}
      </div>

      <form onSubmit={sendMessage} className="mt-4 flex gap-3">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={`Ask a ${subject} question...`}
          className="flex-1 rounded-xl border border-white/10 bg-[#241C3D] px-4 py-3 text-white outline-none focus:border-violet-400"
        />
        <button
          type="submit"
          disabled={loading}
          className="flex items-center gap-2 rounded-xl bg-violet-500 px-6 font-semibold text-white transition hover:bg-violet-400 disabled:opacity-50"
        >
          <Send size={18} /> Send
        </button>
      </form>
    </div>
  )
}

export default AITutor