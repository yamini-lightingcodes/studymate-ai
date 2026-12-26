import { useState } from 'react'
import {
  CheckCircle2,
  XCircle,
  Trophy,
  RotateCcw,
  UploadCloud,
  Sparkles,
} from 'lucide-react'
import { addTo } from '../storage'

const sampleQuestions = [
  {
    q: 'Which gas do plants take in for photosynthesis?',
    options: ['Oxygen', 'Carbon dioxide', 'Nitrogen', 'Hydrogen'],
    answer: 1,
    why: 'Plants take in carbon dioxide and release oxygen.',
  },
  {
    q: 'What is the capital of India?',
    options: ['Mumbai', 'Kolkata', 'New Delhi', 'Chennai'],
    answer: 2,
    why: 'New Delhi is the capital of India.',
  },
  {
    q: 'What is 12 x 12?',
    options: ['124', '144', '154', '132'],
    answer: 1,
    why: '12 times 12 equals 144.',
  },
  {
    q: 'What does CPU stand for?',
    options: [
      'Central Processing Unit',
      'Computer Personal Unit',
      'Central Program Utility',
      'Core Power Unit',
    ],
    answer: 0,
    why: 'CPU stands for Central Processing Unit.',
  },
]

const MAX_MB = 10

function toBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => resolve(reader.result.split(',')[1])
    reader.onerror = reject
    reader.readAsDataURL(file)
  })
}

function Quiz() {
  const [questions, setQuestions] = useState(sampleQuestions)
  const [quizName, setQuizName] = useState('Sample quiz')
  const [fromPdf, setFromPdf] = useState(false)
  const [file, setFile] = useState(null)
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')
  const [index, setIndex] = useState(0)
  const [picked, setPicked] = useState(null)
  const [score, setScore] = useState(0)
  const [finished, setFinished] = useState(false)

  const current = questions[index]

  function resetQuiz() {
    setIndex(0)
    setPicked(null)
    setScore(0)
    setFinished(false)
  }

  function handleFile(e) {
    const chosen = e.target.files[0]
    if (!chosen) return
    if (chosen.size > MAX_MB * 1024 * 1024) {
      setFile(null)
      setMessage(`This file is too big. Please choose a PDF under ${MAX_MB} MB.`)
      return
    }
    setFile(chosen)
    setMessage('')
  }

  async function makeQuiz() {
    setLoading(true)
    setMessage('')
    try {
      const data = await toBase64(file)
      const res = await fetch('http://localhost:5000/api/quiz', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ data }),
      })
      const result = await res.json()
      if (!res.ok) {
        setMessage(result.error || 'Something went wrong.')
      } else {
        setQuestions(result.questions)
        setQuizName(file.name)
        setFromPdf(true)
        resetQuiz()
      }
    } catch {
      setMessage('Sorry, I could not reach the server. Is the backend running?')
    }
    setLoading(false)
  }

  function useSample() {
    setQuestions(sampleQuestions)
    setQuizName('Sample quiz')
    setFromPdf(false)
    setMessage('')
    resetQuiz()
  }

  function choose(i) {
    if (picked !== null) return
    setPicked(i)
    if (i === current.answer) setScore((s) => s + 1)
  }

  function next() {
    if (index + 1 === questions.length) {
      addTo('studymate-quizzes', {
        name: quizName,
        score,
        total: questions.length,
        date: new Date().toISOString(),
      })
      setFinished(true)
    } else {
      setIndex(index + 1)
      setPicked(null)
    }
  }

  const uploadPanel = (
    <div className="mx-auto mt-6 max-w-2xl">
      <div className="flex flex-col gap-3 rounded-2xl border border-white/10 bg-[#241C3D] p-4 md:flex-row md:items-center">
        <label
          htmlFor="quiz-upload"
          className="flex flex-1 cursor-pointer items-center gap-3 rounded-xl border-2 border-dashed border-violet-400/50 px-4 py-3 transition hover:border-violet-400"
        >
          <UploadCloud className="shrink-0 text-sky-400" />
          <span className="truncate">{file ? file.name : `Choose a PDF (up to ${MAX_MB} MB)`}</span>
          <input
            id="quiz-upload"
            type="file"
            accept="application/pdf"
            onChange={handleFile}
            className="hidden"
          />
        </label>
        <button
          onClick={makeQuiz}
          disabled={!file || loading}
          className="flex items-center justify-center gap-2 rounded-xl bg-violet-500 px-6 py-3 font-semibold text-white transition hover:bg-violet-400 disabled:cursor-not-allowed disabled:opacity-40"
        >
          <Sparkles size={18} /> {loading ? 'Making quiz...' : 'Make quiz'}
        </button>
        {fromPdf && (
          <button
            onClick={useSample}
            className="rounded-xl bg-[#1b1530] px-4 py-3 text-violet-200 transition hover:bg-white/5"
          >
            Sample quiz
          </button>
        )}
      </div>
      {message && <p className="mt-3 text-red-300">{message}</p>}
    </div>
  )

  if (finished) {
    return (
      <div className="p-6 md:p-10">
        <div className="mx-auto mt-4 max-w-xl rounded-3xl border border-white/10 bg-[#241C3D] p-10 text-center">
          <Trophy size={56} className="mx-auto mb-4 text-yellow-400" />
          <h1 className="text-3xl font-bold">Quiz complete!</h1>
          <p className="mt-4 text-5xl font-bold text-violet-400">
            {score} / {questions.length}
          </p>
          <button
            onClick={resetQuiz}
            className="mx-auto mt-8 flex items-center gap-2 rounded-xl bg-violet-500 px-6 py-3 font-semibold text-white transition hover:bg-violet-400"
          >
            <RotateCcw size={18} /> Try again
          </button>
        </div>
        {uploadPanel}
      </div>
    )
  }

  return (
    <div className="p-6 md:p-10">
      <h1 className="text-3xl font-bold">
        <span className="text-violet-400">Quiz</span> Time
      </h1>
      <p className="mt-2 text-violet-200/70">
        {fromPdf ? 'Made from your PDF.' : 'Sample quiz.'} Question {index + 1} of {questions.length}{' '}
        · Score: {score}
      </p>

      {uploadPanel}

      <div className="mx-auto mt-8 max-w-2xl rounded-3xl border border-white/10 bg-[#241C3D] p-8">
        <h2 className="text-2xl font-semibold">{current.q}</h2>

        <div className="mt-6 space-y-3">
          {current.options.map((opt, i) => {
            let style = 'border-white/10 bg-[#1b1530] hover:border-violet-400'
            if (picked !== null) {
              if (i === current.answer) style = 'border-green-500 bg-green-500/20'
              else if (i === picked) style = 'border-red-500 bg-red-500/20'
              else style = 'border-white/10 bg-[#1b1530] opacity-50'
            }
            return (
              <button
                key={i}
                onClick={() => choose(i)}
                className={`flex w-full items-center justify-between rounded-xl border px-5 py-4 text-left transition ${style}`}
              >
                <span>{opt}</span>
                {picked !== null && i === current.answer && (
                  <CheckCircle2 className="text-green-400" />
                )}
                {picked === i && i !== current.answer && <XCircle className="text-red-400" />}
              </button>
            )
          })}
        </div>

        {picked !== null && (
          <div className="mt-6">
            <p className="rounded-xl bg-[#1b1530] p-4 text-violet-100">
              <span className="font-semibold text-sky-400">Explanation: </span>
              {current.why}
            </p>
            <button
              onClick={next}
              className="mt-4 w-full rounded-xl bg-violet-500 py-3 font-semibold text-white transition hover:bg-violet-400"
            >
              {index + 1 === questions.length ? 'See score' : 'Next question'}
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

export default Quiz