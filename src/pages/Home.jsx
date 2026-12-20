import { Link } from 'react-router-dom'
import {
  Brain,
  FileText,
  Layers,
  ClipboardCheck,
  CalendarDays,
  TrendingUp,
  Sparkles,
} from 'lucide-react'

const features = [
  { icon: Brain, title: 'AI Tutor', text: 'Ask any question and get clear, simple explanations.' },
  { icon: FileText, title: 'PDF Summarizer', text: 'Upload notes and get short summaries in seconds.' },
  { icon: Layers, title: 'Flashcards', text: 'Flip through cards to revise faster.' },
  { icon: ClipboardCheck, title: 'Quiz Generator', text: 'Practice with questions and see your score.' },
  { icon: CalendarDays, title: 'Study Planner', text: 'Plan subjects, tasks and exam dates.' },
  { icon: TrendingUp, title: 'Progress Tracker', text: 'Watch your learning improve over time.' },
]

function Home() {
  return (
    <main>
      <section className="mx-auto max-w-4xl px-6 py-24 text-center">
        <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-violet-500/20 px-4 py-1 text-sm text-violet-300">
          <Sparkles size={16} /> Your AI study partner
        </div>
        <h1 className="text-5xl font-bold leading-tight md:text-6xl">
          Study smarter with <span className="text-violet-400">StudyMate AI</span>
        </h1>
        <p className="mt-6 text-lg text-violet-200/80">
          Summarize notes, make flashcards, take quizzes and plan your exams, all in one place.
        </p>
        <Link
          to="/dashboard"
          className="mt-10 inline-block rounded-full bg-gradient-to-r from-violet-500 to-sky-400 px-8 py-3 text-lg font-semibold text-white transition hover:opacity-90"
        >
          Get Started
        </Link>
      </section>

      <section className="mx-auto grid max-w-6xl gap-6 px-6 pb-24 sm:grid-cols-2 lg:grid-cols-3">
        {features.map(({ icon: Icon, title, text }) => (
          <div
            key={title}
            className="rounded-2xl border border-white/10 bg-[#241C3D] p-6 transition hover:border-violet-400"
          >
            <Icon className="mb-4 text-sky-400" size={32} />
            <h3 className="mb-2 text-xl font-semibold">{title}</h3>
            <p className="text-violet-200/70">{text}</p>
          </div>
        ))}
      </section>
    </main>
  )
}

export default Home