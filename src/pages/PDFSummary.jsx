import { useState } from 'react'
import { UploadCloud, FileText, Sparkles } from 'lucide-react'

function PDFSummary() {
  const [file, setFile] = useState(null)
  const [summary, setSummary] = useState('')

  function handleFile(e) {
    const chosen = e.target.files[0]
    if (chosen) {
      setFile(chosen)
      setSummary('')
    }
  }

  function summarize() {
    setSummary(
      `(Demo summary) The real AI summary of "${file.name}" will appear here soon. It will list the key points in short bullet form.`
    )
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
            <p className="text-sm text-violet-200/60">Only .pdf files</p>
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
            disabled={!file}
            className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-violet-500 py-3 font-semibold text-white transition hover:bg-violet-400 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <Sparkles size={18} /> Summarize
          </button>
        </div>

        <div className="rounded-2xl border border-white/10 bg-[#241C3D] p-6">
          <h2 className="mb-3 text-xl font-semibold">Summary</h2>
          <p className="text-violet-200/80">
            {summary || 'Your summary will show here after you upload a PDF and click Summarize.'}
          </p>
        </div>
      </div>
    </div>
  )
}

export default PDFSummary