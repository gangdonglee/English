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
      .replace(/`([^`]+)`/g, "<code>$1</code>");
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

  /* 주제 진행 요약: OX·암기·계산 */
  function topicProgress(subject, topic) {
    const rec = topicRec(subject, topic.id);
    let oxTotal = 0, oxDone = 0, oxOk = 0;
    tabOf(topic, "ox").forEach((t) => t.items.forEach((it) => {
      oxTotal++;
      const r = rec.ox && rec.ox[it.id];
      if (r) { oxDone++; if (r.ok) oxOk++; }
    }));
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
      `<div class="stat">OX 진행률<b>${tot.oxDone} / ${tot.oxTotal}</b></div>` +
      `<div class="stat">OX 정답률<b>${pct(tot.oxOk, tot.oxDone)}%</b></div>` +
      `<div class="stat">계산 문제<b>${tot.genCorrect} / ${tot.genSolved}</b></div>` +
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
    const node = (n, depth) => {
      const kids = (n.children || []).map((c) => node(c, depth + 1)).join("");
      const tops = (n.topics || []).filter((id) => TOPICS[id]).map((id) => {
        const t = TOPICS[id], p = topicProgress(subject, t);
        const prog = p.oxTotal ? `OX ${p.oxDone}/${p.oxTotal}` : "";
        return `<li><button class="tree-topic" data-topic="${esc(id)}"><span class="ic">📄</span>` +
          `<span class="tt">${esc(t.title)}</span>${prog ? `<span class="tp">${prog}</span>` : ""}<span class="go">›</span></button></li>`;
      }).join("");
      return `<li class="tree-node"><div class="tree-folder d${depth}"><span class="ic">📁</span>${esc(n.name)}</div>` +
        `<ul>${kids}${tops}</ul></li>`;
    };
    body.innerHTML =
      `<div class="card"><h2 class="study-h2">${subject.icon} ${esc(subject.name)} 학습 목차</h2>` +
      `<ul class="tree">${subject.tree.map((n) => node(n, 0)).join("")}</ul></div>`;
    qsa(".tree-topic", body).forEach((b) => (b.onclick = () => { go(subject.id, b.dataset.topic); window.scrollTo(0, 0); }));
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
      if (s.kind === "tip") {
        return `<section class="concept tip"><h3>💡 ${fmt(s.title)}</h3>` +
          `<ul class="pts">${(s.points || []).map((p) => `<li>${fmt(p)}</li>`).join("")}</ul></section>`;
      }
      return "";
    }).join("");
  }

  /* ----- OX 문제: 즉시 채점 · 정답률 · 진행률 · 오답만/전체 다시 풀기 ----- */
  function renderOX(el, tab, ctx) {
    const rec = ctx.rec;
    rec.ox = rec.ox || {};
    rec.oxLog = { tries: num(rec.oxLog && rec.oxLog.tries), correct: num(rec.oxLog && rec.oxLog.correct) };
    const items = tab.items;
    const byId = Object.fromEntries(items.map((it, i) => [it.id, { ...it, n: i + 1 }]));
    let round = items.map((it) => it.id);
    let answers = {};
    round.forEach((id) => { if (rec.ox[id]) answers[id] = rec.ox[id].pick; });   // 저장된 풀이 복원
    let notice = "";

    function summaryHTML() {
      const done = items.filter((it) => rec.ox[it.id]).length;
      const ok = items.filter((it) => rec.ox[it.id] && rec.ox[it.id].ok).length;
      const wrong = done - ok;
      const inRound = round.filter((id) => answers[id]).length;
      const roundOk = round.filter((id) => answers[id] && answers[id] === byId[id].answer).length;
      return `<div class="mini-stats">` +
        `<div><span>학습 진행률</span><b>${done}/${items.length}</b></div>` +
        `<div><span>정답률</span><b>${pct(ok, done)}%</b></div>` +
        `<div><span>틀린 문제</span><b class="${wrong ? "bad" : ""}">${wrong}</b></div>` +
        `<div><span>누적 풀이</span><b>${rec.oxLog.tries}회 · ${pct(rec.oxLog.correct, rec.oxLog.tries)}%</b></div></div>` +
        `<div class="progressbar" style="margin:12px 0 6px"><div style="width:${pct(inRound, round.length)}%"></div></div>` +
        `<div class="row" style="margin-bottom:4px"><span class="muted small-t">이번 회차 ${inRound}/${round.length} 응답 · ${roundOk}개 정답</span>` +
        `<div class="spacer"></div>` +
        `<button class="btn ghost small" id="ox-wrong">오답만 다시 풀기</button>` +
        `<button class="btn ghost small" id="ox-all">전체 다시 풀기</button></div>` +
        (notice ? `<p class="notice">${esc(notice)}</p>` : "");
    }

    function itemHTML(id) {
      const it = byId[id], a = answers[id], done = !!a, ok = a === it.answer;
      const btn = (v) => {
        let cls = "ox-btn";
        if (done) { if (v === it.answer) cls += " correct"; else if (v === a) cls += " wrong"; }
        return `<button class="${cls}" data-id="${esc(id)}" data-v="${v}" ${done ? "disabled" : ""}>${v === "O" ? "⭕ O" : "❌ X"}</button>`;
      };
      return `<div class="exam-q ox-q${done ? (ok ? " correct-q" : " wrong-q") : ""}" data-q="${esc(id)}">` +
        `<div class="q-head"><span class="qno">OX ${it.n}</span><span class="src-badge">${esc(it.source || "기출형")}</span>` +
        (done ? `<span class="badge ${ok ? "ok" : "no"}">${ok ? "정답" : "오답"}</span>` : "") + `</div>` +
        `<div class="qbody">${fmt(it.q)}</div>` +
        `<div class="ox-btns">${btn("O")}${btn("X")}</div>` +
        `<div class="explain${done ? " show" : ""}"><span class="label">정답 ${it.answer}</span>${fmt(it.exp)}</div></div>`;
    }

    function draw() {
      el.innerHTML = `<div id="ox-sum">${summaryHTML()}</div><div class="ox-list">${round.map(itemHTML).join("")}</div>`;
      bindSummary();
      qsa(".ox-btn", el).forEach((b) => (b.onclick = () => answer(b.dataset.id, b.dataset.v)));
    }
    function bindSummary() {
      qs("#ox-wrong", el).onclick = () => {
        const wrong = items.filter((it) => rec.ox[it.id] && !rec.ox[it.id].ok).map((it) => it.id);
        if (!wrong.length) { notice = "틀린 문제가 없어요. 👍 전체 다시 풀기로 복습해 보세요."; refreshSummary(); return; }
        notice = ""; round = wrong; answers = {}; draw();
      };
      qs("#ox-all", el).onclick = () => { notice = ""; round = items.map((it) => it.id); answers = {}; draw(); };
    }
    function refreshSummary() { qs("#ox-sum", el).innerHTML = summaryHTML(); bindSummary(); }

    function answer(id, v) {
      if (answers[id]) return;
      answers[id] = v;
      const ok = v === byId[id].answer;
      const prev = rec.ox[id] || {};
      rec.ox[id] = { pick: v, ok, at: Date.now(), tries: num(prev.tries) + 1, correct: num(prev.correct) + (ok ? 1 : 0) };
      rec.oxLog.tries++; if (ok) rec.oxLog.correct++;
      ctx.save();
      notice = "";
      const card = qs(`.ox-q[data-q="${CSS.escape(id)}"]`, el);
      card.outerHTML = itemHTML(id);
      refreshSummary();
    }
    draw();
  }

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

  const RENDERERS = { theory: renderTheory, ox: renderOX, memo: renderMemo };

  /* ---------- 과목 기록 초기화 (해당 과목 키만 삭제) ---------- */
  function bindReset() {
    qs("#study-reset").onclick = () => {
      const subject = subjectById(state.subject);
      if (!subject || subject.builtin) return;
      if (!confirm(`${subject.name} 학습 기록(OX·계산 문제·암기 카드)을 초기화할까요?\n영어 등 다른 과목 기록은 그대로 유지됩니다.`)) return;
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
