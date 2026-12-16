# chatbot — Antaricksh's AI

A web chatbot with a dark glass frontend and an Express backend powered by Google Gemini.

**Live:** https://chatbot-nine-brown.vercel.app (frontend on Vercel, backend on Render: https://chatbot-t32i.onrender.com)

## What it is

- **Frontend:** dark glass UI (Inter + JetBrains Mono) in `index.html` — the server serves it at `/`, and Vercel serves the same file statically
- **Backend:** Node.js + Express (`server.js`), Google Gemini via `@google/genai`
- **Model:** `gemini-2.5-flash`

## API

`GET /` — the chat UI

`GET /health` — health check, replies `{ "ok": true, ... }`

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
# Optional, server-side only:
DISCORD_WEBHOOK_URL=
```

3. Start it:

```bash
npm start
```

Then open `http://localhost:3000`.

## Security

API keys live in `.env` only. Never commit `.env`, and never put a key or a Discord webhook URL in frontend JavaScript — anyone can read public frontend code. Owner notifications, if wanted, run server-side via `DISCORD_WEBHOOK_URL`.

## License

MIT — see [LICENSE](LICENSE).
