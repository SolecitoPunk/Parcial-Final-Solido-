/*
 * Bloch · app de estudio estilo Duolingo para Física del Estado Sólido.
 * Sin dependencias ni servidor: el progreso se guarda en localStorage.
 */
(function () {
  "use strict";

  const $app = document.getElementById("app");
  const $top = document.getElementById("topbar");
  const TOPICS = window.TOPICS;
  const byId = Object.fromEntries(TOPICS.map((t) => [t.id, t]));
  const ALLQ = TOPICS.flatMap((t) => t.questions);
  const qById = Object.fromEntries(ALLQ.map((q) => [q.id, q]));
  const DAY = 86400000;
  const KEY = "bloch.estadoSolido.v1";

  // ---------------------------------------------------------------- estado
  const todayStr = (d = new Date()) => {
    const z = (n) => String(n).padStart(2, "0");
    return `${d.getFullYear()}-${z(d.getMonth() + 1)}-${z(d.getDate())}`;
  };
  const parseDay = (s) => { const [y, m, d] = s.split("-").map(Number); return new Date(y, m - 1, d); };

  function defaultState() {
    return {
      xp: 0, streak: 0, lastDay: null,
      daily: { date: todayStr(), xp: 0 }, goal: 120,
      examDate: todayStr(new Date(Date.now() + 4 * DAY)),
      q: {}, read: {}, lessonDone: {}, exams: [], sound: true,
    };
  }
  let S;
  try { S = Object.assign(defaultState(), JSON.parse(localStorage.getItem(KEY) || "{}")); }
  catch (e) { S = defaultState(); }
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* modo privado */ } };
  if (S.daily.date !== todayStr()) S.daily = { date: todayStr(), xp: 0 };
  save();

  function addXP(n) {
    if (n <= 0) return;
    const t = todayStr();
    if (S.lastDay !== t) {
      const y = todayStr(new Date(Date.now() - DAY));
      S.streak = S.lastDay === y ? S.streak + 1 : 1;
      S.lastDay = t;
    }
    if (S.daily.date !== t) S.daily = { date: t, xp: 0 };
    S.xp += n; S.daily.xp += n;
    save(); renderTop();
  }

  // ---------------------------------------------- repetición espaciada (Leitner)
  const INTERVAL = [0, 4 * 60e3, 30 * 60e3, 4 * 3600e3, 20 * 3600e3, 2 * DAY];
  const rec = (id) => S.q[id] || { box: 0, due: 0, right: 0, wrong: 0 };
  function grade(id, ok) {
    const r = rec(id);
    if (ok) { r.box = Math.min(5, r.box + 1); r.right++; }
    else { r.box = 1; r.wrong++; }
    r.due = Date.now() + INTERVAL[r.box];
    r.last = Date.now();
    S.q[id] = r; save();
  }
  const mastery = (t) => {
    const s = t.questions.reduce((a, q) => a + Math.min(3, rec(q.id).box), 0);
    return Math.round((100 * s) / (3 * t.questions.length));
  };
  const seenCount = (t) => t.questions.filter((q) => S.q[q.id]).length;
  const dueList = () => ALLQ.filter((q) => { const r = S.q[q.id]; return r && r.due <= Date.now() && r.box < 5; })
    .sort((a, b) => rec(a.id).box - rec(b.id).box || rec(a.id).due - rec(b.id).due);
  const weakList = () => ALLQ.filter((q) => { const r = S.q[q.id]; return r && r.wrong > 0 && r.box <= 2; });

  const shuffle = (arr) => { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = (Math.random() * (i + 1)) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };

  function pickForTopic(t, n) {
    const now = Date.now();
    const due = shuffle(t.questions.filter((q) => S.q[q.id] && rec(q.id).due <= now)).sort((a, b) => rec(a.id).box - rec(b.id).box);
    const fresh = shuffle(t.questions.filter((q) => !S.q[q.id]));
    const rest = shuffle(t.questions.filter((q) => S.q[q.id] && rec(q.id).due > now)).sort((a, b) => rec(a.id).box - rec(b.id).box);
    const out = [];
    for (const q of [...due, ...fresh, ...rest]) { if (!out.includes(q)) out.push(q); if (out.length >= n) break; }
    return out;
  }

  // ---------------------------------------------------------------- sonido
  let actx = null;
  function beep(kind) {
    if (!S.sound) return;
    try {
      actx = actx || new (window.AudioContext || window.webkitAudioContext)();
      const notes = kind === "ok" ? [[660, 0], [880, 0.09]] : kind === "win" ? [[523, 0], [659, 0.1], [784, 0.2], [1046, 0.3]] : [[220, 0], [180, 0.12]];
      notes.forEach(([f, t0]) => {
        const o = actx.createOscillator(), g = actx.createGain();
        o.type = kind === "bad" ? "sawtooth" : "sine"; o.frequency.value = f;
        const t = actx.currentTime + t0;
        g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(kind === "bad" ? 0.05 : 0.12, t + 0.02);
        g.gain.exponentialRampToValueAtTime(0.0001, t + 0.18);
        o.connect(g).connect(actx.destination); o.start(t); o.stop(t + 0.2);
      });
    } catch (e) { /* sin audio */ }
  }

  // ---------------------------------------------------------------- confeti
  const cv = document.getElementById("confetti");
  function confetti() {
    const ctx = cv.getContext("2d");
    cv.width = innerWidth; cv.height = innerHeight;
    const cols = ["#58c4dd", "#f4d35e", "#83c167", "#fc6255", "#a684c9", "#e07ab0"];
    const P = Array.from({ length: 140 }, () => ({
      x: innerWidth / 2 + (Math.random() - 0.5) * 200, y: innerHeight * 0.35,
      vx: (Math.random() - 0.5) * 12, vy: -Math.random() * 12 - 4, r: Math.random() * 6 + 3,
      c: cols[(Math.random() * cols.length) | 0], a: Math.random() * 6, va: (Math.random() - 0.5) * 0.4,
    }));
    let frames = 0;
    const step = () => {
      ctx.clearRect(0, 0, cv.width, cv.height);
      P.forEach((p) => { p.vy += 0.32; p.x += p.vx; p.y += p.vy; p.a += p.va; ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.a); ctx.fillStyle = p.c; ctx.fillRect(-p.r, -p.r / 2, p.r * 2, p.r); ctx.restore(); });
      if (++frames < 150) requestAnimationFrame(step); else ctx.clearRect(0, 0, cv.width, cv.height);
    };
    step();
  }

  // ---------------------------------------------------------------- mascota
  let mid = 0;
  function mascot(mood = "happy", cls = "") {
    const id = "mg" + mid++;
    const mouth = { happy: "M38 60 Q50 72 62 60", sad: "M39 67 Q50 57 61 67", think: "M42 64 L58 62", wow: "M46 62 Q50 70 54 62 Q50 58 46 62" }[mood];
    const px = mood === "think" ? 2.5 : 0, py = mood === "sad" ? 2 : mood === "think" ? -2 : 0;
    return `<svg class="mascot ${cls}" viewBox="0 0 100 100" aria-hidden="true">
      <defs><radialGradient id="${id}" cx="38%" cy="32%" r="70%"><stop offset="0" stop-color="#a8e8f6"/><stop offset="1" stop-color="#1f8fb0"/></radialGradient></defs>
      <ellipse cx="50" cy="54" rx="46" ry="15" fill="none" stroke="#f4d35e" stroke-width="2.4" transform="rotate(-18 50 54)" opacity=".85"/>
      <circle cx="50" cy="50" r="31" fill="url(#${id})"/>
      <circle cx="39" cy="45" r="8.5" fill="#fff"/><circle cx="61" cy="45" r="8.5" fill="#fff"/>
      <circle cx="${40 + px}" cy="${46 + py}" r="4.3" fill="#0d1117"/><circle cx="${62 + px}" cy="${46 + py}" r="4.3" fill="#0d1117"/>
      <circle cx="${41.5 + px}" cy="${44.5 + py}" r="1.4" fill="#fff"/><circle cx="${63.5 + px}" cy="${44.5 + py}" r="1.4" fill="#fff"/>
      <path d="${mouth}" stroke="#0d1117" stroke-width="3" fill="${mood === "wow" ? "#0d1117" : "none"}" stroke-linecap="round"/>
      <text x="74" y="30" font-size="13" font-family="Georgia,serif" font-style="italic" fill="#f4d35e">e⁻</text>
      <circle cx="9" cy="66" r="3.4" fill="#f4d35e"><animateTransform attributeName="transform" type="rotate" from="0 50 52" to="360 50 52" dur="6s" repeatCount="indefinite"/></circle>
    </svg>`;
  }

  // ---------------------------------------------------------------- barra superior
  function renderTop() {
    const pct = Math.min(100, Math.round((100 * S.daily.xp) / S.goal));
    $top.innerHTML = `
      <button class="brand" data-go="#/">${mascot("happy", "").replace('class="mascot ', 'style="width:34px;height:34px" class="')}<span>Bloch</span><small>Estado Sólido · parcial</small></button>
      <span class="spacer"></span>
      <span class="chip fire" title="Racha de días estudiando">🔥 ${S.streak}</span>
      <span class="chip xp" title="Experiencia total">⚡ ${S.xp}</span>
      <span class="chip goal" title="Meta diaria">🎯 ${pct}%</span>
      <button class="icon-btn" id="sndBtn" title="Sonido">${S.sound ? "🔊" : "🔇"}</button>
      <button class="icon-btn" data-go="#/ajustes" title="Ajustes">⚙</button>`;
    $top.querySelector("#sndBtn").onclick = () => { S.sound = !S.sound; save(); renderTop(); };
    $top.querySelectorAll("[data-go]").forEach((b) => (b.onclick = () => go(b.dataset.go)));
  }

  // ---------------------------------------------------------------- utilidades
  function go(h) { if (location.hash === h) render(); else location.hash = h; }
  function bindGo(root = $app) { root.querySelectorAll("[data-go]").forEach((b) => (b.onclick = () => go(b.dataset.go))); }
  const fmtDate = (d) => d.toLocaleDateString("es-CO", { weekday: "long", day: "numeric", month: "long" });
  const dayNames = ["Día 1", "Día 2", "Día 3", "Día 4"];

  function planInfo() {
    const exam = parseDay(S.examDate);
    const start = new Date(exam.getTime() - 4 * DAY);
    const today = parseDay(todayStr());
    const idx = Math.floor((today - start) / DAY) + 1; // 1..4 = días de estudio
    const left = Math.round((exam - today) / DAY);
    return { exam, start, idx, left };
  }

  function nextStep() {
    for (const t of TOPICS) {
      if (!S.lessonDone[t.id]) return { t, kind: "lesson" };
      if (seenCount(t) < t.questions.length * 0.5) return { t, kind: "practice" };
    }
    const due = dueList();
    if (due.length >= 5) return { kind: "review" };
    const weakest = TOPICS.slice().sort((a, b) => mastery(a) - mastery(b))[0];
    return { t: weakest, kind: "practice" };
  }

  // ================================================================== INICIO
  function screenHome() {
    const P = planInfo();
    const ns = nextStep();
    const due = dueList().length;
    let msg;
    if (P.left > 0) msg = `Faltan <b class="hl">${P.left} día${P.left === 1 ? "" : "s"}</b> para el parcial (${fmtDate(P.exam)}).`;
    else if (P.left === 0) msg = `<b class="hl">¡Hoy es el parcial!</b> Haz un repaso corto de tus errores y confía en lo estudiado.`;
    else msg = `El parcial ya pasó. Puedes seguir repasando o cambiar la fecha en ⚙.`;
    const nsText = ns.kind === "lesson" ? `Aprender: ${ns.t.title}` : ns.kind === "practice" ? `Practicar: ${ns.t.title}` : `Repaso inteligente (${due} pendientes)`;
    const nsGo = ns.kind === "lesson" ? `#/leccion/${ns.t.id}/0` : ns.kind === "practice" ? `#/practica/${ns.t.id}` : "#/repaso";

    const days = [1, 2, 3, 4].map((d) => {
      const date = new Date(P.start.getTime() + (d - 1) * DAY);
      const ts = TOPICS.filter((t) => t.day === d);
      const done = ts.length && ts.every((t) => mastery(t) >= 70);
      const tags = ts.map((t) => `<span class="tag ${mastery(t) >= 70 ? "ok" : ""}">${t.icon} ${t.title} · ${mastery(t)}%</span>`).join("");
      const extra = d === 4 ? `<span class="tag">📝 Simulacro completo</span><span class="tag">🔁 Repaso de errores</span>` : "";
      return `<div class="day ${P.idx === d ? "today" : ""} ${done ? "done" : ""}">
        <h4>${dayNames[d - 1]} ${P.idx === d ? "· hoy" : ""}</h4>
        <div class="small muted">${fmtDate(date)}</div>
        <div class="tags">${tags}${extra}</div></div>`;
    }).join("");

    const path = [1, 2, 3, 4].map((d) => {
      const ts = TOPICS.filter((t) => t.day === d);
      const head = `<div class="unit-head" style="background:${["#58c4dd", "#e1a158", "#f4d35e", "#83c167"][d - 1]}">
        <div>${dayNames[d - 1]}<small>${["Bandas, semiconductores y DFT", "Magnetismo", "Orden, dieléctricos y superconductividad", "Óptica, topología y simulacro"][d - 1]}</small></div>
        <span>${ts.map((t) => t.icon).join(" ")}</span></div>`;
      const nodes = ts.map((t, i) => {
        const m = mastery(t);
        const offset = [0, 70, -70, 40, -40][i % 5];
        const R = 46, C = 2 * Math.PI * R;
        return `<div class="node-wrap" style="transform:translateX(${offset}px)">
          <button class="node" style="background:${t.color}" data-go="#/tema/${t.id}" aria-label="${t.title}">
            <svg class="ring" viewBox="0 0 102 102"><circle cx="51" cy="51" r="${R}" fill="none" stroke="#232c38" stroke-width="6"/>
            <circle cx="51" cy="51" r="${R}" fill="none" stroke="#f4d35e" stroke-width="6" stroke-linecap="round" stroke-dasharray="${(C * m) / 100} ${C}" transform="rotate(-90 51 51)"/></svg>
            <span>${t.icon}</span>${m >= 85 ? '<span class="crown">👑</span>' : ""}
          </button>
          <div class="node-label">${t.title}<span class="muted">${m}% dominado · ${t.questions.length} preguntas</span></div></div>`;
      }).join("");
      return head + nodes;
    }).join("");

    $app.innerHTML = `
      <section class="hero">
        ${mascot(P.left <= 1 ? "wow" : "happy", "bounce")}
        <div class="bubble">
          <h2 style="margin-bottom:4px">¡Hola! Soy Bloch, tu electrón de estudio.</h2>
          <div>${msg} Tienes <b>${ALLQ.length}</b> preguntas de <b>${TOPICS.length}</b> temas sacados de las presentaciones del repositorio.</div>
        </div>
      </section>
      <div class="card">
        <div class="row" style="justify-content:space-between"><h3 style="margin:0">Plan de 4 días</h3><span class="small muted">Meta: ≥ 70 % en cada tema</span></div>
        <div class="countdown">${days}</div>
      </div>
      <div class="quick">
        <button class="q" data-go="${nsGo}"><span class="ico">▶️</span><b>Continuar</b><span>${nsText}</span></button>
        <button class="q" data-go="#/repaso"><span class="ico">🔁</span><b>Repaso inteligente</b><span>${due ? `${due} preguntas te toca repasar ya` : "Lo que fallaste vuelve en el momento justo"}</span></button>
        <button class="q" data-go="#/simulacro"><span class="ico">📝</span><b>Simulacro de parcial</b><span>Opción múltiple con tiempo y nota de 0 a 5</span></button>
        <button class="q" data-go="#/formulario"><span class="ico">📐</span><b>Formulario</b><span>Todas las fórmulas clave en una página</span></button>
      </div>
      <h2>Camino de estudio</h2>
      <div class="path">${path}</div>
      ${S.exams.length ? `<div class="card"><h3>Tus simulacros</h3>${S.exams.slice(-5).reverse().map((e) => `<div class="row" style="justify-content:space-between;border-bottom:1px solid var(--line);padding:6px 0"><span>${new Date(e.t).toLocaleString("es-CO", { dateStyle: "medium", timeStyle: "short" })}</span><span>${e.ok}/${e.n}</span><b class="${e.nota >= 3 ? "hg" : "hr"}">${e.nota.toFixed(1)}</b></div>`).join("")}</div>` : ""}
      <p class="small muted" style="margin-top:22px">Contenido basado en las presentaciones del repositorio: ${TOPICS.map((t) => t.source.split(" (")[0]).join(" · ")}.</p>`;
    bindGo();
  }

  // ================================================================== TEMA
  function screenTopic(id) {
    const t = byId[id]; if (!t) return go("#/");
    const m = mastery(t);
    const read = (S.read[id] || []).length;
    const weak = t.questions.filter((q) => rec(q.id).wrong > 0 && rec(q.id).box <= 2).length;
    $app.innerHTML = `
      <button class="btn ghost sm" data-go="#/">← Inicio</button>
      <div class="topic-head" style="margin-top:14px">
        <div class="topic-icon" style="background:${t.color}">${t.icon}</div>
        <div style="flex:1">
          <h1 style="margin:0">${t.title}</h1>
          <div class="small muted">Fuente: ${t.source}</div>
          <div class="progress" style="margin-top:8px"><div style="width:${m}%"></div></div>
          <div class="small muted" style="margin-top:4px">${m}% dominado · ${seenCount(t)}/${t.questions.length} preguntas vistas</div>
        </div>
      </div>
      <div class="mode-list">
        <button class="mode" data-go="#/leccion/${id}/0"><span class="ico">📖</span><div><b>Aprender</b><span>${t.cards.length} tarjetas con animaciones interactivas (${read}/${t.cards.length} leídas)</span></div></button>
        <button class="mode" data-go="#/practica/${id}"><span class="ico">🎯</span><div><b>Practicar</b><span>10 preguntas: primero las que te tocan, luego las nuevas</span></div></button>
        <button class="mode" data-go="#/dominar/${id}"><span class="ico">🏆</span><div><b>Dominar el tema</b><span>Las ${t.questions.length} preguntas del tema, las más débiles primero</span></div></button>
        ${weak ? `<button class="mode" data-go="#/errores/${id}"><span class="ico">🩹</span><div><b>Mis errores</b><span>${weak} preguntas que fallaste recientemente</span></div></button>` : ""}
        <button class="mode" data-go="#/formulario/${id}"><span class="ico">📐</span><div><b>Fórmulas del tema</b><span>${t.formulas.length} fórmulas clave</span></div></button>
      </div>`;
    bindGo();
  }

  // ================================================================== LECCIÓN
  function screenLesson(id, idx) {
    const t = byId[id]; if (!t) return go("#/");
    idx = Math.max(0, Math.min(t.cards.length - 1, idx | 0));
    const c = t.cards[idx];
    const read = new Set(S.read[id] || []);
    if (!read.has(idx)) { read.add(idx); S.read[id] = [...read]; save(); addXP(2); }
    const last = idx === t.cards.length - 1;
    if (last && read.size === t.cards.length && !S.lessonDone[id]) { S.lessonDone[id] = true; save(); addXP(15); setTimeout(confetti, 200); beep("win"); }
    $app.innerHTML = `
      <div class="lesson-top">
        <button class="close-x" data-go="#/tema/${id}" title="Salir">×</button>
        <div class="progress blue"><div style="width:${(100 * (idx + 1)) / t.cards.length}%"></div></div>
        <span class="small muted">${idx + 1}/${t.cards.length}</span>
      </div>
      <article class="concept">
        <div class="small muted" style="margin-bottom:4px">${t.icon} ${t.title}</div>
        <h2>${c.title}</h2>
        <div class="body">${c.body}</div>
        <div id="vizHost"></div>
      </article>
      <div class="lesson-nav">
        <button class="btn ghost" ${idx === 0 ? "disabled" : ""} data-go="#/leccion/${id}/${idx - 1}">← Anterior</button>
        ${last ? `<button class="btn green" data-go="#/practica/${id}">¡A practicar! →</button>` : `<button class="btn" data-go="#/leccion/${id}/${idx + 1}">Siguiente →</button>`}
      </div>`;
    if (c.viz && VIZ.registry[c.viz]) VIZ.registry[c.viz](document.getElementById("vizHost"));
    bindGo();
    window.scrollTo(0, 0);
  }

  // ================================================================== QUIZ
  let session = null;

  function startQuiz(title, qs, opts = {}) {
    if (!qs.length) { toastEmpty(); return; }
    session = {
      title, back: opts.back || "#/", mode: opts.mode || "practice",
      items: qs.map((q) => ({ q, order: shuffle([0, 1, 2, 3]), requeued: false })),
      idx: 0, ok: 0, answered: 0, combo: 0, best: 0, xp: 0, mistakes: [], t0: Date.now(),
      firstTry: new Map(),
    };
    replaceRoute("#/quiz");
  }
  function toastEmpty() {
    $app.innerHTML = `<div class="result">${mascot("happy")}<h2>¡Nada pendiente por ahora!</h2><p class="muted">No hay preguntas en esta lista. Practica un tema nuevo o vuelve más tarde.</p><button class="btn" data-go="#/">Volver al inicio</button></div>`;
    bindGo();
  }

  function screenQuiz() {
    if (!session) return go("#/");
    const s = session;
    if (s.idx >= s.items.length) return screenResult();
    const it = s.items[s.idx];
    const q = it.q, t = byId[q.topic];
    const correctPos = it.order.indexOf(q.a);
    let sel = null, checked = false;
    const keys = ["A", "B", "C", "D"];
    $app.innerHTML = `
      <div class="lesson-top">
        <button class="close-x" data-go="${s.back}" title="Salir">×</button>
        <div class="progress"><div style="width:${(100 * s.idx) / s.items.length}%"></div></div>
        <span class="combo">${s.combo >= 2 ? `🔥 ×${s.combo}` : ""}</span>
      </div>
      <div class="quiz-meta"><span style="color:${t.color}">${t.icon} ${t.title}</span>${it.requeued ? " · <span class='hl'>segunda oportunidad</span>" : ""}<span style="margin-left:auto">${s.idx + 1}/${s.items.length}</span></div>
      <div class="quiz-q">${q.q}</div>
      <div class="opts">${it.order.map((oi, k) => `<button class="opt" data-k="${k}"><span class="k">${keys[k]}</span><span>${q.o[oi]}</span></button>`).join("")}</div>
      <div style="height:180px"></div>
      <div class="check-bar" id="checkBar"><div class="inner">
        <button class="btn ghost" id="skipBtn">No sé</button>
        <button class="btn green" id="checkBtn" disabled>Comprobar</button></div></div>
      <div class="feedback" id="fb"><div class="inner"><div style="width:64px">${""}</div>
        <div class="msg"><h3 id="fbTitle"></h3><div class="exp" id="fbExp"></div></div>
        <button class="btn" id="contBtn">Continuar</button></div></div>`;
    const opts = [...$app.querySelectorAll(".opt")];
    const checkBtn = document.getElementById("checkBtn");
    const choose = (k) => {
      if (checked) return;
      sel = k; opts.forEach((o, i) => o.classList.toggle("sel", i === k)); checkBtn.disabled = false;
    };
    opts.forEach((o, k) => (o.onclick = () => choose(k)));
    const check = (skip) => {
      if (checked) return;
      if (!skip && sel === null) return;
      checked = true;
      const ok = !skip && sel === correctPos;
      opts.forEach((o, i) => { o.disabled = true; if (i === correctPos) o.classList.add("right"); else if (i === sel) o.classList.add("wrong"); });
      const first = !s.firstTry.has(q.id);
      if (first) { s.firstTry.set(q.id, ok); grade(q.id, ok); s.answered++; if (ok) s.ok++; }
      if (ok) {
        s.combo++; s.best = Math.max(s.best, s.combo);
        const gain = 10 + Math.min(10, 2 * Math.max(0, s.combo - 2));
        s.xp += gain; addXP(gain); beep("ok");
      } else {
        s.combo = 0; beep("bad");
        if (first) s.mistakes.push(q);
        if (s.mode !== "exam" && !it.requeued) s.items.push({ q, order: shuffle([0, 1, 2, 3]), requeued: true });
      }
      const fb = document.getElementById("fb");
      fb.classList.add("show", ok ? "ok" : "bad");
      fb.querySelector(".inner > div").innerHTML = mascot(ok ? "happy" : "sad").replace('class="mascot ', 'style="width:64px;height:64px" class="');
      document.getElementById("fbTitle").textContent = ok ? ["¡Excelente!", "¡Correcto!", "¡Así se hace!", "¡Bien!"][(Math.random() * 4) | 0] : skip ? "Esta era la respuesta:" : "No exactamente…";
      document.getElementById("fbExp").innerHTML = (ok ? "" : `<b>Correcta:</b> ${q.o[q.a]}<br>`) + q.e;
      document.getElementById("checkBar").style.display = "none";
      document.getElementById("contBtn").focus();
    };
    checkBtn.onclick = () => check(false);
    document.getElementById("skipBtn").onclick = () => check(true);
    document.getElementById("contBtn").onclick = () => { s.idx++; screenQuiz(); window.scrollTo(0, 0); };
    bindGo();
    keyHandler = (e) => {
      if (e.target.tagName === "INPUT") return;
      const n = "1234".indexOf(e.key), l = "abcd".indexOf(e.key.toLowerCase());
      if (!checked && (n >= 0 || l >= 0)) choose(n >= 0 ? n : l);
      else if (e.key === "Enter") { e.preventDefault(); checked ? document.getElementById("contBtn").click() : check(false); }
    };
  }

  function screenResult() {
    const s = session;
    const pct = s.answered ? Math.round((100 * s.ok) / s.answered) : 0;
    const secs = Math.round((Date.now() - s.t0) / 1000);
    if (pct >= 70) { confetti(); beep("win"); }
    const mood = pct >= 80 ? "happy" : pct >= 50 ? "think" : "sad";
    const msg = pct >= 90 ? "¡Dominio total! Estás listo para el parcial en esto." : pct >= 70 ? "¡Muy bien! Un repaso más y queda sólido." : pct >= 50 ? "Vas bien. Repasa los errores: vuelven en unos minutos." : "Este tema necesita otra vuelta. Lee las tarjetas y vuelve a intentar.";
    $app.innerHTML = `<div class="result">
      ${mascot(mood, "bounce")}
      <h2>${s.title}</h2>
      <div class="big">${pct}%</div>
      <p class="muted">${msg}</p>
      <div class="stats3">
        <div class="stat y"><b>+${s.xp}</b><span>XP</span></div>
        <div class="stat g"><b>${s.ok}/${s.answered}</b><span>al primer intento</span></div>
        <div class="stat b"><b>${Math.floor(secs / 60)}:${String(secs % 60).padStart(2, "0")}</b><span>tiempo · mejor racha ${s.best}</span></div>
      </div>
      <div class="row" style="justify-content:center">
        ${s.mistakes.length ? `<button class="btn yellow" id="redoBtn">Repetir mis ${s.mistakes.length} errores</button>` : ""}
        <button class="btn" data-go="${s.back}">Continuar</button>
      </div>
      ${s.mistakes.length ? `<h3 style="margin-top:28px">Para repasar</h3>${s.mistakes.map((q) => `<div class="review-item bad"><div class="q">${q.q}</div><div class="a"><b class="hg">✓</b> ${q.o[q.a]}</div><div class="e">${q.e}</div></div>`).join("")}` : ""}
    </div>`;
    const redo = document.getElementById("redoBtn");
    if (redo) redo.onclick = () => startQuiz("Repaso de errores", shuffle(s.mistakes), { back: s.back });
    bindGo();
  }

  // ================================================================== SIMULACRO
  let exam = null;

  function screenExamSetup() {
    const counts = [20, 40, 60];
    $app.innerHTML = `
      <button class="btn ghost sm" data-go="#/">← Inicio</button>
      <div class="hero" style="margin-top:16px">${mascot("think")}<div class="bubble">
        <h2 style="margin-bottom:4px">Simulacro de parcial</h2>
        <div>Preguntas de opción múltiple mezcladas de los ${TOPICS.length} temas, en proporción a cada tema. Sin retroalimentación hasta entregar, como en el examen real. Al final verás tu nota de 0 a 5 y el desglose por tema.</div></div></div>
      <div class="card">
        <h3>Configura</h3>
        <div class="row" id="nSel">${counts.map((n) => `<button class="btn ghost" data-n="${n}">${n} preguntas · ${Math.round(n * 1.5)} min</button>`).join("")}</div>
        <p class="small muted" style="margin-top:12px">Incluir temas:</p>
        <div class="row" id="tSel">${TOPICS.map((t) => `<label class="tag" style="cursor:pointer;font-size:13px;padding:5px 10px"><input type="checkbox" value="${t.id}" checked> ${t.icon} ${t.title}</label>`).join("")}</div>
      </div>`;
    bindGo();
    $app.querySelectorAll("[data-n]").forEach((b) => (b.onclick = () => {
      const n = +b.dataset.n;
      const ids = [...$app.querySelectorAll("#tSel input:checked")].map((i) => i.value);
      if (!ids.length) return;
      const pool = ids.map((id) => byId[id]);
      const total = pool.reduce((a, t) => a + t.questions.length, 0);
      let qs = [];
      pool.forEach((t) => {
        const k = Math.max(1, Math.round((n * t.questions.length) / total));
        // prioriza las preguntas menos vistas para no repetir siempre las mismas
        const ranked = shuffle(t.questions).sort((a, b) => (rec(a.id).right + rec(a.id).wrong) - (rec(b.id).right + rec(b.id).wrong));
        qs.push(...ranked.slice(0, k));
      });
      qs = shuffle(qs).slice(0, n);
      exam = { qs: qs.map((q) => ({ q, order: shuffle([0, 1, 2, 3]), ans: null, flag: false })), idx: 0, end: Date.now() + n * 90e3, n, done: false };
      go("#/examen");
    }));
  }
  function replaceRoute(h) { if (location.hash === h) render(); else location.replace(h); }

  let timerId = 0;
  function screenExam() {
    if (!exam) return go("#/simulacro");
    if (exam.done) return screenExamResult();
    const e = exam, it = e.qs[e.idx], q = it.q, t = byId[q.topic];
    const keys = ["A", "B", "C", "D"];
    $app.innerHTML = `
      <div class="exam-bar">
        <button class="close-x" id="quitExam" title="Abandonar">×</button>
        <div class="progress blue" style="flex:1"><div style="width:${(100 * e.qs.filter((x) => x.ans !== null).length) / e.n}%"></div></div>
        <span class="timer" id="timer"></span>
      </div>
      <div class="quiz-meta"><span>Pregunta ${e.idx + 1} de ${e.n}</span><span style="margin-left:auto;color:${t.color}">${t.icon} ${t.title}</span></div>
      <div class="quiz-q">${q.q}</div>
      <div class="opts">${it.order.map((oi, k) => `<button class="opt ${it.ans === k ? "sel" : ""}" data-k="${k}"><span class="k">${keys[k]}</span><span>${q.o[oi]}</span></button>`).join("")}</div>
      <div class="qdots">${e.qs.map((x, i) => `<button data-i="${i}" class="${x.ans !== null ? "ans" : ""} ${i === e.idx ? "cur" : ""} ${x.flag ? "flag" : ""}">${i + 1}</button>`).join("")}</div>
      <div class="row" style="justify-content:space-between">
        <button class="btn ghost sm" id="prevQ" ${e.idx === 0 ? "disabled" : ""}>← Anterior</button>
        <button class="btn ghost sm" id="flagQ">${it.flag ? "Quitar marca" : "🚩 Marcar para revisar"}</button>
        ${e.idx < e.n - 1 ? `<button class="btn sm" id="nextQ">Siguiente →</button>` : `<button class="btn green sm" id="submitQ">Entregar</button>`}
      </div>
      <div style="margin-top:22px;text-align:right"><button class="btn yellow sm" id="submitAll">Entregar simulacro</button></div>`;
    const move = (i) => { e.idx = Math.max(0, Math.min(e.n - 1, i)); screenExam(); };
    $app.querySelectorAll(".opt").forEach((o) => (o.onclick = () => { it.ans = +o.dataset.k; if (e.idx < e.n - 1) setTimeout(() => move(e.idx + 1), 180); else screenExam(); }));
    $app.querySelectorAll(".qdots button").forEach((b) => (b.onclick = () => move(+b.dataset.i)));
    const pv = document.getElementById("prevQ"); if (pv) pv.onclick = () => move(e.idx - 1);
    const nx = document.getElementById("nextQ"); if (nx) nx.onclick = () => move(e.idx + 1);
    document.getElementById("flagQ").onclick = () => { it.flag = !it.flag; screenExam(); };
    const submit = () => {
      const missing = e.qs.filter((x) => x.ans === null).length;
      if (missing && !confirm(`Tienes ${missing} preguntas sin responder. ¿Entregar de todos modos?`)) return;
      finishExam();
    };
    const sb = document.getElementById("submitQ"); if (sb) sb.onclick = submit;
    document.getElementById("submitAll").onclick = submit;
    document.getElementById("quitExam").onclick = () => { if (confirm("¿Abandonar el simulacro? Se perderán las respuestas.")) { exam = null; go("#/"); } };
    const tick = () => {
      const el = document.getElementById("timer"); if (!el) return;
      const left = Math.max(0, e.end - Date.now());
      const m = Math.floor(left / 60000), sec = Math.floor((left % 60000) / 1000);
      el.textContent = `⏱ ${m}:${String(sec).padStart(2, "0")}`;
      el.classList.toggle("low", left < 120000);
      if (left <= 0) { finishExam(); return; }
    };
    clearInterval(timerId); tick(); timerId = setInterval(tick, 500);
    keyHandler = (ev) => {
      const n = "1234".indexOf(ev.key), l = "abcd".indexOf(ev.key.toLowerCase());
      if (n >= 0 || l >= 0) { it.ans = n >= 0 ? n : l; screenExam(); }
      else if (ev.key === "ArrowRight") move(e.idx + 1);
      else if (ev.key === "ArrowLeft") move(e.idx - 1);
    };
  }

  function finishExam() {
    clearInterval(timerId);
    const e = exam; if (!e || e.done) return;
    e.done = true;
    let ok = 0;
    e.qs.forEach((x) => {
      const right = x.ans !== null && x.order[x.ans] === x.q.a;
      x.right = right; if (right) ok++;
      grade(x.q.id, right);
    });
    e.ok = ok;
    e.nota = Math.round((50 * ok) / e.n) / 10;
    S.exams.push({ t: Date.now(), ok, n: e.n, nota: e.nota }); save();
    addXP(5 * ok);
    go("#/examen");
  }

  function screenExamResult() {
    const e = exam;
    const per = {};
    e.qs.forEach((x) => { const k = x.q.topic; per[k] = per[k] || { ok: 0, n: 0 }; per[k].n++; if (x.right) per[k].ok++; });
    if (e.nota >= 3) { confetti(); beep("win"); }
    const rows = Object.entries(per).sort((a, b) => a[1].ok / a[1].n - b[1].ok / b[1].n).map(([k, v]) => {
      const t = byId[k], p = Math.round((100 * v.ok) / v.n);
      return `<div class="row" style="gap:10px;margin-bottom:8px"><span style="width:230px">${t.icon} ${t.title}</span>
        <div class="progress" style="flex:1;min-width:120px"><div style="width:${p}%;background:${p >= 60 ? "var(--green)" : "var(--red)"}"></div></div>
        <span class="small" style="width:60px;text-align:right">${v.ok}/${v.n}</span>
        ${p < 60 ? `<button class="btn sm ghost" data-go="#/tema/${k}">Repasar</button>` : ""}</div>`;
    }).join("");
    const wrong = e.qs.filter((x) => !x.right);
    $app.innerHTML = `<div class="result">
      ${mascot(e.nota >= 4 ? "happy" : e.nota >= 3 ? "think" : "sad", "bounce")}
      <h2>Resultado del simulacro</h2>
      <div class="big" style="color:${e.nota >= 3 ? "var(--green)" : "var(--red)"}">${e.nota.toFixed(1)}</div>
      <p class="muted">${e.ok} de ${e.n} correctas · ${e.nota >= 3 ? "aprobado" : "por debajo de 3,0"}</p>
      <div class="card" style="text-align:left;margin:20px 0"><h3>Desglose por tema (de más débil a más fuerte)</h3>${rows}</div>
      <div class="row" style="justify-content:center">
        ${wrong.length ? `<button class="btn yellow" id="practWrong">Practicar mis ${wrong.length} errores</button>` : ""}
        <button class="btn ghost" data-go="#/simulacro">Otro simulacro</button>
        <button class="btn" data-go="#/">Inicio</button>
      </div>
      <h3 style="margin-top:28px;text-align:left">Revisión completa</h3>
      ${e.qs.map((x, i) => `<div class="review-item ${x.right ? "ok" : "bad"}">
        <div class="q">${i + 1}. ${x.q.q}</div>
        ${x.right ? "" : `<div class="a"><b class="hr">Tu respuesta:</b> ${x.ans === null ? "<i>sin responder</i>" : x.q.o[x.order[x.ans]]}</div>`}
        <div class="a"><b class="hg">Correcta:</b> ${x.q.o[x.q.a]}</div>
        <div class="e">${x.q.e}</div></div>`).join("")}
    </div>`;
    const pw = document.getElementById("practWrong");
    if (pw) pw.onclick = () => startQuiz("Errores del simulacro", shuffle(wrong.map((x) => x.q)), { back: "#/" });
    bindGo();
  }

  // ================================================================== FORMULARIO
  function screenFormulas(onlyId) {
    const list = onlyId ? [byId[onlyId]].filter(Boolean) : TOPICS;
    $app.innerHTML = `
      <div class="row" style="justify-content:space-between">
        <button class="btn ghost sm" data-go="${onlyId ? `#/tema/${onlyId}` : "#/"}">← Volver</button>
        <button class="btn ghost sm" onclick="window.print()">🖨 Imprimir</button>
      </div>
      <h1 style="margin-top:14px">Formulario${onlyId ? ": " + list[0].title : ""}</h1>
      ${list.map((t) => `<section class="formula-topic"><h3><span class="topic-icon" style="width:34px;height:34px;font-size:17px;border-radius:10px;background:${t.color}">${t.icon}</span>${t.title}</h3>
        <div class="formula-list">${t.formulas.map(([n, x]) => `<div class="f"><span class="n">${n}</span><span class="x">${x}</span></div>`).join("")}</div></section>`).join("")}`;
    bindGo();
  }

  // ================================================================== AJUSTES
  function screenSettings() {
    $app.innerHTML = `
      <button class="btn ghost sm" data-go="#/">← Inicio</button>
      <h1 style="margin-top:14px">Ajustes</h1>
      <div class="card" style="display:grid;gap:16px">
        <label>Fecha del parcial<br><input type="date" id="exDate" value="${S.examDate}" style="font:inherit;padding:8px;border-radius:10px;border:1px solid var(--line);background:var(--panel2);color:var(--text)"></label>
        <label>Meta diaria de XP<br><input type="number" id="goal" min="30" max="1000" step="10" value="${S.goal}" style="font:inherit;padding:8px;border-radius:10px;border:1px solid var(--line);background:var(--panel2);color:var(--text);width:120px"></label>
        <div class="row"><button class="btn green" id="saveSet">Guardar</button></div>
      </div>
      <div class="card" style="margin-top:16px">
        <h3>Progreso</h3>
        <p class="muted small">${Object.keys(S.q).length} preguntas vistas de ${ALLQ.length}. ${S.exams.length} simulacros. El progreso se guarda solo en este navegador.</p>
        <button class="btn red" id="resetAll">Borrar todo el progreso</button>
      </div>`;
    bindGo();
    document.getElementById("saveSet").onclick = () => {
      const d = document.getElementById("exDate").value; if (d) S.examDate = d;
      S.goal = Math.max(30, +document.getElementById("goal").value || 120);
      save(); renderTop(); go("#/");
    };
    document.getElementById("resetAll").onclick = () => {
      if (!confirm("¿Seguro? Se borrarán XP, racha, simulacros y el historial de preguntas.")) return;
      const keepDate = S.examDate; S = defaultState(); S.examDate = keepDate; save(); renderTop(); go("#/");
    };
  }

  // ================================================================== RUTAS
  let keyHandler = null;
  document.addEventListener("keydown", (e) => { if (keyHandler) keyHandler(e); });

  function render() {
    VIZ.cleanupAll();
    keyHandler = null;
    clearInterval(timerId);
    const parts = location.hash.replace(/^#\/?/, "").split("/").filter(Boolean);
    const [r, a, b] = parts;
    if (!r) screenHome();
    else if (r === "tema") screenTopic(a);
    else if (r === "leccion") screenLesson(a, +b || 0);
    else if (r === "practica" && byId[a]) startQuizOnce(`Práctica · ${byId[a].title}`, () => pickForTopic(byId[a], 10), `#/tema/${a}`);
    else if (r === "dominar" && byId[a]) startQuizOnce(`Dominar · ${byId[a].title}`, () => shuffle(byId[a].questions).sort((x, y) => rec(x.id).box - rec(y.id).box), `#/tema/${a}`);
    else if (r === "errores" && byId[a]) startQuizOnce(`Mis errores · ${byId[a].title}`, () => shuffle(byId[a].questions.filter((q) => rec(q.id).wrong > 0 && rec(q.id).box <= 2)), `#/tema/${a}`);
    else if (r === "repaso") startQuizOnce("Repaso inteligente", () => { const d = dueList(); const w = shuffle(weakList()).filter((q) => !d.includes(q)); return d.concat(w).slice(0, 15); }, "#/");
    else if (r === "quiz") screenQuiz();
    else if (r === "simulacro") { exam = exam && !exam.done ? exam : null; exam ? replaceRoute("#/examen") : screenExamSetup(); }
    else if (r === "examen") screenExam();
    else if (r === "formulario") screenFormulas(a);
    else if (r === "ajustes") screenSettings();
    else screenHome();
    window.scrollTo(0, 0);
  }
  // Las rutas de práctica crean la sesión y redirigen a #/quiz (así «atrás» no reinicia la sesión).
  function startQuizOnce(title, pick, back) {
    const qs = pick();
    startQuiz(title, qs, { back });
  }

  window.addEventListener("hashchange", render);
  renderTop();
  render();
})();
