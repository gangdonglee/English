/* 학습 콘텐츠 형식 검증 — 실행: node tests/content.test.js
   목차(curriculum.js)에 있는 모든 주제가 규칙대로 작성됐는지 기계적으로 확인합니다.
   (내용의 사실 여부는 사람/교차 검토로 확인) */
const fs = require("node:fs");
const path = require("node:path");
const ROOT = path.join(__dirname, "..");

global.window = {};
require(path.join(ROOT, "subjects/curriculum.js"));
const html = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");
const scripts = [...html.matchAll(/<script src="(subjects\/content\/[^"?]+)(?:\?[^"]*)?"/g)].map((m) => m[1]);
const missingFiles = scripts.filter((f) => !fs.existsSync(path.join(ROOT, f)));
scripts.filter((f) => fs.existsSync(path.join(ROOT, f))).forEach((f) => require(path.join(ROOT, f)));
const TOPICS = window.TOPICS;

const errors = [], warns = [];
const err = (id, m) => errors.push(`${id}: ${m}`);
const warn = (id, m) => warns.push(`${id}: ${m}`);
if (missingFiles.length) err("index.html", "없는 콘텐츠 파일: " + missingFiles.join(", "));

/* 목차 순회: 주제 id → 기대 경로 */
const expected = {};
const subjects = window.CURRICULUM.subjects.filter((s) => !s.builtin);
subjects.forEach((s) => {
  const walk = (nodes, trail) => (nodes || []).forEach((n) => {
    const p = [...trail, n.name];
    (n.topics || []).forEach((id) => {
      if (expected[id]) err(id, "목차에 두 번 등록됨");
      expected[id] = { subject: s.id, path: [s.name, ...p] };
    });
    walk(n.children, p);
  });
  walk(s.tree, []);
});

const BAD_HTML = /<[a-zA-Z\/]/;
const BAD_SCRIPT = /[₀-₉⁰-⁹¹²³]/;
const allIds = new Set();
const posCount = {};
let nQuiz = 0, nOx = 0, nMemo = 0;

function checkText(id, where, s) {
  if (typeof s !== "string" || !s.trim()) { err(id, `${where}: 빈 문자열`); return; }
  if (BAD_HTML.test(s)) err(id, `${where}: HTML 태그 금지 → ${s.slice(0, 60)}`);
  if (BAD_SCRIPT.test(s)) err(id, `${where}: 유니코드 첨자 금지 → ${s.slice(0, 60)}`);
  if ((s.match(/\*\*/g) || []).length % 2) err(id, `${where}: ** 짝이 맞지 않음`);
}
function checkCode(id, where, code) {
  if (typeof code !== "string" || !code.trim()) { err(id, `${where}: 코드 없음`); return; }
  if (BAD_SCRIPT.test(code)) err(id, `${where}: 유니코드 첨자 금지`);
  code.split("\n").forEach((l, i) => { if ([...l].length > 46) warn(id, `${where}: 코드 ${i + 1}행 ${[...l].length}자(모바일 가로 스크롤)`); });
}
function uniq(id, x) { if (allIds.has(x)) err(id, `id 중복: ${x}`); allIds.add(x); }

for (const [id, exp] of Object.entries(expected)) {
  const t = TOPICS[id];
  if (!t) { err(id, "콘텐츠 없음"); continue; }
  if (t.id !== id) err(id, `id 불일치 ${t.id}`);
  if (t.subject !== exp.subject) err(id, `subject ${t.subject} ≠ ${exp.subject}`);
  if (JSON.stringify(t.path) !== JSON.stringify(exp.path)) err(id, `path ${JSON.stringify(t.path)} ≠ ${JSON.stringify(exp.path)}`);
  checkText(id, "title", t.title);
  checkText(id, "summary", t.summary);
  const tabIds = new Set();
  (t.tabs || []).forEach((tab) => {
    if (tabIds.has(tab.id)) err(id, `탭 id 중복 ${tab.id}`); tabIds.add(tab.id);
    if (tab.type === "theory") {
      if (tab.sections.length < 3) warn(id, `이론 섹션 ${tab.sections.length}개`);
      if (!tab.sections.some((s) => s.kind === "tip")) warn(id, "tip 섹션 없음");
      tab.sections.forEach((s, i) => {
        const w = `theory[${i}]`;
        checkText(id, w + ".title", s.title);
        if (s.kind === "concept") {
          if (s.lead) checkText(id, w + ".lead", s.lead);
          (s.points || []).forEach((p, j) => checkText(id, `${w}.points[${j}]`, p));
          (s.formula || []).forEach((p, j) => checkText(id, `${w}.formula[${j}]`, p));
          if (s.example) checkText(id, w + ".example", s.example);
          if (!(s.points || []).length && !(s.formula || []).length) err(id, `${w}: 내용 없음`);
        } else if (s.kind === "table") {
          if (s.columns.length > 5) warn(id, `${w}: 열 ${s.columns.length}개`);
          s.columns.forEach((c) => checkText(id, w + ".col", c));
          s.rows.forEach((r, j) => {
            if (r.length !== s.columns.length) err(id, `${w}.rows[${j}]: 열 수 ${r.length} ≠ ${s.columns.length}`);
            r.forEach((c) => checkText(id, `${w}.rows[${j}]`, String(c)));
          });
          if (s.note) checkText(id, w + ".note", s.note);
        } else if (s.kind === "tip") {
          (s.points || []).forEach((p, j) => checkText(id, `${w}.points[${j}]`, p));
        } else if (s.kind === "code") {
          checkCode(id, w, s.code);
          if (s.note) checkText(id, w + ".note", s.note);
        } else err(id, `${w}: 알 수 없는 kind ${s.kind}`);
      });
    } else if (tab.type === "quiz") {
      if (tab.items.length < 4) warn(id, `4지선다 ${tab.items.length}개`);
      tab.items.forEach((q, i) => {
        nQuiz++; uniq(id, q.id);
        const w = `quiz[${i}]`;
        checkText(id, w + ".q", q.q); checkText(id, w + ".exp", q.exp);
        if (q.code) checkCode(id, w, q.code);
        if (!Array.isArray(q.options) || q.options.length !== 4) err(id, `${w}: 보기 4개 아님`);
        else {
          q.options.forEach((o, j) => checkText(id, `${w}.options[${j}]`, String(o)));
          if (new Set(q.options.map(String)).size !== 4) err(id, `${w}: 보기 중복`);
        }
        if (![0, 1, 2, 3].includes(q.answer)) err(id, `${w}: answer ${q.answer}`);
        else posCount[q.answer] = (posCount[q.answer] || 0) + 1;
        if (q.source !== "기출형") err(id, `${w}: source ${q.source}`);
      });
    } else if (tab.type === "ox") {
      const o = tab.items.filter((x) => x.answer === "O").length, x = tab.items.length - o;
      if (tab.items.length < 5) warn(id, `OX ${tab.items.length}개`);
      if (o < 1 || x < 1) warn(id, `OX 정답이 한쪽으로 쏠림 O${o}/X${x}`);
      tab.items.forEach((q, i) => {
        nOx++; uniq(id, q.id);
        const w = `ox[${i}]`;
        checkText(id, w + ".q", q.q); checkText(id, w + ".exp", q.exp);
        if (q.code) checkCode(id, w, q.code);
        if (!["O", "X"].includes(q.answer)) err(id, `${w}: answer ${q.answer}`);
        if (q.source !== "기출형") err(id, `${w}: source ${q.source}`);
      });
    } else if (tab.type === "memo") {
      tab.cards.forEach((c, i) => {
        nMemo++; uniq(id, c.id);
        checkText(id, `memo[${i}].title`, c.title); checkText(id, `memo[${i}].text`, c.text);
        if (!/\[\[.+?\]\]/.test(c.text)) err(id, `memo[${i}]: 빈칸 없음`);
      });
    } else if (tab.type === "widget") {
      // 위젯은 화면 테스트에서 확인
    } else err(id, `알 수 없는 탭 type ${tab.type}`);
  });
}
for (const id of Object.keys(TOPICS)) if (!expected[id]) warn(id, "목차에 없는 주제(화면에 안 보임)");

const total = Object.values(posCount).reduce((a, b) => a + b, 0);
const dist = [0, 1, 2, 3].map((i) => posCount[i] || 0);
if (total >= 40 && Math.max(...dist) > total * 0.4) warn("4지선다", `정답 위치 쏠림 ①②③④ = ${dist.join("/")}`);

console.log(`주제 ${Object.keys(expected).length}개 · 4지선다 ${nQuiz} · OX ${nOx} · 암기 카드 ${nMemo} · 정답 위치 ①②③④ = ${dist.join("/")}`);
if (warns.length) console.log(`\n경고 ${warns.length}건\n  ` + warns.slice(0, 60).join("\n  "));
if (errors.length) { console.log(`\n오류 ${errors.length}건\n  ` + errors.slice(0, 120).join("\n  ")); process.exit(1); }
console.log("\n콘텐츠 형식 검사 통과");
