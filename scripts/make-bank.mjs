import { writeFileSync } from "node:fs";
import { makeBio } from "./bio-facts.mjs";
import { makeMore, makeNature } from "./topics2.mjs";
import { makeChem, makeBio2 } from "./topics3.mjs";
let seed = 20261217;
const rnd = () => ((seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648);
const ri = (a, b) => a + Math.floor(rnd() * (b - a + 1));
const pick = arr => arr[Math.floor(rnd() * arr.length)];
const gcd = (a, b) => (b ? gcd(b, a % b) : Math.abs(a));
const dec = x => String(Math.round(x * 1000) / 1000).replace(".", ",");
const out = [], seen = new Set();
const W_DEF = "Bu variant shartga mos kelmaydi — hisobni qaytadan tekshiring.";
function add(prefix, s, t, q, right, wrongs, e, why = {}) {
  const opts = [String(right)];
  for (const w of wrongs) { const v = String(w); if (!opts.includes(v) && opts.length < 4) opts.push(v); }
  if (opts.length < 4 || seen.has(q)) return false;
  seen.add(q);
  const order = [0, 1, 2, 3].sort(() => rnd() - 0.5);
  const o = order.map(i => opts[i]), a = order.indexOf(0);
  const w = o.map((v, i) => (i === a ? null : why[v] || ""));
  out.push({ id: prefix + (out.filter(x => x.id.startsWith(prefix)).length + 1), s, t, q, o, a, e, w });
  return true;
}
function fill(prefix, s, t, target, gens) {
  let n = 0, guard = 0;
  while (n < target && guard++ < target * 60) if (pick(gens)()) n++;
}
const F = (n, d) => { if (d < 0) { n = -n; d = -d; } const g = gcd(n, d) || 1; n /= g; d /= g; return d === 1 ? String(n) : `${n}/${d}`; };
fill("bm", "math", "fractions", 500, [
  () => { const d = ri(3, 12), a = ri(1, d - 2), b = ri(1, d - a - 1);
         return add("bm", "math", "fractions", `${a}/${d} + ${b}/${d} nechaga teng?`, F(a + b, d), [`${a + b}/${2 * d}`, F(a * b, d), F(a + b + 1, d)],
                    `Maxrajlar bir xil, shuning uchun faqat suratlar qo'shiladi: ${a} + ${b} = ${a + b}. Javob: ${F(a + b, d)}.`,
                    { [`${a + b}/${2 * d}`]: "Maxrajlar qo'shilmaydi — maxraj o'zgarmay qoladi." }); },
  () => { const b = ri(2, 6), d = ri(2, 7); if (b === d) return false; const a = ri(1, b - 1), c = ri(1, d - 1);
         const r = F(a * d + c * b, b * d), naive = `${a + c}/${b + d}`;
         return add("bm", "math", "fractions", `${a}/${b} + ${c}/${d} nechaga teng?`, r, [naive, F(a * c, b * d), F(a * d + c * b + 1, b * d)],
                    `Umumiy maxrajga keltiramiz: ${a}/${b} + ${c}/${d} = ${a * d}/${b * d} + ${c * b}/${b * d} = ${F(a * d + c * b, b * d)}.`,
                    { [naive]: "Surat va maxrajlarni alohida qo'shib bo'lmaydi — avval umumiy maxrajga keltiring." }); },
  () => { const b = ri(2, 6), d = ri(2, 7); if (b === d) return false; const a = ri(1, b - 1), c = ri(1, d - 1); const top = a * d - c * b; if (top <= 0) return false;
         const r = F(top, b * d), naive = a - c > 0 && b - d !== 0 ? `${a - c}/${Math.abs(b - d)}` : F(top + 1, b * d);
         return add("bm", "math", "fractions", `${a}/${b} − ${c}/${d} ayirmasini toping.`, r, [naive, F(top + 2, b * d), F(a * d + c * b, b * d)],
                    `Umumiy maxraj ${b * d}: ${a * d}/${b * d} − ${c * b}/${b * d} = ${F(top, b * d)}.`); },
  () => { const a = ri(1, 7), b = ri(2, 9), c = ri(1, 7), d = ri(2, 9); if (a >= b || c >= d) return false;
         const r = F(a * c, b * d);
         return add("bm", "math", "fractions", `${a}/${b} · ${c}/${d} ko'paytmasini toping.`, r, [F(a * d + c * b, b * d), F(a * d, b * c), F(a + c, b + d)],
                    `Suratni suratga, maxrajni maxrajga ko'paytiramiz: (${a}·${c})/(${b}·${d}) = ${F(a * c, b * d)}.`); },
  () => { const a = ri(1, 7), b = ri(2, 9), c = ri(1, 7), d = ri(2, 9); if (a >= b || c >= d) return false;
         const r = F(a * d, b * c);
         return add("bm", "math", "fractions", `${a}/${b} : ${c}/${d} bo'linmasini toping.`, r, [F(a * c, b * d), F(b * c, a * d), F(a * d + 1, b * c)],
                    `Bo'lish — ikkinchi kasrni teskarisiga ko'paytirish: ${a}/${b} · ${d}/${c} = ${F(a * d, b * c)}.`,
                    { [F(a * c, b * d)]: "Bu ko'paytirish natijasi. Bo'lishda ikkinchi kasr ag'dariladi." }); },
  () => { const n = ri(1, 9), d = ri(n + 1, 12), k = ri(2, 6); if (gcd(n, d) !== 1) return false;
         return add("bm", "math", "fractions", `${n * k}/${d * k} kasrni qisqartiring.`, `${n}/${d}`, [`${n * k - 1}/${d * k - 1}`, `${n}/${d * k}`, `${n * k}/${d}`],
                    `Surat va maxrajni ularning EKUBi ${k} ga bo'lamiz: ${n * k}:${k} = ${n}, ${d * k}:${k} = ${d}.`); },
  () => { const d = pick([2, 4, 5, 8, 10, 20, 25]), n = ri(1, d - 1);
         return add("bm", "math", "fractions", `${n}/${d} kasrni o'nli kasr ko'rinishida yozing.`, dec(n / d), [dec(d / n), `${n},${d}`, dec(n / d * 10)],
                    `${n} ni ${d} ga bo'lamiz: ${n} : ${d} = ${dec(n / d)}.`,
                    { [`${n},${d}`]: "Surat va maxrajni vergul bilan yonma-yon yozish noto'g'ri." }); },
  () => { const d = ri(2, 10), n = ri(1, d - 1), k = ri(2, 12), N = d * k;
         return add("bm", "math", "fractions", `${N} ning ${n}/${d} qismi nechaga teng?`, n * k, [k, N - n * k, n * k + d],
                    `Avval ${N} ni ${d} ga bo'lamiz (${k}), keyin ${n} ga ko'paytiramiz: ${k} · ${n} = ${n * k}.`); },
  () => { const w = ri(1, 6), d = ri(2, 9), n = ri(1, d - 1);
         return add("bm", "math", "fractions", `${w} ${n}/${d} aralash sonni noto'g'ri kasr ko'rinishida yozing.`, `${w * d + n}/${d}`, [`${w + n}/${d}`, `${w * n + d}/${d}`, `${w * d}/${d + n}`],
                    `Butun qismni maxrajga ko'paytirib suratga qo'shamiz: ${w}·${d} + ${n} = ${w * d + n}. Javob: ${w * d + n}/${d}.`); },
  () => { const a = ri(1, 8), b = ri(2, 9), c = ri(1, 8), d = ri(2, 9); if (a >= b || c >= d || a * d === c * b || gcd(a, b) !== 1 || gcd(c, d) !== 1) return false;
         const big = a * d > c * b ? `${a}/${b}` : `${c}/${d}`;
         return add("bm", "math", "fractions", `Qaysi kasr katta: ${a}/${b} yoki ${c}/${d}?`, big, [big === `${a}/${b}` ? `${c}/${d}` : `${a}/${b}`, "Ular teng", "Taqqoslab bo'lmaydi"],
                    `Umumiy maxraj ${b * d}: ${a}/${b} = ${a * d}/${b * d}, ${c}/${d} = ${c * b}/${b * d}. Surati katta kasr — ${big}.`); }
  ]);
fill("bq", "math", "equations", 500, [
  () => { const a = ri(2, 9), x = ri(-9, 15), b = ri(1, 30), c = a * x + b;
         return add("bq", "math", "equations", `${a}x + ${b} = ${c} tenglamani yeching.`, `x = ${x}`, [`x = ${c - b}`, `x = ${(c + b) / a % 1 ? x + 2 : (c + b) / a}`, `x = ${-x || x + 1}`],
                    `${b} ni o'ng tomonga o'tkazamiz: ${a}x = ${c} − ${b} = ${c - b}. Keyin ${a} ga bo'lamiz: x = ${x}.`,
                    { [`x = ${c - b}`]: `${a}x = ${c - b} dan keyin ${a} ga bo'lish esdan chiqqan.` }); },
  () => { const a = ri(2, 9), x = ri(-5, 15), b = ri(1, 30), c = a * x - b;
         return add("bq", "math", "equations", `${a}x − ${b} = ${c} tenglamani yeching.`, `x = ${x}`, [`x = ${c + b}`, `x = ${x - 1}`, `x = ${x + 2}`],
                    `−${b} ni o'ng tomonga +${b} qilib o'tkazamiz: ${a}x = ${c + b}. Demak x = ${x}.`); },
  () => { const a = ri(2, 6), x = ri(-4, 12), b = ri(1, 9), c = a * (x + b);
         return add("bq", "math", "equations", `${a}(x + ${b}) = ${c} tenglamani yeching.`, `x = ${x}`, [`x = ${c / a + b}`, `x = ${c - b}`, `x = ${x + 1}`],
                    `Ikkala tomonni ${a} ga bo'lamiz: x + ${b} = ${c / a}. Demak x = ${c / a} − ${b} = ${x}.`); },
  () => { const a = ri(2, 9), x0 = ri(1, 9), b = ri(1, 15), x = a * x0, c = x0 + b;
         return add("bq", "math", "equations", `x/${a} + ${b} = ${c} tenglamani yeching.`, `x = ${x}`, [`x = ${c - b}`, `x = ${(c + b) * a}`, `x = ${x + a}`],
                    `x/${a} = ${c} − ${b} = ${x0}. Ikkala tomonni ${a} ga ko'paytiramiz: x = ${x}.`); },
  () => { const a = ri(3, 9), c = ri(1, a - 1), x = ri(-6, 12), b = ri(1, 20), d = (a - c) * x + b;
         return add("bq", "math", "equations", `${a}x + ${b} = ${c}x + ${d} tenglamani yeching.`, `x = ${x}`, [`x = ${(d - b) / (a + c) % 1 ? x + 3 : (d - b) / (a + c)}`, `x = ${d - b}`, `x = ${x - 2}`],
                    `x li hadlarni chapga, sonlarni o'ngga yig'amiz: ${a}x − ${c}x = ${d} − ${b}, ya'ni ${a - c}x = ${d - b}. x = ${x}.`); },
  () => { const a = ri(2, 9), x = ri(2, 20), b = ri(1, 25), c = a * x + b;
         return add("bq", "math", "equations", `O'ylangan son ${a} ga ko'paytirilib, ${b} qo'shilsa ${c} hosil bo'ldi. O'ylangan sonni toping.`, x, [c - b, x + 1, Math.round(c / a)],
                    `Tenglama: ${a}x + ${b} = ${c}. ${a}x = ${c - b}, x = ${x}.`); },
  () => { const x = ri(3, 30), b = ri(2, 40), c = x + b;
         return add("bq", "math", "equations", `x + ${b} = ${c} bo'lsa, x nechaga teng?`, x, [c + b, x - 1, b], `x = ${c} − ${b} = ${x}.`); }
  ]);
fill("bp", "physics", "motion", 500, [
  () => { const v = ri(2, 30), t = ri(2, 20), s = v * t;
         return add("bp", "physics", "motion", `Jism ${s} m masofani ${t} s da bosib o'tdi. Uning tezligi qancha?`, `${v} m/s`, [`${s * t} m/s`, `${v + 2} m/s`, `${dec(t / s)} m/s`],
                    `Tezlik = masofa : vaqt. v = ${s} : ${t} = ${v} m/s.`, { [`${s * t} m/s`]: "Masofa vaqtga ko'paytirilmaydi, bo'linadi." }); },
  () => { const v = ri(3, 90), t = ri(2, 8);
         return add("bp", "physics", "motion", `Avtomobil ${v} km/soat tezlik bilan ${t} soat yurdi. U qancha masofani bosib o'tdi?`, `${v * t} km`, [`${v + t} km`, `${dec(v / t)} km`, `${v * t + 10} km`],
                    `Masofa = tezlik × vaqt: s = ${v} · ${t} = ${v * t} km.`); },
  () => { const v = ri(4, 25), t = ri(2, 12), s = v * t;
         return add("bp", "physics", "motion", `Velosipedchi ${v} km/soat tezlikda ${s} km yo'lni necha soatda bosib o'tadi?`, `${t} soat`, [`${s * v} soat`, `${t + 1} soat`, `${t * 2} soat`],
                    `Vaqt = masofa : tezlik. t = ${s} : ${v} = ${t} soat.`); },
  () => { const k = pick([18, 36, 54, 72, 90, 108, 126, 144]);
         return add("bp", "physics", "motion", `${k} km/soat necha m/s ga teng?`, `${k / 3.6} m/s`, [`${k * 3.6} m/s`, `${k / 3.6 + 5} m/s`, `${k / 2} m/s`],
                    `km/soatdan m/s ga o'tish uchun 3,6 ga bo'linadi: ${k} : 3,6 = ${k / 3.6} m/s.`, { [`${k * 3.6} m/s`]: "Bu yerda 3,6 ga ko'paytirilgan — aslida bo'linishi kerak." }); },
  () => { const m = pick([5, 10, 15, 20, 25, 30]);
         return add("bp", "physics", "motion", `${m} m/s necha km/soat ga teng?`, `${dec(m * 3.6)} km/soat`, [`${dec(m / 3.6)} km/soat`, `${m * 10} km/soat`, `${m + 36} km/soat`],
                    `m/s dan km/soat ga o'tish uchun 3,6 ga ko'paytiriladi: ${m} · 3,6 = ${dec(m * 3.6)} km/soat.`); },
  () => { const v1 = ri(20, 60), t1 = ri(1, 4), v2 = ri(20, 60), t2 = ri(1, 4), S = v1 * t1 + v2 * t2, T = t1 + t2; if (S % T) return false;
         return add("bp", "physics", "motion", `Avtobus ${t1} soat ${v1} km/soat, keyin ${t2} soat ${v2} km/soat tezlik bilan yurdi. O'rtacha tezligi qancha?`, `${S / T} km/soat`, [`${(v1 + v2) / 2} km/soat`, `${S} km/soat`, `${S / T + 5} km/soat`],
                    `O'rtacha tezlik = butun yo'l : butun vaqt = (${v1 * t1} + ${v2 * t2}) : ${T} = ${S / T} km/soat.`, { [`${(v1 + v2) / 2} km/soat`]: "Tezliklarning oddiy o'rtachasi faqat vaqtlar teng bo'lsa to'g'ri keladi." }); },
  () => { const v = ri(2, 15), t = ri(10, 60);
         return add("bp", "physics", "motion", `Piyoda ${v} m/s tezlik bilan ${t} s yurdi. Bosib o'tilgan yo'l qancha?`, `${v * t} m`, [`${v + t} m`, `${dec(t / v)} m`, `${v * t * 2} m`], `s = v · t = ${v} · ${t} = ${v * t} m.`); }
  ]);
const NEWTON = [
  ["Jism o'z tezligini saqlashga intilishi qanday ataladi?", "Inersiya", "Gravitatsiya", "Ishqalanish", "Deformatsiya", "Inersiya — jismning tinch holatini yoki to'g'ri chiziqli tekis harakatini saqlash xossasi."],
  ["Nyutonning birinchi qonuni yana qanday nomlanadi?", "Inersiya qonuni", "Butun olam tortishish qonuni", "Arximed qonuni", "Energiyaning saqlanish qonuni", "Birinchi qonun inersiya qonuni deb ham ataladi."],
  ["Kuchning SI tizimidagi birligi qaysi?", "Nyuton (N)", "Joul (J)", "Vatt (W)", "Paskal (Pa)", "Kuch nyutonlarda o'lchanadi: 1 N = 1 kg·m/s²."],
  ["Nyutonning ikkinchi qonuni formulasi qaysi?", "F = m · a", "F = m / a", "F = m + a", "F = a / m", "Kuch massa va tezlanish ko'paytmasiga teng."],
  ["Nyutonning uchinchi qonuniga ko'ra ta'sir va aks ta'sir kuchlari qanday bo'ladi?", "Teng va qarama-qarshi yo'nalgan", "Teng va bir tomonga yo'nalgan", "Ta'sir kuchi doim katta", "Aks ta'sir kuchi doim katta", "Ikki jism bir-biriga moduli teng, yo'nalishi qarama-qarshi kuchlar bilan ta'sir qiladi."],
  ["Avtobus keskin to'xtaganda yo'lovchilar oldinga qarab og'adi. Buning sababi nima?", "Inersiya", "Og'irlik kuchi", "Havo qarshiligi", "Magnit kuchi", "Yo'lovchilarning tanasi harakatni davom ettirishga intiladi — bu inersiya."],
  ["Massa o'zgarmasa, kuch 2 marta oshsa tezlanish qanday o'zgaradi?", "2 marta oshadi", "2 marta kamayadi", "O'zgarmaydi", "4 marta oshadi", "a = F/m, ya'ni tezlanish kuchga to'g'ri proporsional."],
  ["Kuch o'zgarmasa, massa 2 marta oshsa tezlanish qanday o'zgaradi?", "2 marta kamayadi", "2 marta oshadi", "O'zgarmaydi", "4 marta kamayadi", "a = F/m, ya'ni tezlanish massaga teskari proporsional."],
  ["Raketa qaysi qonun asosida uchadi?", "Nyutonning uchinchi qonuni", "Nyutonning birinchi qonuni", "Arximed qonuni", "Om qonuni", "Raketa gazni orqaga itaradi, gaz esa raketani oldinga itaradi."],
  ["Yer sirtida erkin tushish tezlanishi taxminan nechaga teng?", "9,8 m/s²", "98 m/s²", "0,98 m/s²", "1 m/s²", "Maktab masalalarida ko'pincha g ≈ 10 m/s² deb olinadi."],
  ["Jismga ta'sir etuvchi kuchlarning teng ta'sir etuvchisi nolga teng bo'lsa, jism qanday harakatlanadi?", "Tinch turadi yoki tekis to'g'ri chiziqli harakatlanadi", "Tezlanish bilan harakatlanadi", "Albatta to'xtaydi", "Aylana bo'ylab harakatlanadi", "Bu Nyutonning birinchi qonuni mazmuni."],
  ["Ishqalanish kuchi qanday yo'nalgan bo'ladi?", "Harakatga qarama-qarshi", "Harakat yo'nalishida", "Yuqoriga", "Doim pastga", "Ishqalanish harakatga qarshilik ko'rsatadi."],
  ["Og'irlik kuchi qaysi tomonga yo'nalgan?", "Yer markaziga (pastga)", "Yuqoriga", "Gorizontal", "Harakat yo'nalishiga", "Og'irlik kuchi Yer tortishishi tufayli pastga yo'nalgan."],
  ["Massa qanday birlikda o'lchanadi (SI)?", "Kilogramm", "Nyuton", "Metr", "Sekund", "Massaning SI birligi — kilogramm."],
  ["Qaysi kattalik jism inertligining o'lchovi hisoblanadi?", "Massa", "Tezlik", "Hajm", "Harorat", "Massa qancha katta bo'lsa, jism tezligini o'zgartirish shuncha qiyin."],
  ["Qayiqdan qirg'oqqa sakraganda qayiq orqaga suriladi. Bu qaysi qonunga misol?", "Nyutonning uchinchi qonuni", "Nyutonning birinchi qonuni", "Paskal qonuni", "Guk qonuni", "Odam qayiqni orqaga itaradi, qayiq odamni oldinga itaradi."],
  ["1 N kuch 1 kg massali jismga qanday tezlanish beradi?", "1 m/s²", "10 m/s²", "0,1 m/s²", "9,8 m/s²", "a = F/m = 1/1 = 1 m/s²."],
  ["Prujinaning cho'zilishiga qarshi kuch qanday ataladi?", "Elastiklik kuchi", "Ishqalanish kuchi", "Og'irlik kuchi", "Arximed kuchi", "Deformatsiyalangan jismda elastiklik kuchi paydo bo'ladi."],
  ["Muz ustida yurish qiyinligining asosiy sababi nima?", "Ishqalanish kuchi kichik", "Og'irlik kuchi katta", "Inersiya yo'q", "Havo bosimi past", "Ishqalanish kam bo'lgani uchun oyoq sirpanadi."],
  ["Butun olam tortishish qonunini kim kashf etgan?", "Isaak Nyuton", "Albert Eynshteyn", "Galileo Galiley", "Arximed", "Butun olam tortishish qonuni Isaak Nyuton nomi bilan bog'liq."]
  ];
NEWTON.forEach(([q, r, a, b, c, e]) => add("bn", "physics", "newton", q, r, [a, b, c], e));
fill("bn", "physics", "newton", 480, [
  () => { const m = ri(1, 50), a = ri(1, 12);
         return add("bn", "physics", "newton", `${m} kg massali jism ${a} m/s² tezlanish bilan harakatlanmoqda. Unga qancha kuch ta'sir qilmoqda?`, `${m * a} N`, [`${m + a} N`, `${dec(m / a)} N`, `${m * a * 10} N`],
                    `F = m · a = ${m} · ${a} = ${m * a} N.`); },
  () => { const m = ri(2, 40), a = ri(1, 10), F = m * a;
         return add("bn", "physics", "newton", `${m} kg massali jismga ${F} N kuch ta'sir qilmoqda. Jismning tezlanishi qancha?`, `${a} m/s²`, [`${F * m} m/s²`, `${a + 2} m/s²`, `${F - m} m/s²`],
                    `a = F / m = ${F} : ${m} = ${a} m/s².`); },
  () => { const m = ri(2, 60), a = ri(1, 10), F = m * a;
         return add("bn", "physics", "newton", `Jismga ${F} N kuch ${a} m/s² tezlanish berdi. Jismning massasi qancha?`, `${m} kg`, [`${F * a} kg`, `${m + a} kg`, `${m * 2} kg`],
                    `m = F / a = ${F} : ${a} = ${m} kg.`); },
  () => { const m = ri(1, 90);
         return add("bn", "physics", "newton", `Massasi ${m} kg bo'lgan jismning og'irligi qancha? (g = 10 m/s²)`, `${m * 10} N`, [`${m} N`, `${dec(m / 10)} N`, `${m + 10} N`],
                    `P = m · g = ${m} · 10 = ${m * 10} N.`, { [`${m} N`]: "Massa (kg) va og'irlik (N) — har xil kattaliklar." }); }
  ]);
const V3 = [["play", "plays"], ["go", "goes"], ["watch", "watches"], ["study", "studies"], ["have", "has"], ["do", "does"], ["wash", "washes"], ["read", "reads"], ["live", "lives"], ["work", "works"], ["drink", "drinks"], ["eat", "eats"], ["swim", "swims"], ["teach", "teaches"], ["fix", "fixes"], ["try", "tries"], ["write", "writes"], ["speak", "speaks"], ["like", "likes"], ["walk", "walks"], ["help", "helps"], ["cook", "cooks"], ["finish", "finishes"], ["catch", "catches"], ["buy", "buys"], ["carry", "carries"], ["visit", "visits"], ["clean", "cleans"], ["listen to", "listens to"], ["get up", "gets up"]];
const OBJ = { play: "football", go: "to school", watch: "TV", study: "English", have: "breakfast", do: "homework", wash: "the dishes", read: "books", live: "in Tashkent", work: "in a bank", drink: "tea", eat: "fruit", swim: "in the pool", teach: "children", fix: "cars", try: "new food", write: "letters", speak: "English", like: "music", walk: "in the park", help: "his friends", cook: "dinner", finish: "work at six", catch: "the bus", buy: "bread", carry: "a heavy bag", visit: "grandparents", clean: "the room", "listen to": "music", "get up": "early" };
const TIME = ["every day", "on Sundays", "every morning", "after school", "in the evening", "twice a week", "every weekend", "usually"];
const HE = ["He", "She", "My brother", "Tom", "My mother", "The teacher", "Ali", "My sister"], THEY = ["I", "You", "We", "They", "My parents", "The students", "My friends"];
const pt = v => { const m = { go: "went", have: "had", do: "did", eat: "ate", swim: "swam", teach: "taught", write: "wrote", speak: "spoke", buy: "bought", catch: "caught", read: "read", drink: "drank", "get up": "got up" }; if (m[v]) return m[v];
                 if (v === "listen to") return "listened to"; if (/[^aeiou]y$/.test(v)) return v.slice(0, -1) + "ied"; if (v.endsWith("e")) return v + "d"; return v + "ed"; };
fill("be", "english", "present", 500, [
  () => { const [v, v3] = pick(V3), s = pick(HE), tm = pick(TIME);
         return add("be", "english", "present", `${s} ___ ${OBJ[v]} ${tm}.`, v3, [v, v.split(" ")[0] + "ing" + (v.includes(" ") ? " " + v.split(" ")[1] : ""), pt(v)],
                    `${s} — uchinchi shaxs birlik. Present Simple'da fe'lga -s/-es qo'shiladi: ${v3}.`, { [v]: "He/She/It bilan fe'lga -s/-es qo'shilishi kerak.", [pt(v)]: "Bu Past Simple shakli, lekin gapda doimiy odat aytilmoqda." }); },
  () => { const [v, v3] = pick(V3), s = pick(THEY), tm = pick(TIME);
         return add("be", "english", "present", `${s} ___ ${OBJ[v]} ${tm}.`, v, [v3, "is " + v, pt(v)],
                    `${s} bilan Present Simple'da fe'l o'zgarmaydi: ${v}.`, { [v3]: "-s/-es faqat he, she, it (uchinchi shaxs birlik) bilan qo'shiladi." }); },
  () => { const [v] = pick(V3), s = pick(HE);
         return add("be", "english", "present", `${s} ___ ${v} ${OBJ[v]}.`, "doesn't", ["don't", "isn't", "didn't"],
                    `Uchinchi shaxs birlikda inkor: doesn't + fe'lning asosiy shakli.`, { "don't": "don't — I/you/we/they bilan ishlatiladi." }); },
  () => { const [v] = pick(V3), s = pick(THEY);
         return add("be", "english", "present", `${s} ___ ${v} ${OBJ[v]}.`, "don't", ["doesn't", "aren't", "didn't"],
                    `I/you/we/they bilan inkor: don't + fe'l.`, { "doesn't": "doesn't — faqat he/she/it bilan." }); },
  () => { const [v] = pick(V3), s = pick(HE.slice(0, 4).map(x => x.toLowerCase().replace("tom", "Tom")));
         return add("be", "english", "present", `___ ${s} ${v} ${OBJ[v]}?`, "Does", ["Do", "Is", "Did"],
                    `He/she/it bilan so'roq gap Does bilan boshlanadi.`); },
  () => { const [v] = pick(V3), s = pick(["you", "they", "we"]);
         return add("be", "english", "present", `___ ${s} ${v} ${OBJ[v]}?`, "Do", ["Does", "Are", "Did"], `I/you/we/they bilan so'roq gap Do bilan boshlanadi.`); },
  () => { const [v, v3] = pick(V3);
         return add("be", "english", "present", `"${v}" fe'lining he/she/it uchun Present Simple shakli qaysi?`, v3, [v, pt(v), v.split(" ")[0] + "s" === v3.split(" ")[0] ? v + "es" : v.split(" ")[0] + "s"],
                    `To'g'ri shakl: ${v3}.`); }
  ]);
const PV = [["go", "went"], ["see", "saw"], ["eat", "ate"], ["buy", "bought"], ["write", "wrote"], ["take", "took"], ["make", "made"], ["come", "came"], ["drink", "drank"], ["swim", "swam"], ["have", "had"], ["do", "did"], ["get", "got"], ["give", "gave"], ["find", "found"], ["think", "thought"], ["teach", "taught"], ["catch", "caught"], ["run", "ran"], ["sit", "sat"], ["speak", "spoke"], ["break", "broke"], ["begin", "began"], ["sing", "sang"], ["fly", "flew"], ["know", "knew"], ["leave", "left"], ["meet", "met"], ["bring", "brought"], ["sleep", "slept"], ["tell", "told"], ["play", "played"], ["study", "studied"], ["stop", "stopped"], ["visit", "visited"], ["watch", "watched"], ["cry", "cried"], ["plan", "planned"], ["live", "lived"], ["dance", "danced"], ["clean", "cleaned"], ["help", "helped"]];
const POBJ = { go: "to the park", see: "a film", eat: "pizza", buy: "a new book", write: "a letter", take: "a photo", make: "a cake", come: "home late", drink: "some juice", swim: "in the river", have: "lunch", do: "homework", get: "a present", give: "him a pen", find: "the keys", think: "about it", teach: "the class", catch: "a fish", run: "very fast", sit: "near the window", speak: "to the teacher", break: "the glass", begin: "the lesson", sing: "a song", fly: "to Samarkand", know: "the answer", leave: "the house at 8", meet: "an old friend", bring: "flowers", sleep: "well", tell: "a story", play: "chess", study: "maths", stop: "the car", visit: "the museum", watch: "a cartoon", cry: "a lot", plan: "a trip", live: "in Bukhara", dance: "at the party", clean: "the kitchen", help: "my mother" };
const PAST = ["yesterday", "last week", "last night", "two days ago", "last summer", "in 2020", "last Monday"];
const bad = (v, p) => (p.endsWith("ed") ? v + "s" : v.replace(/e?$/, "ed"));
fill("bt", "english", "past", 500, [
  () => { const [v, p] = pick(PV), s = pick([...HE, ...THEY]), tm = pick(PAST);
         return add("bt", "english", "past", `${s} ___ ${POBJ[v]} ${tm}.`, p, [v, bad(v, p), v + "ing"],
                    `"${tm}" o'tgan zamonni bildiradi, shuning uchun Past Simple: ${v} → ${p}.`, { [v]: "Bu hozirgi zamon shakli — o'tgan zamon kerak." }); },
  () => { const [v, p] = pick(PV), s = pick([...HE, ...THEY]), tm = pick(PAST);
         return add("bt", "english", "past", `${s} ___ ${v} ${POBJ[v]} ${tm}.`, "didn't", ["doesn't", "don't", "wasn't"],
                    `Past Simple inkori barcha shaxslar uchun: didn't + fe'lning asosiy shakli.`); },
  () => { const [v] = pick(PV), s = pick(["you", "they", "he", "she", "Ali"]), tm = pick(PAST);
         return add("bt", "english", "past", `___ ${s} ${v} ${POBJ[v]} ${tm}?`, "Did", ["Do", "Does", "Was"], `O'tgan zamondagi so'roq gap Did bilan boshlanadi, fe'l asosiy shaklda qoladi.`); },
  () => { const [v, p] = pick(PV);
         return add("bt", "english", "past", `"${v}" fe'lining Past Simple shakli qaysi?`, p, [v, bad(v, p), v + "s"], `${v} → ${p}.`); },
  () => { const [v, p] = pick(PV), tm = pick(PAST);
         return add("bt", "english", "past", `Qaysi gap to'g'ri?`, `She ${p} ${POBJ[v]} ${tm}.`, [`She ${v}s ${POBJ[v]} ${tm}.`, `She didn't ${p} ${POBJ[v]} ${tm}.`, `She ${bad(v, p)} ${POBJ[v]} ${tm}.`],
                    `"${tm}" — o'tgan zamon belgisi; tasdiq gapda ${p} ishlatiladi. Inkorda esa didn't + ${v} bo'ladi.`); }
  ]);
const CELL = [
  ["Hujayraning irsiy axborotini saqlovchi qism qaysi?", "Yadro", "Vakuola", "Ribosoma", "Hujayra qobig'i", "Yadroda DNK — irsiy axborot saqlanadi."],
  ["Hujayraning 'energiya stansiyasi' qaysi organoid?", "Mitoxondriya", "Ribosoma", "Golji apparati", "Lizosoma", "Mitoxondriyada energiya (ATF) hosil bo'ladi."],
  ["Fotosintez qaysi organoidda boradi?", "Xloroplast", "Mitoxondriya", "Yadro", "Ribosoma", "Xloroplastda xlorofill yorug'likni ushlaydi."],
  ["Oqsil sintezi qaysi organoidda amalga oshadi?", "Ribosoma", "Vakuola", "Xloroplast", "Lizosoma", "Ribosomalar oqsil yig'adi."],
  ["Hayvon hujayrasida qaysi tuzilma bo'lmaydi?", "Sellyulozali hujayra devori", "Hujayra membranasi", "Yadro", "Mitoxondriya", "Sellyulozali devor faqat o'simlik hujayrasiga xos."],
  ["Hujayra ichini to'ldiruvchi yarim suyuq modda nima?", "Sitoplazma", "Plazma", "Limfa", "Shira", "Organoidlar sitoplazmada joylashadi."],
  ["Hujayra nazariyasiga ko'ra barcha tirik organizmlar nimadan tuzilgan?", "Hujayralardan", "Atomlardan faqat", "To'qimalardan faqat", "Organlardan faqat", "Hujayra — tiriklikning eng kichik birligi."],
  ["Hujayrani mikroskopda birinchi bo'lib kim ko'rgan va nomlagan?", "Robert Guk", "Charlz Darvin", "Lui Paster", "Gregor Mendel", "R. Guk 1665-yilda po'kak kesmasida hujayralarni ko'rgan."],
  ["O'simlik hujayrasida hujayra shirasi to'plangan katta bo'shliq qanday ataladi?", "Vakuola", "Yadrocha", "Ribosoma", "Sentriola", "Vakuolada suv va eritilgan moddalar to'planadi."],
  ["Yadrosi shakllanmagan organizmlar qanday ataladi?", "Prokariotlar", "Eukariotlar", "Viruslar", "Zamburug'lar", "Bakteriyalar — prokariotlar, ularda haqiqiy yadro yo'q."],
  ["Bakteriyalar qaysi guruhga kiradi?", "Prokariotlar", "Eukariotlar", "Viruslar", "O'simliklar", "Bakteriyalarda shakllangan yadro bo'lmaydi."],
  ["Hujayra membranasining asosiy vazifasi nima?", "Moddalarning kirib-chiqishini boshqarish", "Oqsil sintez qilish", "Fotosintez qilish", "Irsiy axborotni saqlash", "Membrana tanlab o'tkazuvchan to'siq."],
  ["Hujayraning bo'linib ko'payishi qanday ataladi?", "Mitoz", "Fotosintez", "Nafas olish", "Diffuziya", "Mitozda bitta hujayradan ikkita bir xil hujayra hosil bo'ladi."],
  ["Xlorofill qanday rangdagi pigment?", "Yashil", "Qizil", "Sariq", "Ko'k", "Xlorofill o'simliklarga yashil rang beradi."],
  ["Lizosomaning vazifasi nima?", "Moddalarni parchalash (hazm qilish)", "Fotosintez", "Oqsil sintezi", "Energiya to'plash", "Lizosomada parchalovchi fermentlar bor."],
  ["Hujayra ichida moddalarni 'qadoqlab' tashuvchi organoid qaysi?", "Golji apparati", "Mitoxondriya", "Xloroplast", "Vakuola", "Golji apparati moddalarni yig'ib, tashib beradi."],
  ["Viruslar haqida qaysi fikr to'g'ri?", "Ular faqat tirik hujayra ichida ko'payadi", "Ular eng katta hujayralar", "Ular fotosintez qiladi", "Ularda mitoxondriya bor", "Viruslar hujayrasiz tuzilgan va o'zi ko'paya olmaydi."],
  ["DNK qaysi hujayra qismida asosan joylashadi?", "Yadroda", "Vakuolada", "Hujayra devorida", "Lizosomada", "Eukariot hujayra DNKsi asosan yadroda."],
  ["Bir xil tuzilishli va bir xil vazifa bajaruvchi hujayralar guruhi nima deyiladi?", "To'qima", "Organ", "Organizm", "Sistema", "To'qima — o'xshash hujayralar to'plami."],
  ["Odam tanasidagi eng uzun hujayralar qaysi?", "Nerv hujayralari", "Qizil qon tanachalari", "Teri hujayralari", "Yog' hujayralari", "Nerv hujayrasining o'simtalari juda uzun bo'lishi mumkin."],
  ["Qizil qon tanachalari (eritrotsitlar)ning vazifasi nima?", "Kislorod tashish", "Infeksiyaga qarshi kurashish", "Qon ivishi", "Gormon ishlab chiqarish", "Eritrotsitlardagi gemoglobin kislorodni bog'laydi."],
  ["Mikroskopda ob'ektni kattalashtiruvchi asosiy qism qaysi?", "Linzalar (okular va ob'ektiv)", "Shtativ", "Buyum stolchasi", "Oyna", "Kattalashtirish okular va ob'ektiv linzalari ko'paytmasiga teng."],
  ["Mikroskop okulari 10×, ob'ektivi 40× bo'lsa, umumiy kattalashtirish qancha?", "400×", "50×", "30×", "4000×", "10 · 40 = 400 marta."],
  ["Fotosintez natijasida qaysi gaz ajralib chiqadi?", "Kislorod", "Karbonat angidrid", "Azot", "Vodorod", "O'simliklar CO₂ yutib, kislorod chiqaradi."],
  ["Fotosintez uchun o'simlik qaysi gazni yutadi?", "Karbonat angidrid", "Kislorod", "Azot", "Geliy", "CO₂ va suvdan glyukoza hosil bo'ladi."]
  ];
const BODY = [
  ["Qonni butun tana bo'ylab haydovchi organ qaysi?", "Yurak", "O'pka", "Jigar", "Buyrak", "Yurak — qon aylanish tizimining nasosi."],
  ["Gaz almashinuvi (kislorod olish) qaysi organda sodir bo'ladi?", "O'pkada", "Oshqozonda", "Buyrakda", "Jigarda", "O'pka alveolalarida qon kislorod oladi."],
  ["Qonni tozalab, siydik hosil qiluvchi organ qaysi?", "Buyrak", "Yurak", "Taloq", "Oshqozon", "Buyraklar qondagi zararli moddalarni chiqaradi."],
  ["Odam tanasidagi eng katta ichki bez qaysi?", "Jigar", "Qalqonsimon bez", "Me'da osti bezi", "Buyrak usti bezi", "Jigar — eng katta bez, o't suyuqligi ishlab chiqaradi."],
  ["Katta odam skeletida nechta suyak bor?", "Taxminan 206 ta", "Taxminan 100 ta", "Taxminan 306 ta", "Taxminan 50 ta", "Kattalarda odatda 206 ta suyak bo'ladi."],
  ["Tananing barcha faoliyatini boshqaruvchi asosiy organ qaysi?", "Bosh miya", "Yurak", "Jigar", "Oshqozon", "Bosh miya nerv tizimining markazi."],
  ["Odam yuragi necha kameradan iborat?", "4 ta", "2 ta", "3 ta", "5 ta", "Ikkita bo'lmacha va ikkita qorincha."],
  ["Ovqat hazm qilish qaysi joydan boshlanadi?", "Og'iz bo'shlig'idan", "Oshqozondan", "Ingichka ichakdan", "Yo'g'on ichakdan", "Og'izda ovqat chaynaladi va so'lak bilan parchalana boshlaydi."],
  ["Oziq moddalar qonga asosan qayerda so'riladi?", "Ingichka ichakda", "Qizilo'ngachda", "Og'izda", "Oshqozonda", "Ingichka ichak devoridagi vorsinkalar moddalarni so'radi."],
  ["Qaysi vitamin quyosh nuri ta'sirida terida hosil bo'ladi?", "D vitamini", "C vitamini", "A vitamini", "B12 vitamini", "D vitamini suyaklar mustahkamligi uchun muhim."],
  ["Qon ivishida qaysi qon hujayralari qatnashadi?", "Trombotsitlar", "Eritrotsitlar", "Leykotsitlar", "Nerv hujayralari", "Trombotsitlar jarohatda qon to'xtashiga yordam beradi."],
  ["Organizmni mikroblardan himoya qiluvchi qon hujayralari qaysi?", "Leykotsitlar", "Eritrotsitlar", "Trombotsitlar", "Suyak hujayralari", "Leykotsitlar — oq qon tanachalari, immunitet asosi."],
  ["Odam tanasidagi eng katta organ qaysi?", "Teri", "Jigar", "O'pka", "Miya", "Teri tanani tashqi muhitdan himoya qiladi."],
  ["Yurakdan qonni olib ketuvchi tomirlar qanday ataladi?", "Arteriyalar", "Venalar", "Kapillyarlar", "Limfa tomirlari", "Arteriyalar qonni yurakdan organlarga olib boradi."],
  ["Qonni yurakka olib keluvchi tomirlar qanday ataladi?", "Venalar", "Arteriyalar", "Nervlar", "Paylar", "Venalar qonni organlardan yurakka qaytaradi."],
  ["Muskullar suyaklarga nima yordamida birikadi?", "Paylar (tendonlar)", "Nervlar", "Tomirlar", "Teri", "Paylar muskulni suyakka mahkamlaydi."],
  ["Ko'rish organi qaysi?", "Ko'z", "Quloq", "Burun", "Til", "Ko'z yorug'likni qabul qiladi."],
  ["Muvozanat saqlash organi qayerda joylashgan?", "Ichki quloqda", "Ko'zda", "Burunda", "Tilda", "Ichki quloqdagi vestibulyar apparat muvozanatni boshqaradi."],
  ["Oshqozonda ovqatni parchalashda qaysi kislota qatnashadi?", "Xlorid kislota", "Sulfat kislota", "Limon kislota", "Sirka kislota", "Me'da shirasida xlorid kislota bor."],
  ["Qondagi qand miqdorini boshqaruvchi gormon qaysi?", "Insulin", "Adrenalin", "Tiroksin", "Melatonin", "Insulin me'da osti bezida ishlab chiqariladi."],
  ["Nafas olganda havo qaysi yo'l orqali o'pkaga boradi?", "Burun → hiqildoq → kekirdak → bronxlar", "Og'iz → qizilo'ngach → oshqozon", "Burun → quloq → o'pka", "Kekirdak → oshqozon → o'pka", "Havo nafas yo'llari orqali bronxlarga boradi."],
  ["Bosh suyagi qaysi organni himoya qiladi?", "Bosh miyani", "Yurakni", "O'pkani", "Jigarni", "Kalla suyagi miyani himoya qiladi."],
  ["Qovurg'alar qaysi organlarni himoya qiladi?", "Yurak va o'pkani", "Bosh miyani", "Buyraklarni", "Oshqozonni faqat", "Ko'krak qafasi yurak va o'pkani o'rab turadi."],
  ["Tishlarni yemiruvchi kasallik qanday ataladi?", "Karies", "Gripp", "Angina", "Bronxit", "Karies — tish emalining yemirilishi."],
  ["Sog'lom katta odamning normal tana harorati qancha?", "Taxminan 36,6 °C", "Taxminan 40 °C", "Taxminan 33 °C", "Taxminan 38,5 °C", "Normal harorat odatda 36,6 °C atrofida bo'ladi."]
  ];
CELL.forEach(([q, r, a, b, c, e]) => add("bc", "biology", "cell", q, r, [a, b, c], e));
BODY.forEach(([q, r, a, b, c, e]) => add("bb", "biology", "body", q, r, [a, b, c], e));
makeBio(add, pick);
makeMore(add, fill, pick, ri, dec, gcd);
makeNature(add, pick);
makeBio2(add, pick);
makeChem(add, fill, pick, ri, dec, gcd);
for (let i = out.length - 1; i >= 0; i--) { const q = out[i], fx = x => x.replace(/(\d)\.(\d)/g, "$1,$2"); q.o = q.o.map(fx); q.e = fx(q.e); q.q = fx(q.q); if (new Set(q.o).size < 4) out.splice(i, 1); }
const by = {}; out.forEach(q => { by[q.s + ":" + q.t] = (by[q.s + ":" + q.t] || 0) + 1; });
writeFileSync(new URL("../public/bank.js", import.meta.url),
              "// Avtomatik yasalgan — scripts/make-bank.mjs\nwindow.EXTRA_BANK=" + JSON.stringify(out) + ";\n");
console.log("Jami savollar:", out.length, by);
