import { Link } from 'react-router-dom'
import { GraduationCap } from 'lucide-react'

function Navbar() {
  return (
    <nav className="flex items-center justify-between border-b border-white/10 px-6 py-4 md:px-12">
      <Link to="/" className="flex items-center gap-2 text-xl font-bold">
        <GraduationCap className="text-violet-400" size={28} />
        <span>
          StudyMate <span className="text-violet-400">AI</span>
        </span>
      </Link>
      <Link
        to="/dashboard"
        className="rounded-full bg-violet-500 px-5 py-2 font-semibold text-white transition hover:bg-violet-400"
      >
        Get Started
      </Link>
    </nav>
  )
}

export default Navbar