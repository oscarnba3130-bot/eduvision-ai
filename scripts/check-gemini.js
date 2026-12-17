// =====================================================================
// Gemini ulanishini tekshirish:   npm run check
// 1) .env da kalit bormi   2) kalit ishlaydimi va qaysi modellar bor
// 3) tanlangan model bilan bitta haqiqiy savol-javob (Interactions API)
// =====================================================================
import "dotenv/config";
import { GoogleGenAI } from "@google/genai";
import { classifyError, createTutor } from "../src/tutor.js";

const KEY = (process.env.GEMINI_API_KEY || "").trim().replace(/^["']|["']$/g, "");
const MODEL = (process.env.GEMINI_MODEL || "gemini-3.8-flash").trim();

function fail(err) {
  const e = classifyError(err);
  console.log(`  ✖ ${e.message}\n    Nima qilish kerak: ${e.hint}`);
  if (err?.message) console.log(`    (Texnik xabar: ${String(err.message).slice(0, 200)})`);
  process.exit(1);
}

console.log("\n1) API kaliti");
if (!KEY || KEY.includes("BU_YERGA")) {
  console.log("  ✖ .env faylida GEMINI_API_KEY topilmadi. README dagi 4-qadamni bajaring.");
  process.exit(1);
}
console.log(`  ✔ Kalit topildi (uzunligi ${KEY.length} belgi; kalitning o'zi ko'rsatilmaydi)`);

const ai = new GoogleGenAI({ apiKey: KEY });

console.log("\n2) Mavjud Gemini modellari (matn uchun)");
let names = [];
try {
  const pager = await ai.models.list({ config: { pageSize: 100 } });
  for await (const m of pager) {
    const n = (m.name || "").replace(/^models\//, "");
    if (/^gemini/.test(n) && (m.supportedActions || []).includes("generateContent")) names.push(n);
  }
} catch (err) { fail(err); }
names.sort();
console.log("  " + (names.length ? names.join("\n  ") : "(ro'yxat bo'sh)"));
if (!names.includes(MODEL)) console.log(`\n  ⚠ .env dagi GEMINI_MODEL="${MODEL}" bu ro'yxatda yo'q. Ro'yxatdan birini yozing.`);

console.log(`\n3) Haqiqiy so'rov: ${MODEL} (Interactions API)`);
try {
  const t = Date.now();
  const r = await ai.interactions.create({ model: MODEL, input: "Bitta qisqa gapda o'zbek tilida javob ber: 7 × 8 nechaga teng?" });
  console.log(`  ✔ Gemini javobi (${Date.now() - t} ms): ${String(r.output_text || "").trim()}`);
  console.log(`  ✔ Interaction ID: ${r.id}`);
} catch (err) { fail(err); }

console.log(`\n4) AI O'qituvchi sinovi (saytdagi kabi to'liq dars javobi, thinking=${process.env.GEMINI_THINKING || "low"})`);
try {
  const ask = createTutor({ client: ai, model: MODEL, timeoutMs: Number(process.env.GEMINI_TIMEOUT_MS) || 45000 });
  const t = Date.now();
  const { answer } = await ask({ question: "Kasrlarni qanday qo'shaman?", subject: "math", grade: 5, level: "simple" });
  console.log(`  ✔ Javob keldi (${((Date.now() - t) / 1000).toFixed(1)} soniya): "${answer.title}", ${answer.steps.length} ta qadam`);
  console.log("\n  Hammasi tayyor! Endi:  npm start\n");
} catch (err) {
  console.log(`  ✖ ${err.message}\n    Nima qilish kerak: ${err.hint || ""}\n    Xato kodi: ${err.code}`);
  if (err.original) console.log(`    (Texnik xabar: ${String(err.original.message || err.original).slice(0, 300)})`);
  process.exit(1);
}
