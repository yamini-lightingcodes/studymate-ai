import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Sidebar from './components/Sidebar'
import Home from './pages/Home'
import Dashboard from './pages/Dashboard'
import AITutor from './pages/AITutor'
import PDFSummary from './pages/PDFSummary'
import Flashcards from './pages/Flashcards'
import Quiz from './pages/Quiz'
import Planner from './pages/Planner'
import Progress from './pages/Progress'

function WithSidebar({ children }) {
  return (
    <div className="flex">
      <Sidebar />
      <div className="flex-1">{children}</div>
    </div>
  )
}

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-[#151126] text-[#EDE9FE]">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/dashboard" element={<WithSidebar><Dashboard /></WithSidebar>} />
          <Route path="/tutor" element={<WithSidebar><AITutor /></WithSidebar>} />
          <Route path="/pdf" element={<WithSidebar><PDFSummary /></WithSidebar>} />
          <Route path="/flashcards" element={<WithSidebar><Flashcards /></WithSidebar>} />
          <Route path="/quiz" element={<WithSidebar><Quiz /></WithSidebar>} />
          <Route path="/planner" element={<WithSidebar><Planner /></WithSidebar>} />
          <Route path="/progress" element={<WithSidebar><Progress /></WithSidebar>} />
        </Routes>
      </div>
    </BrowserRouter>
  )
}

export default App