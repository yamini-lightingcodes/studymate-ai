require('dotenv').config()
const express = require('express')
const cors = require('cors')

const app = express()
app.use(cors())
app.use(express.json())

const MODEL = process.env.GEMINI_MODEL || 'gemini-3.6-flash'

app.get('/', (req, res) => {
  res.send('StudyMate AI backend is running')
})

app.post('/api/chat', async (req, res) => {
  const { message, subject } = req.body

  if (!process.env.GEMINI_API_KEY) {
    return res.json({ reply: 'The server has no API key yet. Check the .env file.' })
  }

  try {
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-goog-api-key': process.env.GEMINI_API_KEY,
        },
        body: JSON.stringify({
          systemInstruction: {
            parts: [
              {
                text: `You are StudyMate AI, a friendly tutor for students. The subject is ${subject}. Explain clearly and simply in short paragraphs. Give a small example when it helps.`,
              },
            ],
          },
          contents: [{ role: 'user', parts: [{ text: message }] }],
        }),
      }
    )

    const data = await response.json()

    if (!response.ok) {
      console.error('Gemini error:', JSON.stringify(data))
      return res.json({
        reply: `The AI service returned an error (${response.status}). Check the backend terminal.`,
      })
    }

    const parts = data.candidates?.[0]?.content?.parts || []
    const reply =
      parts.filter((p) => p.text).map((p) => p.text).join('') ||
      'Sorry, I could not think of an answer.'
    res.json({ reply })
  } catch (err) {
    console.error(err)
    res.json({ reply: 'Something went wrong on the server.' })
  }
})

const PORT = 5000
app.listen(PORT, () => console.log(`Backend running on http://localhost:${PORT}`))