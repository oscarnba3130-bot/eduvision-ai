import { readFileSync, writeFileSync } from "node:fs";
const f = p => new URL(p, import.meta.url);
let mb = readFileSync(f("./make-bank.mjs"), "utf8");
if (!mb.includes("makeMore")) {
mb = mb.replace('import { makeBio } from "./bio-facts.mjs";', 'import { makeBio } from "./bio-facts.mjs";\nimport { makeMore, makeNature } from "./topics2.mjs";');
mb = mb.replace("makeBio(add, pick);", "makeBio(add, pick);\nmakeMore(add, fill, pick, ri, dec, gcd);\nmakeNature(add, pick);");
writeFileSync(f("./make-bank.mjs"), mb);
}
const T = [
['fractions: "Oddiy kasrlar", equations: "Chiziqli tenglamalar"', 'fractions: "Oddiy kasrlar", percent: "Foizlar", ratio: "Nisbat va proporsiya", powers: "Daraja va ildiz", equations: "Chiziqli tenglamalar", geometry: "Perimetr, yuza, hajm"'],
['motion: "Harakat va tezlik", newton: "Nyuton qonunlari"', 'motion: "Harakat va tezlik", density: "Massa va zichlik", pressure: "Bosim", newton: "Nyuton qonunlari", work: "Ish, quvvat, energiya", electricity: "Elektr toki"'],
['present: "Present Simple", past: "Past Simple"', 'present: "Present Simple", continuous: "Present Continuous", past: "Past Simple", future: "Future Simple", compare: "Sifat darajalari", plural: "Otlarning ko\'pligi"'],
['cell: "Hujayra tuzilishi", body: "Inson organizmi"', 'cell: "Hujayra tuzilishi", plants: "O\'simliklar", animals: "Hayvonlar", body: "Inson organizmi"']
];
for (const p of ["../public/index.html", "../src/quiz.js"]) {
let s = readFileSync(f(p), "utf8");
for (const [a, b] of T) s = s.replace(a, b);
writeFileSync(f(p), s);
}
let pj = readFileSync(f("../public/path.js"), "utf8");
pj = pj.replace(".dl-tabs{display:flex;gap:8px;margin-bottom:14px}", ".dl-tabs{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:14px}").replace(".dl-tabs button{flex:1;", ".dl-tabs button{flex:1 1 30%;");
writeFileSync(f("../public/path.js"), pj);
console.log("ok", mb.includes("makeMore"));
