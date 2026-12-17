import { readFileSync, writeFileSync } from "node:fs";
const mb = new URL("./make-bank.mjs", import.meta.url);
let s = readFileSync(mb, "utf8");
if (!s.includes("makeBio")) {
  s = s.replace('import { writeFileSync } from "node:fs";', 'import { writeFileSync } from "node:fs";\nimport { makeBio } from "./bio-facts.mjs";');
  s = s.replace(/^(\s*)const by = \{\};/m, "makeBio(add, pick);\n$1const by = {};");
  for (const [a, b] of [['"fractions", 200', '"fractions", 500'], ['"equations", 200', '"equations", 500'], ['"motion", 150', '"motion", 500'], ['"newton", 130', '"newton", 480'], ['"present", 150', '"present", 500'], ['"past", 150', '"past", 500']]) s = s.replace(a, b);
  writeFileSync(mb, s);
}
const ap = new URL("../src/app.js", import.meta.url);
let a = readFileSync(ap, "utf8");
if (!a.includes("bankGz")) {
  a = a.replace('import fs from "node:fs";', 'import fs from "node:fs";\nimport zlib from "node:zlib";');
  a = a.replace('  app.use(express.static(PUBLIC_DIR, { index: "index.html" }));', `  let bankGz = null;
    try { bankGz = zlib.gzipSync(fs.readFileSync(path.join(PUBLIC_DIR, "bank.js")), { level: 9 }); } catch {}
      app.get("/bank.js", (req, res, next) => {
          if (!bankGz || !/gzip/.test(req.headers["accept-encoding"] || "")) return next();
              res.set({ "Content-Type": "application/javascript; charset=utf-8", "Content-Encoding": "gzip", "Vary": "Accept-Encoding", "Cache-Control": "no-cache" });
                  res.send(bankGz);
                    });
                      app.use(express.static(PUBLIC_DIR, { index: "index.html" }));`);
  writeFileSync(ap, a);
}
console.log("ok", s.includes("makeBio"), a.includes("bankGz"));
