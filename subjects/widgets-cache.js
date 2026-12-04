/* =========================================================================
   캐시 사상 방식 위젯 (계산은 cache-math.js, 여기서는 화면만)
   - cache-mapping-viz : 블록 8개 · 라인 4개 사상 비교 (SVG)
   - cache-addr-calc   : 주소 비트 계산기
   - cache-problem-gen : 계산 문제 자동 생성 (4지선다)
   ========================================================================= */
(function () {
  "use strict";
  const W = (window.STUDY_WIDGETS = window.STUDY_WIDGETS || {});
  const M = window.CacheMath;
  const qs = (s, el) => el.querySelector(s);
  const qsa = (s, el) => [...el.querySelectorAll(s)];
  const CIRC = ["①", "②", "③", "④"];

  /* -----------------------------------------------------------------
     1) 사상 방식 시각화
     ----------------------------------------------------------------- */
  const BLOCKS = 8, LINES = 4;
  const MODES = [
    { id: "direct", name: "직접 사상", sub: "Direct" },
    { id: "full", name: "완전 연관 사상", sub: "Fully Associative" },
    { id: "set2", name: "2-way 집합 연관", sub: "Set Associative" },
  ];

  /* 라인 y좌표: 2-way는 집합끼리 묶어 간격을 둠 */
  function lineY(mode, l) {
    if (mode === "set2") return [24, 68, 140, 184][l];
    return 27 + l * 54;
  }

  function svgFor(mode, sel) {
    const p = M.placement(mode, sel, LINES, 2);
    const ok = new Set(p.lines);
    const bx = 6, bw = 74, bh = 24, lx = 206, lw = 108, lh = 40;
    const by = (i) => 10 + i * 30;
    let s = `<svg viewBox="0 0 320 254" class="map-svg" role="img" aria-label="${mode} 사상 그림">` +
      `<defs><marker id="arw-${mode}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">` +
      `<path d="M0,0 L10,5 L0,10 z" class="arw-head"/></marker></defs>`;
    s += `<text x="${bx + bw / 2}" y="7" class="col-h" text-anchor="middle">주기억장치</text>`;
    s += `<text x="${lx + lw / 2}" y="${mode === "set2" ? 7 : 16}" class="col-h" text-anchor="middle">캐시</text>`;
    if (mode === "set2") {
      [0, 1].forEach((st) => {
        const y0 = lineY(mode, st * 2) - 4, y1 = lineY(mode, st * 2 + 1) + lh + 4;
        s += `<rect x="${lx - 4}" y="${y0}" width="${lw + 8}" height="${y1 - y0}" rx="8" class="set-box${p.set === st ? " on" : ""}"/>`;
        s += `<text x="${lx + lw / 2}" y="${y1 + 11}" class="set-lbl${p.set === st ? " on" : ""}" text-anchor="middle">집합 ${st}</text>`;
      });
    }
    /* 화살표 (먼저 그려서 상자 아래로) */
    p.lines.forEach((l) => {
      const x1 = bx + bw, y1 = by(sel) + bh / 2, x2 = lx - 6, y2 = lineY(mode, l) + lh / 2;
      s += `<path d="M${x1},${y1} C${x1 + 60},${y1} ${x2 - 60},${y2} ${x2},${y2}" class="arw" marker-end="url(#arw-${mode})"/>`;
    });
    for (let i = 0; i < BLOCKS; i++) {
      s += `<g class="blk${i === sel ? " sel" : ""}" data-b="${i}" tabindex="0">` +
        `<rect x="${bx}" y="${by(i)}" width="${bw}" height="${bh}" rx="6"/>` +
        `<text x="${bx + bw / 2}" y="${by(i) + 16.5}" text-anchor="middle">블록 ${i}</text></g>`;
    }
    for (let l = 0; l < LINES; l++) {
      const y = lineY(mode, l);
      const label = mode === "set2" ? `라인 ${l} · W${l % 2}` : `라인 ${l}`;
      s += `<g class="ln${ok.has(l) ? " ok" : ""}"><rect x="${lx}" y="${y}" width="${lw}" height="${lh}" rx="7"/>` +
        `<text x="${lx + lw / 2}" y="${y + 25}" text-anchor="middle">${label}</text></g>`;
    }
    return s + `</svg>`;
  }

  function explainFor(mode, b) {
    const p = M.placement(mode, b, LINES, 2);
    if (mode === "direct") {
      return `<div class="calc-line">라인 번호 = 블록 번호 mod 라인 수</div>` +
        `<div class="calc-line big">= ${b} mod ${LINES} = <b class="hl">${p.lines[0]}</b></div>` +
        `<div class="calc-line">태그 = ${b} ÷ ${LINES}의 몫 = ${p.tag}</div>` +
        `<div class="calc-res">→ <b>라인 ${p.lines[0]}</b>에만 저장 · 태그 비교 1개</div>`;
    }
    if (mode === "full") {
      return `<div class="calc-line">MOD 연산 없음 (위치 제한 없음)</div>` +
        `<div class="calc-line big">빈 라인 또는 교체 대상 아무 곳</div>` +
        `<div class="calc-line">태그 = 블록 번호 전체 = ${p.tag}</div>` +
        `<div class="calc-res">→ <b>라인 0~3</b> 모두 가능 · 태그 비교 ${LINES}개(병렬)</div>`;
    }
    return `<div class="calc-line">집합 수 = 라인 수 ÷ Way = ${LINES} ÷ 2 = ${p.sets}</div>` +
      `<div class="calc-line big">집합 번호 = ${b} mod ${p.sets} = <b class="hl">${p.set}</b></div>` +
      `<div class="calc-line">태그 = ${b} ÷ ${p.sets}의 몫 = ${p.tag}</div>` +
      `<div class="calc-res">→ <b>집합 ${p.set}</b>(라인 ${p.lines.join(", ")}) 중 하나 · 태그 비교 2개</div>`;
  }

  W["cache-mapping-viz"] = function (el) {
    let sel = 5;
    el.innerHTML =
      `<p class="muted small-t" style="margin-bottom:10px">주기억장치 <b>블록 8개</b>, 캐시 <b>라인 4개</b>. ` +
      `블록을 누르면 세 방식에서 저장 가능한 라인이 <span class="ok-t">초록색</span>과 화살표로 표시됩니다.</p>` +
      `<div class="blk-pick" role="group" aria-label="블록 선택">${[...Array(BLOCKS).keys()].map((i) =>
        `<button class="chip" data-b="${i}">${i}</button>`).join("")}</div>` +
      `<div class="map-grid">${MODES.map((m) =>
        `<div class="map-card" data-mode="${m.id}"><div class="map-h">${m.name} <span>${m.sub}</span></div>` +
        `<div class="map-svg-wrap"></div><div class="map-exp"></div></div>`).join("")}</div>` +
      `<p class="muted small-t" style="margin-top:12px">블록 번호를 바꿔 가며 확인해 보세요. 직접 사상에서 블록 1과 5는 같은 라인 1을 두고 경쟁합니다(<b>충돌 미스</b>). ` +
      `2-way는 집합 안 2곳 중 고를 수 있어 충돌이 줄고, 완전 연관은 충돌 미스가 없습니다.</p>`;

    function draw() {
      qsa(".blk-pick .chip", el).forEach((c) => c.classList.toggle("active", +c.dataset.b === sel));
      qsa(".map-card", el).forEach((card) => {
        const mode = card.dataset.mode;
        qs(".map-svg-wrap", card).innerHTML = svgFor(mode, sel);
        qs(".map-exp", card).innerHTML = explainFor(mode, sel);
      });
      qsa(".blk", el).forEach((g) => {
        const pickIt = () => { sel = +g.dataset.b; draw(); };
        g.addEventListener("click", pickIt);
        g.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); pickIt(); } });
      });
    }
    qsa(".blk-pick .chip", el).forEach((c) => (c.onclick = () => { sel = +c.dataset.b; draw(); }));
    draw();
  };

  /* -----------------------------------------------------------------
     2) 주소 비트 계산기
     ----------------------------------------------------------------- */
  W["cache-addr-calc"] = function (el, tab, ctx) {
    const rec = ctx.rec;
    const p = Object.assign({ addrBits: 32, cacheKB: 16, blockB: 64, ways: 4 }, rec.calcLast || {});
    const opt = (name, values, label) => `<label class="fld"><span>${label}</span><select data-k="${name}">${values.map((v) =>
      `<option value="${v}">${name === "ways" ? M.wayLabel(v) : name === "addrBits" ? v + "비트" : name === "cacheKB" ? v + "KB" : v + "Byte"}</option>`).join("")}</select></label>`;
    el.innerHTML =
      `<div class="calc-form">` +
      opt("addrBits", M.OPTIONS.addrBits, "주소 길이") +
      opt("cacheKB", M.OPTIONS.cacheKB, "캐시 용량") +
      opt("blockB", M.OPTIONS.blockB, "블록 크기") +
      opt("ways", M.OPTIONS.ways, "사상 방식") + `</div>` +
      `<p class="muted small-t" style="margin:8px 0 14px">바이트 단위 주소 지정, 캐시 용량 = 데이터 저장 용량(태그·제어 비트 제외) 기준</p>` +
      `<div id="calc-out"></div>`;

    const sels = qsa("select", el);
    function readSel() {
      sels.forEach((s) => { const k = s.dataset.k, v = s.value; p[k] = k === "ways" ? (v === "full" ? "full" : +v) : +v; });
    }
    function syncSel() {
      sels.forEach((s) => (s.value = String(p[s.dataset.k])));
      /* 주소 공간보다 크거나 같은 캐시 용량은 선택 불가 */
      const cSel = sels.find((s) => s.dataset.k === "cacheKB");
      [...cSel.options].forEach((o) => {
        const bad = M.log2(+o.value * 1024) >= p.addrBits;
        o.disabled = bad;
        o.textContent = `${o.value}KB${bad ? " (주소 공간 초과)" : ""}`;
      });
    }

    function draw() {
      const r = M.compute(p);
      const out = qs("#calc-out", el);
      if (!r.ok) { out.innerHTML = r.errors.map((e) => `<p class="err-msg">⚠️ ${ctx.esc(e)}</p>`).join(""); return; }
      const idxName = r.full ? "Index" : r.indexName;
      const seg = (cls, name, bits) => bits > 0
        ? `<div class="bit-seg ${cls}" style="flex:${bits} 1 0"><span>${bits * 100 / r.A >= 16 ? name + " " : ""}${bits}</span></div>` : "";
      const tile = (label, val) => `<div><span>${label}</span><b>${val}</b></div>`;
      /* Way 변화 비교표 */
      const cmpRows = M.OPTIONS.ways.map((w) => {
        const x = M.compute({ ...p, ways: w });
        return x.ok ? `<tr class="${w === p.ways ? "cur" : ""}"><th>${M.wayLabel(w)}</th><td>${x.sets.toLocaleString()}</td>` +
          `<td>${x.tag}</td><td>${x.index}</td><td>${x.offset}</td><td>${x.compares.toLocaleString()}</td></tr>` : "";
      }).join("");
      out.innerHTML =
        `<div class="mini-stats six">` +
        tile("캐시 라인 수", r.lines.toLocaleString() + "개") + tile("집합 수", r.sets.toLocaleString() + "개") +
        tile("태그 비교", r.compares.toLocaleString() + "개") + tile("Tag", r.tag + "비트") +
        tile(r.full ? "Index" : idxName, r.index + "비트") + tile("Offset", r.offset + "비트") + `</div>` +
        `<div class="bitbar-h"><span>${r.A}비트 주소 구성</span><span class="muted">너비 = 비트 수 비례</span></div>` +
        `<div class="bitbar">${seg("f-tag", "Tag", r.tag)}${seg("f-idx", idxName, r.index)}${seg("f-off", "Offset", r.offset)}</div>` +
        `<div class="bit-legend"><span><i class="f-tag"></i>Tag ${r.tag}</span>` +
        `<span><i class="f-idx"></i>${r.full ? "Index 0 (필드 없음)" : `${idxName} ${r.index}`}</span>` +
        `<span><i class="f-off"></i>Offset ${r.offset}</span></div>` +
        `<h4 class="calc-h">단계별 계산</h4><ol class="steps">${r.steps.map((s) =>
          `<li><span class="st-l">${s.label}</span><span class="st-e">${s.expr}</span></li>`).join("")}</ol>` +
        `<h4 class="calc-h">같은 조건에서 사상 방식만 바꾸면</h4>` +
        `<table class="cmp way-cmp"><thead><tr><th>방식</th><th>집합</th><th>Tag</th><th>Index</th><th>Offset</th><th>비교</th></tr></thead>` +
        `<tbody>${cmpRows}</tbody></table>` +
        `<p class="table-note">※ Way가 2배가 될 때마다 Index 1비트 감소 → Tag 1비트 증가, Offset은 그대로</p>`;
    }

    sels.forEach((s) => (s.onchange = () => {
      readSel(); syncSel(); draw();
      rec.calcLast = { ...p }; ctx.save();
    }));
    syncSel(); draw();
  };

  /* -----------------------------------------------------------------
     3) 계산 문제 자동 생성
     ----------------------------------------------------------------- */
  W["cache-problem-gen"] = function (el, tab, ctx) {
    const rec = ctx.rec;
    const num = (v) => { const n = Math.floor(Number(v)); return Number.isFinite(n) && n > 0 ? n : 0; };
    const g0 = rec.gen || {};
    rec.gen = { solved: num(g0.solved), correct: num(g0.correct), byType: g0.byType && typeof g0.byType === "object" ? g0.byType : {} };
    let type = rec.genType || "all";
    let prob = null, picked = null, streak = 0;

    el.innerHTML =
      `<div class="chips gen-types">` +
      [{ id: "all", label: "전체 무작위" }, ...M.PROBLEM_TYPES].map((t) =>
        `<button class="chip" data-t="${t.id}">${t.label}</button>`).join("") + `</div>` +
      `<div class="row" style="margin:12px 0 4px"><span class="muted small-t" id="gen-stat"></span><div class="spacer"></div>` +
      `<button class="btn ghost small" id="gen-new">🔀 새 문제</button></div>` +
      `<div id="gen-q"></div>`;

    function stat() {
      const g = rec.gen;
      qs("#gen-stat", el).innerHTML = `누적 <b>${g.correct}/${g.solved}</b> 정답 (${g.solved ? Math.round(g.correct * 100 / g.solved) : 0}%)` +
        (streak > 1 ? ` · 🔥 ${streak}연속` : "");
    }

    function next() {
      prob = M.generate(type === "all" ? null : type);
      picked = null;
      draw();
    }

    function draw() {
      qsa(".gen-types .chip", el).forEach((c) => c.classList.toggle("active", c.dataset.t === type));
      stat();
      const done = picked != null;
      const ok = done && prob.options[picked].correct;
      const opts = prob.options.map((o, i) => {
        let cls = "option";
        if (done) { if (o.correct) cls += " correct"; else if (i === picked) cls += " wrong"; }
        return `<button class="${cls}" data-i="${i}" ${done ? "disabled" : ""}><span class="num">${CIRC[i]}</span><span>${ctx.esc(o.text)}</span></button>`;
      }).join("");
      const why = done ? `<div class="explain show"><span class="label">단계별 풀이</span>` +
        `<ol class="steps compact">${prob.steps.map((s) => `<li><span class="st-l">${s.label}</span><span class="st-e">${s.expr}</span></li>`).join("")}</ol>` +
        (prob.type === "place" ? `<div class="calc-res" style="margin-top:6px">${prob.options[prob.answerIndex].why}</div>` : "") +
        `<div class="opt-why">${prob.options.map((o, i) =>
          `<div class="${o.correct ? "good" : i === picked ? "bad" : ""}"><b>${CIRC[i]} ${ctx.esc(o.text)}</b> — ${o.correct ? "정답. " : ""}${ctx.esc(o.why)}</div>`).join("")}</div></div>` : "";
      qs("#gen-q", el).innerHTML =
        `<div class="exam-q${done ? (ok ? " correct-q" : " wrong-q") : ""}">` +
        `<div class="q-head"><span class="qno">${prob.typeLabel}</span><span class="src-badge">자동 생성</span>` +
        (done ? `<span class="badge ${ok ? "ok" : "no"}">${ok ? "정답" : "오답"}</span>` : "") + `</div>` +
        `<div class="qbody">${prob.question}</div><div class="options">${opts}</div>${why}` +
        (done ? `<div class="row" style="margin-top:14px"><div class="spacer"></div><button class="btn" id="gen-next">다음 문제 ▶</button></div>` : "") +
        `</div>`;
      qsa("#gen-q .option", el).forEach((b) => (b.onclick = () => answer(+b.dataset.i)));
      const nb = qs("#gen-next", el); if (nb) nb.onclick = () => { next(); el.scrollIntoView({ block: "start" }); };
    }

    function answer(i) {
      if (picked != null) return;
      picked = i;
      const ok = prob.options[i].correct;
      const g = rec.gen;
      g.solved++; if (ok) g.correct++;
      const b0 = g.byType[prob.type] || {};
      g.byType[prob.type] = { solved: num(b0.solved) + 1, correct: num(b0.correct) + (ok ? 1 : 0) };
      streak = ok ? streak + 1 : 0;
      ctx.save();
      draw();
    }

    qsa(".gen-types .chip", el).forEach((c) => (c.onclick = () => { type = c.dataset.t; rec.genType = type; ctx.save(); next(); }));
    qs("#gen-new", el).onclick = next;
    next();
  };
})();
