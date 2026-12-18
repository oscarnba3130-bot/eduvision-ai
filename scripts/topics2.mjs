export function makeMore(add, fill, pick, ri, dec, gcd) {
  const N = 200;
  const pct = [5, 10, 15, 20, 25, 30, 40, 50, 60, 75, 80];
  fill("mp", "math", "percent", N, [
    () => { const p = pick(pct), k = ri(1, 30), n = k * 20; if ((n * p) % 100) return false; const r = n * p / 100;
           return add("mp", "math", "percent", `${n} ning ${p}% i nechaga teng?`, r, [r * 10, n - r, r + 5], `${n} · ${p} : 100 = ${r}.`, { [n - r]: "Bu qolgan qism — so'ralgani esa foiz qismining o'zi." }); },
    () => { const p = pick([10, 15, 20, 25, 30, 40, 50]), x = ri(2, 40) * 1000, r = x * (100 - p) / 100;
           return add("mp", "math", "percent", `Kitob ${x} so'm turadi. Unga ${p}% chegirma berildi. Yangi narxi qancha?`, `${r} so'm`, [`${x * p / 100} so'm`, `${x - p} so'm`, `${x + x * p / 100} so'm`],
                      `Chegirma: ${x} · ${p}% = ${x * p / 100} so'm. Yangi narx: ${x} − ${x * p / 100} = ${r} so'm.`, { [`${x * p / 100} so'm`]: "Bu chegirma miqdori, yangi narx emas." }); },
    () => { const b = pick([20, 25, 40, 50, 80, 200, 400, 500]), p = pick(pct), a = b * p / 100; if (a % 1) return false;
           return add("mp", "math", "percent", `${a} soni ${b} ning necha foizini tashkil qiladi?`, `${p}%`, [`${Math.round(b / a)}%`, `${p + 10}%`, `${p / 2}%`], `${a} : ${b} · 100% = ${p}%.`); },
    () => { const p = pick([10, 20, 25, 40, 50]), n = ri(2, 30) * 10, a = n * p / 100; if (a % 1) return false;
           return add("mp", "math", "percent", `Qaysi sonning ${p}% i ${a} ga teng?`, n, [a * p, n / 2, n + p], `Son = ${a} : ${p} · 100 = ${n}.`); },
    () => { const p = ri(1, 99);
           return add("mp", "math", "percent", `${dec(p / 100)} o'nli kasr necha foizga teng?`, `${p}%`, [`${dec(p / 10)}%`, `${p * 10}%`, `${dec(p / 1000)}%`], `O'nli kasrni 100 ga ko'paytiramiz: ${dec(p / 100)} · 100 = ${p}%.`); },
    () => { const p = pick([10, 20, 25, 50]), x = ri(2, 20) * 100, r = x + x * p / 100;
           return add("mp", "math", "percent", `Maosh ${x} ming so'm edi va ${p}% ga oshdi. Yangi maosh qancha?`, `${r} ming so'm`, [`${x + p} ming so'm`, `${x * p / 100} ming so'm`, `${r + 100} ming so'm`], `Oshgan qism: ${x * p / 100}. Yangi maosh: ${x} + ${x * p / 100} = ${r} ming so'm.`); }
    ]);
  fill("mr", "math", "ratio", N, [
    () => { const a = ri(1, 9), b = ri(1, 9), k = ri(2, 9); if (a === b || gcd(a, b) !== 1) return false;
           return add("mr", "math", "ratio", `${a * k} : ${b * k} nisbatni soddalashtiring.`, `${a} : ${b}`, [`${b} : ${a}`, `${a * k} : ${b}`, `${a + 1} : ${b + 1}`], `Ikkala sonni ${k} ga bo'lamiz: ${a * k}:${k} = ${a}, ${b * k}:${k} = ${b}.`); },
    () => { const a = ri(2, 9), b = ri(2, 12), k = ri(2, 8), c = a * k, x = b * k;
           return add("mr", "math", "ratio", `Proporsiyadan x ni toping: ${a} : ${b} = ${c} : x`, `x = ${x}`, [`x = ${c + b - a}`, `x = ${b * a}`, `x = ${x + k}`], `Proporsiyaning asosiy xossasi: ${a} · x = ${b} · ${c}, x = ${b * c} : ${a} = ${x}.`); },
    () => { const a = ri(1, 7), b = ri(1, 7), k = ri(2, 15), n = (a + b) * k; if (a === b) return false; const big = Math.max(a, b) * k;
           return add("mr", "math", "ratio", `${n} ni ${a} : ${b} nisbatda bo'ling. Katta qism nechaga teng?`, big, [Math.min(a, b) * k, n / 2, big + k], `Jami qismlar: ${a} + ${b} = ${a + b}. Bir qism: ${n} : ${a + b} = ${k}. Katta qism: ${Math.max(a, b)} · ${k} = ${big}.`); },
    () => { const n1 = ri(2, 6), p = ri(2, 9) * 500, n2 = ri(3, 12); if (n1 === n2) return false;
           return add("mr", "math", "ratio", `${n1} ta daftar ${n1 * p} so'm turadi. ${n2} ta shunday daftar necha so'm turadi?`, `${n2 * p} so'm`, [`${n2 * p + p} so'm`, `${n1 * p * n2} so'm`, `${(n2 - n1) * p} so'm`], `1 ta daftar: ${n1 * p} : ${n1} = ${p} so'm. ${n2} ta: ${n2} · ${p} = ${n2 * p} so'm.`); },
    () => { const w = ri(2, 8), d = ri(2, 6) * w, w2 = ri(2, 12); if (w === w2 || (d * w) % w2) return false; const d2 = d * w / w2;
           return add("mr", "math", "ratio", `${w} ishchi ishni ${d} kunda tugatadi. ${w2} ishchi shu ishni necha kunda tugatadi?`, `${d2} kunda`, [`${d * w2 / w} kunda`, `${d2 + 1} kunda`, `${d + w2 - w} kunda`], `Bu teskari proporsionallik: ${w} · ${d} = ${w * d} kishi-kun. ${w * d} : ${w2} = ${d2} kun.`, { [`${d * w2 / w} kunda`]: "Ishchi ko'paysa, kun kamayadi — bu teskari proporsionallik." }); },
    () => { const m = pick([100, 200, 500, 1000]), k = ri(2, 9), real = k * m / 100;
           return add("mr", "math", "ratio", `Xarita masshtabi 1 : ${m * 100}. Xaritada ${k} sm bo'lgan masofa haqiqatda necha metr?`, `${k * m} m`, [`${k * m * 100} m`, `${real} m`, `${k + m} m`], `1 sm xaritada ${m * 100} sm = ${m} m ga teng. ${k} · ${m} = ${k * m} m.`); }
    ]);
  fill("mw", "math", "powers", N, [
    () => { const a = ri(2, 15), n = a > 10 ? 2 : ri(2, 3), r = a ** n;
           return add("mw", "math", "powers", `${a}${n === 2 ? "²" : "³"} nechaga teng?`, r, [a * n, r + a, a ** (n - 1)], `${a}${n === 2 ? "²" : "³"} = ${Array(n).fill(a).join(" · ")} = ${r}.`, { [a * n]: `Daraja ko'paytirish emas: ${a}${n === 2 ? "²" : "³"} — ${a} ni o'ziga ${n} marta ko'paytirish.` }); },
    () => { const a = ri(2, 20), r = a * a;
           return add("mw", "math", "powers", `√${r} nechaga teng?`, a, [r / 2, a + 1, a * 2], `${a} · ${a} = ${r}, demak √${r} = ${a}.`); },
    () => { const n = ri(1, 10);
           return add("mw", "math", "powers", `2 ning ${n}-darajasi (2^${n}) nechaga teng?`, 2 ** n, [2 * n, 2 ** n + 2, n * n], `2 ni ${n} marta ko'paytiramiz: 2^${n} = ${2 ** n}.`); },
    () => { const m = ri(2, 9), n = ri(2, 9), b = pick(["a", "x", "b", "y"]);
           return add("mw", "math", "powers", `${b}^${m} · ${b}^${n} ifodani soddalashtiring.`, `${b}^${m + n}`, [`${b}^${m * n}`, `${2}${b}^${m + n}`, `${b}^${Math.abs(m - n) || m + n + 1}`], `Asoslari bir xil darajalar ko'paytirilganda ko'rsatkichlar qo'shiladi: ${m} + ${n} = ${m + n}.`); },
    () => { const m = ri(2, 6), n = ri(2, 6), b = pick(["a", "x", "c"]);
           return add("mw", "math", "powers", `(${b}^${m})^${n} ifodani soddalashtiring.`, `${b}^${m * n}`, [`${b}^${m + n}`, `${b}^${m * n + 1}`, `${m * n}${b}`], `Darajani darajaga ko'tarishda ko'rsatkichlar ko'paytiriladi: ${m} · ${n} = ${m * n}.`); },
    () => { const n = ri(2, 9);
           return add("mw", "math", "powers", `10^${n} sonida nechta nol bor?`, n, [n + 1, n - 1, 10 * n], `10^${n} = 1 va undan keyin ${n} ta nol.`); },
    () => { const m = ri(5, 12), n = ri(2, m - 1), b = pick(["a", "x", "y"]);
           return add("mw", "math", "powers", `${b}^${m} : ${b}^${n} ifodani soddalashtiring.`, `${b}^${m - n}`, [`${b}^${m + n}`, `${b}^${m / n % 1 ? m - n + 1 : m / n}`, `${b}^${m * n}`], `Asoslari bir xil darajalar bo'linganda ko'rsatkichlar ayiriladi: ${m} − ${n} = ${m - n}.`); }
    ]);
fill("mg", "math", "geometry", N, [
() => { const a = ri(2, 30), b = ri(2, 30); if (a === b) return false;
return add("mg", "math", "geometry", `To'g'ri to'rtburchakning bo'yi ${a} sm, eni ${b} sm. Uning perimetri qancha?`, `${2 * (a + b)} sm`, [`${a * b} sm`, `${a + b} sm`, `${2 * a + b} sm`], `P = 2 · (a + b) = 2 · (${a} + ${b}) = ${2 * (a + b)} sm.`, { [`${a * b} sm`]: "Bu yuza (a · b). Perimetr — barcha tomonlar yig'indisi." }); },
() => { const a = ri(2, 30), b = ri(2, 30); if (a === b) return false;
return add("mg", "math", "geometry", `To'g'ri to'rtburchakning tomonlari ${a} m va ${b} m. Uning yuzi qancha?`, `${a * b} m²`, [`${2 * (a + b)} m²`, `${a + b} m²`, `${a * b + a} m²`], `S = a · b = ${a} · ${b} = ${a * b} m².`); },
() => { const a = ri(2, 25);
return add("mg", "math", "geometry", `Kvadratning tomoni ${a} sm. Uning yuzi va perimetri qancha?`, `S = ${a * a} sm², P = ${4 * a} sm`, [`S = ${4 * a} sm², P = ${a * a} sm`, `S = ${2 * a} sm², P = ${4 * a} sm`, `S = ${a * a} sm², P = ${2 * a} sm`], `S = a² = ${a * a} sm², P = 4a = ${4 * a} sm.`); },
() => { const a = ri(2, 20) * 2, h = ri(2, 20);
return add("mg", "math", "geometry", `Uchburchakning asosi ${a} sm, balandligi ${h} sm. Uning yuzi qancha?`, `${a * h / 2} sm²`, [`${a * h} sm²`, `${a + h} sm²`, `${a * h / 2 + h} sm²`], `S = a · h : 2 = ${a} · ${h} : 2 = ${a * h / 2} sm².`, { [`${a * h} sm²`]: "Uchburchak yuzida ko'paytma 2 ga bo'linadi." }); },
() => { const x = ri(20, 100), y = ri(20, 150 - x), z = 180 - x - y; if (z <= 0) return false;
return add("mg", "math", "geometry", `Uchburchakning ikki burchagi ${x}° va ${y}°. Uchinchi burchagi necha gradus?`, `${z}°`, [`${360 - x - y}°`, `${z + 10}°`, `${x + y}°`], `Uchburchak burchaklari yig'indisi 180°: 180 − ${x} − ${y} = ${z}°.`); },
() => { const a = ri(2, 12);
return add("mg", "math", "geometry", `Kubning qirrasi ${a} sm. Uning hajmi qancha?`, `${a ** 3} sm³`, [`${a * a} sm³`, `${6 * a * a} sm³`, `${3 * a} sm³`], `V = a³ = ${a}³ = ${a ** 3} sm³.`); },
() => { const a = ri(2, 10), b = ri(2, 10), c = ri(2, 10);
return add("mg", "math", "geometry", `To'g'ri burchakli parallelepipedning o'lchamlari ${a}, ${b} va ${c} sm. Hajmi qancha?`, `${a * b * c} sm³`, [`${a + b + c} sm³`, `${a * b + c} sm³`, `${2 * (a * b + b * c + a * c)} sm³`], `V = a · b · c = ${a} · ${b} · ${c} = ${a * b * c} sm³.`); },
() => { const r = ri(1, 20);
return add("mg", "math", "geometry", `Aylananing radiusi ${r} sm. Uning uzunligi qancha? (π ≈ 3,14)`, `${dec(2 * 3.14 * r)} sm`, [`${dec(3.14 * r)} sm`, `${dec(3.14 * r * r)} sm`, `${dec(2 * 3.14 * r + 1)} sm`], `C = 2πr = 2 · 3,14 · ${r} = ${dec(2 * 3.14 * r)} sm.`); }
]);
const SUB = [["Suv", 1000], ["Temir", 7800], ["Alyuminiy", 2700], ["Muz", 900], ["Oltin", 19300], ["Qarag'ay yog'ochi", 500], ["Simob", 13600], ["Mis", 8900], ["Kerosin", 800], ["Shisha", 2500]];
fill("pd", "physics", "density", N, [
() => { const r = pick([500, 800, 900, 1000, 2500, 2700, 7800]), v = ri(1, 20) / 10 * (r > 2000 ? 1 : 2), m = Math.round(r * v * 100) / 100;
return add("pd", "physics", "density", `Hajmi ${dec(v)} m³, massasi ${dec(m)} kg bo'lgan jismning zichligi qancha?`, `${r} kg/m³`, [`${dec(m * v)} kg/m³`, `${r * 10} kg/m³`, `${r / 2} kg/m³`], `ρ = m / V = ${dec(m)} : ${dec(v)} = ${r} kg/m³.`); },
() => { const [n, r] = pick(SUB), v = ri(1, 9);
return add("pd", "physics", "density", `${n}ning zichligi ${r} kg/m³. ${v} m³ ${n.toLowerCase()}ning massasi qancha?`, `${r * v} kg`, [`${r / v} kg`, `${r + v} kg`, `${r * v * 10} kg`], `m = ρ · V = ${r} · ${v} = ${r * v} kg.`); },
() => { const [n, r] = pick(SUB), v = ri(2, 9), m = r * v;
return add("pd", "physics", "density", `Massasi ${m} kg bo'lgan ${n.toLowerCase()}ning hajmi qancha? (ρ = ${r} kg/m³)`, `${v} m³`, [`${m * r} m³`, `${v * 10} m³`, `${v + 1} m³`], `V = m / ρ = ${m} : ${r} = ${v} m³.`); },
() => { const [n, r] = pick(SUB.filter(x => x[0] !== "Suv"));
return add("pd", "physics", "density", `${n} (ρ = ${r} kg/m³) suvga tashlansa nima bo'ladi?`, r > 1000 ? "Cho'kadi" : "Suzib yuradi", [r > 1000 ? "Suzib yuradi" : "Cho'kadi", "Eriydi", "Bug'lanadi"], `Suvning zichligi 1000 kg/m³. Zichligi ${r > 1000 ? "katta" : "kichik"} jism ${r > 1000 ? "cho'kadi" : "suzadi"}.`); },
() => { const g = pick([1, 2, 7.8, 8.9, 13.6, 0.8, 0.9, 2.7, 19.3]);
return add("pd", "physics", "density", `${dec(g)} g/sm³ necha kg/m³ ga teng?`, `${Math.round(g * 1000)} kg/m³`, [`${dec(g * 100)} kg/m³`, `${dec(g / 1000)} kg/m³`, `${Math.round(g * 10)} kg/m³`], `1 g/sm³ = 1000 kg/m³, shuning uchun ${dec(g)} · 1000 = ${Math.round(g * 1000)} kg/m³.`); },
() => { const a = pick(SUB), b = pick(SUB); if (a[1] === b[1]) return false; const hi = a[1] > b[1] ? a[0] : b[0];
return add("pd", "physics", "density", `Qaysi biri zichroq: ${a[0].toLowerCase()} yoki ${b[0].toLowerCase()}?`, hi, [hi === a[0] ? b[0] : a[0], "Ularning zichligi teng", "Taqqoslab bo'lmaydi"], `${a[0]}: ${a[1]} kg/m³, ${b[0].toLowerCase()}: ${b[1]} kg/m³. Demak, ${hi.toLowerCase()} zichroq.`); }
]);
fill("pb", "physics", "pressure", N, [
() => { const s = pick([0.1, 0.2, 0.5, 1, 2, 4]), p = ri(1, 40) * 100, f = Math.round(p * s);
return add("pb", "physics", "pressure", `${f} N kuch ${dec(s)} m² yuzaga tik ta'sir qilmoqda. Bosim qancha?`, `${p} Pa`, [`${dec(f * s)} Pa`, `${f + 100} Pa`, `${p * 10} Pa`], `p = F / S = ${f} : ${dec(s)} = ${p} Pa.`, { [`${dec(f * s)} Pa`]: "Kuch yuzaga bo'linadi, ko'paytirilmaydi." }); },
() => { const p = ri(1, 50) * 1000, s = pick([0.01, 0.02, 0.05, 0.1, 0.5]), f = Math.round(p * s);
return add("pb", "physics", "pressure", `Bosim ${p} Pa, yuza ${dec(s)} m². Bosim kuchi qancha?`, `${f} N`, [`${dec(p / s)} N`, `${p} N`, `${f * 10} N`], `F = p · S = ${p} · ${dec(s)} = ${f} N.`); },
() => { const h = ri(1, 20), r = pick([1000, 800, 13600]), name = { 1000: "suv", 800: "kerosin", 13600: "simob" }[r], p = r * 10 * h;
return add("pb", "physics", "pressure", `${h} m chuqurlikda ${name}ning bosimi qancha? (ρ = ${r} kg/m³, g = 10 N/kg)`, `${p} Pa`, [`${r * h} Pa`, `${p / 10} Pa`, `${p * 2} Pa`], `p = ρ · g · h = ${r} · 10 · ${h} = ${p} Pa.`); },
() => { const k = ri(1, 300);
return add("pb", "physics", "pressure", `${k} kPa necha paskalga teng?`, `${k * 1000} Pa`, [`${k * 100} Pa`, `${k / 10} Pa`, `${k * 10} Pa`], `1 kPa = 1000 Pa, demak ${k} kPa = ${k * 1000} Pa.`); },
() => { const m = ri(30, 90), s = pick([0.02, 0.04, 0.05]), p = Math.round(m * 10 / s);
return add("pb", "physics", "pressure", `Massasi ${m} kg odam ikki oyog'i bilan polga ${dec(s)} m² yuza orqali turibdi. Polga bosimi qancha? (g = 10 N/kg)`, `${p} Pa`, [`${dec(m / s)} Pa`, `${m * 10} Pa`, `${p * 2} Pa`], `F = m · g = ${m * 10} N. p = F / S = ${m * 10} : ${dec(s)} = ${p} Pa.`); }
]);
const PQ = [["Bosimning SI birligi qaysi?", "Paskal (Pa)", "Nyuton (N)", "Joul (J)", "Vatt (W)", "1 Pa = 1 N/m²."], ["Pichoqni charxlash bosimni qanday o'zgartiradi?", "Oshiradi, chunki tig' yuzasi kichrayadi", "Kamaytiradi", "O'zgartirmaydi", "Faqat kuchni oshiradi", "p = F/S: yuza kichraysa bosim oshadi."], ["Chang'ichi qorga botmasligining sababi nima?", "Chang'i katta yuza hosil qilib, bosimni kamaytiradi", "Chang'i yengil bo'ladi", "Qor juda qattiq", "Og'irlik kuchi yo'qoladi", "Yuza katta bo'lsa, bosim kichik bo'ladi."], ["Suyuqlik ichida chuqurlashgan sari bosim qanday o'zgaradi?", "Oshadi", "Kamayadi", "O'zgarmaydi", "Nolga teng bo'ladi", "p = ρgh: chuqurlik oshsa bosim oshadi."], ["Atmosfera bosimini o'lchaydigan asbob qaysi?", "Barometr", "Termometr", "Dinamometr", "Ampermetr", "Barometr havo bosimini o'lchaydi."], ["Normal atmosfera bosimi taxminan nechaga teng?", "760 mm simob ustuniga", "100 mm simob ustuniga", "1000 mm simob ustuniga", "76 mm simob ustuniga", "Normal atmosfera bosimi ≈ 760 mm sim. ust. ≈ 101 325 Pa."], ["Tog'ga ko'tarilgan sari atmosfera bosimi qanday o'zgaradi?", "Kamayadi", "Oshadi", "O'zgarmaydi", "Avval oshib, keyin kamayadi", "Balandlikda havo siyraklashadi, bosim kamayadi."], ["Suyuqlik yoki gaz bosimni har tomonga bir xil uzatishi qaysi qonun?", "Paskal qonuni", "Arximed qonuni", "Om qonuni", "Nyuton qonuni", "Paskal qonuni gidravlik press asosida yotadi."]];
PQ.forEach(([q, r, a, b, c, e]) => add("pb", "physics", "pressure", q, r, [a, b, c], e));
fill("pw", "physics", "work", N, [
() => { const f = ri(2, 50) * 10, s = ri(2, 30);
return add("pw", "physics", "work", `Jismni ${f} N kuch bilan ${s} m masofaga surishdi. Bajarilgan ish qancha?`, `${f * s} J`, [`${dec(f / s)} J`, `${f + s} J`, `${f * s * 10} J`], `A = F · s = ${f} · ${s} = ${f * s} J.`); },
() => { const t = ri(2, 20), n = ri(2, 50) * 10, a = n * t;
return add("pw", "physics", "work", `Dvigatel ${t} s da ${a} J ish bajardi. Uning quvvati qancha?`, `${n} W`, [`${a * t} W`, `${a + t} W`, `${n * 10} W`], `N = A / t = ${a} : ${t} = ${n} W.`); },
() => { const m = ri(1, 20), v = ri(1, 10) * 2, e = m * v * v / 2;
return add("pw", "physics", "work", `Massasi ${m} kg jism ${v} m/s tezlik bilan harakatlanmoqda. Kinetik energiyasi qancha?`, `${e} J`, [`${m * v} J`, `${m * v * v} J`, `${e / 2} J`], `Ek = m · v² / 2 = ${m} · ${v * v} / 2 = ${e} J.`, { [`${m * v * v} J`]: "Formulada 2 ga bo'lish esdan chiqqan." }); },
() => { const m = ri(1, 50), h = ri(1, 30), e = m * 10 * h;
return add("pw", "physics", "work", `${m} kg yuk ${h} m balandlikka ko'tarildi. Uning potensial energiyasi qancha? (g = 10 N/kg)`, `${e} J`, [`${m * h} J`, `${e * 10} J`, `${m + h} J`], `Ep = m · g · h = ${m} · 10 · ${h} = ${e} J.`); },
() => { const k = ri(1, 50);
return add("pw", "physics", "work", `${k} kW necha vattga teng?`, `${k * 1000} W`, [`${k * 100} W`, `${k * 10} W`, `${k / 1000} W`], `1 kW = 1000 W, demak ${k} kW = ${k * 1000} W.`); },
() => { const n = ri(1, 20) * 100, t = ri(2, 60);
return add("pw", "physics", "work", `Quvvati ${n} W bo'lgan asbob ${t} s ishladi. U qancha ish bajardi?`, `${n * t} J`, [`${dec(n / t)} J`, `${n + t} J`, `${n * t * 60} J`], `A = N · t = ${n} · ${t} = ${n * t} J.`); }
]);
fill("pe", "physics", "electricity", N, [
() => { const r = ri(2, 50), i = ri(1, 10), u = r * i;
return add("pe", "physics", "electricity", `Qarshiligi ${r} Ω bo'lgan o'tkazgichga ${u} V kuchlanish berildi. Tok kuchi qancha?`, `${i} A`, [`${u * r} A`, `${u + r} A`, `${i + 2} A`], `Om qonuni: I = U / R = ${u} : ${r} = ${i} A.`); },
() => { const r = ri(2, 60), i = ri(1, 8);
return add("pe", "physics", "electricity", `Qarshiligi ${r} Ω o'tkazgichdan ${i} A tok o'tmoqda. Uchlaridagi kuchlanish qancha?`, `${r * i} V`, [`${dec(r / i)} V`, `${r + i} V`, `${r * i * 2} V`], `U = I · R = ${i} · ${r} = ${r * i} V.`); },
() => { const r = ri(2, 50), i = ri(1, 10), u = r * i;
return add("pe", "physics", "electricity", `Kuchlanish ${u} V, tok kuchi ${i} A. O'tkazgich qarshiligi qancha?`, `${r} Ω`, [`${u * i} Ω`, `${u + i} Ω`, `${r + 5} Ω`], `R = U / I = ${u} : ${i} = ${r} Ω.`); },
() => { const u = pick([12, 24, 110, 220]), i = ri(1, 10);
return add("pe", "physics", "electricity", `${u} V kuchlanishda ${i} A tok iste'mol qiladigan asbobning quvvati qancha?`, `${u * i} W`, [`${dec(u / i)} W`, `${u + i} W`, `${u * i * 10} W`], `P = U · I = ${u} · ${i} = ${u * i} W.`); },
() => { const a = ri(1, 30), b = ri(1, 30);
return add("pe", "physics", "electricity", `${a} Ω va ${b} Ω rezistorlar ketma-ket ulangan. Umumiy qarshilik qancha?`, `${a + b} Ω`, [`${a * b} Ω`, `${dec(a * b / (a + b))} Ω`, `${Math.abs(a - b)} Ω`], `Ketma-ket ulanganda qarshiliklar qo'shiladi: ${a} + ${b} = ${a + b} Ω.`); },
() => { const a = pick([2, 3, 4, 6, 10, 12, 20]), b = pick([2, 3, 4, 6, 10, 12, 20, 30]); const r = a * b / (a + b); if (r % 1) return false;
return add("pe", "physics", "electricity", `${a} Ω va ${b} Ω rezistorlar parallel ulangan. Umumiy qarshilik qancha?`, `${r} Ω`, [`${a + b} Ω`, `${a * b} Ω`, `${r + 1} Ω`], `Parallel ulanishda: R = R₁·R₂ / (R₁ + R₂) = ${a * b} : ${a + b} = ${r} Ω.`); }
]);
const EQ = [["Tok kuchi qaysi asbob bilan o'lchanadi?", "Ampermetr", "Voltmetr", "Barometr", "Dinamometr", "Ampermetr zanjirga ketma-ket ulanadi."], ["Kuchlanish qaysi asbob bilan o'lchanadi?", "Voltmetr", "Ampermetr", "Termometr", "Spidometr", "Voltmetr iste'molchiga parallel ulanadi."], ["Qarshilikning SI birligi qaysi?", "Om (Ω)", "Volt (V)", "Amper (A)", "Vatt (W)", "Qarshilik omlarda o'lchanadi."], ["Qaysi modda elektr tokini yaxshi o'tkazadi?", "Mis", "Rezina", "Shisha", "Quruq yog'och", "Metallar yaxshi o'tkazgich, rezina va shisha — izolyator."], ["Elektr tokini o'tkazmaydigan moddalar qanday ataladi?", "Izolyatorlar (dielektriklar)", "O'tkazgichlar", "Yarimo'tkazgichlar", "Magnitlar", "Rezina, plastmassa, shisha — izolyatorlar."], ["Uydagi lampalar va rozetkalar qanday ulangan?", "Parallel", "Ketma-ket", "Aralash emas, faqat bittasi", "Hech qanday", "Parallel ulanishda har bir asbob alohida ishlaydi."]];
EQ.forEach(([q, r, a, b, c, e]) => add("pe", "physics", "electricity", q, r, [a, b, c], e));
const ING = [["read", "reading", "reads"], ["play", "playing", "plays"], ["write", "writing", "writes"], ["swim", "swimming", "swims"], ["run", "running", "runs"], ["watch", "watching", "watches"], ["cook", "cooking", "cooks"], ["dance", "dancing", "dances"], ["sit", "sitting", "sits"], ["study", "studying", "studies"], ["make", "making", "makes"], ["sleep", "sleeping", "sleeps"], ["drink", "drinking", "drinks"], ["eat", "eating", "eats"], ["listen to", "listening to", "listens to"], ["draw", "drawing", "draws"], ["ride", "riding", "rides"], ["wash", "washing", "washes"], ["fly", "flying", "flies"], ["cut", "cutting", "cuts"]];
const IO = { read: "a book", play: "football", write: "a letter", swim: "in the pool", run: "in the park", watch: "TV", cook: "dinner", dance: "at the party", sit: "on the sofa", study: "for the test", make: "a cake", sleep: "in his room", drink: "tea", eat: "an apple", "listen to": "music", draw: "a picture", ride: "a bike", wash: "the dishes", fly: "a kite", cut: "the bread" };
const NOW = ["now", "at the moment", "right now", "look!"];
const SUBJ = [["I", "am"], ["He", "is"], ["She", "is"], ["My brother", "is"], ["They", "are"], ["We", "are"], ["You", "are"], ["The children", "are"]];
fill("ec", "english", "continuous", N, [
() => { const [v, ing, s3] = pick(ING), [s, be] = pick(SUBJ), nw = pick(NOW);
const q = nw === "look!" ? `Look! ${s} ___ ${IO[v]}.` : `${s} ___ ${IO[v]} ${nw}.`;
return add("ec", "english", "continuous", q, `${be} ${ing}`, [s3, `${be} ${v}`, `${be === "is" ? "are" : "is"} ${ing}`], `"${nw}" hozir sodir bo'layotgan ishni bildiradi: am/is/are + fe'l-ing. ${s} bilan "${be}" ishlatiladi.`, { [s3]: "Bu Present Simple — doimiy odat uchun. Hozir bo'layotgan ish uchun Continuous kerak." }); },
() => { const [v, ing] = pick(ING);
return add("ec", "english", "continuous", `"${v}" fe'lining -ing shakli qaysi?`, ing, [v.split(" ")[0] + "ing" === ing.split(" ")[0] ? v.split(" ")[0] + "eing" : v.split(" ")[0] + "ing", v + "s", v.split(" ")[0] + v.split(" ")[0].slice(-1) + "ing" === ing.split(" ")[0] ? v + "ing" : v.split(" ")[0] + v.split(" ")[0].slice(-1) + "ing"], `To'g'ri shakl: ${ing}.`); },
() => { const [v, ing] = pick(ING), [s, be] = pick(SUBJ.filter(x => x[0] !== "I"));
return add("ec", "english", "continuous", `${s} ___ ${ing} ${IO[v]} now. (inkor)`, `${be}n't`, [`don't`, `doesn't`, `didn't`], `Present Continuous inkori: am/is/are + not + fe'l-ing.`); },
() => { const [v, ing] = pick(ING), [s, be] = pick(SUBJ.filter(x => x[0] !== "I"));
return add("ec", "english", "continuous", `___ ${s.toLowerCase().replace("my", "your")} ${ing} ${IO[v]} now?`, be === "is" ? "Is" : "Are", [be === "is" ? "Are" : "Is", "Does", "Do"], `So'roq gapda am/is/are oldinga chiqadi.`); }
]);
fill("ef", "english", "future", N, [
() => { const [v] = pick(ING), s = pick(["I", "He", "She", "We", "They", "My sister"]), t = pick(["tomorrow", "next week", "next year", "tonight", "in two days"]);
return add("ef", "english", "future", `${s} ___ ${v} ${IO[v]} ${t}.`, `will ${v}`, [`${v}s`, `will ${v.split(" ")[0]}ing`, `is ${v}`], `"${t}" kelasi zamonni bildiradi: will + fe'lning asosiy shakli.`); },
() => { const [v] = pick(ING), s = pick(["I", "He", "She", "We", "They"]), t = pick(["tomorrow", "next Monday", "this evening"]);
return add("ef", "english", "future", `${s} ___ ${v} ${IO[v]} ${t}. (inkor)`, "won't", ["don't", "doesn't", "didn't"], `Future Simple inkori: will not = won't + fe'l.`); },
() => { const [v] = pick(ING), s = pick(["you", "they", "he", "she", "we"]), t = pick(["tomorrow", "next week", "on Sunday"]);
return add("ef", "english", "future", `___ ${s} ${v} ${IO[v]} ${t}?`, "Will", ["Do", "Did", "Are"], `Kelasi zamondagi so'roq gap Will bilan boshlanadi.`); },
() => { const [v] = pick(ING), s = pick(["I", "She", "We", "They"]);
return add("ef", "english", "future", `Qaysi gap Future Simple'da?`, `${s} will ${v} ${IO[v]}.`, [`${s} ${s === "She" ? "is" : s === "I" ? "am" : "are"} ${v.split(" ")[0]}ing.`, `${s} ${v === "read" ? "read" : v.split(" ")[0] + "ed"} yesterday.`, `${s} ${s === "She" ? "doesn't" : "don't"} ${v}.`], `Future Simple: will + fe'lning asosiy shakli.`); }
]);
const ADJ = [["big", "bigger", "the biggest", "An elephant is ___ than a dog.", "The blue whale is ___ animal in the world."], ["small", "smaller", "the smallest", "A mouse is ___ than a cat.", "This is ___ room in our house."], ["tall", "taller", "the tallest", "My father is ___ than me.", "Ali is ___ boy in our class."], ["good", "better", "the best", "This film is ___ than that one.", "She is ___ student in the school."], ["bad", "worse", "the worst", "Today's weather is ___ than yesterday's.", "That was ___ day of my life."], ["happy", "happier", "the happiest", "I am ___ today than yesterday.", "It was ___ day of the year."], ["easy", "easier", "the easiest", "Maths is ___ than physics for me.", "This is ___ question in the test."], ["hot", "hotter", "the hottest", "July is ___ than May.", "August is ___ month of the year here."], ["fast", "faster", "the fastest", "A car is ___ than a bike.", "The cheetah is ___ animal on land."], ["old", "older", "the oldest", "My grandfather is ___ than my father.", "This is ___ building in our city."], ["young", "younger", "the youngest", "My sister is ___ than me.", "Tom is ___ child in the family."], ["long", "longer", "the longest", "This road is ___ than that one.", "The Amudarya is ___ river in Uzbekistan."], ["heavy", "heavier", "the heaviest", "My bag is ___ than your bag.", "This is ___ box in the room."], ["beautiful", "more beautiful", "the most beautiful", "Samarkand is ___ than my town.", "Spring is ___ season of the year."], ["interesting", "more interesting", "the most interesting", "This book is ___ than that book.", "It is ___ film I have seen."], ["expensive", "more expensive", "the most expensive", "A car is ___ than a bike.", "This is ___ phone in the shop."], ["difficult", "more difficult", "the most difficult", "Chinese is ___ than English.", "This is ___ exercise in the book."], ["cheap", "cheaper", "the cheapest", "Bread is ___ than meat.", "This is ___ pen in the shop."], ["cold", "colder", "the coldest", "January is ___ than March.", "It is ___ day of the winter."], ["clean", "cleaner", "the cleanest", "My room is ___ than my brother's room.", "This is ___ street in our town."]];
const wrongComp = (a) => a[1].startsWith("more") ? a[0] + "er" : "more " + a[0];
fill("ea", "english", "compare", N, [
() => { const a = pick(ADJ);
return add("ea", "english", "compare", `${a[3]} (${a[0]})`, a[1], [wrongComp(a), a[0], a[2]], `Ikki narsani taqqoslashda qiyosiy daraja (comparative) ishlatiladi: ${a[1]} than.`, { [a[2]]: "Bu orttirma daraja — u ko'pchilik ichidan bittasini ajratadi." }); },
() => { const a = pick(ADJ);
return add("ea", "english", "compare", `${a[4]} (${a[0]})`, a[2], [a[1], "the " + wrongComp(a), "the " + a[0]], `Guruh ichida eng ... ekanini aytishda orttirma daraja: ${a[2]}.`); },
() => { const a = pick(ADJ);
return add("ea", "english", "compare", `"${a[0]}" sifatining qiyosiy darajasi (comparative) qaysi?`, a[1], [wrongComp(a), a[2].replace("the ", ""), a[0] + "est"], `${a[0]} → ${a[1]} → ${a[2]}.`); },
() => { const a = pick(ADJ);
return add("ea", "english", "compare", `"${a[0]}" sifatining orttirma darajasi (superlative) qaysi?`, a[2], [a[1], a[1].startsWith("more") ? "the " + a[0] + "est" : "the most " + a[0], "the " + a[0]], `${a[0]} → ${a[1]} → ${a[2]}.`); }
]);
const PL = [["child", "children"], ["man", "men"], ["woman", "women"], ["tooth", "teeth"], ["foot", "feet"], ["mouse", "mice"], ["person", "people"], ["box", "boxes"], ["bus", "buses"], ["baby", "babies"], ["city", "cities"], ["knife", "knives"], ["leaf", "leaves"], ["potato", "potatoes"], ["tomato", "tomatoes"], ["watch", "watches"], ["dish", "dishes"], ["toy", "toys"], ["boy", "boys"], ["sheep", "sheep"], ["fish", "fish"], ["key", "keys"], ["wolf", "wolves"], ["glass", "glasses"], ["day", "days"], ["story", "stories"], ["class", "classes"], ["book", "books"], ["pen", "pens"], ["apple", "apples"], ["wife", "wives"], ["goose", "geese"]];
const plWrong = ([s, p]) => [s + "s", s + "es", s.replace(/y$/, "ies"), s.replace(/fe?$/, "ves"), s + "ren", s.replace(/oo/, "ee")].filter(x => x !== p && x !== s);
fill("en", "english", "plural", N, [
() => { const w = pick(PL), ws = plWrong(w);
return add("en", "english", "plural", `"${w[0]}" so'zining ko'plik shakli qaysi?`, w[1], [ws[0], ws[1] || w[0] + "z", ws[2] || w[0] + "ies"], `${w[0]} → ${w[1]}.`); },
() => { const w = pick(PL), n = pick(["two", "three", "five", "many", "ten"]), ws = plWrong(w);
return add("en", "english", "plural", `I can see ${n} ___ . (${w[0]})`, w[1], [w[0], ws[0], ws[1] || w[0] + "z"], `"${n}" dan keyin ko'plik shakli keladi: ${w[1]}.`); },
() => { const w = pick(PL.filter(x => x[1] !== x[0]));
return add("en", "english", "plural", `"${w[1]}" so'zining birlik shakli qaysi?`, w[0], [w[1], w[1].replace(/s$/, "") === w[0] ? w[0] + "e" : w[1].replace(/s$/, ""), w[0] + "s" === w[1] ? w[0] + "es" : w[0] + "s"], `${w[1]} → ${w[0]}.`); },
() => { const w = pick(PL.filter(x => x[1] !== x[0])), n = pick(["This", "That"]), m = n === "This" ? "These" : "Those";
return add("en", "english", "plural", `___ ${w[1]} are new.`, m, [n, n === "This" ? "Those is" : "These is", "It"], `Ko'plikdagi narsalar uchun ${n.toLowerCase()} → ${m.toLowerCase()}.`); }
]);
}
export const PLANT_F = [
["Ildiz", "o'simlikni tuproqda mahkam ushlaydi va suv so'radi"],
["Poya", "barglarni ko'tarib turadi va moddalarni tashiydi"],
["Barg", "fotosintez va gaz almashinuvi sodir bo'ladigan organ hisoblanadi"],
["Gul", "o'simlikning ko'payish organi hisoblanadi"],
["Meva", "urug'larni himoya qiladi va tarqalishiga yordam beradi"],
["Urug'", "yangi o'simlik murtagini saqlaydi"],
["Changlanish", "chang donachasining urug'chi tumshuqchasiga tushishi hisoblanadi"],
["Urug'lanish", "erkak va urg'ochi jinsiy hujayralarning qo'shilishi hisoblanadi"],
["Unib chiqish", "urug'dan maysa paydo bo'lishi hisoblanadi"],
["Bug'lanish (transpiratsiya)", "barglardan suvning bug' holida chiqishi hisoblanadi"],
["Yo'sinlar", "ildizi bo'lmagan, nam joylarda o'sadigan yuksak o'simliklar hisoblanadi"],
["Qirqquloqlar", "sporalar yordamida ko'payadigan o'simliklar hisoblanadi"],
["Ochiq urug'lilar", "urug'i meva ichida emas, qubbalarda yetiladigan o'simliklar (masalan, qarag'ay) hisoblanadi"],
["Yopiq urug'lilar", "gul va meva hosil qiladigan o'simliklar hisoblanadi"],
["Suvo'tlar", "suvda yashaydigan, ildiz va poyasi bo'lmagan o'simliklar hisoblanadi"],
["Bir pallalilar", "urug'ida bitta urug'palla bo'lgan o'simliklar (masalan, bug'doy) hisoblanadi"],
["Ikki pallalilar", "urug'ida ikkita urug'palla bo'lgan o'simliklar (masalan, loviya) hisoblanadi"],
["Popuk ildiz", "bir xil uzunlikdagi ko'p ildizlardan iborat ildiz tizimi hisoblanadi"],
["O'q ildiz", "yaxshi rivojlangan bosh ildizli ildiz tizimi hisoblanadi"],
["Tugunak", "kartoshkada oziq moddalar to'plangan yer osti poyasi hisoblanadi"],
["Piyozbosh", "piyoz va lolada uchraydigan shakli o'zgargan qisqa poya hisoblanadi"],
["Kurtak", "yangi novda yoki gul hosil bo'ladigan boshlang'ich qism hisoblanadi"],
["Vegetativ ko'payish", "o'simlikning qalamcha, tugunak yoki piyozbosh orqali ko'payishi hisoblanadi"],
["Chang", "gulning changchisida hosil bo'ladigan erkak jinsiy hujayrali donachalar hisoblanadi"],
["Urug'chi", "gulning tugunchasida urug'kurtaklar joylashgan qismi hisoblanadi"],
["Fototropizm", "o'simlikning yorug'lik tomon egilishi hisoblanadi"],
["Yillik halqalar", "daraxt yoshini aniqlash mumkin bo'lgan yog'ochlik qatlamlari hisoblanadi"],
["Mineral o'g'itlar", "o'simlikni azot, fosfor va kaliy bilan ta'minlaydi"],
["Zamburug'lar", "fotosintez qilmaydigan, tayyor organik modda bilan oziqlanadigan organizmlar hisoblanadi"],
["Lishayniklar", "zamburug' va suvo'tining birgalikda yashashidan hosil bo'lgan organizmlar hisoblanadi"]
];
export const ANIMAL_F = [
["Sutemizuvchilar", "bolasini sut bilan boqadigan hayvonlar hisoblanadi"],
["Qushlar", "pat bilan qoplangan va tuxum qo'yadigan issiqqonli hayvonlar hisoblanadi"],
["Sudralib yuruvchilar", "tangachali terisi bo'lgan sovuqqonli hayvonlar (masalan, kaltakesak) hisoblanadi"],
["Suvda hamda quruqlikda yashovchilar", "hayotining bir qismini suvda, bir qismini quruqlikda o'tkazadigan hayvonlar (masalan, baqa) hisoblanadi"],
["Baliqlar", "jabra bilan nafas oladigan suv hayvonlari hisoblanadi"],
["Hasharotlar", "olti oyoqli va tanasi uch qismdan iborat bo'g'imoyoqlilar hisoblanadi"],
["O'rgimchaksimonlar", "sakkiz oyoqli bo'g'imoyoqlilar hisoblanadi"],
["Qisqichbaqasimonlar", "qattiq qobiqli, asosan suvda yashaydigan bo'g'imoyoqlilar hisoblanadi"],
["Yassi chuvalchanglar", "tanasi yassi, ko'pincha parazit yashaydigan chuvalchanglar hisoblanadi"],
["Yomg'ir chuvalchangi", "tuproqni yumshatib, uni unumdor qiladi"],
["Molluskalar", "yumshoq tanali, ko'pincha chig'anoqli hayvonlar (masalan, shilliqqurt) hisoblanadi"],
["Umurtqalilar", "ichki skeletida umurtqa pog'onasi bo'lgan hayvonlar hisoblanadi"],
["Umurtqasizlar", "umurtqa pog'onasi bo'lmagan hayvonlar hisoblanadi"],
["Yirtqichlar", "boshqa hayvonlarni ovlab oziqlanadigan hayvonlar hisoblanadi"],
["O'txo'rlar", "faqat o'simliklar bilan oziqlanadigan hayvonlar hisoblanadi"],
["Hammaxo'rlar", "ham o'simlik, ham hayvon oziqlari bilan oziqlanadigan hayvonlar hisoblanadi"],
["Metamorfoz", "hayvonning rivojlanishda shaklini butunlay o'zgartirishi (masalan, qurt → kapalak) hisoblanadi"],
["Qishki uyqu", "ayiq kabi hayvonlarning qishni harakatsiz o'tkazishi hisoblanadi"],
["Migratsiya", "hayvonlarning mavsumiy uzoq masofaga ko'chishi hisoblanadi"],
["Kit", "o'pka bilan nafas oladigan eng katta sutemizuvchi hisoblanadi"],
["Delfin", "suvda yashasa ham o'pka bilan nafas oladigan sutemizuvchi hisoblanadi"],
["Ko'rshapalak", "ucha oladigan yagona sutemizuvchi hisoblanadi"],
["Pingvin", "ucha olmaydigan, lekin yaxshi suzadigan qush hisoblanadi"],
["Asalari", "gul nektaridan asal tayyorlaydigan va o'simliklarni changlatadigan hasharot hisoblanadi"],
["Qizil kitob", "kamyob va yo'qolib ketish xavfi ostidagi turlar ro'yxati hisoblanadi"],
["Oziq zanjiri", "organizmlarning bir-birini iste'mol qilish ketma-ketligi hisoblanadi"],
["Parazit", "boshqa organizm hisobiga yashab, unga zarar yetkazadigan organizm hisoblanadi"],
["Qo'riqxona", "tabiat va hayvonlarni muhofaza qilish uchun ajratilgan hudud hisoblanadi"]
];
export function makeNature(add, pick) {
const cap = x => x[0].toUpperCase() + x.slice(1);
const G = [["Sutemizuvchilar", "Kit", "Delfin", "Ko'rshapalak", "Umurtqalilar", "Yirtqichlar", "O'txo'rlar", "Hammaxo'rlar"], ["Qushlar", "Pingvin", "Umurtqalilar", "Migratsiya"], ["Baliqlar", "Umurtqalilar"], ["Sudralib yuruvchilar", "Umurtqalilar"], ["Suvda hamda quruqlikda yashovchilar", "Umurtqalilar", "Metamorfoz"], ["Hasharotlar", "Asalari", "Umurtqasizlar", "Metamorfoz"], ["O'rgimchaksimonlar", "Qisqichbaqasimonlar", "Yassi chuvalchanglar", "Yomg'ir chuvalchangi", "Molluskalar", "Umurtqasizlar", "Parazit"], ["Oziq zanjiri", "Yirtqichlar", "O'txo'rlar", "Hammaxo'rlar"], ["Qizil kitob", "Qo'riqxona"], ["Yopiq urug'lilar", "Gul", "Meva", "Bir pallalilar", "Ikki pallalilar", "Ochiq urug'lilar", "Urug'"], ["Chang", "Changlanish", "Gul", "Urug'chi", "Urug'lanish", "Asalari"], ["Ildiz", "Popuk ildiz", "O'q ildiz"], ["Tugunak", "Piyozbosh", "Vegetativ ko'payish", "Poya", "Kurtak"], ["Urug'", "Unib chiqish", "Urug'lanish", "Meva"], ["Zamburug'lar", "Lishayniklar"], ["Barg", "Bug'lanish (transpiratsiya)", "Fototropizm"], ["Yo'sinlar", "Qirqquloqlar", "Suvo'tlar"]];
const clash = (x, y) => G.some(g => g.includes(x) && g.includes(y));
function go(prefix, t, F) {
F.forEach(([n, a], i) => { const others = F.filter((f, j) => j !== i && !clash(n, f[0]));
const wa = []; while (wa.length < 3) { const o = pick(others)[1]; if (!wa.includes(o)) wa.push(o); }
add(prefix, "biology", t, `${n} haqida qaysi fikr to'g'ri?`, cap(a) + ".", wa.map(x => cap(x) + "."), `${n} ${a}.`);
const wn = []; while (wn.length < 3) { const o = pick(others)[0]; if (!wn.includes(o)) wn.push(o); }
add(prefix, "biology", t, `Qaysi biri ${a}?`, n, wn, `${n} ${a}.`); });
}
go("bl", "plants", PLANT_F);
go("ba", "animals", ANIMAL_F);
}
