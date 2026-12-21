require('dotenv').config()
const express = require('express')
const cors = require('cors')

const app = express()
app.use(cors())
app.use(express.json({ limit: '25mb' }))

const MODEL = process.env.GEMINI_MODEL || 'gemini-3.6-flash'
const API_URL = `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent`

async function askGeminiOnce(body) {
  const response = await fetch(API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-goog-api-key': process.env.GEMINI_API_KEY,
    },
    body: JSON.stringify(body),
  })
  const data = await response.json()
  if (!response.ok) {
    console.error('Gemini error:', JSON.stringify(data))
    throw new Error(`AI service error (${response.status})`)
  }
  const parts = data.candidates?.[0]?.content?.parts || []
  return (
    parts.filter((p) => p.text).map((p) => p.text).join('') ||
    'Sorry, I could not think of an answer.'
  )
}

async function askGemini(body) {
  const waits = [2000, 4000, 8000]
  for (let attempt = 0; ; attempt++) {
    try {
      return await askGeminiOnce(body)
    } catch (err) {
      const busy = err.message.includes('(503)') || err.message.includes('(429)')
      if (!busy || attempt >= waits.length) throw err
      console.log(`AI is busy, trying again in ${waits[attempt] / 1000}s...`)
      await new Promise((r) => setTimeout(r, waits[attempt]))
    }
  }
}

function parseJson(text) {
  const cleaned = text.replace(/```json|```/g, '').trim()
  return JSON.parse(cleaned)
}

function pdfRequest(data, instruction) {
  return {
    systemInstruction: {
      parts: [
        {
          text: 'You are StudyMate AI. You help students learn from their study material. Use simple language. Only use facts that are in the document.',
        },
      ],
    },
    contents: [
      {
        role: 'user',
        parts: [{ inlineData: { mimeType: 'application/pdf', data } }, { text: instruction }],
      },
    ],
    generationConfig: { responseMimeType: 'application/json' },
  }
}

app.get('/', (req, res) => {
  res.send('StudyMate AI backend is running')
})

app.post('/api/chat', async (req, res) => {
  const { message, subject } = req.body

  if (!process.env.GEMINI_API_KEY) {
    return res.json({ reply: 'The server has no API key yet. Check the .env file.' })
  }

  try {
    const reply = await askGemini({
      systemInstruction: {
        parts: [
          {
            text: `You are StudyMate AI, a friendly tutor for students. The subject is ${subject}. Explain clearly and simply in short paragraphs. Write in plain text only. Do not use markdown symbols such as asterisks, hash signs or dollar signs. Write maths in plain text, for example x + 3 = 8. Give a small example when it helps.`,
          },
        ],
      },
      contents: [{ role: 'user', parts: [{ text: message }] }],
    })
    res.json({ reply })
  } catch (err) {
    console.error(err)
    res.json({ reply: 'Something went wrong on the server. Check the backend terminal.' })
  }
})

app.post('/api/summarize', async (req, res) => {
  const { data } = req.body

  if (!process.env.GEMINI_API_KEY) {
    return res.json({ summary: 'The server has no API key yet. Check the .env file.' })
  }
  if (!data) {
    return res.json({ summary: 'No file was received.' })
  }

  try {
    const summary = await askGemini({
      systemInstruction: {
        parts: [
          {
            text: 'You are StudyMate AI. You help students understand their study material. Write in plain text only. Do not use markdown symbols other than a dash at the start of a list line.',
          },
        ],
      },
      contents: [
        {
          role: 'user',
          parts: [
            { inlineData: { mimeType: 'application/pdf', data } },
            {
              text: 'Summarize this document for a student. Start with one sentence about what it covers. Then list the 5 to 8 most important points, one per line, each starting with a dash. Keep the language simple.',
            },
          ],
        },
      ],
    })
    res.json({ summary })
  } catch (err) {
    console.error(err)
    res.json({ summary: 'Sorry, I could not summarize this PDF. Check the backend terminal.' })
  }
})

app.post('/api/flashcards', async (req, res) => {
  const { data } = req.body

  if (!process.env.GEMINI_API_KEY) {
    return res.status(500).json({ error: 'The server has no API key yet. Check the .env file.' })
  }
  if (!data) {
    return res.status(400).json({ error: 'No file was received.' })
  }

  try {
    const text = await askGemini(
      pdfRequest(
        data,
        'Create 8 flashcards from this document. Return ONLY a JSON array. Each item must be an object with two text fields: "q" for the question and "a" for a short answer of one or two sentences. Write plain text with no markdown.'
      )
    )
    const cards = parseJson(text)
    const clean = Array.isArray(cards)
      ? cards.filter((c) => c && typeof c.q === 'string' && typeof c.a === 'string')
      : []
    if (clean.length === 0) throw new Error('No cards were made')
    res.json({ cards: clean })
  } catch (err) {
    console.error(err)
    res
      .status(500)
      .json({ error: 'Sorry, I could not make flashcards from this PDF. Check the backend terminal.' })
  }
})

app.post('/api/quiz', async (req, res) => {
  const { data } = req.body

  if (!process.env.GEMINI_API_KEY) {
    return res.status(500).json({ error: 'The server has no API key yet. Check the .env file.' })
  }
  if (!data) {
    return res.status(400).json({ error: 'No file was received.' })
  }

  try {
    const text = await askGemini(
      pdfRequest(
        data,
        'Create 5 multiple choice questions from this document. Return ONLY a JSON array. Each item must be an object with these fields: "q" is the question text, "options" is an array of exactly 4 short answer texts, "answer" is the number 0, 1, 2 or 3 that points to the correct option, and "why" is a one sentence explanation of the correct answer. Write plain text with no markdown.'
      )
    )
    const questions = parseJson(text)
    const clean = Array.isArray(questions)
      ? questions.filter(
          (x) =>
            x &&
            typeof x.q === 'string' &&
            Array.isArray(x.options) &&
            x.options.length === 4 &&
            Number.isInteger(x.answer) &&
            x.answer >= 0 &&
            x.answer <= 3 &&
            typeof x.why === 'string'
        )
      : []
    if (clean.length === 0) throw new Error('No questions were made')
    res.json({ questions: clean })
  } catch (err) {
    console.error(err)
    res
      .status(500)
      .json({ error: 'Sorry, I could not make a quiz from this PDF. Check the backend terminal.' })
  }
})

const PORT = 5000
app.listen(PORT, () => console.log(`Backend running on http://localhost:${PORT}`))