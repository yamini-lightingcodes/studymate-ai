import { useState } from 'react'
import { UploadCloud, FileText, Sparkles } from 'lucide-react'
import { addTo } from '../storage'

const MAX_MB = 10

function toBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => resolve(reader.result.split(',')[1])
    reader.onerror = reject
    reader.readAsDataURL(file)
  })
}

function PDFSummary() {
  const [file, setFile] = useState(null)
  const [summary, setSummary] = useState('')
  const [loading, setLoading] = useState(false)

  function handleFile(e) {
    const chosen = e.target.files[0]
    if (!chosen) return
    if (chosen.size > MAX_MB * 1024 * 1024) {
      setFile(null)
      setSummary(`This file is too big. Please choose a PDF under ${MAX_MB} MB.`)
      return
    }
    setFile(chosen)
    setSummary('')
  }

  async function summarize() {
    setLoading(true)
    setSummary('')
    try {
      const data = await toBase64(file)
      const res = await fetch('http://localhost:5000/api/summarize', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ fileName: file.name, data }),
      })
      const result = await res.json()
      setSummary(result.summary)
      const failed = /^(Sorry|The server has|No file)/.test(result.summary)
      if (res.ok && !failed) {
        addTo('studymate-summaries', { name: file.name, date: new Date().toISOString() })
      }
    } catch {
      setSummary('Sorry, I could not reach the server. Is the backend running?')
    }
    setLoading(false)
  }

  return (
    <div className="p-6 md:p-10">
      <h1 className="text-3xl font-bold">
        PDF <span className="text-violet-400">Summarizer</span>
      </h1>
      <p className="mt-2 text-violet-200/70">Upload your notes and get a short summary.</p>

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-white/10 bg-[#241C3D] p-6">
          <label
            htmlFor="pdf-upload"
            className="flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-violet-400/50 p-10 text-center transition hover:border-violet-400"
          >
            <UploadCloud size={48} className="mb-3 text-sky-400" />
            <p className="font-semibold">Click to choose a PDF</p>
            <p className="text-sm text-violet-200/60">Only .pdf files, up to {MAX_MB} MB</p>
            <input
              id="pdf-upload"
              type="file"
              accept="application/pdf"
              onChange={handleFile}
              className="hidden"
            />
          </label>

          {file && (
            <div className="mt-4 flex items-center gap-3 rounded-xl bg-[#1b1530] p-4">
              <FileText className="text-violet-400" />
              <span className="truncate">{file.name}</span>
            </div>
          )}

          <button
            onClick={summarize}
            disabled={!file || loading}
            className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-violet-500 py-3 font-semibold text-white transition hover:bg-violet-400 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <Sparkles size={18} /> {loading ? 'Reading your PDF...' : 'Summarize'}
          </button>
        </div>

        <div className="rounded-2xl border border-white/10 bg-[#241C3D] p-6">
          <h2 className="mb-3 text-xl font-semibold">Summary</h2>
          <p className="whitespace-pre-wrap text-violet-200/80">
            {loading
              ? 'Reading your PDF, this can take a few seconds...'
              : summary || 'Your summary will show here after you upload a PDF and click Summarize.'}
          </p>
        </div>
      </div>
    </div>
  )
}

export default PDFSummary