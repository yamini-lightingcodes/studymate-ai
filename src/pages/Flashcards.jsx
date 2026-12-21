import { useState } from 'react'
import { ChevronLeft, ChevronRight, RotateCw, UploadCloud, Sparkles } from 'lucide-react'

const sampleCards = [
  { q: 'What is photosynthesis?', a: 'The process plants use to turn sunlight, water and CO2 into food and oxygen.' },
  { q: 'What is the capital of India?', a: 'New Delhi.' },
  { q: 'What is 12 x 12?', a: '144.' },
  { q: 'What does CPU stand for?', a: 'Central Processing Unit.' },
  { q: 'Who wrote the Indian national anthem?', a: 'Rabindranath Tagore.' },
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

function Flashcards() {
  const [cards, setCards] = useState(sampleCards)
  const [fromPdf, setFromPdf] = useState(false)
  const [file, setFile] = useState(null)
  const [index, setIndex] = useState(0)
  const [flipped, setFlipped] = useState(false)
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')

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

  async function makeCards() {
    setLoading(true)
    setMessage('')
    try {
      const data = await toBase64(file)
      const res = await fetch('http://localhost:5000/api/flashcards', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ data }),
      })
      const result = await res.json()
      if (!res.ok) {
        setMessage(result.error || 'Something went wrong.')
      } else {
        setCards(result.cards)
        setFromPdf(true)
        setIndex(0)
        setFlipped(false)
      }
    } catch {
      setMessage('Sorry, I could not reach the server. Is the backend running?')
    }
    setLoading(false)
  }

  function useSample() {
    setCards(sampleCards)
    setFromPdf(false)
    setIndex(0)
    setFlipped(false)
    setMessage('')
  }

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
        {fromPdf ? 'Made from your PDF.' : 'Sample deck.'} Click the card to flip it. Card {index + 1} of{' '}
        {cards.length}.
      </p>

      <div className="mt-6 flex flex-col gap-3 rounded-2xl border border-white/10 bg-[#241C3D] p-4 md:flex-row md:items-center">
        <label
          htmlFor="cards-upload"
          className="flex flex-1 cursor-pointer items-center gap-3 rounded-xl border-2 border-dashed border-violet-400/50 px-4 py-3 transition hover:border-violet-400"
        >
          <UploadCloud className="shrink-0 text-sky-400" />
          <span className="truncate">{file ? file.name : `Choose a PDF (up to ${MAX_MB} MB)`}</span>
          <input
            id="cards-upload"
            type="file"
            accept="application/pdf"
            onChange={handleFile}
            className="hidden"
          />
        </label>
        <button
          onClick={makeCards}
          disabled={!file || loading}
          className="flex items-center justify-center gap-2 rounded-xl bg-violet-500 px-6 py-3 font-semibold text-white transition hover:bg-violet-400 disabled:cursor-not-allowed disabled:opacity-40"
        >
          <Sparkles size={18} /> {loading ? 'Making cards...' : 'Make flashcards'}
        </button>
        {fromPdf && (
          <button
            onClick={useSample}
            className="rounded-xl bg-[#1b1530] px-4 py-3 text-violet-200 transition hover:bg-white/5"
          >
            Back to sample deck
          </button>
        )}
      </div>
      {message && <p className="mt-3 text-red-300">{message}</p>}

      <div className="mx-auto mt-8 max-w-2xl">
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