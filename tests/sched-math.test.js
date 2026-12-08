/* CPU 스케줄링 계산 검증 — 실행: node tests/sched-math.test.js */
const assert = require("node:assert/strict");
const path = require("node:path");
const S = require(path.join(__dirname, "../subjects/sched-math.js"));
let n = 0;
const t = (name, fn) => { fn(); n++; console.log("  ✓ " + name); };
const ABC = [{ name: "A", arrival: 0, burst: 5, priority: 3 }, { name: "B", arrival: 1, burst: 2, priority: 1 }, { name: "C", arrival: 2, burst: 1, priority: 2 }];
const gantt = (r) => r.segs.map((s) => `${s.job || "-"}${s.start}-${s.end}`).join(" ");
const col = (r, k) => r.rows.map((x) => x[k]);

t("FCFS A·B·C: 대기 0,4,5 · 평균 대기 3 · 평균 반환 17÷3", () => {
  const r = S.compute({ algo: "fcfs", jobs: ABC });
  assert.equal(gantt(r), "A0-5 B5-7 C7-8");
  assert.deepEqual(col(r, "wait"), [0, 4, 5]);
  assert.equal(r.avg.wait.text, "3");
  assert.equal(r.avg.tat.text, "17÷3 (≈5.67)");
});
t("SRT A·B·C: 평균 대기 4÷3 · 평균 반환 4", () => {
  const r = S.compute({ algo: "srt", jobs: ABC });
  assert.equal(gantt(r), "A0-1 B1-3 C3-4 A4-8");
  assert.equal(r.avg.wait.text, "4÷3 (≈1.33)");
  assert.equal(r.avg.tat.text, "4");
});
t("RR q=2 A·B·C (새 도착 먼저): 평균 대기 2", () => {
  const r = S.compute({ algo: "rr", jobs: ABC, quantum: 2, newFirst: true });
  assert.equal(gantt(r), "A0-2 B2-4 C4-5 A5-7 A7-8");
  assert.deepEqual(col(r, "wait"), [3, 1, 2]);
  assert.equal(r.avg.wait.text, "2");
  assert.equal(r.avg.tat.text, "14÷3 (≈4.67)");
});
t("RR q=2 A·B·C (만료 작업 먼저)", () => {
  const r = S.compute({ algo: "rr", jobs: ABC, quantum: 2, newFirst: false });
  assert.equal(gantt(r), "A0-2 B2-4 A4-6 C6-7 A7-8");
});
const P = [{ name: "P1", arrival: 0, burst: 10, priority: 3 }, { name: "P2", arrival: 0, burst: 1, priority: 1 }, { name: "P3", arrival: 0, burst: 2, priority: 4 }, { name: "P4", arrival: 0, burst: 5, priority: 2 }];
t("FCFS 동시 도착 P1~P4: 평균 대기 (0+10+11+13)÷4", () => {
  const r = S.compute({ algo: "fcfs", jobs: P });
  assert.equal(r.avg.wait.text, "17÷2 (≈8.5)");
  assert.equal(r.avg.tat.text, "13");
});
t("SJF 동시 도착 P1~P4", () => {
  const r = S.compute({ algo: "sjf", jobs: P });
  assert.equal(gantt(r), "P2 0-1".replace(" ", "") + " P31-3 P43-8 P18-18");
});
t("RR q=4 동시 도착 P1~P4", () => {
  const r = S.compute({ algo: "rr", jobs: P, quantum: 4 });
  assert.equal(gantt(r), "P10-4 P24-5 P35-7 P47-11 P111-15 P415-16 P116-18");
  assert.deepEqual(col(r, "finish"), [18, 5, 7, 16]);
  assert.deepEqual(col(r, "wait"), [8, 4, 5, 11]);
  assert.equal(r.avg.wait.text, "7");
});
t("우선순위 비선점 / 선점", () => {
  assert.equal(gantt(S.compute({ algo: "prio", jobs: ABC })), "A0-5 B5-7 C7-8");
  assert.equal(gantt(S.compute({ algo: "prio-p", jobs: ABC })), "A0-1 B1-3 C3-4 A4-8");
});
t("HRN: 응답비 최대 선택", () => {
  const J = [{ name: "A", arrival: 0, burst: 3 }, { name: "B", arrival: 1, burst: 6 }, { name: "C", arrival: 2, burst: 2 }];
  // t=3: B=(2+6)/6=1.33, C=(1+2)/2=1.5 → C
  assert.equal(gantt(S.compute({ algo: "hrn", jobs: J })), "A0-3 C3-5 B5-11");
});
t("유휴 구간 처리", () => {
  const r = S.compute({ algo: "rr", jobs: [{ name: "A", arrival: 2, burst: 1 }, { name: "B", arrival: 5, burst: 2 }], quantum: 1 });
  assert.equal(gantt(r), "-0-2 A2-3 -3-5 B5-6 B6-7");
});
t("입력 오류", () => {
  assert.equal(S.compute({ algo: "rr", jobs: ABC, quantum: 0 }).ok, false);
  assert.equal(S.compute({ algo: "fcfs", jobs: [{ name: "A", arrival: 0, burst: 0 }] }).ok, false);
  assert.equal(S.compute({ algo: "fcfs", jobs: [] }).ok, false);
});
console.log(`\n스케줄링 계산 테스트 ${n}개 통과`);
