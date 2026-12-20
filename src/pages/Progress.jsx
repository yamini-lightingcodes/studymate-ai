import { TrendingUp, Award, Clock } from 'lucide-react'

const subjects = [
  { name: 'Maths', score: 75 },
  { name: 'Science', score: 60 },
  { name: 'English', score: 88 },
  { name: 'History', score: 45 },
  { name: 'Computer Science', score: 92 },
]

const summary = [
  { icon: TrendingUp, label: 'Average score', value: '72%' },
  { icon: Award, label: 'Best subject', value: 'Computer Science' },
  { icon: Clock, label: 'This week', value: '0 hrs' },
]

function Progress() {
  return (
    <div className="p-6 md:p-10">
      <h1 className="text-3xl font-bold">
        Your <span className="text-violet-400">Progress</span>
      </h1>
      <p className="mt-2 text-violet-200/70">See how you are doing in each subject.</p>

      <div className="mt-8 grid gap-6 sm:grid-cols-3">
        {summary.map(({ icon: Icon, label, value }) => (
          <div key={label} className="rounded-2xl border border-white/10 bg-[#241C3D] p-6">
            <Icon className="mb-3 text-sky-400" size={28} />
            <p className="text-2xl font-bold">{value}</p>
            <p className="text-violet-200/70">{label}</p>
          </div>
        ))}
      </div>

      <div className="mt-8 rounded-2xl border border-white/10 bg-[#241C3D] p-6">
        <h2 className="mb-6 text-xl font-semibold">Quiz performance by subject</h2>
        <div className="space-y-5">
          {subjects.map(({ name, score }) => (
            <div key={name}>
              <div className="mb-2 flex justify-between">
                <span>{name}</span>
                <span className="text-violet-300">{score}%</span>
              </div>
              <div className="h-3 w-full overflow-hidden rounded-full bg-[#1b1530]">
                <div
                  className={`h-full rounded-full ${
                    score >= 80 ? 'bg-green-500' : score >= 60 ? 'bg-violet-500' : 'bg-sky-400'
                  }`}
                  style={{ width: `${score}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Progress