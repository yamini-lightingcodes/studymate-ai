import { useState } from 'react'
import { Plus, Trash2, CalendarDays } from 'lucide-react'

function Planner() {
  const [tasks, setTasks] = useState([
    { id: 1, subject: 'Maths', title: 'Revise Chapter 3', date: '2026-12-28', done: false },
    { id: 2, subject: 'Science', title: 'Practice diagrams', date: '2026-12-30', done: false },
  ])
  const [title, setTitle] = useState('')
  const [subject, setSubject] = useState('')
  const [date, setDate] = useState('')

  function addTask(e) {
    e.preventDefault()
    if (!title.trim()) return
    setTasks([
      ...tasks,
      { id: Date.now(), subject: subject || 'General', title: title.trim(), date, done: false },
    ])
    setTitle('')
    setSubject('')
    setDate('')
  }

  function toggle(id) {
    setTasks(tasks.map((t) => (t.id === id ? { ...t, done: !t.done } : t)))
  }

  function remove(id) {
    setTasks(tasks.filter((t) => t.id !== id))
  }

  const doneCount = tasks.filter((t) => t.done).length

  return (
    <div className="p-6 md:p-10">
      <h1 className="text-3xl font-bold">
        Study <span className="text-violet-400">Planner</span>
      </h1>
      <p className="mt-2 text-violet-200/70">
        {doneCount} of {tasks.length} tasks done
      </p>

      <form
        onSubmit={addTask}
        className="mt-8 grid gap-3 rounded-2xl border border-white/10 bg-[#241C3D] p-6 md:grid-cols-4"
      >
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Task (e.g. Revise Chapter 4)"
          className="rounded-xl border border-white/10 bg-[#1b1530] px-4 py-3 outline-none focus:border-violet-400 md:col-span-2"
        />
        <input
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          placeholder="Subject"
          className="rounded-xl border border-white/10 bg-[#1b1530] px-4 py-3 outline-none focus:border-violet-400"
        />
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          className="rounded-xl border border-white/10 bg-[#1b1530] px-4 py-3 outline-none focus:border-violet-400"
        />
        <button
          type="submit"
          className="flex items-center justify-center gap-2 rounded-xl bg-violet-500 py-3 font-semibold text-white transition hover:bg-violet-400 md:col-span-4"
        >
          <Plus size={18} /> Add task
        </button>
      </form>

      <div className="mt-8 space-y-3">
        {tasks.length === 0 && (
          <p className="text-violet-200/60">No tasks yet. Add your first one above.</p>
        )}
        {tasks.map((t) => (
          <div
            key={t.id}
            className="flex items-center gap-4 rounded-2xl border border-white/10 bg-[#241C3D] p-4"
          >
            <input
              type="checkbox"
              checked={t.done}
              onChange={() => toggle(t.id)}
              className="h-5 w-5 accent-violet-500"
            />
            <div className="flex-1">
              <p className={`font-semibold ${t.done ? 'text-violet-200/40 line-through' : ''}`}>
                {t.title}
              </p>
              <p className="flex items-center gap-2 text-sm text-violet-200/60">
                <span className="rounded-full bg-violet-500/20 px-3 py-0.5 text-violet-300">
                  {t.subject}
                </span>
                {t.date && (
                  <span className="flex items-center gap-1">
                    <CalendarDays size={14} /> {t.date}
                  </span>
                )}
              </p>
            </div>
            <button
              onClick={() => remove(t.id)}
              className="text-red-400 transition hover:text-red-300"
              aria-label="Delete task"
            >
              <Trash2 size={20} />
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Planner