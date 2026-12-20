import { Clock, BookOpen, Target, Flame } from 'lucide-react'

const stats = [
  { icon: Clock, label: 'Study time', value: '0 hrs' },
  { icon: BookOpen, label: 'Notes summarized', value: '0' },
  { icon: Target, label: 'Quizzes taken', value: '0' },
  { icon: Flame, label: 'Day streak', value: '0' },
]

function Dashboard() {
  return (
    <div className="p-6 md:p-10">
      <h1 className="text-3xl font-bold">
        Welcome back, <span className="text-violet-400">Student</span> 👋
      </h1>
      <p className="mt-2 text-violet-200/70">Here is your study overview.</p>

      <div className="mt-8 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map(({ icon: Icon, label, value }) => (
          <div
            key={label}
            className="rounded-2xl border border-white/10 bg-[#241C3D] p-6"
          >
            <Icon className="mb-3 text-sky-400" size={28} />
            <p className="text-3xl font-bold">{value}</p>
            <p className="text-violet-200/70">{label}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Dashboard