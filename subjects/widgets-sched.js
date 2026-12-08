/* =========================================================================
   CPU 스케줄링 계산기 위젯 (계산은 sched-math.js, 여기서는 화면만)
   - sched-calc : 작업 입력 → 간트 차트 + 평균 대기·반환·응답 시간 + 풀이
   ========================================================================= */
(function () {
  "use strict";
  const W = (window.STUDY_WIDGETS = window.STUDY_WIDGETS || {});
  const S = window.SchedMath;
  const qs = (s, el) => el.querySelector(s);
  const qsa = (s, el) => [...el.querySelectorAll(s)];
  const COLORS = ["#60a5fa", "#f59e0b", "#34d399", "#f472b6", "#a78bfa", "#fb7185", "#22d3ee", "#facc15"];

  W["sched-calc"] = function (el, tab, ctx) {
    const rec = ctx.rec;
    const esc = ctx.esc;
    const base = S.PRESETS[0];
    const saved = rec.schedLast && Array.isArray(rec.schedLast.jobs) ? rec.schedLast : null;
    const st = {
      algo: saved && S.ALGOS.some((a) => a.id === saved.algo) ? saved.algo : "fcfs",
      quantum: saved && Number.isInteger(saved.quantum) ? saved.quantum : base.quantum,
      newFirst: saved ? saved.newFirst !== false : true,
      jobs: (saved ? saved.jobs : base.jobs).slice(0, S.MAX_JOBS).map((j) => ({ ...j })),
    };
    const save = () => { rec.schedLast = JSON.parse(JSON.stringify(st)); ctx.save(); };
    const isPrio = () => st.algo.startsWith("prio");

    el.innerHTML =
      `<div class="chips sched-algos">${S.ALGOS.map((a) =>
        `<button class="chip" data-a="${a.id}">${esc(a.label)}</button>`).join("")}</div>` +
      `<div class="sched-rr" style="margin-top:10px">` +
      `<label class="fld sched-q"><span>시간 할당량(Time Quantum)</span><input type="number" min="1" max="99" id="sched-q"></label>` +
      `<label class="sched-chk"><input type="checkbox" id="sched-nf"> 같은 시각이면 <b>새로 도착한 작업</b>을 시간이 끝난 작업보다 먼저 큐에 넣기</label></div>` +
      `<div class="row" style="margin:12px 0 6px;flex-wrap:wrap;gap:6px"><span class="muted small-t">예제 불러오기</span>${S.PRESETS.map((p) =>
        `<button class="btn ghost small" data-p="${p.id}">${esc(p.label)}</button>`).join("")}</div>` +
      `<div id="sched-jobs"></div>` +
      `<p class="muted small-t" style="margin:8px 0 14px">단일 CPU · 입출력 없음 · 문맥 교환 시간 0 기준. 동률이면 먼저 도착한 작업(같으면 위쪽 작업), 선점형은 실행 중 작업 유지.<span class="prio-note"> 우선순위는 <b>숫자가 작을수록 높음</b>.</span></p>` +
      `<div id="sched-out"></div>`;

    function drawJobs() {
      const pr = isPrio();
      qs("#sched-jobs", el).innerHTML =
        `<table class="cmp sched-in"><thead><tr><th>작업</th><th>도착 시간</th><th>실행 시간</th>${pr ? "<th>우선순위</th>" : ""}<th style="width:44px"></th></tr></thead><tbody>` +
        st.jobs.map((j, i) =>
          `<tr data-i="${i}"><td><input data-k="name" maxlength="4" value="${esc(j.name)}"></td>` +
          `<td><input type="number" data-k="arrival" min="0" max="999" value="${j.arrival}"></td>` +
          `<td><input type="number" data-k="burst" min="1" max="999" value="${j.burst}"></td>` +
          (pr ? `<td><input type="number" data-k="priority" min="0" max="99" value="${j.priority == null ? "" : j.priority}"></td>` : "") +
          `<td><button class="btn ghost small sched-del" title="삭제" ${st.jobs.length <= 1 ? "disabled" : ""}>✕</button></td></tr>`).join("") +
        `</tbody></table>` +
        `<div class="row" style="margin-top:8px"><button class="btn ghost small" id="sched-add" ${st.jobs.length >= S.MAX_JOBS ? "disabled" : ""}>＋ 작업 추가</button></div>`;
      qsa(".sched-in input", el).forEach((inp) => (inp.oninput = () => {
        const j = st.jobs[+inp.closest("tr").dataset.i], k = inp.dataset.k;
        j[k] = k === "name" ? inp.value : inp.value === "" ? NaN : Number(inp.value);
        save(); drawOut();
      }));
      qsa(".sched-del", el).forEach((b) => (b.onclick = () => {
        st.jobs.splice(+b.closest("tr").dataset.i, 1); save(); drawAll();
      }));
      qs("#sched-add", el).onclick = () => {
        const used = new Set(st.jobs.map((j) => j.name));
        let k = 1; while (used.has("P" + k)) k++;
        const last = st.jobs[st.jobs.length - 1];
        st.jobs.push({ name: "P" + k, arrival: last && Number.isInteger(last.arrival) ? last.arrival + 1 : 0, burst: 3, priority: st.jobs.length + 1 });
        save(); drawAll();
      };
    }

    function gantt(r) {
      const color = new Map(r.rows.map((x, i) => [x.name, COLORS[i % COLORS.length]]));
      const bar = r.segs.map((s) => {
        const d = s.end - s.start;
        return `<div class="g-seg${s.job ? "" : " idle"}" style="flex:${d} 1 0${s.job ? `;background:${color.get(s.job)}` : ""}" title="${esc(s.job || "유휴")} ${s.start}~${s.end}">` +
          `<span>${esc(s.job || "유휴")}</span></div>`;
      }).join("");
      const ticks = [0, ...r.segs.map((s) => s.end)].filter((v, i, a) => a.indexOf(v) === i);
      return `<div class="gantt">${bar}</div><div class="g-ticks">${ticks.map((v) =>
        `<span style="left:${(v * 100) / r.end}%">${v}</span>`).join("")}</div>`;
    }

    function drawOut() {
      const out = qs("#sched-out", el);
      const r = S.compute(st);
      if (!r.ok) { out.innerHTML = r.errors.map((e) => `<p class="err-msg">⚠️ ${esc(e)}</p>`).join(""); return; }
      const tile = (label, val) => `<div><span>${label}</span><b>${val}</b></div>`;
      const n = r.rows.length;
      const sumExpr = (k) => `(${r.rows.map((x) => x[k]).join(" + ")}) ÷ ${n} = <b>${esc(r.avg[k].text)}</b>`;
      out.innerHTML =
        `<div class="mini-stats sched-stats">` +
        tile("평균 대기시간", esc(r.avg.wait.text)) + tile("평균 반환시간", esc(r.avg.tat.text)) +
        tile("평균 응답시간", esc(r.avg.resp.text)) + tile("모두 끝난 시각", r.end) + `</div>` +
        `<h4 class="calc-h">간트 차트(Gantt Chart) — ${esc(S.ALGOS.find((a) => a.id === r.algo).full)}${r.algo === "rr" ? ` · q = ${st.quantum}` : ""}</h4>` +
        gantt(r) +
        `<h4 class="calc-h">작업별 계산</h4>` +
        `<div class="table-wrap"><table class="cmp sched-res"><thead><tr><th>작업</th><th>도착</th><th>실행</th><th>완료</th>` +
        `<th>반환 = 완료 − 도착</th><th>대기 = 반환 − 실행</th><th>응답 = 첫 실행 − 도착</th></tr></thead><tbody>` +
        r.rows.map((x) => `<tr><th>${esc(x.name)}</th><td>${x.arrival}</td><td>${x.burst}</td><td>${x.finish}</td>` +
          `<td>${x.finish} − ${x.arrival} = <b>${x.tat}</b></td><td>${x.tat} − ${x.burst} = <b>${x.wait}</b></td>` +
          `<td>${x.first} − ${x.arrival} = <b>${x.resp}</b></td></tr>`).join("") +
        `</tbody></table></div>` +
        `<h4 class="calc-h">평균 구하기</h4><ol class="steps">` +
        `<li><span class="st-l">평균 대기시간</span><span class="st-e">${sumExpr("wait")}</span></li>` +
        `<li><span class="st-l">평균 반환시간</span><span class="st-e">${sumExpr("tat")}</span></li>` +
        `<li><span class="st-l">평균 응답시간</span><span class="st-e">${sumExpr("resp")}</span></li></ol>` +
        `<h4 class="calc-h">CPU 배정 과정</h4><ol class="steps compact sched-log">${r.steps.map((s) => `<li><span class="st-e">${esc(s)}</span></li>`).join("")}</ol>` +
        `<p class="table-note">※ 문맥 교환 ${r.switches}회 (다른 작업으로 바뀐 횟수, 유휴 제외)</p>`;
    }

    function drawAll() {
      qsa(".sched-algos .chip", el).forEach((c) => c.classList.toggle("active", c.dataset.a === st.algo));
      qs(".sched-rr", el).style.display = st.algo === "rr" ? "" : "none";
      qs(".prio-note", el).style.display = isPrio() ? "" : "none";
      qs("#sched-q", el).value = st.quantum;
      qs("#sched-nf", el).checked = st.newFirst;
      drawJobs(); drawOut();
    }

    qsa(".sched-algos .chip", el).forEach((c) => (c.onclick = () => {
      st.algo = c.dataset.a;
      if (isPrio()) st.jobs.forEach((j, i) => { if (!Number.isInteger(j.priority)) j.priority = i + 1; });
      save(); drawAll();
    }));
    qs("#sched-q", el).oninput = (e) => { st.quantum = e.target.value === "" ? NaN : Number(e.target.value); save(); drawOut(); };
    qs("#sched-nf", el).onchange = (e) => { st.newFirst = e.target.checked; save(); drawOut(); };
    qsa("[data-p]", el).forEach((b) => (b.onclick = () => {
      const p = S.PRESETS.find((x) => x.id === b.dataset.p);
      st.jobs = p.jobs.map((j) => ({ ...j })); st.quantum = p.quantum;
      save(); drawAll();
    }));
    drawAll();
  };
})();
