# StudyMate AI

An AI-powered study companion that helps students learn from their own notes. Built with React, Vite, Tailwind CSS, Node.js and the Google Gemini API.

## Features

- **AI Tutor**: chat with a tutor and pick a subject. Answers come from Gemini.
- **PDF Summarizer**: upload a PDF and get a short summary of the key points.
- **AI Flashcards**: upload a PDF and get flip cards made from it.
- **AI Quiz**: upload a PDF and get multiple choice questions with explanations and a final score.
- **Study Planner**: add tasks with subjects and exam dates, then tick them off.
- **Progress Tracker**: performance by subject (sample data for now).
- **Dashboard**: study overview with a sidebar (sample data for now).

## Tech Stack

- Frontend: React 19, Vite, Tailwind CSS, React Router, Lucide React
- Backend: Node.js, Express, dotenv, cors
- AI: Google Gemini API

## Project Structure

- `src/pages` has one file for each page of the app
- `src/components` has the Navbar and Sidebar
- `backend/server.js` is the server that talks to the AI

## Run it locally

1. Clone the repository: `git clone https://github.com/yamini-lightingcodes/studymate-ai.git`
2. Open the folder and install the website packages: `npm install`
3. Install the backend packages: `cd backend` and then `npm install`
4. Get a free API key from Google AI Studio at aistudio.google.com
5. Create a file named `.env` inside the `backend` folder with the line `GEMINI_API_KEY=your_key_here`
6. Start the backend from the `backend` folder: `node server.js`
7. Open a second terminal in the main folder and start the website: `npm run dev`
8. Open `http://localhost:5173` in your browser

The `.env` file is private and is never uploaded to GitHub.

## Notes

- PDFs must be under 10 MB.
- The free Gemini tier has usage limits. If the AI is busy, the backend retries automatically.
- The AI can make mistakes, so check important answers against your notes.

## Roadmap

- Real numbers on the Dashboard and Progress pages
- Save study history in a database
- Deploy the app online

## Author

Yamini Devi