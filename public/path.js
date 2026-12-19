// Darsdosh AI — "O'quv yo'li": ketma-ket darslar, XP, yuraklar, seriya
(function () {
  const LESSON_Q = 8, PER_UNIT = 5, MAX_HEARTS = 5, HEART_MS = 30 * 60 * 1000, DAILY_GOAL = 30;
  const EMO = { math: "🔢", physics: "⚛️", english: "🇬🇧", biology: "🧬", chemistry: "⚗️" };
  const COLORS = ["#58cc02", "#1cb0f6", "#ce82ff", "#ff9600", "#ff4b4b", "#2b70c9"];
  const css = `
  #view-path{max-width:760px;margin:0 auto}
  .dl-top{position:sticky;top:0;z-index:5;background:var(--paper,#fff);border:2px solid #e5e5e5;border-radius:16px;padding:10px 14px;display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:16px}
  .dl-subj{display:flex;gap:6px;flex-wrap:wrap;flex:1}
  .dl-subj button{border:2px solid #e5e5e5;background:#fff;border-radius:12px;padding:6px 10px;font-weight:800;font-size:14px;cursor:pointer;color:#4b4b4b}
  .dl-subj button.on{border-color:#1cb0f6;background:#ddf4ff;color:#1899d6}
  .dl-stat{display:flex;align-items:center;gap:4px;font-weight:800;font-size:15px;padding:4px 8px;border-radius:10px}
  .dl-stat.fire{color:#ff9600}.dl-stat.xp{color:#ffc800}.dl-stat.heart{color:#ff4b4b}.dl-stat.gem{color:#1cb0f6}
  .dl-goal{display:flex;align-items:center;gap:10px;border:2px solid #e5e5e5;border-radius:16px;padding:12px 14px;margin-bottom:16px;background:#fff}
  .dl-goal .bar{flex:1;height:16px;border-radius:10px;background:#e5e5e5;overflow:hidden}
  .dl-goal .bar i{display:block;height:100%;background:#ffc800;border-radius:10px;transition:width .5s}
  .dl-tabs{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:14px}
  .dl-tabs button{flex:1 1 30%;border:2px solid #e5e5e5;border-bottom-width:4px;background:#fff;border-radius:14px;padding:10px;font-weight:800;cursor:pointer;color:#777}
  .dl-tabs button.on{color:#fff;background:var(--uc);border-color:rgba(0,0,0,.15)}
  .dl-unit{border-radius:16px;color:#fff;padding:16px 18px;margin:22px 0 8px;display:flex;justify-content:space-between;align-items:center;gap:10px;box-shadow:0 4px 0 rgba(0,0,0,.18)}
  .dl-unit b{display:block;font-size:13px;opacity:.85;text-transform:uppercase;letter-spacing:.5px}.dl-unit span{font-size:18px;font-weight:800}
  .dl-nodes{display:flex;flex-direction:column;align-items:center;gap:16px;padding:10px 0}
  .dl-node{position:relative;width:72px;height:66px;border-radius:50%;border:none;cursor:pointer;font-size:28px;color:#fff;background:var(--nc);box-shadow:0 7px 0 var(--ns);transition:transform .1s}
  .dl-node:active{transform:translateY(5px);box-shadow:0 2px 0 var(--ns)}
  .dl-node.lock{--nc:#e5e5e5;--ns:#b7b7b7;color:#afafaf;cursor:default}
  .dl-node.done{--nc:#ffc800;--ns:#e0a800}
  .dl-node.cur{animation:dlb 1.4s infinite ease-in-out}
  .dl-node.cur::before{content:"";position:absolute;inset:-9px;border-radius:50%;border:5px solid #e5e5e5;border-top-color:var(--nc)}
  .dl-tip{position:absolute;bottom:84px;left:50%;transform:translate(-50%,0);background:#fff;border:2px solid #e5e5e5;color:var(--nc);font-weight:800;font-size:13px;padding:8px 12px;border-radius:12px;white-space:nowrap;animation:dlt 1.4s infinite ease-in-out}
  @keyframes dlt{0%,100%{transform:translate(-50%,0)}50%{transform:translate(-50%,-6px)}}
  @keyframes dlb{0%,100%{transform:translateY(0)}50%{transform:translateY(-6px)}}
  .dl-ov{position:fixed;inset:0;background:#fff;z-index:200;display:flex;flex-direction:column;font-family:inherit}
  .dl-hd{display:flex;align-items:center;gap:14px;padding:18px 20px;max-width:900px;width:100%;margin:0 auto}
  .dl-x{border:none;background:none;font-size:26px;color:#afafaf;cursor:pointer;line-height:1}
  .dl-prog{flex:1;height:16px;background:#e5e5e5;border-radius:10px;overflow:hidden}
  .dl-prog i{display:block;height:100%;background:#58cc02;border-radius:10px;transition:width .4s;box-shadow:inset 0 -4px 0 rgba(0,0,0,.08)}
  .dl-hearts{color:#ff4b4b;font-weight:800;font-size:18px}
  .dl-body{flex:1;overflow:auto;padding:10px 20px 20px;max-width:640px;width:100%;margin:0 auto}
  .dl-combo{color:#ff9600;font-weight:800;font-size:14px;min-height:20px;margin-bottom:6px}
  .dl-q{font-size:24px;font-weight:800;color:#3c3c3c;line-height:1.3;margin:4px 0 22px}
  .dl-kind{color:#ce82ff;font-weight:800;font-size:14px;text-transform:uppercase;letter-spacing:.4px}
  .dl-opts{display:grid;gap:12px}
  .dl-opt{display:flex;align-items:center;gap:14px;text-align:left;border:2px solid #e5e5e5;border-bottom-width:4px;border-radius:16px;background:#fff;padding:14px 16px;font-size:17px;font-weight:600;color:#4b4b4b;cursor:pointer;font-family:inherit}
  .dl-opt .k{width:28px;height:28px;flex:none;border:2px solid #e5e5e5;border-radius:8px;display:grid;place-items:center;font-size:13px;color:#afafaf;font-weight:800}
  .dl-opt.sel{border-color:#84d8ff;background:#ddf4ff;color:#1899d6}.dl-opt.sel .k{border-color:#84d8ff;color:#1899d6}
  .dl-opt.ok{border-color:#58cc02;background:#d7ffb8;color:#58a700}.dl-opt.bad{border-color:#ff4b4b;background:#ffdfe0;color:#ea2b2b}
  .dl-ft{border-top:2px solid #e5e5e5;padding:18px 20px}
  .dl-ft.good{background:#d7ffb8;border-color:#d7ffb8}.dl-ft.wrong{background:#ffdfe0;border-color:#ffdfe0}
  .dl-ftin{max-width:900px;margin:0 auto;display:flex;align-items:center;justify-content:space-between;gap:16px;flex-wrap:wrap}
  .dl-msg b{display:block;font-size:22px}.dl-ft.good .dl-msg{color:#58a700}.dl-ft.wrong .dl-msg{color:#ea2b2b}
  .dl-msg span{font-size:15px;display:block;margin-top:4px;max-width:560px}
  .dl-btn{border:none;border-radius:16px;padding:14px 28px;font-size:16px;font-weight:800;text-transform:uppercase;letter-spacing:.6px;color:#fff;background:#58cc02;box-shadow:0 4px 0 #58a700;cursor:pointer;min-width:160px;font-family:inherit}
  .dl-btn:disabled{background:#e5e5e5;color:#afafaf;box-shadow:0 4px 0 #cfcfcf;cursor:default}
  .dl-btn.red{background:#ff4b4b;box-shadow:0 4px 0 #ea2b2b}.dl-btn.blue{background:#1cb0f6;box-shadow:0 4px 0 #1899d6}
  .dl-btn.ghost{background:#fff;color:#1cb0f6;box-shadow:0 4px 0 #e5e5e5;border:2px solid #e5e5e5}
  .dl-end{text-align:center;padding-top:30px}
  .dl-end h2{font-size:30px;color:#ffc800;margin:10px 0 24px}
  .dl-big{font-size:84px;animation:dlpop .6s ease}
  @keyframes dlpop{0%{transform:scale(.2)}70%{transform:scale(1.15)}100%{transform:scale(1)}}
  .dl-tiles{display:flex;gap:12px;justify-content:center;flex-wrap:wrap}
  .dl-tile{border:2px solid var(--tc);border-radius:16px;min-width:120px;overflow:hidden}
  .dl-tile b{display:block;background:var(--tc);color:#fff;font-size:12px;padding:5px;text-transform:uppercase}
  .dl-tile span{display:block;padding:12px;font-size:22px;font-weight:800;color:var(--tc)}
  .dl-conf{position:fixed;top:-20px;width:10px;height:14px;z-index:201;animation:dlfall linear forwards}
  @keyframes dlfall{to{transform:translateY(110vh) rotate(720deg)}}
  @media (max-width:600px){.dl-q{font-size:20px}.dl-btn{width:100%}.dl-ftin{flex-direction:column;align-items:stretch}}
  `;
  const st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);
  const today = () => new Date().toDateString();
  function D() {
    const d = state.duo || (state.duo = { xp: 0, gems: 50, hearts: MAX_HEARTS, heartsAt: Date.now(), steps: {}, daily: { day: today(), xp: 0 }, subject: "math", topic: {} });
    if (d.daily.day !== today()) d.daily = { day: today(), xp: 0 };
    while (d.hearts < MAX_HEARTS && Date.now() - d.heartsAt >= HEART_MS) { d.hearts++; d.heartsAt += HEART_MS; }
    if (d.hearts >= MAX_HEARTS) d.heartsAt = Date.now();
    return d;
  }
  function pool(s, t) { return BANK.filter(q => q.s === s && q.t === t && !q.ai); }
function steps(s) {
  const topics = Object.keys(SUBJECTS[s].topics), per = {}, out = [];
  topics.forEach(t => { per[t] = Math.floor(pool(s, t).length / LESSON_Q); });
  let u = 0;
  for (let r = 0; topics.some(t => r * PER_UNIT < per[t]); r++) topics.forEach(t => {
    const n = per[t]; if (r * PER_UNIT >= n) return;
    const ls = []; for (let k = 0; k < PER_UNIT && r * PER_UNIT + k < n; k++) ls.push(r * PER_UNIT + k);
    ls.forEach((l, i) => { out.push({ type: "lesson", unit: u, t, r, lesson: l }); if (i === 2) out.push({ type: "chest", unit: u, t, r }); });
    out.push({ type: "review", unit: u, t, r, lessons: ls }); u++;
  });
  return out;
}
function tcolor(s, t) { return COLORS[(Object.keys(SUBJECTS).indexOf(s) * 2 + Object.keys(SUBJECTS[s].topics).indexOf(t)) % COLORS.length]; }
  let audio = null;
  function beep(ok) {
    try {
      audio = audio || new (window.AudioContext || window.webkitAudioContext)();
      const notes = ok ? [660, 880] : [220, 180];
      notes.forEach((f, i) => { const o = audio.createOscillator(), g = audio.createGain(); o.type = ok ? "triangle" : "sawtooth"; o.frequency.value = f;
                               g.gain.setValueAtTime(0.12, audio.currentTime + i * 0.11); g.gain.exponentialRampToValueAtTime(0.001, audio.currentTime + i * 0.11 + 0.18);
                               o.connect(g); g.connect(audio.destination); o.start(audio.currentTime + i * 0.11); o.stop(audio.currentTime + i * 0.11 + 0.2); });
    } catch (e) {}
  }
  function render() {
    const d = D(), s = SUBJECTS[d.subject] ? d.subject : "math", topics = Object.keys(SUBJECTS[s].topics);
  const key = s + ":all", list = steps(s), at = d.steps[key] || 0, curT = (list[Math.min(at, list.length - 1)] || {}).t;
    const goal = Math.min(100, Math.round(100 * d.daily.xp / DAILY_GOAL));
    let html = `<div class="dl-top"><div class="dl-subj">${Object.keys(SUBJECTS).map(k => `<button type="button" data-pa="subj" data-k="${k}" class="${k === s ? "on" : ""}">${EMO[k] || "📘"} ${esc(SUBJECTS[k].name)}</button>`).join("")}</div>
    <span class="dl-stat fire" title="Ketma-ket kunlar">🔥 ${streakDays(state)}</span><span class="dl-stat xp" title="Jami XP">⚡ ${d.xp}</span><span class="dl-stat gem" title="Olmoslar">💎 ${d.gems}</span><span class="dl-stat heart" title="Yuraklar">❤️ ${d.hearts}</span></div>
    <div class="dl-goal"><b style="white-space:nowrap">🎯 Kunlik maqsad</b><div class="bar"><i style="width:${goal}%"></i></div><b style="color:#ffc800">${d.daily.xp}/${DAILY_GOAL} XP</b></div>
    <div class="dl-tabs">${topics.map(k => `<button type="button" data-pa="topic" data-k="${k}" title="Shu mavzuning navbatdagi bo'limiga o'tish" style="--uc:${tcolor(s, k)}" class="${k === curT ? "on" : ""}">${esc(SUBJECTS[s].topics[k])}</button>`).join("")}</div>`;
  let unit = -1, uc = "";
    list.forEach((st, i) => {
      if (st.unit !== unit) {
        if (unit >= 0) html += `</div>`;
      unit = st.unit; uc = tcolor(s, st.t);
      html += `<div class="dl-unit" data-t="${st.t}" data-u="${unit}" style="background:${uc}"><div><b>${unit + 1}-bo'lim${st.r ? ` · ${st.r + 1}-qism` : ""}</b><span>${esc(SUBJECTS[s].topics[st.t])}</span></div><span style="font-size:30px">${EMO[s] || "📘"}</span></div><div class="dl-nodes">`;
      }
      const x = Math.round(Math.sin(i * 0.9) * 70), cls = i < at ? "done" : i === at ? "cur" : "lock";
      const icon = st.type === "chest" ? "🎁" : st.type === "review" ? "🏆" : i < at ? "✔" : "★";
      const tip = i === at ? `<span class="dl-tip">${st.type === "chest" ? "OCHISH" : st.type === "review" ? "BO'LIM SINOVI" : "BOSHLASH"}</span>` : "";
      html += `<button type="button" class="dl-node ${cls}" style="left:${x}px;${cls === "cur" ? `--nc:${uc};--ns:rgba(0,0,0,.25)` : ""}" data-pa="node" data-i="${i}">${tip}${icon}</button>`;
    });
    html += `</div>`;
  if (!list.length) html += `<div class="empty">Bu fan uchun hali savollar yetarli emas.</div>`;
    $("#view-path").innerHTML = html;
    const cur = $("#view-path .dl-node.cur"); if (cur) setTimeout(() => cur.scrollIntoView({ block: "center", behavior: "smooth" }), 60);
  }
  function openNode(i) {
  const d = D(), s = SUBJECTS[d.subject] ? d.subject : "math", key = s + ":all", list = steps(s), at = d.steps[key] || 0;
    if (i > at) return toast("Avval oldingi darslarni tugating", "info");
  const st = list[i]; if (!st) return; const t = st.t;
    if (st.type === "chest") {
      if (i < at) return toast("Bu sandiq allaqachon ochilgan", "info");
      d.gems += 15; d.steps[key] = at + 1; persist(); beep(true); confetti(); toast("Sandiqdan 15 💎 olmos chiqdi!"); return render();
    }
    if (d.hearts <= 0) return noHearts();
    const P = pool(s, t);
    let qs;
    if (st.type === "lesson") qs = P.slice(st.lesson * LESSON_Q, st.lesson * LESSON_Q + LESSON_Q);
    else qs = shuffle(st.lessons.flatMap(l => P.slice(l * LESSON_Q, l * LESSON_Q + LESSON_Q))).slice(0, 10);
    if (i < at) qs = shuffle(qs.slice());
    lesson({ s, t, key, i, replay: i < at, review: st.type === "review", qs });
  }
  let L = null;
  function lesson(o) {
    L = Object.assign(o, { queue: o.qs.map(q => ({ q, order: shuffle([0, 1, 2, 3]) })), done: 0, total: o.qs.length, sel: -1, checked: false, combo: 0, best: 0, first: {}, pickd: {}, mistakes: 0, start: Date.now() });
    const ov = document.createElement("div"); ov.className = "dl-ov"; ov.id = "dlOv"; document.body.appendChild(ov);
    ov.addEventListener("click", onClick); document.addEventListener("keydown", onKey);
    draw();
  }
  function close() { const ov = $("#dlOv"); if (ov) ov.remove(); document.removeEventListener("keydown", onKey); L = null; render(); }
  function draw() {
    const d = D(), it = L.queue[0], q = it.q, ov = $("#dlOv"), pct = Math.round(100 * L.done / L.total);
    const kind = L.review ? "Bo'lim sinovi" : L.first[q.id] === false ? "Avvalgi xato" : "Yangi savol";
    ov.innerHTML = `<div class="dl-hd"><button class="dl-x" type="button" data-pa="quit" title="Chiqish">✕</button><div class="dl-prog"><i style="width:${pct}%"></i></div><span class="dl-hearts">❤️ ${d.hearts}</span></div>
    <div class="dl-body"><div class="dl-combo">${L.combo >= 2 ? `🔥 ${L.combo} TA KETMA-KET!` : ""}</div><div class="dl-kind">${kind}</div><div class="dl-q">${esc(q.q)}</div>
    <div class="dl-opts">${it.order.map((oi, k) => `<button type="button" class="dl-opt" data-pa="pick" data-k="${k}"><span class="k">${k + 1}</span><span>${esc(q.o[oi])}</span></button>`).join("")}</div></div>
    <div class="dl-ft" id="dlFt"><div class="dl-ftin" style="justify-content:flex-end"><button class="dl-btn" type="button" data-pa="check" id="dlCheck" disabled>Tekshirish</button></div></div>`;
    L.sel = -1; L.checked = false;
  }
  function pick(k) { if (!L || L.checked) return; L.sel = k; $$("#dlOv .dl-opt").forEach((b, j) => b.classList.toggle("sel", j === k)); $("#dlCheck").disabled = false; }
  function check(skip) {
    if (!L || L.checked || (L.sel < 0 && !skip)) return;
    const d = D(), it = L.queue[0], q = it.q, right = it.order.indexOf(q.a), ok = !skip && L.sel === right;
    L.checked = true;
    if (!(q.id in L.first)) { L.first[q.id] = ok; L.pickd[q.id] = L.sel >= 0 ? it.order[L.sel] : -1; }
    $$("#dlOv .dl-opt").forEach((b, j) => { b.disabled = true; if (j === right) b.classList.add("ok"); else if (j === L.sel) b.classList.add("bad"); });
    beep(ok);
    if (ok) { L.combo++; L.best = Math.max(L.best, L.combo); }
    else { L.combo = 0; L.mistakes++; if (!L.replay) { d.hearts = Math.max(0, d.hearts - 1); if (d.hearts < MAX_HEARTS && d.hearts === MAX_HEARTS - 1) d.heartsAt = Date.now(); } persist(); }
    const praise = ["Barakalla!", "Zo'r!", "Ajoyib!", "To'g'ri!", "Super!"][Math.floor(Math.random() * 5)];
    const wi = L.sel >= 0 ? it.order[L.sel] : -1, why = !ok && wi >= 0 && q.w && q.w[wi] ? q.w[wi] + " " : "";
    $("#dlFt").className = "dl-ft " + (ok ? "good" : "wrong");
    $("#dlFt").innerHTML = `<div class="dl-ftin"><div class="dl-msg"><b>${ok ? "✔ " + praise : "✖ To'g'ri javob:"}</b><span>${ok ? esc(q.e) : `<b style="font-size:16px;display:inline">${esc(q.o[q.a])}</b><br>${esc(why + q.e)}`}</span></div>
    <button class="dl-btn ${ok ? "" : "red"}" type="button" data-pa="next" id="dlNext">Davom etish</button></div>`;
    $("#dlNext").focus();
    const top = $("#dlOv .dl-hearts"); if (top) top.textContent = "❤️ " + d.hearts;
  }
  function next() {
    if (!L || !L.checked) return;
    const it = L.queue.shift(), ok = $("#dlFt").classList.contains("good");
    if (ok) L.done++; else L.queue.push({ q: it.q, order: shuffle([0, 1, 2, 3]) });
    const d = D();
    if (!L.queue.length) return finish();
    if (d.hearts <= 0 && !L.replay) { const o = L; close(); return noHearts(o); }
    draw();
  }
  function finish() {
    const d = D(), firstDay = !state.history.some(h => new Date(h.date).toDateString() === today());
    const ids = Object.keys(L.first), right = ids.filter(id => L.first[id]).length, acc = Math.round(100 * right / ids.length);
    let xp = L.replay ? 5 : (L.review ? 20 : 10); if (acc === 100) xp += 5; if (L.best >= 5) xp += 3;
    d.xp += xp; d.daily.xp += xp;
    if (!L.replay) { d.steps[L.key] = (d.steps[L.key] || 0) + 1; if (L.review) d.gems += 10; }
    state.history.push({ id: "path-" + Date.now().toString(36), date: Date.now(), subject: L.s, topic: L.t, answers: ids.map(id => ({ id, chosen: L.pickd[id], correct: L.first[id] })), score: right, total: ids.length });
    persist();
    const secs = Math.round((Date.now() - L.start) / 1000), time = `${Math.floor(secs / 60)}:${String(secs % 60).padStart(2, "0")}`;
    const streak = streakDays(state);
    $("#dlOv").innerHTML = `<div class="dl-body dl-end"><div class="dl-big">${acc === 100 ? "🏆" : L.review ? "🎖️" : "⭐"}</div><h2>${acc === 100 ? "Mukammal dars!" : L.review ? "Bo'lim sinovi topshirildi!" : "Dars tugadi!"}</h2>
    <div class="dl-tiles"><div class="dl-tile" style="--tc:#ffc800"><b>Jami XP</b><span>⚡ ${xp}</span></div><div class="dl-tile" style="--tc:#58cc02"><b>Aniqlik</b><span>🎯 ${acc}%</span></div><div class="dl-tile" style="--tc:#1cb0f6"><b>Vaqt</b><span>⏱ ${time}</span></div></div>
    ${firstDay ? `<p style="margin-top:26px;font-size:20px;font-weight:800;color:#ff9600">🔥 ${streak} kunlik seriya! Ertaga ham qaytib keling.</p>` : ""}
    ${d.daily.xp >= DAILY_GOAL && d.daily.xp - xp < DAILY_GOAL ? `<p style="font-size:18px;font-weight:800;color:#58cc02">🎯 Kunlik maqsad bajarildi!</p>` : ""}</div>
    <div class="dl-ft"><div class="dl-ftin" style="justify-content:flex-end"><button class="dl-btn" type="button" data-pa="done">Davom etish</button></div></div>`;
    beep(true); confetti();
  }
  function noHearts() {
    const d = D(), mins = Math.ceil((HEART_MS - (Date.now() - d.heartsAt)) / 60000);
    modal(`<div style="text-align:center"><div style="font-size:64px">💔</div><h3>Yuraklar tugadi</h3><p class="muted">Har ${HEART_MS / 60000} daqiqada 1 ta yurak tiklanadi (keyingisi ~${mins} daqiqada). Yoki 💎 olmoslar evaziga to'ldiring. Tugatilgan darslarni takrorlash yurak sarflamaydi.</p></div>`,
          [["Kutaman", "ghost"], [`To'ldirish (30 💎)`, "primary", () => { const x = D(); if (x.gems < 30) return toast("Olmoslar yetarli emas", "info"); x.gems -= 30; x.hearts = MAX_HEARTS; x.heartsAt = Date.now(); persist(); render(); toast("Yuraklar to'ldirildi ❤️"); }]]);
  }
  function confetti() {
    const c = ["#58cc02", "#ffc800", "#1cb0f6", "#ff4b4b", "#ce82ff"];
    for (let i = 0; i < 40; i++) { const e = document.createElement("i"); e.className = "dl-conf"; e.style.left = Math.random() * 100 + "vw"; e.style.background = c[i % 5]; e.style.animationDuration = 1.2 + Math.random() * 1.5 + "s"; e.style.animationDelay = Math.random() * 0.3 + "s"; document.body.appendChild(e); setTimeout(() => e.remove(), 3200); }
  }
  function onClick(e) {
    const b = e.target.closest("[data-pa]"); if (!b) return; e.stopPropagation();
    const a = b.dataset.pa;
    if (a === "pick") pick(+b.dataset.k);
    else if (a === "check") check(false);
    else if (a === "next") next();
    else if (a === "done") close();
    else if (a === "quit") { if (!L || L.done === 0 || confirm("Darsdan chiqasizmi? Natija saqlanmaydi.")) close(); }
  }
  function onKey(e) {
    if (!L) return;
    if (/^[1-4]$/.test(e.key) && !L.checked) pick(+e.key - 1);
    else if (e.key === "Enter") { e.preventDefault(); if (!$("#dlOv .dl-end")) { if (L.checked) next(); else check(false); } else close(); }
  }
  document.addEventListener("click", e => {
    const b = e.target.closest("#view-path [data-pa]"); if (!b) return; e.stopPropagation();
    const d = D(), a = b.dataset.pa;
    if (a === "subj") { d.subject = b.dataset.k; persist(); render(); }
  else if (a === "topic") {
    const s = SUBJECTS[d.subject] ? d.subject : "math", list = steps(s), at = d.steps[s + ":all"] || 0, cu = (list[Math.min(at, list.length - 1)] || {}).unit || 0;
    const hs = [...$$(`#view-path .dl-unit[data-t="${b.dataset.k}"]`)], h = hs.find(x => +x.dataset.u >= cu) || hs[0];
    if (h) h.scrollIntoView({ block: "start", behavior: "smooth" });
  }
    else if (a === "node") openNode(+b.dataset.i);
  }, true);
  const sec = document.createElement("section"); sec.className = "view"; sec.id = "view-path";
  const first = document.querySelector(".content .view"); first.parentNode.insertBefore(sec, first);
  const nav = document.querySelector('.nav-item[data-view="dashboard"]');
  const nb = document.createElement("button"); nb.className = "nav-item"; nb.dataset.view = "path"; nb.innerHTML = `<span style="width:20px;text-align:center;font-size:17px">🗺️</span>O'quv yo'li<span class="nav-badge" style="background:#58cc02;color:#fff">Yangi</span>`;
  nav.parentNode.insertBefore(nb, nav);
  VIEWS.path = { title: "O'quv yo'li", render };
  setInterval(() => { if (current === "path" && !L) { const h = $("#view-path .dl-stat.heart"); if (h) h.textContent = "❤️ " + D().hearts; } }, 60000);
  const h = location.hash.slice(1);
  if (!h || h === "dashboard" || h === "path") go("path");
})();
