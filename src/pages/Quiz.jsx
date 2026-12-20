import { useState } from 'react'
import { CheckCircle2, XCircle, Trophy, RotateCcw } from 'lucide-react'

const questions = [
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

function Quiz() {
  const [index, setIndex] = useState(0)
  const [picked, setPicked] = useState(null)
  const [score, setScore] = useState(0)
  const [finished, setFinished] = useState(false)

  const current = questions[index]

  function choose(i) {
    if (picked !== null) return
    setPicked(i)
    if (i === current.answer) setScore((s) => s + 1)
  }

  function next() {
    if (index + 1 === questions.length) {
      setFinished(true)
    } else {
      setIndex(index + 1)
      setPicked(null)
    }
  }

  function restart() {
    setIndex(0)
    setPicked(null)
    setScore(0)
    setFinished(false)
  }

  if (finished) {
    return (
      <div className="p-6 md:p-10">
        <div className="mx-auto mt-10 max-w-xl rounded-3xl border border-white/10 bg-[#241C3D] p-10 text-center">
          <Trophy size={56} className="mx-auto mb-4 text-yellow-400" />
          <h1 className="text-3xl font-bold">Quiz complete!</h1>
          <p className="mt-4 text-5xl font-bold text-violet-400">
            {score} / {questions.length}
          </p>
          <button
            onClick={restart}
            className="mx-auto mt-8 flex items-center gap-2 rounded-xl bg-violet-500 px-6 py-3 font-semibold text-white transition hover:bg-violet-400"
          >
            <RotateCcw size={18} /> Try again
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="p-6 md:p-10">
      <h1 className="text-3xl font-bold">
        <span className="text-violet-400">Quiz</span> Time
      </h1>
      <p className="mt-2 text-violet-200/70">
        Question {index + 1} of {questions.length} · Score: {score}
      </p>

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
                key={opt}
                onClick={() => choose(i)}
                className={`flex w-full items-center justify-between rounded-xl border px-5 py-4 text-left transition ${style}`}
              >
                <span>{opt}</span>
                {picked !== null && i === current.answer && (
                  <CheckCircle2 className="text-green-400" />
                )}
                {picked === i && i !== current.answer && (
                  <XCircle className="text-red-400" />
                )}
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