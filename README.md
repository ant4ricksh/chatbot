# chatbot — Antaricksh's AI

A web chatbot with a dark glass frontend and an Express backend powered by Google Gemini.

**Live:** https://chatbot-nine-brown.vercel.app (frontend on Vercel, backend on Render: https://chatbot-t32i.onrender.com)

## What it is

- **Frontend:** professional frosted-glass UI with jelly animations
  (cursor-following glass shine, suggestion chips, auto-growing input)
  in `index.html` — the server serves it at `/`, and Vercel serves the
  same file statically
- **Backend:** Node.js + Express (`server.js`), Google Gemini via `@google/genai`
- **Model:** `gemini-2.5-flash`
- **Memory:** the chat is remembered in the visitor's browser
  (`localStorage`), restored on reload, and the last 20 turns are sent
  with each request so the bot keeps context. 🧹 Clear wipes it.

## API

`GET /` — the chat UI

`GET /health` — health check, replies `{ "ok": true, ... }`

`POST /chat`

Request:

```json
{ "message": "Hello", "history": [{ "role": "user", "text": "My name is Antaricksh" }] }
```

`history` is optional (last 20 turns, `role` is `user` or `model`) and
gives the bot conversation memory.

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
