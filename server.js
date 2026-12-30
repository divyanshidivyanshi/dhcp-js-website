const path = require("path");
const express = require("express");
require("dotenv").config();
const { GoogleGenAI } = require("@google/genai");
const { predictDiabetesRisk } = require("./ml/riskModel");

const app = express();
const PORT = process.env.PORT || 3000;

const ai = process.env.GEMINI_API_KEY
  ? new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY })
  : null;

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});
app.get("/api/health", (req, res) => {
  res.json({ ok: true, step: 5, app: "DHCP" });
});

app.post("/api/predict", (req, res) => {
  try {
    const result = predictDiabetesRisk(req.body || {});
    res.json({ ok: true, ...result });
  } catch (err) {
    res.status(400).json({ ok: false, error: "Invalid input values." });
  }
});

app.post("/api/chat", async (req, res) => {
  try {
    const message = String(req.body?.message || "").trim();
    if (!message) {
      return res.status(400).json({ ok: false, error: "Message is required." });
    }
    if (!ai) {
      return res
        .status(500)
        .json({ ok: false, error: "GEMINI_API_KEY is missing in .env." });
    }

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash-lite",
      contents: message,
      config: {
        systemInstruction:
          "You are Capsule, a friendly AI health educator inside DHCP. Explain diabetes concepts, screening metrics, and lifestyle habits clearly. Remind users this is educational information, not medical diagnosis or dosage advice."
      }
    });

    res.json({ ok: true, reply: response.text || "No response returned." });
  } catch (err) {
    console.error("Chat error:", err);
    res.status(500).json({ ok: false, error: "Failed to reach Gemini API." });
  }
});

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`DHCP running at http://localhost:${PORT}`);
  });
}

module.exports = app;