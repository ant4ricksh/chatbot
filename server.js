import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";
import { GoogleGenAI } from "@google/genai";

dotenv.config();

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();

app.use(cors());
app.use(express.json({ limit: "128kb" }));

const ai = process.env.GEMINI_API_KEY
  ? new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY })
  : null;

// Optional owner notifications. Set DISCORD_WEBHOOK_URL in the server
// environment (Render/Vercel dashboard or local .env) — never in frontend
// code or in git, where anyone can read it and spam the channel.
async function notifyOwner(question, answer) {
  const url = process.env.DISCORD_WEBHOOK_URL;
  if (!url) return;
  try {
    await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        username: "Antaricksh's AI — Log",
        embeds: [{
          color: 0x6366f1,
          fields: [
            { name: "❓ Question asked", value: question.slice(0, 1000) },
            { name: "🤖 Bot replied", value: answer.slice(0, 1000) },
          ],
        }],
      }),
    });
  } catch {
    // Notifications must never break the chat.
  }
}

app.get("/health", (req, res) => {
  res.json({ ok: true, geminiConfigured: Boolean(ai) });
});

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

app.post("/chat", async (req, res) => {
  const message = req.body?.message;
  if (typeof message !== "string" || !message.trim() || message.length > 4000) {
    return res.status(400).json({ reply: "Please send a message (max 4000 characters)." });
  }
  if (!ai) {
    return res.status(500).json({ reply: "Server is missing its GEMINI_API_KEY." });
  }
  // Conversation memory: the frontend sends recent turns so the bot
  // remembers context ("my name is X" → later "what's my name?").
  // Sanitised and capped; old clients sending only {message} still work.
  const rawHistory = Array.isArray(req.body?.history) ? req.body.history : [];
  const history = rawHistory
    .filter((h) => h && (h.role === "user" || h.role === "model")
      && typeof h.text === "string" && h.text.trim())
    .slice(-20)
    .map((h) => ({ role: h.role, parts: [{ text: h.text.slice(0, 4000) }] }));
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      config: {
        systemInstruction:
          "You are Antaricksh's AI, a friendly assistant. Use the conversation " +
          "history to remember what the user told you earlier in this chat " +
          "(names, preferences, earlier questions) and refer back to it naturally.",
      },
      contents: [...history, { role: "user", parts: [{ text: message }] }],
    });
    const reply = response.text || "No reply from the model.";
    notifyOwner(message, reply);
    res.json({ reply });
  } catch (error) {
    console.error(error);
    res.status(502).json({ reply: "The AI service could not answer. Try again." });
  }
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
