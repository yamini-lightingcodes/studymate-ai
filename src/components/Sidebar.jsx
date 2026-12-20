import { NavLink } from 'react-router-dom'
import {
  LayoutDashboard,
  Brain,
  FileText,
  Layers,
  ClipboardCheck,
  CalendarDays,
  TrendingUp,
} from 'lucide-react'

const links = [
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/tutor', label: 'AI Tutor', icon: Brain },
  { to: '/pdf', label: 'PDF Summarizer', icon: FileText },
  { to: '/flashcards', label: 'Flashcards', icon: Layers },
  { to: '/quiz', label: 'Quiz', icon: ClipboardCheck },
  { to: '/planner', label: 'Study Planner', icon: CalendarDays },
  { to: '/progress', label: 'Progress', icon: TrendingUp },
]

function Sidebar() {
  return (
    <aside className="hidden w-64 shrink-0 border-r border-white/10 bg-[#1b1530] p-4 md:block">
      <nav className="flex flex-col gap-1">
        {links.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-xl px-4 py-3 transition ${
                isActive
                  ? 'bg-violet-500 text-white'
                  : 'text-violet-200/80 hover:bg-white/5'
              }`
            }
          >
            <Icon size={20} />
            {label}
          </NavLink>
        ))}
      </nav>
    </aside>
  )
}

export default Sidebar