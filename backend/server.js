require('dotenv').config()
const express = require('express')
const cors = require('cors')

const app = express()
app.use(cors())
app.use(express.json({ limit: '25mb' }))

const MODEL = process.env.GEMINI_MODEL || 'gemini-3.6-flash'
const API_URL = `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent`

async function askGemini(body) {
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

const PORT = 5000
app.listen(PORT, () => console.log(`Backend running on http://localhost:${PORT}`))