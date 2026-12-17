// =====================================================================
// EDUVISION AI — serverni ishga tushirish fayli
// Ishga tushirish:  npm start   →   http://localhost:3000
// =====================================================================
import "dotenv/config";                       // .env faylidagi sozlamalarni o'qiydi
import { GoogleGenAI } from "@google/genai";
import { createApp } from "./src/app.js";

const PORT = Number(process.env.PORT) || 3000;
const MODEL = (process.env.GEMINI_MODEL || "gemini-3.8-flash").trim();
const API_KEY = (process.env.GEMINI_API_KEY || "").trim().replace(/^["']|["']$/g, "");

// Kalit faqat shu yerda — serverda ishlatiladi. Brauzerga hech qachon yuborilmaydi.
const client = API_KEY && !API_KEY.includes("BU_YERGA") ? new GoogleGenAI({ apiKey: API_KEY }) : null;

const app = createApp({
  client,
  model: MODEL,
  timeoutMs: Number(process.env.GEMINI_TIMEOUT_MS) || 45000,
  maxPerMinute: Number(process.env.MAX_QUESTIONS_PER_MINUTE) || 20
});

const server = app.listen(PORT, () => {
  console.log("\n  EDUVISION AI ishga tushdi");
  console.log(`  Brauzerda oching:  http://localhost:${PORT}`);
  console.log(`  Gemini modeli:     ${MODEL}`);
  console.log(client
    ? "  API kaliti:        topildi ✔  (kalit ekranga chiqarilmaydi)"
    : "  API kaliti:        TOPILMADI ✖  → .env faylida GEMINI_API_KEY ni yozing va serverni qayta ishga tushiring");
  console.log("  To'xtatish:        Ctrl + C\n");
});

server.on("error", err => {
  if (err.code === "EADDRINUSE") {
    console.error(`\n  ✖ ${PORT}-port band. Boshqa terminalda server ochiq qolgan bo'lishi mumkin.\n    Uni yoping yoki .env faylida PORT=3001 deb yozing.\n`);
  } else console.error(err);
  process.exit(1);
});
