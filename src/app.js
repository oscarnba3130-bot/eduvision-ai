// =====================================================================
// Darsdosh AI — Express ilovasi (sahifa + /api/tutor + /api/health)
// =====================================================================
import express from "express";
import fs from "node:fs";
import zlib from "node:zlib";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createTutor, SUBJECTS, TutorError } from "./tutor.js";
import { createQuizMaker, QUIZ_SUBJECTS } from "./quiz.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PUBLIC_DIR = path.join(__dirname, "..", "public");

// Juda oddiy himoya: bitta kompyuterdan daqiqasiga ko'pi bilan N ta savol
function rateLimiter(maxPerMinute) {
  const hits = new Map();
  return (req, res, next) => {
    const now = Date.now(), key = req.ip || "local";
    const list = (hits.get(key) || []).filter(t => now - t < 60_000);
    if (list.length >= maxPerMinute) {
      return res.status(429).json({ ok: false, error: { code: "LOCAL_LIMIT",
        message: "Juda tez-tez savol yuborildi.", hint: "Bir daqiqa kutib, keyin qayta yuboring." } });
    }
    list.push(now); hits.set(key, list); next();
  };
}

function validate(body) {
  const b = body || {};
  const question = typeof b.question === "string" ? b.question.trim() : "";
  if (!question) throw new TutorError("VALIDATION", 400, "Savol bo'sh.", "Savolingizni yozing.");
  if (question.length > 2000) throw new TutorError("VALIDATION", 400, "Savol juda uzun (2000 belgidan ko'p).", "Savolni qisqartiring.");
  const subject = Object.hasOwn(SUBJECTS, b.subject) ? b.subject : "other";
  const grade = Math.min(11, Math.max(1, parseInt(b.grade, 10) || 7));
  const level = ["simple", "normal", "deep"].includes(b.level) ? b.level : "normal";
  const prev = typeof b.previousInteractionId === "string" && /^[\w\-./:]{4,200}$/.test(b.previousInteractionId) ? b.previousInteractionId : undefined;
  return { question, subject, grade, level, previousInteractionId: prev };
}

export function createApp({ client, model, timeoutMs, maxPerMinute = 20, log = console }) {
  const app = express();
  const ask = createTutor({ client, model, timeoutMs });
  const makeQuiz = createQuizMaker({ client, model, timeoutMs: Math.max(timeoutMs || 0, 60000) });

  app.disable("x-powered-by");
  app.set("trust proxy", 1);           // Render / Cloudflare orqali: har bir o'quvchining limiti alohida hisoblanadi
  app.use(express.json({ limit: "32kb" }));

  // Holat: kalit bor-yo'qligini aytadi, lekin KALITNING O'ZINI HECH QACHON qaytarmaydi
  app.get("/api/health", (req, res) => {
    res.json({ ok: true, provider: "gemini", api: "interactions", keyConfigured: Boolean(client), model });
  });

  app.post("/api/tutor", rateLimiter(maxPerMinute), async (req, res) => {
    const started = Date.now();
    try {
      const input = validate(req.body);
      const result = await ask(input);
      log.log(`[tutor] OK  ${result.model}  ${Date.now() - started}ms  interaction=${result.interactionId}${input.previousInteractionId ? "  (davomi)" : "  (yangi suhbat)"}`);
      res.json({ ok: true, source: "gemini", ...result });
    } catch (err) {
      const e = err instanceof TutorError ? err : new TutorError("UNKNOWN", 500, "Kutilmagan xatolik yuz berdi.", "Server terminalini tekshiring.");
      const o = err.original;
      log.error(`[tutor] XATO ${e.code}  ${o ? (o.status || "") + " " + (o.message || "").slice(0, 300) : e.message}`);
      res.status(e.httpStatus || 500).json({ ok: false, error: { code: e.code, message: e.message, hint: e.hint, retryAfter: e.retryAfter } });
    }
  });

  // Aqlli test: Gemini har safar yangi savollar tuzadi
  app.post("/api/quiz", rateLimiter(maxPerMinute), async (req, res) => {
    const started = Date.now();
    try {
      const b = req.body || {};
      if (!Object.hasOwn(QUIZ_SUBJECTS, b.subject)) throw new TutorError("VALIDATION", 400, "Fan noto'g'ri tanlangan.", "Sahifani yangilab, qayta urinib ko'ring.");
      const topic = b.topic === "all" || Object.hasOwn(QUIZ_SUBJECTS[b.subject].topics, b.topic) ? b.topic : "all";
      const count = Math.min(10, Math.max(3, parseInt(b.count, 10) || 4));
      const grade = Math.min(11, Math.max(1, parseInt(b.grade, 10) || 7));
      const avoid = Array.isArray(b.avoid) ? b.avoid : [];
      const result = await makeQuiz({ subject: b.subject, topic, count, grade, avoid });
      log.log(`[quiz]  OK  ${result.model}  ${Date.now() - started}ms  ${b.subject}/${topic}  ${result.questions.length} ta savol`);
      res.json({ ok: true, source: "gemini", ...result });
    } catch (err) {
      const e = err instanceof TutorError ? err : new TutorError("UNKNOWN", 500, "Kutilmagan xatolik yuz berdi.", "Server terminalini tekshiring.");
      const o = err.original;
      log.error(`[quiz]  XATO ${e.code}  ${o ? (o.status || "") + " " + (o.message || "").slice(0, 300) : e.message}`);
      res.status(e.httpStatus || 500).json({ ok: false, error: { code: e.code, message: e.message, hint: e.hint, retryAfter: e.retryAfter } });
    }
  });

  app.use("/api", (req, res) => res.status(404).json({ ok: false, error: { code: "NOT_FOUND", message: "Bunday API manzili yo'q." } }));

  // JSON xato (masalan buzilgan so'rov)
  app.use((err, req, res, next) => {
    if (err?.type === "entity.parse.failed" || err?.type === "entity.too.large") {
      return res.status(400).json({ ok: false, error: { code: "VALIDATION", message: "So'rov noto'g'ri formatda.", hint: "Sahifani yangilab, qayta urinib ko'ring." } });
    }
    next(err);
  });

  // Google uchun: robots.txt, sayt xaritasi va Search Console tasdiqlash kodi
  const baseUrl = req => `${req.protocol}://${req.get("host")}`;
  app.get("/robots.txt", (req, res) => res.type("text/plain").send(`User-agent: *\nAllow: /\nDisallow: /api/\nSitemap: ${baseUrl(req)}/sitemap.xml\n`));
  app.get("/sitemap.xml", (req, res) => res.type("application/xml").send(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>${baseUrl(req)}/</loc><changefreq>weekly</changefreq></url></urlset>\n`));
  const indexHtml = fs.readFileSync(path.join(PUBLIC_DIR, "index.html"), "utf8");
  app.get(["/", "/index.html"], (req, res) => {
    const code = (process.env.GOOGLE_SITE_VERIFICATION || "").replace(/[^\w-]/g, "");
    res.type("html").send(code ? indexHtml.replace("<!--GOOGLE_VERIFICATION-->", `<meta name="google-site-verification" content="${code}">`) : indexHtml);
  });

  let bankGz = null;
    try { bankGz = zlib.gzipSync(fs.readFileSync(path.join(PUBLIC_DIR, "bank.js")), { level: 9 }); } catch {}
      app.get("/bank.js", (req, res, next) => {
          if (!bankGz || !/gzip/.test(req.headers["accept-encoding"] || "")) return next();
              res.set({ "Content-Type": "application/javascript; charset=utf-8", "Content-Encoding": "gzip", "Vary": "Accept-Encoding", "Cache-Control": "no-cache" });
                  res.send(bankGz);
                    });
                      app.use(express.static(PUBLIC_DIR, { index: "index.html" }));
  return app;
}
