# chatbot — Antaricksh's AI

A web chatbot with a dark glass frontend and an Express backend powered by Google Gemini.

**Live:** https://chatbot-smoky-theta-82.vercel.app

## What it is

- **Frontend:** dark glass UI (Inter + JetBrains Mono), chat interface in `index.html` and `frontend/`
- **Backend:** Node.js + Express (`server.js`), Google Gemini via `@google/genai`
- **Model:** `gemini-2.5-flash`

## API

`GET /` — health check, replies "Chatbot backend is running!"

`POST /chat`

Request:

```json
{ "message": "Hello" }
```

Response:

```json
{ "reply": "Hello! How can I help?" }
```

## Run it locally

1. Install dependencies:

```bash
npm install
```

2. Create a `.env` file with your Gemini API key:

```env
GEMINI_API_KEY=your-key-here
PORT=3000
```

3. Start it:

```bash
npm start
```

Then open `http://localhost:3000`.

## Security

API keys live in `.env` only. Never commit `.env`, and never put a key in frontend JavaScript.
