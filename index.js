// ─── index.js — PriceCompare Backend ─────────────────────────────────────────
// Entry point. Registers middleware, mounts routes, starts the server.

const express    = require("express");
const cors       = require("cors");
const bodyParser = require("body-parser");
const path       = require("path");

// ── Route imports ─────────────────────────────────────────────────────────────
const productRoutes = require("./routes/products");
const dealRoutes    = require("./routes/deals");
const trackerRoutes = require("./routes/tracker");
const contactRoutes = require("./routes/contact");

const app  = express();
const PORT = process.env.PORT || 3000;

// ── Middleware ────────────────────────────────────────────────────────────────
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Serve static frontend files from /public
// Copy index.html, style.css, script.js and images into the public/ folder
app.use(express.static(path.join(__dirname, "project")));

// ── API Routes ────────────────────────────────────────────────────────────────
app.use("/api/products", productRoutes);
app.use("/api/deals",    dealRoutes);
app.use("/api/tracker",  trackerRoutes);
app.use("/api/contact",  contactRoutes);

// ── Health check ──────────────────────────────────────────────────────────────
app.get("/api/health", (req, res) => {
  res.json({
    success:   true,
    message:   "PriceCompare API is running",
    timestamp: new Date().toISOString(),
  });
});

// ── SPA fallback — serve index.html for all non-API routes ───────────────────
app.get("/{*path}", (req, res) => {
  res.sendFile(path.join(__dirname, "project", "index.html"));
});

// ── Start server ──────────────────────────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`\n🚀  PriceCompare running on http://localhost:${PORT}`);
  console.log(`\nAPI Endpoints:`);
  console.log(`  GET  /api/health`);
  console.log(`  GET  /api/products                 — list / search / filter`);
  console.log(`  GET  /api/products/categories      — all category names`);
  console.log(`  GET  /api/products/:id             — single product`);
  console.log(`  GET  /api/deals                    — hot deal buckets`);
  console.log(`  GET  /api/deals/:maxPrice          — products under price`);
  console.log(`  GET  /api/tracker/:productName     — 30-day price history`);
  console.log(`  POST /api/tracker/alert            — set price drop alert`);
  console.log(`  GET  /api/tracker/alerts           — list all alerts`);
  console.log(`  POST /api/contact                  — contact form submit\n`);
});

module.exports = app;
