// =====================================================================
// Darsdosh AI — Aqlli test: Gemini har safar YANGI savollar tuzadi
// =====================================================================
import { classifyError, TutorError } from "./tutor.js";

// Frontend'dagi SUBJECTS bilan bir xil (tahlil va reja shu kalitlarga tayanadi)
export const QUIZ_SUBJECTS = {
  math: { name: "Matematika", topics: { fractions: "Oddiy kasrlar", percent: "Foizlar", ratio: "Nisbat va proporsiya", powers: "Daraja va ildiz", equations: "Chiziqli tenglamalar", geometry: "Perimetr, yuza, hajm" } },
  physics: { name: "Fizika", topics: { motion: "Harakat va tezlik", density: "Massa va zichlik", pressure: "Bosim", newton: "Nyuton qonunlari", work: "Ish, quvvat, energiya", electricity: "Elektr toki" } },
  english: { name: "Ingliz tili", topics: { present: "Present Simple", continuous: "Present Continuous", past: "Past Simple", future: "Future Simple", compare: "Sifat darajalari", plural: "Otlarning ko'pligi" } },
  biology: { name: "Biologiya", topics: { cell: "Hujayra tuzilishi", plants: "O'simliklar", animals: "Hayvonlar", body: "Inson organizmi", genetics: "Irsiyat va evolyutsiya", ecology: "Ekologiya" } },
  chemistry: { name: "Kimyo", topics: { symbols: "Kimyoviy elementlar", valence: "Valentlik va formulalar", classes: "Oksid, kislota, asos, tuz", molar: "Modda miqdori va molyar massa", fraction: "Massa ulushi va eritmalar", reactions: "Kimyoviy reaksiyalar" } }
};

const ASPECTS = ["kundalik hayotdan masalalar", "qoidani tushunish", "xatoni topish", "hisoblash yoki qo'llash", "taqqoslash", "atamalar ma'nosi", "mantiqiy fikrlash", "jadval yoki rasmni tasavvur qilish"];

function quizSchema(topicKeys, count) {
  return {
    type: "object",
    properties: {
      questions: {
        type: "array", minItems: count, maxItems: count,
        items: {
          type: "object",
          properties: {
            topic: { type: "string", enum: topicKeys },
            question: { type: "string" },
            options: { type: "array", items: { type: "string" }, minItems: 4, maxItems: 4 },
            correct: { type: "integer", description: "To'g'ri variant indeksi: 0, 1, 2 yoki 3" },
            explanation: { type: "string", description: "Nega to'g'ri — 1–2 gap" },
            wrongWhy: { type: "array", items: { type: "string" }, minItems: 4, maxItems: 4, description: "Har bir variant nega xato; to'g'ri variant uchun bo'sh satr" }
          },
          required: ["topic", "question", "options", "correct", "explanation", "wrongWhy"]
        }
      }
    },
    required: ["questions"]
  };
}

export function parseQuiz(text, { subject, topicKeys, count }) {
  let data;
  try { data = JSON.parse(text || ""); } catch {
    const m = String(text || "").match(/\{[\s\S]*\}/); try { data = m ? JSON.parse(m[0]) : null; } catch { data = null; }
  }
  const list = Array.isArray(data?.questions) ? data.questions : [];
  const s = v => (typeof v === "string" ? v.trim() : "");
  const seen = new Set(), out = [];
  for (const it of list) {
    const q = s(it?.question), o = Array.isArray(it?.options) ? it.options.map(s) : [];
    const a = Number(it?.correct);
    if (!q || o.length !== 4 || o.some(x => !x) || new Set(o.map(x => x.toLowerCase())).size !== 4) continue;
    if (!Number.isInteger(a) || a < 0 || a > 3) continue;
    if (seen.has(q.toLowerCase())) continue; seen.add(q.toLowerCase());
    const w = Array.isArray(it?.wrongWhy) ? it.wrongWhy.map(s) : [];
    out.push({
      s: subject, t: topicKeys.includes(it.topic) ? it.topic : topicKeys[out.length % topicKeys.length],
      q, o, a, e: s(it.explanation) || "To'g'ri javob: " + o[a],
      w: o.map((_, i) => (i === a ? null : (w[i] || "Bu variant savol shartiga mos kelmaydi.")))
    });
  }
  if (out.length < Math.min(count, 3)) {
    throw new TutorError("BAD_RESPONSE", 502, "Gemini yaroqli test savollarini tuza olmadi.", "Qayta urinib ko'ring.");
  }
  return out.slice(0, count);
}

export function createQuizMaker({ client, model, timeoutMs = 60000, thinkingLevel = process.env.GEMINI_THINKING || "low" }) {
  return async function makeQuiz({ subject, topic, count, grade, avoid = [] }) {
    if (!client) throw new TutorError("NO_KEY", 503, "Serverda GEMINI_API_KEY sozlanmagan.",
      ".env faylida GEMINI_API_KEY ni yozing va serverni qayta ishga tushiring.");
    const S = QUIZ_SUBJECTS[subject];
    const topicKeys = topic === "all" ? Object.keys(S.topics) : [topic];
    const topicList = topicKeys.map(k => `"${k}" = ${S.topics[k]}`).join("; ");
    const aspects = [...ASPECTS].sort(() => Math.random() - 0.5).slice(0, 3).join(", ");
    const variant = Math.floor(Math.random() * 1e6);
    const english = subject === "english";

    const instruction = [
      "Sen tajribali maktab o'qituvchisi va test tuzuvchisisan.",
      `${grade}-sinf o'quvchisi uchun "${S.name}" fanidan ${count} ta YANGI test savoli tuz.`,
      `Mavzular (topic maydoniga kalitni yoz): ${topicList}.${topicKeys.length > 1 ? " Savollarni mavzular orasida teng taqsimla." : ""}`,
      english
        ? "Savol va variantlar INGLIZ tilida bo'lsin (grammatika testi), explanation va wrongWhy esa O'ZBEK tilida (lotin yozuvi)."
        : "Hamma matn O'ZBEK tilida (lotin yozuvi) bo'lsin.",
      "Har bir savolda aniq 4 ta variant, faqat bittasi to'g'ri. Variantlar bir-biriga o'xshash, ishonarli bo'lsin (o'quvchilarning tipik xatolari asosida).",
      "Savollar bir-biridan farq qilsin: har xil sonlar, misollar, gap tuzilishi va qiyinlik. Oddiy ta'rif savollarini takrorlama.",
      `Bu safar ayniqsa shu turdagi savollarni qo'sh: ${aspects}.`,
      "To'g'ri javobning o'rni (0–3) savoldan savolga har xil bo'lsin.",
      "Har bir javob faktik jihatdan TO'G'RI bo'lishi shart. Hisob-kitoblarni tekshirib chiq.",
      "wrongWhy: 4 ta element; to'g'ri variant o'rniga bo'sh satr, qolganlariga nega xatoligini qisqa tushuntir.",
      `Variant raqami: ${variant}.`
    ].join("\n");

    const avoidText = avoid.filter(x => typeof x === "string").slice(0, 25).map(x => "- " + x.slice(0, 160)).join("\n");
    const input = `Test tuz.${avoidText ? "\nBu savollar oldin berilgan — ularni va ularga juda o'xshashlarini TAKRORLAMA:\n" + avoidText : ""}`;

    let interaction;
    try {
      interaction = await client.interactions.create({
        model, input, system_instruction: instruction,
        generation_config: { temperature: 1.0, max_output_tokens: 8192, thinking_level: thinkingLevel },
        response_format: { type: "text", mime_type: "application/json", schema: quizSchema(topicKeys, count) },
        store: false
      }, { timeout_ms: timeoutMs, retries: { strategy: "attempt-count-backoff", maxRetries: 1, retryConnectionErrors: true } });
    } catch (err) {
      throw Object.assign(classifyError(err), { original: err });
    }
    if (interaction?.status && interaction.status !== "completed" && !interaction.output_text) {
      throw new TutorError("INCOMPLETE", 502, "Gemini testni oxirigacha tuza olmadi.", "Savollar sonini kamaytirib, qayta urinib ko'ring.");
    }
    return { questions: parseQuiz(interaction?.output_text, { subject, topicKeys, count }), model };
  };
}
