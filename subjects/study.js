/* =========================================================================
   과목 전환 + 학습 주제 렌더러 (컴퓨터일반 · 정보보호론)
   - 콘텐츠: window.TOPICS (subjects/content/*.js), 목차: window.CURRICULUM
   - 탭 type: theory | ox | memo | widget(STUDY_WIDGETS[name])
   - 저장: 과목별 storeKey (영어 기록 gong9_eng_v2 는 읽지도 쓰지도 않음)
   - app.js 의 전역(store, $, save 등)과 충돌하지 않도록 전부 IIFE 안에 둠
   ========================================================================= */
window.STUDY_WIDGETS = window.STUDY_WIDGETS || {};

(function () {
  "use strict";
  const CUR = window.CURRICULUM;
  const TOPICS = window.TOPICS;
  const WIDGETS = window.STUDY_WIDGETS;
  const qs = (s, el = document) => el.querySelector(s);
  const qsa = (s, el = document) => [...el.querySelectorAll(s)];

  /* ---------- 텍스트 ---------- */
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  /* 콘텐츠 인라인 표기: **굵게**, _{아래첨자}, ^{위첨자}, `코드` (HTML은 이스케이프) */
  function fmt(s) {
    return esc(s)
      .replace(/\*\*(.+?)\*\*/g, "<b>$1</b>")
      .replace(/_\{([^}]*)\}/g, "<sub>$1</sub>")
      .replace(/\^\{([^}]*)\}/g, "<sup>$1</sup>")
      .replace(/`([^`]+)`/g, "<code>$1</code>")
      /* 괄호 속 영어 용어 "(Fetch Cycle)"는 작고 흐리게 — 코드 안은 제외, "(A, B)" 같은 기호는 제외 */
      .split(/(<code>[\s\S]*?<\/code>)/)
      .map((seg) => (seg.startsWith("<code>") ? seg : seg.replace(/\(([A-Z][^()<>가-힣]*)\)/g,
        (m, t) => (/[a-z]{2}/.test(t) ? `<span class="en-t">${m}</span>` : m))))
      .join("");
  }
  const pct = (c, t) => (t ? Math.round((c / t) * 100) : 0);
  /* 저장된 카운터는 항상 0 이상의 정수로만 사용 (변조된 기록 방어) */
  const num = (v) => { const n = Math.floor(Number(v)); return Number.isFinite(n) && n > 0 ? n : 0; };

  /* ---------- 저장소 (과목별 분리) ---------- */
  const UI_KEY = "gong9_ui_v1";
  function readJSON(key) {
    try { const v = JSON.parse(localStorage.getItem(key) || "{}"); return v && typeof v === "object" ? v : {}; }
    catch (e) { return {}; }
  }
  function writeJSON(key, val) { try { localStorage.setItem(key, JSON.stringify(val)); } catch (e) { /* 저장 공간 부족 등 */ } }

  const stores = {};
  function storeOf(subject) {
    if (!stores[subject.id]) {
      const data = readJSON(subject.storeKey);
      if (!data.topics || typeof data.topics !== "object") data.topics = {};
      data.v = 1;
      stores[subject.id] = data;
    }
    return stores[subject.id];
  }
  function topicRec(subject, topicId) {
    const d = storeOf(subject);
    if (!d.topics[topicId]) d.topics[topicId] = {};
    return d.topics[topicId];
  }
  function saveSubject(subject) { writeJSON(subject.storeKey, storeOf(subject)); renderStats(); }

  /* ---------- 목차 탐색 ---------- */
  const subjectById = (id) => CUR.subjects.find((s) => s.id === id);
  function topicIdsOf(nodes, out = []) {
    (nodes || []).forEach((n) => { (n.topics || []).forEach((t) => out.push(t)); topicIdsOf(n.children, out); });
    return out;
  }
  const subjectTopics = (subject) => topicIdsOf(subject.tree).filter((id) => TOPICS[id]);
  const tabOf = (topic, type) => topic.tabs.filter((t) => t.type === type);

  /* 주제 진행 요약: 문제(OX + 4지선다)·암기·계산 */
  function topicProgress(subject, topic) {
    const rec = topicRec(subject, topic.id);
    let oxTotal = 0, oxDone = 0, oxOk = 0;
    ["ox", "quiz"].forEach((kind) => tabOf(topic, kind).forEach((t) => t.items.forEach((it) => {
      oxTotal++;
      const r = rec[kind] && rec[kind][it.id];
      if (r) { oxDone++; if (r.ok) oxOk++; }
    })));
    let memoTotal = 0, memoDone = 0;
    tabOf(topic, "memo").forEach((t) => t.cards.forEach((c) => { memoTotal++; if (rec.memo && rec.memo[c.id]) memoDone++; }));
    const gen = rec.gen || { solved: 0, correct: 0 };
    return { oxTotal, oxDone, oxOk, memoTotal, memoDone, genSolved: num(gen.solved), genCorrect: num(gen.correct) };
  }

  /* ---------- 상태 + 주소(#cs/cache-mapping/viz) ---------- */
  const ui = readJSON(UI_KEY);
  const state = { subject: "eng", topic: null, tab: null };

  function parseHash() {
    let raw;
    try { raw = decodeURIComponent(location.hash.replace(/^#/, "")); } catch (e) { return null; }
    const [s, t, tab] = raw.split("/");
    if (!s || !subjectById(s)) return null;
    return { subject: s, topic: t || null, tab: tab || null };
  }
  function syncHash() {
    const parts = [state.subject];
    if (state.topic) { parts.push(state.topic); if (state.tab) parts.push(state.tab); }
    /* 영어(기본 화면)는 주소를 깨끗하게 유지 */
    const h = state.subject === "eng" ? "" : "#" + parts.join("/");
    if (location.hash !== h) history.replaceState(null, "", h || location.pathname + location.search);
  }

  function go(subjectId, topicId = null, tabId = null) {
    const subject = subjectById(subjectId) || subjectById("eng");
    state.subject = subject.id;
    /* 이 과목 목차에 등록된 주제만 허용 */
    state.topic = !subject.builtin && topicId && subjectTopics(subject).includes(topicId) ? topicId : null;
    state.tab = state.topic ? tabId : null;
    ui.subject = subject.id;
    if (!subject.builtin) {
      ui.last = ui.last || {};
      ui.last[subject.id] = state.topic ? { topic: state.topic, tab: state.tab } : null;
      if (state.topic) { ui.recent = ui.recent || {}; ui.recent[subject.id] = state.topic; }
    }
    writeJSON(UI_KEY, ui);
    render();
    syncHash();
  }

  /* ---------- 상단: 과목 선택 ---------- */
  function renderNav() {
    const nav = qs("#subject-nav");
    nav.innerHTML = CUR.subjects.map((s) =>
      `<button class="subject-btn${s.id === state.subject ? " active" : ""}" data-subject="${s.id}">` +
      `<span class="ic">${s.icon}</span>${esc(s.name)}</button>`).join("");
    qsa(".subject-btn", nav).forEach((b) => (b.onclick = () => {
      const id = b.dataset.subject;
      if (id === state.subject && !state.topic) return;
      const last = ui.last && ui.last[id];
      if (id !== state.subject && last && last.topic) go(id, last.topic, last.tab);
      else go(id);
      window.scrollTo(0, 0);
    }));
  }

  function render() {
    const subject = subjectById(state.subject);
    renderNav();
    qs("#subject-name").textContent = subject.builtin ? "영어" : subject.name;
    document.title = `전산직 ${subject.builtin ? "영어" : subject.name} 학습`;
    qs("#subject-desc").textContent = subject.desc || "";
    qs("#subject-eng").style.display = subject.builtin ? "" : "none";
    qs("#subject-study").style.display = subject.builtin ? "none" : "";
    if (subject.builtin) return;
    renderStats();
    if (state.topic) renderTopic(subject, TOPICS[state.topic]);
    else renderHome(subject);
  }

  /* ---------- 과목 통계 바 ---------- */
  function renderStats() {
    const subject = subjectById(state.subject);
    const el = qs("#study-stats");
    if (!el || !subject || subject.builtin) return;
    const tot = { oxTotal: 0, oxDone: 0, oxOk: 0, genSolved: 0, genCorrect: 0, memoTotal: 0, memoDone: 0 };
    const ids = subjectTopics(subject);
    ids.forEach((id) => { const p = topicProgress(subject, TOPICS[id]); for (const k in tot) tot[k] += p[k]; });
    el.innerHTML =
      `<div class="stat">학습 주제<b>${ids.length}개</b></div>` +
      `<div class="stat">문제 진행률<b>${tot.oxDone} / ${tot.oxTotal}</b></div>` +
      `<div class="stat">정답률<b>${pct(tot.oxOk, tot.oxDone)}%</b></div>` +
      (tot.genSolved ? `<div class="stat">계산 문제<b>${tot.genCorrect} / ${tot.genSolved}</b></div>` : "") +
      `<div class="stat">외운 카드<b>${tot.memoDone} / ${tot.memoTotal}</b></div>`;
    el.style.display = ids.length ? "" : "none";
  }

  /* ---------- 과목 홈: 목차 트리 ---------- */
  function renderHome(subject) {
    const body = qs("#study-body");
    const ids = subjectTopics(subject);
    if (!ids.length) {
      body.innerHTML =
        `<div class="card center" style="padding:40px 20px">` +
        `<div style="font-size:40px">${subject.icon}</div>` +
        `<h2 style="font-size:19px;margin:8px 0 6px">${esc(subject.name)}</h2>` +
        `<p class="muted">학습 콘텐츠를 준비 중이에요.<br>단원이 등록되면 이곳에 목차가 나타납니다.</p></div>`;
      return;
    }
    ui.open = ui.open || {};
    const openSet = new Set(ui.open[subject.id] || []);
    const sumProg = (n) => topicIdsOf([n]).filter((id) => TOPICS[id]).reduce((a, id) => {
      const p = topicProgress(subject, TOPICS[id]);
      a.n++; a.total += p.oxTotal; a.done += p.oxDone; return a;
    }, { n: 0, total: 0, done: 0 });
    const topicLi = (id) => {
      const t = TOPICS[id], p = topicProgress(subject, t);
      const st = p.oxTotal && p.oxDone >= p.oxTotal ? " done" : p.oxDone ? " prog" : "";
      const prog = p.oxTotal ? `${p.oxDone}/${p.oxTotal}` : "";
      return `<li><button class="tree-topic${st}" data-topic="${esc(id)}"><span class="ic">📄</span>` +
        `<span class="tt">${esc(t.title)}</span>${prog ? `<span class="tp">${prog}</span>` : ""}<span class="go">›</span></button></li>`;
    };
    const node = (n, depth) => {
      const kids = (n.children || []).map((c) => node(c, depth + 1)).join("");
      const tops = (n.topics || []).filter((id) => TOPICS[id]).map(topicLi).join("");
      if (depth === 0) {
        const s = sumProg(n);
        return `<li class="tree-node"><details class="tree-cat" data-cat="${esc(n.name)}"${openSet.has(n.name) ? " open" : ""}>` +
          `<summary><span class="ic">📁</span><span class="cn">${esc(n.name)}</span>` +
          `<span class="cp">${s.n}주제 · ${pct(s.done, s.total)}%</span></summary>` +
          `<div class="cat-bar"><div style="width:${pct(s.done, s.total)}%"></div></div>` +
          `<ul>${kids}${tops}</ul></details></li>`;
      }
      return `<li class="tree-node"><div class="tree-folder d${depth}"><span class="ic">📂</span>${esc(n.name)}</div>` +
        `<ul>${kids}${tops}</ul></li>`;
    };
    const recent = ui.recent && ui.recent[subject.id];
    body.innerHTML =
      `<div class="card"><div class="row" style="margin-bottom:12px"><h2 class="study-h2" style="margin:0">${subject.icon} ${esc(subject.name)} 학습 목차</h2>` +
      `<div class="spacer"></div><button class="btn ghost small" id="tree-all">모두 펼치기</button></div>` +
      (recent && TOPICS[recent] && ids.includes(recent)
        ? `<button class="btn resume-btn" id="tree-resume">이어서 학습 ▶ <span>${esc(TOPICS[recent].title)}</span></button>` : "") +
      `<ul class="tree">${subject.tree.map((n) => node(n, 0)).join("")}</ul></div>`;
    qsa(".tree-topic", body).forEach((b) => (b.onclick = () => { go(subject.id, b.dataset.topic); window.scrollTo(0, 0); }));
    const saveOpen = () => {
      ui.open[subject.id] = qsa(".tree-cat", body).filter((d) => d.open).map((d) => d.dataset.cat);
      writeJSON(UI_KEY, ui);
    };
    qsa(".tree-cat", body).forEach((d) => d.addEventListener("toggle", saveOpen));
    const allBtn = qs("#tree-all", body);
    const syncAll = () => { allBtn.textContent = qsa(".tree-cat", body).every((d) => d.open) ? "모두 접기" : "모두 펼치기"; };
    syncAll();
    allBtn.onclick = () => {
      const open = !qsa(".tree-cat", body).every((d) => d.open);
      qsa(".tree-cat", body).forEach((d) => (d.open = open));
      saveOpen(); syncAll();
    };
    qsa(".tree-cat", body).forEach((d) => d.addEventListener("toggle", syncAll));
    const rb = qs("#tree-resume", body);
    if (rb) rb.onclick = () => { go(subject.id, recent); window.scrollTo(0, 0); };
  }

  /* ---------- 주제 화면 ---------- */
  function renderTopic(subject, topic) {
    const body = qs("#study-body");
    const tab = topic.tabs.find((t) => t.id === state.tab) || topic.tabs[0];
    state.tab = tab.id;
    body.innerHTML =
      `<div class="card topic-card">` +
      `<div class="row" style="margin-bottom:10px"><button class="btn ghost small" id="topic-back">← 목차</button>` +
      `<span class="crumb">${(topic.path || []).map(esc).join(" › ")}</span></div>` +
      `<h2 class="study-h2">${esc(topic.title)}</h2>` +
      (topic.summary ? `<p class="muted topic-sum">${fmt(topic.summary)}</p>` : "") +
      `<div class="subtabs study-subtabs">${topic.tabs.map((t) =>
        `<button class="subtab${t.id === tab.id ? " active" : ""}" data-tab="${esc(t.id)}">${esc(t.label)}</button>`).join("")}</div>` +
      `<div id="topic-tab"></div></div>`;
    qs("#topic-back").onclick = () => { go(subject.id); window.scrollTo(0, 0); };
    qsa(".study-subtabs .subtab", body).forEach((b) => (b.onclick = () => go(subject.id, topic.id, b.dataset.tab)));

    const el = qs("#topic-tab");
    const ctx = { subject, topic, tab, rec: topicRec(subject, topic.id), save: () => saveSubject(subject), fmt, esc };
    const fn = tab.type === "widget" ? WIDGETS[tab.widget] : RENDERERS[tab.type];
    if (!fn) { el.innerHTML = `<p class="muted">이 탭을 표시할 수 없습니다 (${esc(tab.type)}).</p>`; return; }
    try { fn(el, tab, ctx); }
    catch (e) { console.error(e); el.innerHTML = `<p class="err-msg">화면을 그리는 중 오류가 발생했습니다: ${esc(e.message)}</p>`; }
  }

  /* =======================================================================
     탭 렌더러
     ======================================================================= */
  const FIELD_CLASS = { Tag: "f-tag", Line: "f-idx", Set: "f-idx", Index: "f-idx", Offset: "f-off" };

  function addressBar(fields) {
    return `<div class="addr-fields">${fields.map((f) =>
      `<span class="addr-f ${FIELD_CLASS[f] || ""}">${esc(f)}</span>`).join("")}</div>`;
  }

  const LANG = { c: "C", python: "Python", sql: "SQL", text: "" };
  function codeBlock(code, lang) {
    const label = LANG[lang] != null ? LANG[lang] : (lang || "");
    return `<div class="code-blk">${label ? `<span class="code-lang">${esc(label)}</span>` : ""}<pre><code>${esc(code)}</code></pre></div>`;
  }

  function renderTheory(el, tab) {
    el.innerHTML = tab.sections.map((s) => {
      if (s.kind === "concept") {
        return `<section class="concept">` +
          `<h3>${fmt(s.title)}${s.en ? ` <span class="en">${esc(s.en)}</span>` : ""}</h3>` +
          (s.lead ? `<p class="lead">${fmt(s.lead)}</p>` : "") +
          (s.points && s.points.length ? `<ul class="pts">${s.points.map((p) => `<li>${fmt(p)}</li>`).join("")}</ul>` : "") +
          (s.formula && s.formula.length ? s.formula.map((f) => `<div class="formula">${fmt(f)}</div>`).join("") : "") +
          (s.address ? `<div class="addr-wrap"><span class="muted">주소 구성</span>${addressBar(s.address)}</div>` : "") +
          (s.example ? `<div class="example"><span class="label">예시</span>${fmt(s.example)}</div>` : "") +
          `</section>`;
      }
      if (s.kind === "table") {
        return `<section class="concept"><h3>${fmt(s.title)}</h3>` +
          `<table class="cmp"><thead><tr>${s.columns.map((c) => `<th>${fmt(c)}</th>`).join("")}</tr></thead>` +
          `<tbody>${s.rows.map((r) => `<tr>${r.map((c, i) => i === 0 ? `<th>${fmt(c)}</th>` : `<td>${fmt(c)}</td>`).join("")}</tr>`).join("")}</tbody></table>` +
          (s.note ? `<p class="table-note">※ ${fmt(s.note)}</p>` : "") + `</section>`;
      }
      if (s.kind === "code") {
        return `<section class="concept"><h3>${fmt(s.title)}</h3>${codeBlock(s.code, s.lang)}` +
          (s.note ? `<p class="table-note">※ ${fmt(s.note)}</p>` : "") + `</section>`;
      }
      if (s.kind === "tip") {
        return `<section class="concept tip"><h3>💡 ${fmt(s.title)}</h3>` +
          `<ul class="pts">${(s.points || []).map((p) => `<li>${fmt(p)}</li>`).join("")}</ul></section>`;
      }
      return "";
    }).join("");
  }

  /* ----- 문제 풀이 (OX · 4지선다 공통): 즉시 채점 · 정답률 · 진행률 · 오답만/전체 다시 풀기 ----- */
  const CIRC = ["①", "②", "③", "④"];
  function renderChoice(el, tab, ctx, kind) {
    const isOX = kind === "ox";
    const rec = ctx.rec;
    rec[kind] = rec[kind] && typeof rec[kind] === "object" ? rec[kind] : {};
    const store = rec[kind];
    const logKey = kind + "Log";
    rec[logKey] = { tries: num(rec[logKey] && rec[logKey].tries), correct: num(rec[logKey] && rec[logKey].correct) };
    const log = rec[logKey];
    const items = tab.items;
    const byId = Object.fromEntries(items.map((it, i) => [it.id, { ...it, n: i + 1 }]));
    const ansOf = (id) => String(byId[id].answer);
    const valid = (id, v) => (isOX ? ["O", "X"] : ["0", "1", "2", "3"]).includes(v);
    let round = items.map((it) => it.id);
    let answers = {};
    round.forEach((id) => { const r = store[id]; if (r && valid(id, String(r.pick))) answers[id] = String(r.pick); });   // 저장된 풀이 복원
    let notice = "";

    function summaryHTML() {
      const done = items.filter((it) => store[it.id]).length;
      const ok = items.filter((it) => store[it.id] && store[it.id].ok).length;
      const wrong = done - ok;
      const inRound = round.filter((id) => answers[id] != null).length;
      const roundOk = round.filter((id) => answers[id] != null && answers[id] === ansOf(id)).length;
      return `<div class="mini-stats">` +
        `<div><span>학습 진행률</span><b>${done}/${items.length}</b></div>` +
        `<div><span>정답률</span><b>${pct(ok, done)}%</b></div>` +
        `<div><span>틀린 문제</span><b class="${wrong ? "bad" : ""}">${wrong}</b></div>` +
        `<div><span>누적 풀이</span><b>${log.tries}회 · ${pct(log.correct, log.tries)}%</b></div></div>` +
        `<div class="progressbar" style="margin:12px 0 6px"><div style="width:${pct(inRound, round.length)}%"></div></div>` +
        `<div class="row" style="margin-bottom:4px"><span class="muted small-t">이번 회차 ${inRound}/${round.length} 응답 · ${roundOk}개 정답</span>` +
        `<div class="spacer"></div>` +
        `<button class="btn ghost small" id="${kind}-wrong">오답만 다시 풀기</button>` +
        `<button class="btn ghost small" id="${kind}-all">전체 다시 풀기</button></div>` +
        (notice ? `<p class="notice">${esc(notice)}</p>` : "");
    }

    function itemHTML(id) {
      const it = byId[id], a = answers[id], done = a != null, right = ansOf(id), ok = a === right;
      let opts;
      if (isOX) {
        const btn = (v) => {
          let cls = "ox-btn";
          if (done) { if (v === right) cls += " correct"; else if (v === a) cls += " wrong"; }
          return `<button class="${cls}" data-id="${esc(id)}" data-v="${v}" ${done ? "disabled" : ""}>${v === "O" ? "⭕ O" : "❌ X"}</button>`;
        };
        opts = `<div class="ox-btns">${btn("O")}${btn("X")}</div>`;
      } else {
        opts = `<div class="options">${it.options.map((o, i) => {
          const v = String(i);
          let cls = "option ch-btn";
          if (done) { if (v === right) cls += " correct"; else if (v === a) cls += " wrong"; }
          return `<button class="${cls}" data-id="${esc(id)}" data-v="${v}" ${done ? "disabled" : ""}><span class="num">${CIRC[i]}</span><span>${fmt(o)}</span></button>`;
        }).join("")}</div>`;
      }
      const label = isOX ? `정답 ${right}` : `정답 ${CIRC[+right]}`;
      return `<div class="exam-q ${kind}-q${done ? (ok ? " correct-q" : " wrong-q") : ""}" data-q="${esc(id)}">` +
        `<div class="q-head"><span class="qno">${isOX ? "OX" : "문"} ${it.n}</span><span class="src-badge">${esc(it.source || "기출형")}</span>` +
        (done ? `<span class="badge ${ok ? "ok" : "no"}">${ok ? "정답" : "오답"}</span>` : "") + `</div>` +
        `<div class="qbody">${fmt(it.q)}</div>` + (it.code ? codeBlock(it.code, it.lang || "text") : "") +
        opts +
        `<div class="explain${done ? " show" : ""}"><span class="label">${label}</span>${fmt(it.exp)}</div></div>`;
    }

    function bindItems(root) {
      qsa(isOX ? ".ox-btn" : ".ch-btn", root).forEach((b) => (b.onclick = () => answer(b.dataset.id, b.dataset.v)));
    }
    function draw() {
      el.innerHTML = `<div id="${kind}-sum">${summaryHTML()}</div><div class="ox-list">${round.map(itemHTML).join("")}</div>`;
      bindSummary();
      bindItems(el);
    }
    function bindSummary() {
      qs(`#${kind}-wrong`, el).onclick = () => {
        const wrong = items.filter((it) => store[it.id] && !store[it.id].ok).map((it) => it.id);
        if (!wrong.length) { notice = "틀린 문제가 없어요. 👍 전체 다시 풀기로 복습해 보세요."; refreshSummary(); return; }
        notice = ""; round = wrong; answers = {}; draw();
      };
      qs(`#${kind}-all`, el).onclick = () => { notice = ""; round = items.map((it) => it.id); answers = {}; draw(); };
    }
    function refreshSummary() { qs(`#${kind}-sum`, el).innerHTML = summaryHTML(); bindSummary(); }

    function answer(id, v) {
      if (answers[id] != null || !byId[id] || !valid(id, v)) return;
      answers[id] = v;
      const ok = v === ansOf(id);
      const prev = store[id] || {};
      store[id] = { pick: v, ok, at: Date.now(), tries: num(prev.tries) + 1, correct: num(prev.correct) + (ok ? 1 : 0) };
      log.tries++; if (ok) log.correct++;
      ctx.save();
      notice = "";
      const card = qs(`.${kind}-q[data-q="${CSS.escape(id)}"]`, el);
      const tmp = document.createElement("div");
      tmp.innerHTML = itemHTML(id);
      const fresh = tmp.firstElementChild;
      card.replaceWith(fresh);
      bindItems(fresh);
      refreshSummary();
    }
    draw();
  }
  const renderOX = (el, tab, ctx) => renderChoice(el, tab, ctx, "ox");
  const renderQuiz = (el, tab, ctx) => renderChoice(el, tab, ctx, "quiz");

  /* ----- 빈칸 암기 카드 ----- */
  function renderMemo(el, tab, ctx) {
    const rec = ctx.rec;
    rec.memo = rec.memo || {};
    const blanks = (text) => fmt(text).replace(/\[\[(.+?)\]\]/g, (_, w) =>
      `<button class="blank" title="눌러서 확인"><span class="ans">${w}</span></button>`);
    function count() { return tab.cards.filter((c) => rec.memo[c.id]).length; }
    el.innerHTML =
      `<div class="row" style="margin-bottom:12px"><span class="muted small-t" id="memo-count"></span><div class="spacer"></div>` +
      `<button class="btn ghost small" id="memo-hide">모두 가리기</button>` +
      `<button class="btn ghost small" id="memo-show">모두 보기</button></div>` +
      `<p class="muted small-t" style="margin-bottom:12px">빈칸을 눌러 정답을 확인하세요. 다 외운 카드는 ✓로 표시해 두면 기록돼요.</p>` +
      `<div class="memo-list">${tab.cards.map((c) =>
        `<div class="memo-card${rec.memo[c.id] ? " known" : ""}" data-id="${esc(c.id)}">` +
        `<div class="memo-title">${fmt(c.title)}</div><div class="memo-text">${blanks(c.text)}</div>` +
        `<button class="memo-check" data-id="${esc(c.id)}">${rec.memo[c.id] ? "✓ 외움" : "외웠어요"}</button></div>`).join("")}</div>`;
    const upd = () => { qs("#memo-count", el).textContent = `외운 카드 ${count()} / ${tab.cards.length}`; };
    upd();
    qsa(".blank", el).forEach((b) => (b.onclick = () => b.classList.toggle("open")));
    qs("#memo-hide", el).onclick = () => qsa(".blank", el).forEach((b) => b.classList.remove("open"));
    qs("#memo-show", el).onclick = () => qsa(".blank", el).forEach((b) => b.classList.add("open"));
    qsa(".memo-check", el).forEach((b) => (b.onclick = () => {
      const id = b.dataset.id;
      if (rec.memo[id]) delete rec.memo[id]; else rec.memo[id] = Date.now();
      ctx.save();
      b.closest(".memo-card").classList.toggle("known", !!rec.memo[id]);
      b.textContent = rec.memo[id] ? "✓ 외움" : "외웠어요";
      upd();
    }));
  }

  const RENDERERS = { theory: renderTheory, ox: renderOX, quiz: renderQuiz, memo: renderMemo };

  /* ---------- 과목 기록 초기화 (해당 과목 키만 삭제) ---------- */
  function bindReset() {
    qs("#study-reset").onclick = () => {
      const subject = subjectById(state.subject);
      if (!subject || subject.builtin) return;
      if (!confirm(`${subject.name} 학습 기록(문제 풀이·계산 문제·암기 카드)을 초기화할까요?\n영어 등 다른 과목 기록은 그대로 유지됩니다.`)) return;
      localStorage.removeItem(subject.storeKey);
      delete stores[subject.id];
      render();
    };
  }

  /* ---------- 시작 ---------- */
  window.Study = { go, fmt, esc, num, state };
  bindReset();
  const fromHash = parseHash();
  if (fromHash) go(fromHash.subject, fromHash.topic, fromHash.tab);
  else if (ui.subject && subjectById(ui.subject)) {
    const last = ui.last && ui.last[ui.subject];
    go(ui.subject, last && last.topic, last && last.tab);
  } else go("eng");
  window.addEventListener("hashchange", () => {
    const h = parseHash();
    if (h && (h.subject !== state.subject || h.topic !== state.topic || h.tab !== state.tab)) go(h.subject, h.topic, h.tab);
  });
})();
