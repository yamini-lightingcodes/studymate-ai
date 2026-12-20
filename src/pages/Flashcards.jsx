import { useState } from 'react'
import { ChevronLeft, ChevronRight, RotateCw } from 'lucide-react'

const cards = [
  { q: 'What is photosynthesis?', a: 'The process plants use to turn sunlight, water and CO2 into food and oxygen.' },
  { q: 'What is the capital of India?', a: 'New Delhi.' },
  { q: 'What is 12 x 12?', a: '144.' },
  { q: 'What does CPU stand for?', a: 'Central Processing Unit.' },
  { q: 'Who wrote the Indian national anthem?', a: 'Rabindranath Tagore.' },
]

function Flashcards() {
  const [index, setIndex] = useState(0)
  const [flipped, setFlipped] = useState(false)

  function go(step) {
    setFlipped(false)
    setIndex((prev) => (prev + step + cards.length) % cards.length)
  }

  const card = cards[index]

  return (
    <div className="p-6 md:p-10">
      <h1 className="text-3xl font-bold">
        <span className="text-violet-400">Flash</span>cards
      </h1>
      <p className="mt-2 text-violet-200/70">
        Click the card to flip it. Card {index + 1} of {cards.length}.
      </p>

      <div className="mx-auto mt-10 max-w-2xl">
        <button
          onClick={() => setFlipped(!flipped)}
          className={`flex h-72 w-full flex-col items-center justify-center rounded-3xl border p-8 text-center transition ${
            flipped
              ? 'border-sky-400 bg-gradient-to-br from-sky-500/20 to-[#241C3D]'
              : 'border-violet-400/50 bg-gradient-to-br from-violet-500/30 to-[#241C3D]'
          }`}
        >
          <span className="mb-4 text-sm uppercase tracking-widest text-violet-300">
            {flipped ? 'Answer' : 'Question'}
          </span>
          <span className="text-2xl font-semibold">{flipped ? card.a : card.q}</span>
          <span className="mt-6 flex items-center gap-2 text-sm text-violet-200/60">
            <RotateCw size={14} /> Click to flip
          </span>
        </button>

        <div className="mt-6 flex items-center justify-between">
          <button
            onClick={() => go(-1)}
            className="flex items-center gap-2 rounded-xl bg-[#241C3D] px-5 py-3 transition hover:bg-violet-500"
          >
            <ChevronLeft size={18} /> Previous
          </button>
          <button
            onClick={() => go(1)}
            className="flex items-center gap-2 rounded-xl bg-violet-500 px-5 py-3 font-semibold text-white transition hover:bg-violet-400"
          >
            Next <ChevronRight size={18} />
          </button>
        </div>
      </div>
    </div>
  )
}

export default Flashcards