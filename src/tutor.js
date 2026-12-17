// =====================================================================
// EDUVISION AI — AI O'qituvchi (Gemini Interactions API)
// Bu fayl faqat SERVERDA ishlaydi. API kaliti brauzerga hech qachon yuborilmaydi.
// =====================================================================

// Fanlar ro'yxati (frontend'dagi ro'yxat bilan bir xil kalitlar)
export const SUBJECTS = {
  math: "Matematika",
  uzbek: "Ona tili va adabiyot",
  english: "Ingliz tili",
  russian: "Rus tili",
  history: "Tarix",
  biology: "Biologiya",
  physics: "Fizika",
  chemistry: "Kimyo",
  geography: "Geografiya",
  informatics: "Informatika",
  other: "Boshqa fan"
};

const LEVELS = {
  simple: "juda sodda: qisqa gaplar, kundalik hayotdan o'xshatishlar, murakkab atamalarsiz (atama kerak bo'lsa, darhol izohla)",
  normal: "maktab darsligi darajasida: aniq, tushunarli, asosiy atamalar bilan",
  deep: "chuqurroq: har bir qadamning sababini tushuntir, qo'shimcha qoida yoki istisnolarni ham ayt"
};

// Modelga beriladigan doimiy ko'rsatma (har bir so'rovda qayta yuboriladi,
// chunki Interactions API'da system_instruction faqat joriy so'rovga tegishli).
export function systemInstruction({ subject, grade, level }) {
  return [
    "Sen EDUVISION AI platformasidagi mehribon va sabrli maktab o'qituvchisisan.",
    "Har doim O'ZBEK TILIDA (lotin yozuvida) javob ber. Ingliz yoki rus tili darsida misollar o'sha tilda bo'lishi mumkin, lekin tushuntirish o'zbekcha.",
    `O'quvchi ${grade}-sinfda o'qiydi. Tushuntirishni shu yoshga mosla.`,
    `Tanlangan fan: ${SUBJECTS[subject] || SUBJECTS.other}. Agar savol boshqa fanga tegishli bo'lsa ham, unga javob ber.`,
    `Tushuntirish darajasi: ${LEVELS[level] || LEVELS.normal}.`,
    "Javobni bosqichma-bosqich tuz: avval oddiy tushuntirish, keyin 2–6 ta qadam, keyin aniq misol, oxirida o'quvchi o'zini tekshirishi uchun bitta savol va uning javobi.",
    "Suhbat davomida oldingi savollarni hisobga ol: agar o'quvchi 'tushunmadim' yoki 'yana misol' desa, oldingi mavzuni boshqacha tushuntir.",
    "Uy vazifasini shunchaki ko'chirib berma: yechimni o'rgatib, tushuntirib ber.",
    "Bilmasang yoki fakt aniq bo'lmasa, buni ochiq ayt — o'ylab topma.",
    "Maktab o'quvchisiga mos bo'lmagan, xavfli yoki zararli mavzularda javob berma; o'rniga muloyimlik bilan ustoz yoki ota-onaga murojaat qilishni maslahat ber.",
    "Javobni FAQAT berilgan JSON sxemasi bo'yicha qaytar."
  ].join("\n");
}

// Javob shakli — frontend aynan shu maydonlarni chizadi
export const ANSWER_SCHEMA = {
  type: "object",
  properties: {
    title: { type: "string", description: "Mavzu nomi, qisqa (3–8 so'z)" },
    simple: { type: "string", description: "Oddiy tushuntirish, 2–5 gap" },
    steps: { type: "array", items: { type: "string" }, minItems: 1, maxItems: 8, description: "Bosqichma-bosqich tushuntirish" },
    example: { type: "string", description: "Aniq misol; kerak bo'lsa yangi qatorlar bilan" },
    check: {
      type: "object",
      properties: { q: { type: "string" }, a: { type: "string" } },
      required: ["q", "a"]
    },
    followUps: { type: "array", items: { type: "string" }, maxItems: 3, description: "O'quvchi keyin so'rashi mumkin bo'lgan 2–3 ta qisqa savol" }
  },
  required: ["title", "simple", "steps", "example", "check"]
};

// ---------------------------------------------------------------------
// Xatolarni turlarga ajratish (har biriga tushunarli o'zbekcha xabar)
// ---------------------------------------------------------------------
export class TutorError extends Error {
  constructor(code, httpStatus, message, hint, extra = {}) {
    super(message);
    this.code = code; this.httpStatus = httpStatus; this.hint = hint; Object.assign(this, extra);
  }
}

const NETWORK_CODES = ["ENOTFOUND", "ECONNREFUSED", "ECONNRESET", "ETIMEDOUT", "EAI_AGAIN", "ENETUNREACH", "UND_ERR_CONNECT_TIMEOUT", "UND_ERR_SOCKET"];

export function classifyError(err) {
  if (err instanceof TutorError) return err;
  const status = typeof err?.status === "number" ? err.status : (typeof err?.code === "number" ? err.code : undefined);
  const text = [err?.message, err?.error?.message, JSON.stringify(err?.error || err?.errorResponse || "")].join(" ").toLowerCase();
  const sysCode = err?.code || err?.cause?.code || err?.cause?.cause?.code;
  const name = err?.name || err?.constructor?.name || "";

  // 1a) Vaqt tugashi (Gemini juda uzoq o'yladi)
  if (/timeout|continuationinterrupted|abort/i.test(name) || /timed out|timeout|deadline/.test(text) || sysCode === "UND_ERR_HEADERS_TIMEOUT") {
    return new TutorError("TIMEOUT", 504, "Gemini javobni juda uzoq yozdi va vaqt tugadi.",
      "Savolni qisqaroq qilib qayta yuboring. Tez-tez takrorlansa, .env faylida GEMINI_MODEL=gemini-3.5-flash-lite yozing.");
  }
  // 1b) Internet / tarmoq
  if (/connection/i.test(name) || NETWORK_CODES.includes(sysCode) || /fetch failed|network|socket hang up|getaddrinfo/.test(text)) {
    return new TutorError("NETWORK", 503, "Gemini serveriga ulanib bo'lmadi.",
      "Internet aloqasini tekshiring (Wi-Fi, VPN, proksi) va bir ozdan keyin qayta urinib ko'ring.");
  }
  // 2) Noto'g'ri yoki ruxsatsiz API kaliti
  if (status === 401 || status === 403 || /api key not valid|api_key_invalid|invalid api key|permission_denied|unauthenticated/.test(text)) {
    return new TutorError("INVALID_KEY", 401, "Gemini API kaliti noto'g'ri yoki unga ruxsat berilmagan.",
      ".env faylidagi GEMINI_API_KEY ni AI Studio'dagi kalit bilan solishtiring (bo'sh joy va qo'shtirnoqsiz), keyin serverni qayta ishga tushiring.");
  }
  // 3) Limit / kvota
  if (status === 429 || /resource_exhausted|quota|rate limit/.test(text)) {
    const retry = (text.match(/retry in ([\d.]+)s/) || text.match(/"retrydelay":"(\d+)s"/) || [])[1];
    const zero = /limit: 0\b|limit":0/.test(text);
    return zero
      ? new TutorError("QUOTA_MODEL", 429, "Tanlangan model sizning tarifingizda mavjud emas (limit 0).",
          ".env faylida GEMINI_MODEL ni boshqa modelga o'zgartiring (masalan gemini-3.5-flash-lite) yoki AI Studio'da billingni yoqing.")
      : new TutorError("RATE_LIMIT", 429, "Gemini API limiti vaqtincha tugadi.",
          retry ? `Taxminan ${Math.ceil(+retry)} soniyadan keyin qayta urinib ko'ring.` : "Bir daqiqadan keyin qayta urinib ko'ring. Kunlik limit tugagan bo'lsa, ertaga yoki boshqa model bilan urinib ko'ring.",
          { retryAfter: retry ? Math.ceil(+retry) : undefined });
  }
  // 4) Model topilmadi / suhbat muddati o'tgan
  if (status === 404 || /not found/.test(text)) {
    if (/interaction/.test(text)) return new TutorError("CONVERSATION_EXPIRED", 410, "Oldingi suhbat serverda saqlanmagan yoki muddati o'tgan.",
      "Yangi suhbat boshlang — savolingizni qayta yuboring.");
    return new TutorError("MODEL_NOT_FOUND", 400, "Ko'rsatilgan Gemini modeli topilmadi.",
      "`npm run check` buyrug'i bilan mavjud modellarni ko'ring va .env dagi GEMINI_MODEL ni to'g'rilang.");
  }
  // 5) Noto'g'ri so'rov
  if (status === 400) {
    return new TutorError("BAD_REQUEST", 400, "Gemini so'rovni qabul qilmadi.",
      "Savolni qisqartirib qayta yuboring. Muammo davom etsa, server terminalidagi xabarni ko'ring.");
  }
  // 6) Gemini tomonidagi vaqtinchalik nosozlik
  if (status >= 500) {
    return new TutorError("GEMINI_UNAVAILABLE", 503, "Gemini xizmati hozir javob bermayapti.", "Bir necha daqiqadan keyin qayta urinib ko'ring.");
  }
  return new TutorError("UNKNOWN", 500, "Kutilmagan xatolik yuz berdi.", "Server terminalidagi xabarni ko'ring.");
}

// ---------------------------------------------------------------------
// Model javobini tekshirish (soxta yoki chala javob ko'rsatilmaydi)
// ---------------------------------------------------------------------
export function parseAnswer(text) {
  if (!text || !text.trim()) throw new TutorError("EMPTY", 502, "Gemini bo'sh javob qaytardi.", "Savolni boshqacha so'z bilan qayta yuboring.");
  let data;
  try { data = JSON.parse(text); }
  catch {
    const m = text.match(/\{[\s\S]*\}/);           // ba'zan JSON atrofida qo'shimcha matn bo'ladi
    try { data = m ? JSON.parse(m[0]) : null; } catch { data = null; }
  }
  if (!data || typeof data.simple !== "string" || !Array.isArray(data.steps)) {
    throw new TutorError("BAD_RESPONSE", 502, "Gemini javobini o'qib bo'lmadi.", "Qayta urinib ko'ring.");
  }
  const s = v => (typeof v === "string" ? v.trim() : "");
  return {
    title: s(data.title) || "Tushuntirish",
    simple: s(data.simple),
    steps: data.steps.map(s).filter(Boolean).slice(0, 8),
    example: s(data.example),
    check: { q: s(data.check?.q), a: s(data.check?.a) },
    followUps: Array.isArray(data.followUps) ? data.followUps.map(s).filter(Boolean).slice(0, 3) : []
  };
}

// ---------------------------------------------------------------------
// Asosiy funksiya: bitta savolni Gemini'ga yuborish
// ---------------------------------------------------------------------
export function createTutor({ client, model, timeoutMs = 45000, thinkingLevel = process.env.GEMINI_THINKING || "low" }) {
  return async function ask({ question, subject, grade, level, previousInteractionId }) {
    if (!client) throw new TutorError("NO_KEY", 503, "Serverda GEMINI_API_KEY sozlanmagan.",
      ".env faylini yarating, unga GEMINI_API_KEY=... qatorini yozing va serverni qayta ishga tushiring.");
    let interaction;
    try {
      interaction = await client.interactions.create({
        model,
        input: question,
        system_instruction: systemInstruction({ subject, grade, level }),
        ...(previousInteractionId ? { previous_interaction_id: previousInteractionId } : {}),
        // thinking_level "low" — maktab savollari uchun yetarli va ancha tez (standart "high" sekin)
        generation_config: { temperature: 0.4, max_output_tokens: 4096, thinking_level: thinkingLevel },
        response_format: { type: "text", mime_type: "application/json", schema: ANSWER_SCHEMA },
        store: true                                   // suhbat tarixini Gemini serverida saqlash uchun kerak
      }, { timeout_ms: timeoutMs, retries: { strategy: "attempt-count-backoff", maxRetries: 1, retryConnectionErrors: true } });
    } catch (err) {
      throw Object.assign(classifyError(err), { original: err });
    }
    if (interaction?.status && interaction.status !== "completed") {
      const why = interaction.status === "incomplete" ? "Javob juda uzun bo'lib ketdi va to'liq tugamadi." : "Gemini javobni yakunlay olmadi.";
      throw new TutorError("INCOMPLETE", 502, why, "Savolni qisqaroq yoki aniqroq qilib qayta yuboring.");
    }
    const answer = parseAnswer(interaction?.output_text);
    return { answer, interactionId: interaction.id, model };
  };
}
