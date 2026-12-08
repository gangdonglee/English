/* =========================================================================
   CPU 스케줄링 계산 로직 (순수 함수 — 브라우저·Node 공용, DOM 사용 안 함)
   - compute(): 간트 차트 + 작업별 반환·대기·응답 시간 + 단계별 풀이
   기준: 단일 CPU, 입출력 없음, 문맥 교환 시간 0, 시간은 정수
   동률: 도착이 빠른 작업 → 입력 순서. 선점형은 남은 시간이 같으면 실행 중 작업 유지
   ========================================================================= */
(function (root) {
  "use strict";

  const ALGOS = [
    { id: "fcfs", label: "FCFS", full: "FCFS (선입선출, 비선점)" },
    { id: "sjf", label: "SJF", full: "SJF (최단 작업 우선, 비선점)" },
    { id: "srt", label: "SRT", full: "SRT (최단 잔여 시간, 선점)" },
    { id: "rr", label: "RR", full: "RR (라운드 로빈, 선점)" },
    { id: "prio", label: "우선순위", full: "우선순위 (비선점)" },
    { id: "prio-p", label: "우선순위(선점)", full: "우선순위 (선점)" },
    { id: "hrn", label: "HRN", full: "HRN (최고 응답비, 비선점)" },
  ];
  const MAX_JOBS = 8;

  const gcd = (a, b) => (b ? gcd(b, a % b) : Math.abs(a));
  /* 합 ÷ 개수 → "17÷3 (≈5.67)" 또는 "3" */
  function avg(sum, n) {
    const g = gcd(sum, n) || 1, p = sum / g, q = n / g;
    if (q === 1) return { text: String(p), value: p };
    const v = sum / n;
    return { text: `${p}÷${q} (≈${(Math.round(v * 100) / 100).toString()})`, value: v };
  }

  function validate(input) {
    const errors = [];
    const jobs = input.jobs || [];
    if (!ALGOS.some((a) => a.id === input.algo)) errors.push("알 수 없는 스케줄링 방식입니다.");
    if (jobs.length < 1) errors.push("작업을 1개 이상 입력하세요.");
    if (jobs.length > MAX_JOBS) errors.push(`작업은 최대 ${MAX_JOBS}개까지 입력할 수 있습니다.`);
    const names = new Set();
    jobs.forEach((j, i) => {
      const nm = String(j.name || "").trim() || `#${i + 1}`;
      if (names.has(nm)) errors.push(`작업 이름 ${nm}이(가) 중복됩니다.`);
      names.add(nm);
      if (!Number.isInteger(j.arrival) || j.arrival < 0 || j.arrival > 999) errors.push(`${nm}: 도착 시간은 0~999 정수여야 합니다.`);
      if (!Number.isInteger(j.burst) || j.burst < 1 || j.burst > 999) errors.push(`${nm}: 실행 시간은 1~999 정수여야 합니다.`);
      if (input.algo && input.algo.startsWith("prio") && (!Number.isInteger(j.priority) || j.priority < 0 || j.priority > 99))
        errors.push(`${nm}: 우선순위는 0~99 정수여야 합니다.`);
    });
    if (input.algo === "rr" && (!Number.isInteger(input.quantum) || input.quantum < 1 || input.quantum > 99))
      errors.push("시간 할당량(Time Quantum)은 1~99 정수여야 합니다.");
    return errors;
  }

  /* 비선점형: 고를 때마다 key가 가장 작은 작업 (동률: 도착 → 입력 순서) */
  function runNonPreemptive(jobs, keyFn, log) {
    const left = jobs.slice(), segs = [];
    let t = 0;
    while (left.length) {
      let ready = left.filter((j) => j.arrival <= t);
      if (!ready.length) {
        const nt = Math.min(...left.map((j) => j.arrival));
        segs.push({ job: null, start: t, end: nt });
        log.push(`${t}~${nt}: 도착한 작업이 없어 CPU 유휴(Idle)`);
        t = nt; continue;
      }
      const keyed = ready.map((j) => ({ j, k: keyFn(j, t) }));
      keyed.sort((a, b) => a.k - b.k || a.j.arrival - b.j.arrival || a.j.idx - b.j.idx);
      const pick = keyed[0].j;
      segs.push({ job: pick.name, start: t, end: t + pick.burst });
      log.push({ t, pick, ready: keyed });
      left.splice(left.indexOf(pick), 1);
      t += pick.burst;
    }
    return segs;
  }

  /* 선점형: 1단위 시간마다 key 비교 (동률이면 실행 중 작업 유지) */
  function runPreemptive(jobs, keyFn, log, keyName) {
    const rem = new Map(jobs.map((j) => [j, j.burst]));
    const raw = [];
    let t = 0, cur = null, done = 0;
    while (done < jobs.length) {
      const ready = jobs.filter((j) => j.arrival <= t && rem.get(j) > 0);
      if (!ready.length) {
        const nt = Math.min(...jobs.filter((j) => rem.get(j) > 0).map((j) => j.arrival));
        raw.push({ job: null, start: t, end: nt }); t = nt; cur = null; continue;
      }
      ready.sort((a, b) => keyFn(a, rem.get(a)) - keyFn(b, rem.get(b)) || a.arrival - b.arrival || a.idx - b.idx);
      let pick = ready[0];
      if (cur && rem.get(cur) > 0 && keyFn(cur, rem.get(cur)) === keyFn(pick, rem.get(pick))) pick = cur;
      if (pick !== cur && cur && rem.get(cur) > 0) log.push(`시각 ${t}: ${pick.name}(${keyName} ${keyFn(pick, rem.get(pick))})이 ${cur.name}(${keyName} ${keyFn(cur, rem.get(cur))})을 선점`);
      else if (pick !== cur) log.push(`시각 ${t}: 준비된 작업 중 ${keyName}이 가장 작은 ${pick.name} 실행 (${ready.map((j) => `${j.name}=${keyFn(j, rem.get(j))}`).join(", ")})`);
      rem.set(pick, rem.get(pick) - 1);
      raw.push({ job: pick.name, start: t, end: t + 1 });
      t++; cur = pick;
      if (rem.get(pick) === 0) { done++; log.push(`시각 ${t}: ${pick.name} 완료`); cur = null; }
    }
    return raw;
  }

  function runRR(jobs, q, newFirst, log) {
    const byArr = jobs.slice().sort((a, b) => a.arrival - b.arrival || a.idx - b.idx);
    const rem = new Map(jobs.map((j) => [j, j.burst]));
    const queue = [], segs = [];
    let t = 0, k = 0, done = 0;
    const admit = (upto, strict) => {
      while (k < byArr.length && (strict ? byArr[k].arrival < upto : byArr[k].arrival <= upto)) queue.push(byArr[k++]);
    };
    admit(t, false);
    while (done < jobs.length) {
      if (!queue.length) {
        const nt = byArr[k].arrival;
        segs.push({ job: null, start: t, end: nt });
        log.push(`${t}~${nt}: 준비 큐가 비어 CPU 유휴(Idle)`);
        t = nt; admit(t, false); continue;
      }
      const j = queue.shift();
      const run = Math.min(q, rem.get(j));
      segs.push({ job: j.name, start: t, end: t + run });
      t += run;
      rem.set(j, rem.get(j) - run);
      if (rem.get(j) > 0) {
        if (newFirst) { admit(t, false); queue.push(j); }
        else { admit(t, true); queue.push(j); admit(t, false); }
        log.push(`${t - run}~${t}: ${j.name} ${run}만큼 실행 → 남은 ${rem.get(j)}, 큐 뒤로 · 큐 [${queue.map((x) => x.name).join(", ")}]`);
      } else {
        admit(t, false); done++;
        log.push(`${t - run}~${t}: ${j.name} ${run}만큼 실행 → 완료 · 큐 [${queue.map((x) => x.name).join(", ")}]`);
      }
    }
    return segs;
  }

  /* 연속된 같은 작업 구간 합치기 */
  function merge(segs) {
    const out = [];
    segs.forEach((s) => {
      const last = out[out.length - 1];
      if (last && last.job === s.job && last.end === s.start) last.end = s.end;
      else out.push({ ...s });
    });
    return out;
  }

  function compute(input) {
    const errors = validate(input);
    if (errors.length) return { ok: false, errors };
    const jobs = input.jobs.map((j, idx) => ({
      name: String(j.name || "").trim() || `#${idx + 1}`, arrival: j.arrival, burst: j.burst, priority: j.priority, idx,
    }));
    const log = [];
    let segs;
    switch (input.algo) {
      case "fcfs": segs = runNonPreemptive(jobs, (j) => j.arrival, log); break;
      case "sjf": segs = runNonPreemptive(jobs, (j) => j.burst, log); break;
      case "prio": segs = runNonPreemptive(jobs, (j) => j.priority, log); break;
      case "hrn": segs = runNonPreemptive(jobs, (j, t) => -((t - j.arrival + j.burst) / j.burst), log); break;
      case "srt": segs = merge(runPreemptive(jobs, (j, r) => r, log, "남은 시간")); break;
      case "prio-p": segs = merge(runPreemptive(jobs, (j) => j.priority, log, "우선순위 값")); break;
      case "rr": segs = runRR(jobs, input.quantum, input.newFirst !== false, log); break;
    }

    /* 비선점형 선택 기록 → 문장 */
    const steps = log.map((e) => {
      if (typeof e === "string") return e;
      const { t, pick, ready } = e;
      const end = t + pick.burst;
      const others = ready.length > 1;
      let why = "";
      if (input.algo === "fcfs") why = others ? "도착이 가장 빠름" : "준비된 유일한 작업";
      else if (input.algo === "sjf") why = others ? `실행 시간 비교 ${ready.map((x) => `${x.j.name}=${x.j.burst}`).join(", ")} → 가장 짧음` : "준비된 유일한 작업";
      else if (input.algo === "prio") why = others ? `우선순위 값 비교 ${ready.map((x) => `${x.j.name}=${x.j.priority}`).join(", ")} → 가장 작음(높은 우선순위)` : "준비된 유일한 작업";
      else if (input.algo === "hrn") why = others
        ? `응답비 = (대기+실행)÷실행: ${ready.map((x) => `${x.j.name}=(${t - x.j.arrival}+${x.j.burst})÷${x.j.burst}=${fmtNum(-x.k)}`).join(", ")} → 가장 큼`
        : "준비된 유일한 작업";
      return `${t}~${end}: ${pick.name} 실행 (${why})`;
    });

    const rows = jobs.map((j) => {
      const mine = segs.filter((s) => s.job === j.name);
      const first = Math.min(...mine.map((s) => s.start));
      const finish = Math.max(...mine.map((s) => s.end));
      const tat = finish - j.arrival, wait = tat - j.burst, resp = first - j.arrival;
      return { name: j.name, arrival: j.arrival, burst: j.burst, priority: j.priority, first, finish, tat, wait, resp };
    });
    const n = rows.length, sum = (k) => rows.reduce((a, r) => a + r[k], 0);
    const end = segs[segs.length - 1].end;
    const busy = segs.filter((s) => s.job).reduce((a, s) => a + s.end - s.start, 0);
    return {
      ok: true, algo: input.algo, segs, rows, steps, end,
      switches: segs.filter((s, i) => i > 0 && s.job && segs[i - 1].job && segs[i - 1].job !== s.job).length,
      utilization: avg(busy * 100, end),
      avg: { tat: avg(sum("tat"), n), wait: avg(sum("wait"), n), resp: avg(sum("resp"), n) },
      sums: { tat: sum("tat"), wait: sum("wait"), resp: sum("resp") },
    };
  }

  function fmtNum(v) { return String(Math.round(v * 100) / 100); }

  const PRESETS = [
    { id: "ex1", label: "기출 예시 (A·B·C)", jobs: [{ name: "A", arrival: 0, burst: 5, priority: 3 }, { name: "B", arrival: 1, burst: 2, priority: 1 }, { name: "C", arrival: 2, burst: 1, priority: 2 }], quantum: 2 },
    { id: "ex2", label: "P1~P4 (동시 도착)", jobs: [{ name: "P1", arrival: 0, burst: 10, priority: 3 }, { name: "P2", arrival: 0, burst: 1, priority: 1 }, { name: "P3", arrival: 0, burst: 2, priority: 4 }, { name: "P4", arrival: 0, burst: 5, priority: 2 }], quantum: 4 },
    { id: "ex3", label: "P1~P4 (도착 다름)", jobs: [{ name: "P1", arrival: 0, burst: 8, priority: 2 }, { name: "P2", arrival: 1, burst: 4, priority: 1 }, { name: "P3", arrival: 2, burst: 9, priority: 4 }, { name: "P4", arrival: 3, burst: 5, priority: 3 }], quantum: 4 },
  ];

  const api = { ALGOS, PRESETS, MAX_JOBS, validate, compute, avg };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else root.SchedMath = api;
})(typeof window !== "undefined" ? window : globalThis);
