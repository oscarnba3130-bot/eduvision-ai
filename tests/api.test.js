// Avtomatik testlar:  npm test
// Haqiqiy Gemini'ga murojaat qilmaydi — soxta (mock) mijoz bilan server mantiqini tekshiradi.
import { test } from "node:test";
import assert from "node:assert/strict";
import { createApp } from "../src/app.js";
import { classifyError } from "../src/tutor.js";

const silent = { log() {}, error() {} };
const GOOD = JSON.stringify({ title: "Kasrlarni qo'shish", simple: "Maxrajlarni tenglashtiramiz.", steps: ["1-qadam", "2-qadam"], example: "1/2 + 1/4 = 3/4", check: { q: "1/3 + 1/3 = ?", a: "2/3" }, followUps: ["Kasrlarni ayirish?"] });

function mockClient(handler) {
  const calls = [];
  return { calls, interactions: { create: async (params, opts) => { calls.push({ params, opts }); return handler(params, calls.length); } } };
}
async function start(client) {
  const app = createApp({ client, model: "test-model", log: silent, maxPerMinute: 100 });
  const server = await new Promise(r => { const s = app.listen(0, () => r(s)); });
  const base = `http://127.0.0.1:${server.address().port}`;
  const post = body => fetch(base + "/api/tutor", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) })
    .then(async r => ({ status: r.status, body: await r.json() }));
  return { base, post, close: () => server.close() };
}

test("health: kalit holatini aytadi, kalitning o'zini bermaydi", async () => {
  const s = await start(mockClient(() => ({})));
  const r = await (await fetch(s.base + "/api/health")).json();
  assert.equal(r.keyConfigured, true); assert.equal(r.model, "test-model");
  assert.ok(!JSON.stringify(r).toLowerCase().includes("apikey"));
  s.close();
});

test("index.html beriladi va ichida API kalit yo'q", async () => {
  const s = await start(null);
  const html = await (await fetch(s.base + "/")).text();
  assert.match(html, /EDUVISION/);
  assert.doesNotMatch(html, /AIza[0-9A-Za-z_-]{20,}|AQ\.[0-9A-Za-z_-]{20,}|GEMINI_API_KEY\s*=/);
  s.close();
});

test("kalit yo'q bo'lsa NO_KEY xatosi, soxta javob yo'q", async () => {
  const s = await start(null);
  const r = await s.post({ question: "Kasr nima?", subject: "math", grade: 5 });
  assert.equal(r.status, 503); assert.equal(r.body.ok, false); assert.equal(r.body.error.code, "NO_KEY");
  assert.equal(r.body.answer, undefined);
  s.close();
});

test("to'g'ri javob + suhbat zanjiri (previous_interaction_id)", async () => {
  const c = mockClient((p, n) => ({ id: "int_" + n, status: "completed", output_text: GOOD }));
  const s = await start(c);
  const r1 = await s.post({ question: "Kasrlarni qanday qo'shaman?", subject: "math", grade: 5, level: "simple" });
  assert.equal(r1.status, 200); assert.equal(r1.body.source, "gemini"); assert.equal(r1.body.interactionId, "int_1");
  assert.equal(r1.body.answer.steps.length, 2);
  const p1 = c.calls[0].params;
  assert.equal(p1.model, "test-model"); assert.equal(p1.previous_interaction_id, undefined);
  assert.match(p1.system_instruction, /5-sinf/); assert.match(p1.system_instruction, /O'ZBEK TILIDA/);
  assert.equal(p1.response_format.mime_type, "application/json");
  const r2 = await s.post({ question: "Tushunmadim, yana misol ber", subject: "math", grade: 5, previousInteractionId: "int_1" });
  assert.equal(r2.body.interactionId, "int_2");
  assert.equal(c.calls[1].params.previous_interaction_id, "int_1");
  s.close();
});

test("savol tekshiruvi: bo'sh savol rad etiladi, Gemini chaqirilmaydi", async () => {
  const c = mockClient(() => ({}));
  const s = await start(c);
  const r = await s.post({ question: "   " });
  assert.equal(r.status, 400); assert.equal(r.body.error.code, "VALIDATION"); assert.equal(c.calls.length, 0);
  s.close();
});

const cases = [
  ["noto'g'ri kalit", Object.assign(new Error("API key not valid. Please pass a valid API key."), { status: 400 }), "INVALID_KEY", 401],
  ["403", Object.assign(new Error("Permission denied"), { status: 403 }), "INVALID_KEY", 401],
  ["limit", Object.assign(new Error("RESOURCE_EXHAUSTED: Please retry in 12.5s"), { status: 429 }), "RATE_LIMIT", 429],
  ["model limiti 0", Object.assign(new Error("Quota exceeded ... limit: 0, model: x"), { status: 429 }), "QUOTA_MODEL", 429],
  ["model topilmadi", Object.assign(new Error("models/abc is not found for API version"), { status: 404 }), "MODEL_NOT_FOUND", 400],
  ["suhbat eskirgan", Object.assign(new Error("Interaction int_9 not found"), { status: 404 }), "CONVERSATION_EXPIRED", 410],
  ["internet yo'q", Object.assign(new TypeError("fetch failed"), { cause: { code: "ENOTFOUND" } }), "NETWORK", 503],
  ["vaqt tugadi", Object.assign(new Error("Request timed out."), { name: "APIConnectionTimeoutError" }), "TIMEOUT", 504],
  ["gemini 503", Object.assign(new Error("overloaded"), { status: 503 }), "GEMINI_UNAVAILABLE", 503]
];
for (const [name, err, code, http] of cases) {
  test(`xato turi: ${name} → ${code}`, async () => {
    const s = await start(mockClient(() => { throw err; }));
    const r = await s.post({ question: "Savol", subject: "physics", grade: 8 });
    assert.equal(r.status, http); assert.equal(r.body.error.code, code);
    assert.ok(r.body.error.message && r.body.error.hint);
    assert.equal(r.body.answer, undefined);
    s.close();
  });
}

test("buzilgan / bo'sh model javobi soxta javobga aylantirilmaydi", async () => {
  for (const out of ["", "bu json emas"]) {
    const s = await start(mockClient(() => ({ id: "x", status: "completed", output_text: out })));
    const r = await s.post({ question: "Savol" });
    assert.equal(r.body.ok, false); assert.ok(["EMPTY", "BAD_RESPONSE"].includes(r.body.error.code));
    s.close();
  }
});

test("chala javob (incomplete) xato sifatida qaytadi", async () => {
  const s = await start(mockClient(() => ({ id: "x", status: "incomplete", output_text: "{" })));
  const r = await s.post({ question: "Savol" });
  assert.equal(r.body.error.code, "INCOMPLETE");
  s.close();
});

test("classifyError: haqiqiy tarmoq xatosi", async () => {
  // Bu muhitda generativelanguage.googleapis.com yopiq — haqiqiy SDK xatosini tekshiramiz
  const { GoogleGenAI } = await import("@google/genai");
  const ai = new GoogleGenAI({ apiKey: "test-invalid" });
  try {
    await ai.interactions.create({ model: "gemini-3.8-flash", input: "salom" }, { timeout_ms: 8000, retries: { strategy: "none" } });
    assert.fail("kutilmagan muvaffaqiyat");
  } catch (err) {
    const e = classifyError(err);
    assert.ok(["NETWORK", "INVALID_KEY", "BAD_REQUEST"].includes(e.code), e.code + " " + err.message);
    console.log("   haqiqiy SDK xatosi →", e.code, "|", err.constructor.name, err.status ?? "", String(err.message).slice(0, 80));
  }
});

const QUIZ = n => JSON.stringify({ questions: Array.from({ length: n }, (_, i) => ({ topic: i % 2 ? "equations" : "fractions", question: "Savol " + i + "?", options: ["A" + i, "B" + i, "C" + i, "D" + i], correct: i % 4, explanation: "Chunki.", wrongWhy: ["x", "y", "z", "w"] })) });
test("quiz: Gemini yangi savollar tuzadi, avoid ro'yxati yuboriladi", async () => {
  const c = mockClient(p => ({ id: "q", status: "completed", output_text: QUIZ(6) }));
  const s = await start(c);
  const r = await fetch(s.base + "/api/quiz", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ subject: "math", topic: "all", count: 6, grade: 6, avoid: ["Eski savol?"] }) }).then(r => r.json());
  assert.equal(r.ok, true); assert.equal(r.questions.length, 6);
  const q = r.questions[1];
  assert.deepEqual([q.s, q.t, q.a, q.w[1]], ["math", "equations", 1, null]);
  const p = c.calls[0].params;
  assert.match(p.input, /Eski savol/); assert.match(p.system_instruction, /6-sinf/);
  assert.equal(p.generation_config.temperature, 1.0);
  s.close();
});
test("quiz: yaroqsiz savollar tashlab yuboriladi, kalit bo'lmasa NO_KEY", async () => {
  const bad = JSON.stringify({ questions: [{ topic: "fractions", question: "?", options: ["a", "a", "b", "c"], correct: 0, explanation: "", wrongWhy: [] }] });
  let s = await start(mockClient(() => ({ id: "q", status: "completed", output_text: bad })));
  let r = await fetch(s.base + "/api/quiz", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ subject: "math", topic: "fractions", count: 4 }) }).then(r => r.json());
  assert.equal(r.ok, false); assert.equal(r.error.code, "BAD_RESPONSE"); s.close();
  s = await start(null);
  r = await fetch(s.base + "/api/quiz", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ subject: "math", topic: "fractions", count: 4 }) }).then(r => r.json());
  assert.equal(r.error.code, "NO_KEY"); s.close();
});

test("Google: robots.txt, sitemap.xml va tasdiqlash kodi", async () => {
  process.env.GOOGLE_SITE_VERIFICATION = "abc123_XYZ";
  const s = await start(null);
  const robots = await (await fetch(s.base + "/robots.txt")).text();
  assert.match(robots, /Sitemap: http:\/\/127\.0\.0\.1:\d+\/sitemap\.xml/);
  assert.match(await (await fetch(s.base + "/sitemap.xml")).text(), /<loc>http:\/\/127\.0\.0\.1:\d+\/<\/loc>/);
  const html = await (await fetch(s.base + "/")).text();
  assert.match(html, /google-site-verification" content="abc123_XYZ"/);
  assert.match(html, /name="description"/);
  delete process.env.GOOGLE_SITE_VERIFICATION; s.close();
});
