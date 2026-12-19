// Darsdosh AI — Kimyo fani va Biologiyaning yangi mavzulari
const SUB = { "0": "₀", "1": "₁", "2": "₂", "3": "₃", "4": "₄", "5": "₅", "6": "₆", "7": "₇", "8": "₈", "9": "₉" };
const fm = f => f.replace(/(\D)(\d+)/g, (m, a, d) => a + d.split("").map(c => SUB[c]).join(""));
const eqf = s => s.split(" ").map(w => /^\d*[A-Z(]/.test(w) ? w.replace(/^(\d*)(.*)$/, (m, k, f) => k + fm(f)) : w).join(" ");
export const AR = { H: 1, He: 4, Li: 7, Be: 9, B: 11, C: 12, N: 14, O: 16, F: 19, Ne: 20, Na: 23, Mg: 24, Al: 27, Si: 28, P: 31, S: 32, Cl: 35.5, Ar: 40, K: 39, Ca: 40, Mn: 55, Fe: 56, Cu: 64, Zn: 65, Br: 80, Ag: 108, I: 127, Ba: 137, Au: 197, Hg: 201, Pb: 207 };
export function atoms(f) {
  let i = 0;
  function grp() {
    const c = {};
    while (i < f.length && f[i] !== ")") {
      let part;
      if (f[i] === "(") { i++; part = grp(); i++; }
      else { const m = f.slice(i).match(/^[A-Z][a-z]?/); i += m[0].length; part = { [m[0]]: 1 }; }
      const d = f.slice(i).match(/^\d+/); let k = 1; if (d) { k = +d[0]; i += d[0].length; }
      for (const e in part) c[e] = (c[e] || 0) + part[e] * k;
    }
    return c;
  }
  return grp();
}
export const Mr = f => { const a = atoms(f); let s = 0; for (const e in a) s += AR[e] * a[e]; return Math.round(s * 10) / 10; };
const EL = [["H", "Vodorod", 1, 0], ["He", "Geliy", 2, 0], ["Li", "Litiy", 3, 1], ["Be", "Berilliy", 4, 1], ["B", "Bor", 5, 0], ["C", "Uglerod", 6, 0], ["N", "Azot", 7, 0], ["O", "Kislorod", 8, 0], ["F", "Ftor", 9, 0], ["Ne", "Neon", 10, 0], ["Na", "Natriy", 11, 1], ["Mg", "Magniy", 12, 1], ["Al", "Alyuminiy", 13, 1], ["Si", "Kremniy", 14, 0], ["P", "Fosfor", 15, 0], ["S", "Oltingugurt", 16, 0], ["Cl", "Xlor", 17, 0], ["Ar", "Argon", 18, 0], ["K", "Kaliy", 19, 1], ["Ca", "Kalsiy", 20, 1], ["Mn", "Marganes", 25, 1], ["Fe", "Temir", 26, 1], ["Cu", "Mis", 29, 1], ["Zn", "Rux", 30, 1], ["Br", "Brom", 35, 0], ["Ag", "Kumush", 47, 1], ["I", "Yod", 53, 0], ["Ba", "Bariy", 56, 1], ["Au", "Oltin", 79, 1], ["Hg", "Simob", 80, 1], ["Pb", "Qo'rg'oshin", 82, 1]];
const CLS = {
  Oksid: ["Na2O", "K2O", "CaO", "MgO", "Al2O3", "Fe2O3", "FeO", "CuO", "ZnO", "CO2", "SO2", "SO3", "P2O5", "N2O5", "SiO2", "BaO", "Li2O"],
  Kislota: ["HCl", "HBr", "HI", "HF", "H2SO4", "H2SO3", "HNO3", "HNO2", "H3PO4", "H2CO3", "H2S", "H2SiO3"],
  Asos: ["NaOH", "KOH", "Ca(OH)2", "Ba(OH)2", "Mg(OH)2", "Fe(OH)2", "Fe(OH)3", "Cu(OH)2", "Al(OH)3", "Zn(OH)2", "LiOH"],
  Tuz: ["NaCl", "KCl", "CaCO3", "Na2SO4", "K2SO4", "CuSO4", "FeSO4", "AgNO3", "KNO3", "NaNO3", "Na2CO3", "BaSO4", "Ca3(PO4)2", "AlCl3", "ZnCl2", "MgCl2", "FeCl3", "Al2(SO4)3", "K3PO4"]
};
const ROM = ["", "I", "II", "III", "IV", "V", "VI", "VII"];
const VAL = [["Na", "natriy", 1], ["K", "kaliy", 1], ["Li", "litiy", 1], ["Ag", "kumush", 1], ["Ca", "kalsiy", 2], ["Mg", "magniy", 2], ["Ba", "bariy", 2], ["Zn", "rux", 2], ["Cu", "mis", 2], ["Fe", "temir", 2], ["Fe", "temir", 3], ["Al", "alyuminiy", 3], ["C", "uglerod", 4], ["Si", "kremniy", 4], ["S", "oltingugurt", 4], ["S", "oltingugurt", 6], ["P", "fosfor", 5], ["N", "azot", 5], ["Mn", "marganes", 7], ["C", "uglerod", 2]];
const AN = [["Cl", "xlorid", 1, false], ["NO3", "nitrat", 1, true], ["SO4", "sulfat", 2, true], ["PO4", "fosfat", 3, true], ["CO3", "karbonat", 2, true]];
function salt(m, vm, an, va, grp) {
  const g = (a, b) => (b ? g(b, a % b) : a), k = vm * va / g(vm, va), a = k / vm, b = k / va;
  return m + (a > 1 ? a : "") + (b > 1 ? (grp ? `(${an})${b}` : an + b) : an);
}
export const EQS = [
  ["2H2 + O2 = 2H2O", "Birikish"], ["C + O2 = CO2", "Birikish"], ["CaO + H2O = Ca(OH)2", "Birikish"], ["S + O2 = SO2", "Birikish"], ["4Al + 3O2 = 2Al2O3", "Birikish"],
  ["SO3 + H2O = H2SO4", "Birikish"], ["2Mg + O2 = 2MgO", "Birikish"], ["N2 + 3H2 = 2NH3", "Birikish"], ["2Na + Cl2 = 2NaCl", "Birikish"], ["4P + 5O2 = 2P2O5", "Birikish"],
  ["CaCO3 = CaO + CO2", "Parchalanish"], ["2H2O = 2H2 + O2", "Parchalanish"], ["Cu(OH)2 = CuO + H2O", "Parchalanish"], ["2HgO = 2Hg + O2", "Parchalanish"], ["2KClO3 = 2KCl + 3O2", "Parchalanish"],
  ["2H2O2 = 2H2O + O2", "Parchalanish"], ["2Fe(OH)3 = Fe2O3 + 3H2O", "Parchalanish"], ["2KMnO4 = K2MnO4 + MnO2 + O2", "Parchalanish"],
  ["Zn + 2HCl = ZnCl2 + H2", "O'rin olish"], ["Fe + CuSO4 = FeSO4 + Cu", "O'rin olish"], ["Mg + H2SO4 = MgSO4 + H2", "O'rin olish"], ["2Na + 2H2O = 2NaOH + H2", "O'rin olish"],
  ["Cu + 2AgNO3 = Cu(NO3)2 + 2Ag", "O'rin olish"], ["2Al + 6HCl = 2AlCl3 + 3H2", "O'rin olish"], ["Fe + 2HCl = FeCl2 + H2", "O'rin olish"], ["2Al + 3CuCl2 = 2AlCl3 + 3Cu", "O'rin olish"],
  ["NaOH + HCl = NaCl + H2O", "Almashinish"], ["AgNO3 + NaCl = AgCl + NaNO3", "Almashinish"], ["BaCl2 + Na2SO4 = BaSO4 + 2NaCl", "Almashinish"], ["CuSO4 + 2NaOH = Cu(OH)2 + Na2SO4", "Almashinish"],
  ["CaCO3 + 2HCl = CaCl2 + H2O + CO2", "Almashinish"], ["KOH + HNO3 = KNO3 + H2O", "Almashinish"], ["Na2CO3 + 2HCl = 2NaCl + H2O + CO2", "Almashinish"], ["2NaOH + H2SO4 = Na2SO4 + 2H2O", "Almashinish"],
  ["3NaOH + H3PO4 = Na3PO4 + 3H2O", "Almashinish"], ["Ca(OH)2 + 2HCl = CaCl2 + 2H2O", "Almashinish"]
];
export function side(s) { return s.split(" + ").map(t => { const m = t.match(/^(\d*)(.*)$/); return [m[1] ? +m[1] : 1, m[2]]; }); }
export function balanced(eq) {
  const [l, r] = eq.split(" = ").map(side), cnt = sd => { const c = {}; sd.forEach(([k, f]) => { const a = atoms(f); for (const e in a) c[e] = (c[e] || 0) + a[e] * k; }); return c; };
  const a = cnt(l), b = cnt(r); return Object.keys({ ...a, ...b }).every(e => a[e] === b[e]);
}
export function makeChem(add, fill, pick, ri, dec, gcd) {
  const N = 200;
  // 1) Kimyoviy elementlar
  EL.forEach(([s, n, z, met]) => {
    const others = EL.filter(e => e[0] !== s);
    const w3 = k => { const r = []; while (r.length < 3) { const o = pick(others)[k]; if (!r.includes(o)) r.push(o); } return r; };
    add("cs", "chemistry", "symbols", `${n} elementining kimyoviy belgisi qaysi?`, s, w3(0), `${n} — ${s} (tartib raqami ${z}).`);
    add("cs", "chemistry", "symbols", `"${s}" belgisi qaysi elementni bildiradi?`, n, w3(1), `${s} — ${n.toLowerCase()} elementining belgisi.`);
    add("cs", "chemistry", "symbols", `${n} (${s}) ning davriy jadvaldagi tartib raqami nechaga teng?`, z, [z + 1, z > 2 ? z - 1 : z + 2, z + 10], `${n} davriy jadvalda ${z}-o'rinda turadi: yadrosida ${z} ta proton bor.`);
  });
  for (let k = 0; k < 60; k++) { const want = k % 2, r = pick(EL.filter(e => e[3] === want)), ws = []; while (ws.length < 3) { const o = pick(EL.filter(e => e[3] !== want))[1]; if (!ws.includes(o)) ws.push(o); }
    add("cs", "chemistry", "symbols", `${[r[1], ...ws].sort().join(", ")} — bulardan qaysi biri ${want ? "metall" : "metallmas"}?`, r[1], ws, `${r[1]} (${r[0]}) — ${want ? "metall" : "metallmas"}, qolganlari esa ${want ? "metallmaslar" : "metallar"}.`); }
  [["Davriy jadvalni kim yaratgan?", "Dmitriy Mendeleyev", "Antuan Lavuazye", "Isaak Nyuton", "Robert Boyl", "D. I. Mendeleyev 1869-yilda elementlarning davriy qonunini kashf etgan."],
   ["Atom yadrosi qanday zarrachalardan iborat?", "Proton va neytronlardan", "Faqat elektronlardan", "Elektron va protonlardan", "Faqat neytronlardan", "Yadroda proton va neytronlar, atrofida elektronlar bo'ladi."],
   ["Elementning tartib raqami nimani bildiradi?", "Yadrodagi protonlar sonini", "Neytronlar sonini", "Atom massasini", "Valentligini", "Tartib raqami = protonlar soni = elektronlar soni."],
   ["Normal sharoitda suyuq holatda bo'ladigan metall qaysi?", "Simob", "Temir", "Mis", "Alyuminiy", "Simob (Hg) — xona haroratida suyuq metall."],
   ["Havoda eng ko'p bo'lgan gaz qaysi?", "Azot", "Kislorod", "Karbonat angidrid", "Vodorod", "Havoning taxminan 78% i azot, 21% i kislorod."],
   ["Eng yengil element qaysi?", "Vodorod", "Geliy", "Litiy", "Uglerod", "Vodorodning nisbiy atom massasi 1 ga teng."],
   ["Inert (asl) gazlar qaysi qatorda berilgan?", "Geliy, neon, argon", "Kislorod, azot, vodorod", "Xlor, ftor, brom", "Natriy, kaliy, litiy", "He, Ne, Ar — boshqa moddalar bilan deyarli reaksiyaga kirishmaydi."],
   ["Elektr tokini eng yaxshi o'tkazadigan metallardan biri qaysi?", "Kumush", "Qo'rg'oshin", "Simob", "Temir", "Kumush va mis — eng yaxshi o'tkazgichlar."]
  ].forEach(([q, r, a, b, c, e]) => add("cs", "chemistry", "symbols", q, r, [a, b, c], e));
  // 2) Valentlik va formulalar
  VAL.forEach(([s, n, v]) => {
    const g = gcd(v, 2), a = 2 / g, b = v / g, f = s + (a > 1 ? a : "") + "O" + (b > 1 ? b : "");
    const wrong = [s + "O" + (v > 1 ? v : ""), s + (v > 1 ? v : "") + "O", s + "2O" + (v > 1 ? v : ""), s + "O2", s + "2O3", s + "O3"].filter(x => x !== f);
    add("cv", "chemistry", "valence", `Valentligi ${ROM[v]} bo'lgan ${n} oksidining formulasi qaysi?`, fm(f), [...new Set(wrong)].slice(0, 3).map(fm), `Kislorod II valentli. ${ROM[v]} va II ning EKUKi ${v * 2 / g}: ${s} indeksi ${a}, O indeksi ${b} → ${fm(f)}.`);
    add("cv", "chemistry", "valence", `${fm(f)} birikmasida ${n}ning valentligi nechaga teng?`, ROM[v], [1, 2, 3, 4, 5, 6, 7].filter(x => x !== v).sort((x, y) => Math.abs(x - v) - Math.abs(y - v)).slice(0, 3).map(x => ROM[x]), `Kislorodning valentligi II. ${b} · II = ${b * 2}, bu ${a} ta ${s} ga bo'linadi: ${b * 2} : ${a} = ${v} → ${ROM[v]}.`);
    if (v <= 4) { const cl = s + "Cl" + (v > 1 ? v : "");
      add("cv", "chemistry", "valence", `Valentligi ${ROM[v]} bo'lgan ${n}ning xloridi formulasi qaysi?`, fm(cl), [s + "Cl" + (v + 1), s + (v > 1 ? v : 2) + "Cl", s + "2Cl" + (v + 1)].map(fm), `Xlor I valentli, shuning uchun ${s} ga ${v} ta Cl to'g'ri keladi: ${fm(cl)}.`); }
  });
  const MET = [["Na", "Natriy", 1], ["K", "Kaliy", 1], ["Ag", "Kumush", 1], ["Ca", "Kalsiy", 2], ["Mg", "Magniy", 2], ["Ba", "Bariy", 2], ["Zn", "Rux", 2], ["Cu", "Mis(II)", 2], ["Fe", "Temir(III)", 3], ["Al", "Alyuminiy", 3], ["Fe", "Temir(II)", 2], ["Li", "Litiy", 1]];
  MET.forEach(([m, n, vm]) => AN.forEach(([an, nm, va, grp]) => {
    if (an === "CO3" && vm === 3) return;
    const f = salt(m, vm, an, va, grp), w1 = salt(m, va, an, vm, grp), w2 = m + an, w3 = m + (vm > 1 ? vm : "") + (grp ? `(${an})` : an) + (va > 1 ? va : "");
    const ws = [w1, w2, w3, m + "2" + (grp ? `(${an})3` : an + "3")].filter(x => x !== f);
    add("cv", "chemistry", "valence", `${n} ${nm}ining formulasi qaysi? (${m} — ${ROM[vm]}, ${an} — ${ROM[va]} valentli)`, fm(f), [...new Set(ws)].map(fm), `Valentliklarni kesishtirib, indekslarni qisqartiramiz: ${fm(f)}.`);
  }));
  // 3) Moddalar sinflari
  const ALL = Object.entries(CLS).flatMap(([c, fs]) => fs.map(f => [f, c]));
  ALL.forEach(([f, c]) => add("cc", "chemistry", "classes", `${fm(f)} qaysi sinfga mansub?`, c, Object.keys(CLS).filter(x => x !== c),
    { Oksid: "Ikki elementdan iborat, biri kislorod — bu oksid.", Kislota: "Vodorod atomlari va kislota qoldig'idan iborat — bu kislota.", Asos: "Metall va gidroksid guruh(lar) (OH) dan iborat — bu asos.", Tuz: "Metall va kislota qoldig'idan iborat — bu tuz." }[c]));
  Object.keys(CLS).forEach(c => { for (let k = 0; k < 14; k++) {
    const r = pick(CLS[c]), ws = []; while (ws.length < 3) { const o = pick(ALL.filter(x => x[1] !== c))[0]; if (!ws.includes(o)) ws.push(o); }
    add("cc", "chemistry", "classes", `${[r, ...ws].map(fm).sort().join(", ")} — bulardan qaysi biri ${c.toLowerCase()}?`, fm(r), ws.map(fm), `${fm(r)} — ${c.toLowerCase()}. Qolganlari boshqa sinflarga kiradi.`);
  } });
  [["Lakmus kislotali muhitda qanday rangga kiradi?", "Qizil", "Ko'k", "Binafsha", "Rangsiz", "Kislotalar lakmusni qizartiradi."],
   ["Lakmus ishqoriy muhitda qanday rangga kiradi?", "Ko'k", "Qizil", "Sariq", "Rangsiz", "Ishqorlar lakmusni ko'kartiradi."],
   ["Fenolftalein ishqoriy muhitda qanday rangga kiradi?", "Pushti-qizil (malina rang)", "Rangsiz qoladi", "Ko'k", "Yashil", "Fenolftalein ishqorda malina rangga kiradi, kislotada rangsiz qoladi."],
   ["pH = 7 bo'lgan muhit qanday ataladi?", "Neytral", "Kislotali", "Ishqoriy", "Tuzli", "pH < 7 — kislotali, pH = 7 — neytral, pH > 7 — ishqoriy."],
   ["Suvda yaxshi eriydigan asoslar qanday ataladi?", "Ishqorlar", "Oksidlar", "Tuzlar", "Kislotalar", "NaOH, KOH kabi eruvchan asoslar ishqor deyiladi."],
   ["Kislota va asos o'zaro ta'sirlashganda nima hosil bo'ladi?", "Tuz va suv", "Oksid va vodorod", "Faqat suv", "Kislota va kislorod", "Bu neytrallanish reaksiyasi: kislota + asos = tuz + suv."],
   ["Osh tuzining kimyoviy formulasi qaysi?", "NaCl", "KCl", "NaOH", "HCl", "Osh tuzi — natriy xlorid, NaCl."],
   ["So'ndirilgan ohak qaysi modda?", "Ca(OH)₂", "CaO", "CaCO₃", "CaCl₂", "So'ndirilgan ohak — kalsiy gidroksid Ca(OH)₂; so'ndirilmagani — CaO."],
   ["Bo'r va marmarning asosiy tarkibi qaysi modda?", "CaCO₃", "CaO", "Ca(OH)₂", "CaSO₄", "Bo'r, marmar va ohaktosh — kalsiy karbonat CaCO₃."]
  ].forEach(([q, r, a, b, c, e]) => add("cc", "chemistry", "classes", q, r, [a, b, c], e));
  // 4) Modda miqdori va molyar massa
  const CMP = [...new Set([...ALL.map(x => x[0]), "H2O", "NH3", "CH4", "O2", "N2", "H2", "Cl2", "CO", "C6H12O6", "C2H5OH"])];
  const INT = CMP.filter(f => Number.isInteger(Mr(f)));
  CMP.forEach(f => { const m = Mr(f), a = atoms(f), naive = Object.keys(a).reduce((s, e) => s + AR[e], 0);
    const ws = [naive, m + 16, m - 2, m + 2, Math.round(m * 2 * 10) / 10].filter(x => x !== m && x > 0);
    add("cm", "chemistry", "molar", `${fm(f)} ning nisbiy molekulyar massasi (Mr) nechaga teng?`, dec(m), [...new Set(ws)].map(dec), `Mr(${fm(f)}) = ${Object.entries(a).map(([e, k]) => `${k > 1 ? k + "·" : ""}${dec(AR[e])}`).join(" + ")} = ${dec(m)}.`,
      { [dec(naive)]: "Indekslar hisobga olinmagan — har bir atom massasini indeksiga ko'paytiring." }); });
  fill("cm", "chemistry", "molar", N, [
    () => { const f = pick(INT), n = pick([0.5, 1, 1.5, 2, 2.5, 3, 4, 5, 0.2, 0.1]), M = Mr(f), m = Math.round(n * M * 100) / 100;
      return add("cm", "chemistry", "molar", `${dec(n)} mol ${fm(f)} ning massasi necha gramm? (M = ${M} g/mol)`, `${dec(m)} g`, [`${dec(M / n)} g`, `${dec(m + M)} g`, `${dec(n + M)} g`], `m = n · M = ${dec(n)} · ${M} = ${dec(m)} g.`); },
    () => { const f = pick(INT), n = pick([0.5, 1, 2, 3, 4, 5, 0.25, 0.1]), M = Mr(f), m = Math.round(n * M * 100) / 100;
      return add("cm", "chemistry", "molar", `${dec(m)} g ${fm(f)} necha mol bo'ladi? (M = ${M} g/mol)`, `${dec(n)} mol`, [`${dec(m * M)} mol`, `${dec(n * 2)} mol`, `${dec(n + 1)} mol`], `n = m / M = ${dec(m)} : ${M} = ${dec(n)} mol.`); },
    () => { const n = pick([0.5, 1, 1.5, 2, 3, 4, 5, 0.1, 0.25, 10]), g = pick(["O2", "N2", "H2", "CO2", "CH4", "NH3", "Cl2", "SO2"]);
      return add("cm", "chemistry", "molar", `${dec(n)} mol ${fm(g)} gazi normal sharoitda qancha hajmni egallaydi?`, `${dec(n * 22.4)} l`, [`${dec(n * 2.24)} l`, `${dec(22.4 / n)} l`, `${dec(n * 22.4 + 22.4)} l`], `V = n · Vm = ${dec(n)} · 22,4 = ${dec(n * 22.4)} l.`); },
    () => { const n = pick([0.5, 1, 2, 3, 5, 0.1, 0.2, 1.5, 4]), f = pick(CMP), k = Math.round(n * 6.02 * 100) / 100;
      const sc = x => { let e = 23; while (x >= 10) { x /= 10; e++; } while (x < 1) { x *= 10; e--; } return `${dec(Math.round(x * 100) / 100)}·10${String(e).split("").map(c => "⁰¹²³⁴⁵⁶⁷⁸⁹"[c]).join("")}`; };
      return add("cm", "chemistry", "molar", `${dec(n)} mol ${fm(f)} da nechta molekula bor?`, sc(k), [sc(k * 10), sc(k / 2 === k ? k + 1 : k * 2), sc(6.02 / n === k ? k + 3 : 6.02 / n)], `N = n · NA = ${dec(n)} · 6,02·10²³ = ${sc(k)}.`); },
    () => { const V = pick([2.24, 4.48, 11.2, 22.4, 33.6, 44.8, 67.2, 5.6, 89.6]), n = Math.round(V / 22.4 * 100) / 100, g = pick(["O2", "N2", "H2", "CO2", "CH4"]);
      return add("cm", "chemistry", "molar", `Normal sharoitda ${dec(V)} l ${fm(g)} necha mol?`, `${dec(n)} mol`, [`${dec(V * 22.4)} mol`, `${dec(n * 10)} mol`, `${dec(n + 1)} mol`], `n = V / Vm = ${dec(V)} : 22,4 = ${dec(n)} mol.`); }
  ]);
  [["Modda miqdorining birligi qaysi?", "Mol", "Gramm", "Litr", "Paskal", "Modda miqdori (n) mollarda o'lchanadi."],
   ["Avogadro soni nechaga teng?", "6,02·10²³", "22,4", "1,6·10⁻¹⁹", "3·10⁸", "1 molda 6,02·10²³ ta zarracha bor."],
   ["Normal sharoitda 1 mol istalgan gazning hajmi qancha?", "22,4 l", "1 l", "6,02 l", "11,2 l", "Gazlarning molyar hajmi n.sh.da 22,4 l/mol."],
   ["Molyar massaning birligi qaysi?", "g/mol", "mol/l", "g/l", "kg/m³", "M = m / n, shuning uchun g/mol."]
  ].forEach(([q, r, a, b, c, e]) => add("cm", "chemistry", "molar", q, r, [a, b, c], e));
  // 5) Massa ulushi va eritmalar
  fill("cf", "chemistry", "fraction", N, [
    () => { const f = pick(CMP), a = atoms(f), els = Object.keys(a); if (els.length < 2) return false; const e = pick(els), M = Mr(f), w = Math.round(a[e] * AR[e] / M * 1000) / 10, w0 = Math.round(AR[e] / M * 1000) / 10;
      const ws = [w0, Math.round((100 - w) * 10) / 10, Math.round(w * 5) / 10, w + 10].filter(x => x !== w && x > 0 && x < 100);
      return add("cf", "chemistry", "fraction", `${fm(f)} tarkibidagi ${e} ning massa ulushi necha foiz? (Mr = ${dec(M)})`, `${dec(w)}%`, [...new Set(ws)].map(x => `${dec(x)}%`), `ω(${e}) = ${a[e] > 1 ? a[e] + " · " : ""}${dec(AR[e])} : ${dec(M)} · 100% = ${dec(w)}%.`,
        { [`${dec(w0)}%`]: "Element atomlari soni (indeks) hisobga olinmagan." }); },
    () => { const m = pick([50, 100, 150, 200, 250, 300, 400, 500, 80, 120]), p = pick([2, 4, 5, 10, 15, 20, 25, 30]), s = m * p / 100; if (!Number.isInteger(s)) return false;
      return add("cf", "chemistry", "fraction", `${m} g ${p}% li eritmada necha gramm erigan modda bor?`, `${s} g`, [`${m - s} g`, `${s * 2} g`, `${s * 10} g`], `m(modda) = ${m} · ${p} : 100 = ${s} g.`, { [`${m - s} g`]: "Bu suvning massasi." }); },
    () => { const s = pick([5, 10, 15, 20, 25, 30, 40, 50]), p = pick([5, 10, 20, 25, 50]), m = s * 100 / p; if (!Number.isInteger(m)) return false; const w = m - s;
      return add("cf", "chemistry", "fraction", `${s} g tuz ${w} g suvda eritildi. Eritmaning massa ulushi necha foiz?`, `${p}%`, [`${dec(Math.round(s / w * 1000) / 10)}%`, `${p * 2}%`, `${100 - p}%`], `Eritma massasi ${s} + ${w} = ${m} g. ω = ${s} : ${m} · 100% = ${p}%.`,
        { [`${dec(Math.round(s / w * 1000) / 10)}%`]: "Tuzni suvga emas, butun eritma massasiga bo'lish kerak." }); },
    () => { const m = pick([100, 200, 250, 400, 500]), p = pick([5, 10, 20, 25]), s = m * p / 100, w = m - s;
      return add("cf", "chemistry", "fraction", `${p}% li ${m} g eritma tayyorlash uchun necha gramm suv kerak?`, `${dec(w)} g`, [`${dec(s)} g`, `${m} g`, `${dec(w + s / 2)} g`], `Tuz: ${m} · ${p}% = ${dec(s)} g. Suv: ${m} − ${dec(s)} = ${dec(w)} g.`, { [`${dec(s)} g`]: "Bu erigan moddaning massasi, suvniki emas." }); },
    () => { const m = pick([100, 200, 300, 400]), p = pick([10, 20, 30, 40]), add2 = pick([100, 200, 300]), s = m * p / 100, p2 = Math.round(s / (m + add2) * 1000) / 10;
      return add("cf", "chemistry", "fraction", `${p}% li ${m} g eritmaga ${add2} g suv qo'shildi. Yangi eritmaning massa ulushi necha foiz?`, `${dec(p2)}%`, [`${p}%`, `${dec(Math.round(s / add2 * 1000) / 10)}%`, `${p + 5}%`], `Modda: ${s} g. Yangi eritma: ${m} + ${add2} = ${m + add2} g. ω = ${s} : ${m + add2} · 100% = ${dec(p2)}%.`); }
  ]);
  // 6) Kimyoviy reaksiyalar
  const TY = ["Birikish", "Parchalanish", "O'rin olish", "Almashinish"];
  EQS.forEach(([q, t]) => {
    if (!balanced(q)) throw new Error("Tenglanmagan: " + q);
    add("cr", "chemistry", "reactions", `${eqf(q.replace(" = ", " → "))} — bu qanday reaksiya turi?`, t, TY.filter(x => x !== t),
      { Birikish: "Bir nechta moddadan bitta murakkab modda hosil bo'ldi — birikish.", Parchalanish: "Bitta moddadan bir nechta modda hosil bo'ldi — parchalanish.", "O'rin olish": "Oddiy modda murakkab moddadagi bir elementning o'rnini oldi — o'rin olish.", Almashinish: "Ikki murakkab modda tarkibiy qismlarini almashtirdi — almashinish." }[t]);
    const [l, r] = q.split(" = ").map(side), all = [...l.map(x => [...x, 0]), ...r.map(x => [...x, 1])];
    all.forEach(([k, f], i) => { if (k < 2) return;
      const txt = all.map(([kk, ff, sd], j) => ({ t: (j === i ? "?" : kk > 1 ? kk : "") + fm(ff), sd })), L = txt.filter(x => !x.sd).map(x => x.t).join(" + "), R = txt.filter(x => x.sd).map(x => x.t).join(" + ");
      add("cr", "chemistry", "reactions", `Tenglamadagi "?" o'rniga qaysi koeffitsient yoziladi: ${L} → ${R}`, k, [1, 2, 3, 4, 5, 6].filter(x => x !== k).sort((a, b) => Math.abs(a - k) - Math.abs(b - k)).slice(0, 3), `To'liq tenglama: ${eqf(q.replace(" = ", " → "))}. Chap va o'ng tomonda har bir element atomlari soni teng.`);
    });
  });
  [["Massaning saqlanish qonuniga ko'ra nima o'zgarmaydi?", "Reaksiyaga kirgan va hosil bo'lgan moddalar umumiy massasi", "Moddalar soni", "Moddalar rangi", "Moddalar hajmi", "Reaksiyagacha va keyin moddalar massasi teng (Lomonosov–Lavuazye)."],
   ["Reaksiyani tezlashtirib, o'zi sarflanmaydigan modda nima deyiladi?", "Katalizator", "Indikator", "Ingibitor", "Erituvchi", "Katalizator reaksiyani tezlashtiradi va oxirida o'zgarmay qoladi."],
   ["Issiqlik ajralib chiqadigan reaksiya qanday ataladi?", "Ekzotermik", "Endotermik", "Parchalanish", "Neytrallanish", "Ekzo — tashqariga: issiqlik ajraladi. Endo — issiqlik yutiladi."],
   ["Issiqlik yutiladigan reaksiya qanday ataladi?", "Endotermik", "Ekzotermik", "Birikish", "Yonish", "Endotermik reaksiyada issiqlik yutiladi."],
   ["Qaysi biri kimyoviy reaksiya belgisi emas?", "Moddaning shakli o'zgarishi", "Gaz ajralishi", "Cho'kma tushishi", "Rang o'zgarishi", "Shakl o'zgarishi — fizik hodisa, yangi modda hosil bo'lmaydi."],
   ["Qaysi hodisa kimyoviy hodisa hisoblanadi?", "Temirning zanglashi", "Muzning erishi", "Suvning qaynashi", "Shishaning sinishi", "Zanglashda yangi modda — temir oksidi hosil bo'ladi."],
   ["Moddaning kislorod bilan birikishi qanday ataladi?", "Oksidlanish", "Qaytarilish", "Neytrallanish", "Gidroliz", "Kislorod bilan birikish — oksidlanish; yonish ham oksidlanishdir."]
  ].forEach(([q, r, a, b, c, e]) => add("cr", "chemistry", "reactions", q, r, [a, b, c], e));
}

export const GEN_F = [
  ["Irsiyat", "organizmlarning o'z belgilarini avlodlarga o'tkazish xususiyati hisoblanadi"],
  ["O'zgaruvchanlik", "organizmlarning yangi belgilarga ega bo'lish xususiyati hisoblanadi"],
  ["Gregor Mendel", "no'xat ustida tajribalar o'tkazib, irsiyat qonunlarini kashf etgan olim hisoblanadi"],
  ["Allel", "bitta genning turli shakllari (masalan, A va a) hisoblanadi"],
  ["Dominant belgi", "duragayda ustun bo'lib namoyon bo'ladigan belgi hisoblanadi"],
  ["Retsessiv belgi", "duragayda yashirin qolib, faqat aa holatida namoyon bo'ladigan belgi hisoblanadi"],
  ["Genotip", "organizmdagi barcha genlar yig'indisi hisoblanadi"],
  ["Fenotip", "organizmning tashqi va ichki belgilari yig'indisi hisoblanadi"],
  ["Gomozigota", "bir xil allellarga ega (AA yoki aa) organizm hisoblanadi"],
  ["Geterozigota", "har xil allellarga ega (Aa) organizm hisoblanadi"],
  ["Mutatsiya", "genlar yoki xromosomalarda to'satdan yuz beradigan irsiy o'zgarish hisoblanadi"],
  ["Modifikatsion o'zgaruvchanlik", "muhit ta'sirida paydo bo'lib, naslga o'tmaydigan o'zgarish hisoblanadi"],
  ["Jinsiy xromosomalar", "ayolda XX, erkakda XY ko'rinishida bo'ladigan xromosomalar hisoblanadi"],
  ["Duragay", "har xil belgili ota-onalarni chatishtirishdan olingan nasl hisoblanadi"],
  ["Seleksiya", "yangi nav va zotlarni yaratish haqidagi fan hisoblanadi"],
  ["Charlz Darvin", "tabiiy tanlanish orqali evolyutsiya nazariyasini yaratgan olim hisoblanadi"],
  ["Evolyutsiya", "tirik organizmlarning uzoq vaqt davomida tarixiy rivojlanishi hisoblanadi"],
  ["Tabiiy tanlanish", "muhitga yaxshi moslashgan organizmlarning ko'proq omon qolib, nasl qoldirishi hisoblanadi"],
  ["Sun'iy tanlanish", "inson tomonidan foydali belgili organizmlarni tanlab ko'paytirish hisoblanadi"],
  ["Tur", "o'zaro chatishib, nasl beradigan va tuzilishi o'xshash organizmlar guruhi hisoblanadi"],
  ["Qazilma qoldiqlar", "qadimgi organizmlarning toshga aylangan izlari va qoldiqlari hisoblanadi"],
  ["Rudiment organlar", "evolyutsiya davomida o'z vazifasini yo'qotgan organlar (masalan, ko'richak o'simtasi) hisoblanadi"],
  ["Atavizm", "uzoq ajdodlarga xos belgining qayta namoyon bo'lishi hisoblanadi"]
];
export const ECO_F = [
  ["Ekologiya", "organizmlarning bir-biri va muhit bilan munosabatlarini o'rganadigan fan hisoblanadi"],
  ["Ekotizim", "tirik organizmlar va ular yashaydigan muhitning birgalikdagi tizimi hisoblanadi"],
  ["Produtsentlar", "quyosh energiyasi yordamida organik modda hosil qiladigan organizmlar (yashil o'simliklar) hisoblanadi"],
  ["Konsumentlar", "tayyor organik moddalar bilan oziqlanadigan organizmlar (hayvonlar) hisoblanadi"],
  ["Redutsentlar", "o'lik organik qoldiqlarni parchalaydigan organizmlar (bakteriya va zamburug'lar) hisoblanadi"],
  ["Populyatsiya", "bir hududda uzoq vaqt yashaydigan bir turdagi organizmlar guruhi hisoblanadi"],
  ["Biosfera", "Yerning tirik organizmlar yashaydigan qobig'i hisoblanadi"],
  ["Abiotik omillar", "harorat, yorug'lik, namlik kabi jonsiz tabiat omillari hisoblanadi"],
  ["Biotik omillar", "organizmlarning bir-biriga ta'siri bilan bog'liq omillar hisoblanadi"],
  ["Antropogen omillar", "inson faoliyati bilan bog'liq omillar hisoblanadi"],
  ["Issiqxona effekti", "atmosferada karbonat angidrid ko'payishi natijasida Yer haroratining ortishi hisoblanadi"],
  ["Ozon qatlami", "Yerni quyoshning ultrabinafsha nurlaridan himoya qiladigan qatlam hisoblanadi"],
  ["Kislotali yomg'irlar", "havodagi oltingugurt va azot oksidlari suvda erishidan hosil bo'ladigan yog'inlar hisoblanadi"],
  ["Orol dengizi fojiasi", "daryolardan suv ko'p olinishi natijasida dengizning qurib borishi bilan bog'liq ekologik muammo hisoblanadi"],
  ["Simbioz", "ikki turdagi organizmlarning bir-biriga foydali birga yashashi hisoblanadi"],
  ["Raqobat", "bir xil oziq yoki joy uchun organizmlar o'rtasidagi kurash hisoblanadi"],
  ["Moslanish", "organizmning yashash muhitiga mos tuzilish va xulq-atvorga ega bo'lishi hisoblanadi"],
  ["Cho'l", "yog'in juda kam, kunduzi issiq va o'simliklari siyrak tabiiy zona hisoblanadi"],
  ["Tundra", "sovuq iqlimli, mox va lishayniklar ko'p o'sadigan tabiiy zona hisoblanadi"],
  ["Tropik o'rmonlar", "yil bo'yi issiq va nam, turlarga eng boy tabiiy zona hisoblanadi"],
  ["Chiqindilarni qayta ishlash", "eski narsalardan yangi mahsulot tayyorlab, tabiatni asrash usuli hisoblanadi"],
  ["Muqobil energiya", "quyosh, shamol va suv kabi tugamaydigan energiya manbalari hisoblanadi"]
];
export function makeBio2(add, pick) {
  const cap = x => x[0].toUpperCase() + x.slice(1);
  const G = [["Dominant belgi", "Retsessiv belgi", "Allel", "Gomozigota", "Geterozigota", "Genotip", "Fenotip", "Jinsiy xromosomalar"], ["Mutatsiya", "O'zgaruvchanlik", "Atavizm", "Modifikatsion o'zgaruvchanlik"], ["Tabiiy tanlanish", "Sun'iy tanlanish", "Seleksiya", "Charlz Darvin", "Evolyutsiya", "Tur"], ["Irsiyat", "Gregor Mendel", "O'zgaruvchanlik"], ["Qazilma qoldiqlar", "Rudiment organlar", "Atavizm", "Evolyutsiya"], ["Duragay", "Seleksiya", "Geterozigota", "Gregor Mendel"],
    ["Produtsentlar", "Konsumentlar", "Redutsentlar", "Ekotizim"], ["Abiotik omillar", "Biotik omillar", "Antropogen omillar"], ["Issiqxona effekti", "Kislotali yomg'irlar", "Ozon qatlami", "Orol dengizi fojiasi", "Antropogen omillar"], ["Populyatsiya", "Ekotizim", "Biosfera", "Ekologiya"], ["Simbioz", "Raqobat", "Biotik omillar"], ["Cho'l", "Tundra", "Tropik o'rmonlar", "Moslanish"], ["Chiqindilarni qayta ishlash", "Muqobil energiya"]];
  const clash = (x, y) => G.some(g => g.includes(x) && g.includes(y));
  function go(prefix, t, F) {
    F.forEach(([n, a], i) => { const others = F.filter((f, j) => j !== i && !clash(n, f[0]));
      const wa = []; while (wa.length < 3) { const o = pick(others)[1]; if (!wa.includes(o)) wa.push(o); }
      add(prefix, "biology", t, `${n} haqida qaysi fikr to'g'ri?`, cap(a) + ".", wa.map(x => cap(x) + "."), `${n} ${a}.`);
      const wn = []; while (wn.length < 3) { const o = pick(others)[0]; if (!wn.includes(o)) wn.push(o); }
      add(prefix, "biology", t, `Qaysi biri ${a}?`, n, wn, `${n} ${a}.`); });
  }
  go("bg", "genetics", GEN_F);
  go("be", "ecology", ECO_F);
  const TR = [["No'xat urug'i rangi", "sariq", "yashil"], ["No'xat urug'i shakli", "silliq", "burishgan"], ["Odam ko'zi rangi", "qo'ng'ir", "ko'k"], ["No'xat gulining rangi", "qizil", "oq"], ["Pomidor mevasi rangi", "qizil", "sariq"], ["Odam sochi", "jingalak", "to'g'ri"]];
  const CR = [["AA", "aa", 0, "faqat Aa", "1"], ["Aa", "Aa", 25, "1AA : 2Aa : 1aa", "3:1"], ["Aa", "aa", 50, "1Aa : 1aa", "1:1"], ["AA", "Aa", 0, "1AA : 1Aa", "1"], ["aa", "aa", 100, "faqat aa", "0"], ["AA", "AA", 0, "faqat AA", "1"]];
  TR.forEach(([tr, d, r]) => CR.forEach(([p1, p2, rp, gt, ph]) => {
    const head = `${tr}: ${d} (A) belgi ${r} (a) ustidan dominant. ${p1} × ${p2} chatishtirildi.`;
    const fen = { "1": `Hammasi ${d}`, "0": `Hammasi ${r}`, "3:1": `3 ${d} : 1 ${r}`, "1:1": `1 ${d} : 1 ${r}` };
    add("bx", "biology", "genetics", `${head} Avlodda fenotip bo'yicha nisbat qanday?`, fen[ph], Object.values(fen).filter(x => x !== fen[ph]), `Avlod genotipi: ${gt}. A bor joyda ${d} belgi namoyon bo'ladi, faqat aa da ${r}.`);
    add("bx", "biology", "genetics", `${head} Avlodning necha foizi ${r} bo'ladi?`, `${rp}%`, ["0%", "25%", "50%", "75%", "100%"].filter(x => x !== `${rp}%`).slice(0, 3), `Avlod genotipi: ${gt}. ${r.charAt(0).toUpperCase() + r.slice(1)} belgi faqat aa da ko'rinadi — ${rp}%.`);
  }));
  ["AA", "Aa", "aa"].forEach(g => TR.forEach(([tr, d, r]) => add("bx", "biology", "genetics", `${tr}: ${d} (A) belgi ${r} (a) ustidan dominant. Genotipi ${g} bo'lgan organizmning fenotipi qanday?`, g === "aa" ? cap(r) : cap(d), [g === "aa" ? cap(d) : cap(r), "Oraliq belgi", "Aniqlab bo'lmaydi"], g === "Aa" ? "Aa geterozigotada dominant allel A ustun keladi." : g === "AA" ? "AA — dominant gomozigota." : "aa — retsessiv gomozigota, retsessiv belgi namoyon bo'ladi.")));
}
