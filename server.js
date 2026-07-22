import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import leadRoutes from "./routes/leadRoutes.js";

dotenv.config();

/* -------------------------- ENV Check -------------------------- */

console.log("=================================");
console.log("NODE_ENV :", process.env.NODE_ENV);
console.log("PORT     :", process.env.PORT);
console.log("BOT TOKEN:", process.env.TELEGRAM_BOT_TOKEN ? "✅ Loaded" : "❌ Missing");
console.log("CHAT ID  :", process.env.TELEGRAM_CHAT_ID ? "✅ Loaded" : "❌ Missing");
console.log("=================================");

const app = express();
const PORT = process.env.PORT || 5000;

/* -------------------------- Middleware ------------------------- */

app.use(
  cors({
    origin: process.env.FRONTEND_URL || "*",
    methods: ["GET", "POST"],
    credentials: true,
  })
);

app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true }));

/* ---------------------------- Routes --------------------------- */

app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "ShadowDev Backend Running 🚀",
  });
});

app.use("/api/leads", leadRoutes);

/* ---------------------------- 404 ------------------------------ */

app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Route Not Found",
  });
});

/* ---------------------- Global Error --------------------------- */

app.use((err, req, res, next) => {
  console.error(err);

  res.status(500).json({
    success: false,
    message: err.message || "Internal Server Error",
  });
});

/* --------------------------- Start ----------------------------- */

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});