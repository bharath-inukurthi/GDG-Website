// Simple local API server for dev
// Serves routes under /api/* and mounts existing handlers from ./api

const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();
const PORT = process.env.API_PORT || 3001;

app.use(cors());
app.use(express.json({ limit: "6mb" }));

// Mount ML event registration handler
const mlEventRegisterHandler = require("./api/ML-event-workshop-register.js");
app.post("/api/ML-event-workshop-register", (req, res) => mlEventRegisterHandler(req, res));

// Count endpoint
const mlEventCountHandler = require("./api/ML-event-registration-count.js");
app.get("/api/ML-event-registration-count", (req, res) => mlEventCountHandler(req, res));

app.get("/api/healthz", (req, res) => res.json({ ok: true }));

app.listen(PORT, () => {
  console.log(`API listening on http://localhost:${PORT}`);
});


