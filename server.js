const path = require("path");
const express = require("express");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.static(path.join(__dirname, "public")));

app.get("/api/health", (req, res) => {
  res.json({ ok: true, step: 2, app: "DHCP" });
});

app.listen(PORT, () => {
  console.log(`DHCP running at http://localhost:${PORT}`);
});