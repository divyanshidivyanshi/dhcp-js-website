const path = require("path");
const express = require("express");
require("dotenv").config();
const { predictDiabetesRisk } = require("./ml/riskModel");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

app.get("/api/health", (req, res) => {
  res.json({ ok: true, step: 4, app: "DHCP" });
});

app.post("/api/predict", (req, res) => {
  try {
    const result = predictDiabetesRisk(req.body || {});
    res.json({ ok: true, ...result });
  } catch (err) {
    res.status(400).json({ ok: false, error: "Invalid input values." });
  }
});

app.listen(PORT, () => {
  console.log(`DHCP running at http://localhost:${PORT}`);
});