/* 캐시 계산 로직 검증 — 실행: node tests/cache-math.test.js (외부 라이브러리 없음) */
const assert = require("node:assert/strict");
const path = require("node:path");
const M = require(path.join(__dirname, "../subjects/cache-math.js"));

let n = 0;
const t = (name, fn) => { fn(); n++; console.log("  ✓ " + name); };

console.log("[계산기]");
t("32비트 · 16KB · 64B · 직접 사상", () => {
  const r = M.compute({ addrBits: 32, cacheKB: 16, blockB: 64, ways: 1 });
  assert.equal(r.ok, true);
  assert.deepEqual([r.lines, r.sets, r.offset, r.index, r.tag, r.compares], [256, 256, 6, 8, 18, 1]);
  assert.equal(r.indexName, "Line");
});
t("32비트 · 16KB · 64B · 4-way", () => {
  const r = M.compute({ addrBits: 32, cacheKB: 16, blockB: 64, ways: 4 });
  assert.deepEqual([r.lines, r.sets, r.offset, r.index, r.tag, r.compares], [256, 64, 6, 6, 20, 4]);
  assert.equal(r.indexName, "Set");
});
t("32비트 · 16KB · 64B · 완전 연관 (Index 0, 집합 1)", () => {
  const r = M.compute({ addrBits: 32, cacheKB: 16, blockB: 64, ways: "full" });
  assert.deepEqual([r.lines, r.sets, r.offset, r.index, r.tag, r.compares], [256, 1, 6, 0, 26, 256]);
});
t("16비트 · 4KB · 16B · 2-way", () => {
  const r = M.compute({ addrBits: 16, cacheKB: 4, blockB: 16, ways: 2 });
  assert.deepEqual([r.lines, r.sets, r.offset, r.index, r.tag], [256, 128, 4, 7, 5]);
});
t("64비트 · 64KB · 128B · 8-way", () => {
  const r = M.compute({ addrBits: 64, cacheKB: 64, blockB: 128, ways: 8 });
  assert.deepEqual([r.lines, r.sets, r.offset, r.index, r.tag, r.compares], [512, 64, 7, 6, 51, 8]);
});
t("무효 입력: 16비트 주소 + 64KB 캐시(주소 공간 이상)", () => {
  const r = M.compute({ addrBits: 16, cacheKB: 64, blockB: 64, ways: 1 });
  assert.equal(r.ok, false); assert.ok(r.errors[0].includes("주소 공간"));
});
t("무효 입력: 목록 밖 값", () => {
  assert.equal(M.compute({ addrBits: 20, cacheKB: 16, blockB: 64, ways: 1 }).ok, false);
  assert.equal(M.compute({ addrBits: 32, cacheKB: 16, blockB: 48, ways: 1 }).ok, false);
  assert.equal(M.compute({ addrBits: 32, cacheKB: 16, blockB: 64, ways: 3 }).ok, false);
});

t("전 조합(400개) 불변식", () => {
  let valid = 0;
  for (const A of M.OPTIONS.addrBits) for (const C of M.OPTIONS.cacheKB) for (const B of M.OPTIONS.blockB) {
    const rs = M.OPTIONS.ways.map((w) => M.compute({ addrBits: A, cacheKB: C, blockB: B, ways: w }));
    if (!rs[0].ok) { assert.ok(Math.log2(C * 1024) >= A); continue; }
    rs.forEach((r) => {
      valid++;
      assert.equal(r.tag + r.index + r.offset, A, "Tag+Index+Offset = 주소");
      assert.equal(r.lines * B, C * 1024, "라인 수 × 블록 = 용량");
      assert.equal(r.sets * r.ways, r.lines, "집합 수 × Way = 라인 수");
      assert.equal(2 ** r.offset, B); assert.equal(2 ** r.index, r.sets);
      assert.ok(r.tag >= 1);
    });
    const [d, w2, w4, w8, f] = rs;
    /* Way 2배 → Index 1 감소, Tag 1 증가, Offset 유지 */
    [[d, w2], [w2, w4], [w4, w8]].forEach(([a, b]) => {
      assert.equal(b.index, a.index - 1); assert.equal(b.tag, a.tag + 1); assert.equal(b.offset, a.offset);
    });
    assert.equal(f.index, 0); assert.equal(f.sets, 1); assert.equal(f.compares, f.lines);
    assert.ok(f.tag > w8.tag && w8.tag > d.tag, "태그: 완전 > 집합 > 직접");
    assert.equal(f.tag - d.tag, Math.log2(d.lines), "OX 6: 완전 연관 Tag = 직접 Tag + Line 비트");
  }
  assert.ok(valid > 350);
});

console.log("[시각화 배치]");
t("블록 8 · 라인 4", () => {
  for (let b = 0; b < 8; b++) {
    assert.deepEqual(M.placement("direct", b, 4, 2).lines, [b % 4]);
    assert.deepEqual(M.placement("full", b, 4, 2).lines, [0, 1, 2, 3]);
    const s = M.placement("set2", b, 4, 2);
    assert.equal(s.set, b % 2); assert.deepEqual(s.lines, [2 * (b % 2), 2 * (b % 2) + 1]);
  }
  assert.equal(M.placement("direct", 5, 4).tag, 1);
  assert.equal(M.placement("set2", 5, 4, 2).tag, 2);
});

console.log("[문제 자동 생성]");
t("유형별 3,000문항: 보기 4개 · 서로 다름 · 정답 1개 · 정답값 독립 검산 · 해설 존재", () => {
  const rng = M.seeded(20261204);
  for (const type of M.PROBLEM_TYPES.map((x) => x.id)) {
    for (let i = 0; i < 3000; i++) {
      const p = M.generate(type, rng);
      assert.equal(p.options.length, 4, type);
      assert.equal(new Set(p.options.map((o) => o.value)).size, 4, `${type}: 중복 보기`);
      assert.equal(new Set(p.options.map((o) => o.text)).size, 4, `${type}: 중복 텍스트`);
      assert.equal(p.options.filter((o) => o.correct).length, 1);
      assert.equal(p.options[p.answerIndex].value, p.answerValue);
      p.options.forEach((o) => { assert.ok(Number.isInteger(o.value) && o.value >= 0); assert.ok(o.why && o.why.length > 5); });
      assert.ok(p.steps.length >= 6);
      /* 정답을 공식에서 직접 다시 계산 */
      const c = p.config;
      const lines = (c.cacheKB * 1024) / c.blockB;
      const ways = c.ways === "full" ? lines : c.ways;
      const sets = lines / ways;
      const off = Math.log2(c.blockB), idx = Math.log2(sets);
      const expect = { lines, sets, offset: off, index: idx, tag: c.addrBits - idx - off, compare: ways,
        place: p.block % sets }[type];
      assert.equal(p.answerValue, expect, `${type} 정답 검산`);
      if (type === "sets" || type === "index" || type === "place") assert.notEqual(c.ways, "full");
      if (type === "sets") assert.ok(c.ways >= 2);
      if (type === "place") assert.ok(p.block < 2 ** (c.addrBits - off), "블록 번호가 주소 공간 안");
    }
  }
});
t("오답 보기가 실제 혼동 유형을 담는다 (4-way 집합 수 문제에 '집합 = Way 수' 함정)", () => {
  const rng = M.seeded(7);
  let seen = 0;
  for (let i = 0; i < 300; i++) {
    const p = M.generate("sets", rng);
    if (p.options.some((o) => !o.correct && o.value === p.config.ways && o.why.includes("way"))) seen++;
  }
  assert.ok(seen > 250, "Way 수 함정 보기 빈도 " + seen);
});

console.log("[콘텐츠]");
t("OX 정답·출처, 암기 카드 빈칸, 금지 문자", () => {
  global.window = {};
  require(path.join(__dirname, "../subjects/content/cache-mapping.js"));
  const topic = window.TOPICS["cache-mapping"];
  const ox = topic.tabs.find((x) => x.type === "ox").items;
  assert.equal(ox.map((i) => i.answer).join(""), "XOXOOO");
  ox.forEach((i) => { assert.equal(i.source, "기출형"); assert.ok(i.exp.length > 30); });
  const memo = topic.tabs.find((x) => x.type === "memo").cards;
  assert.ok(memo.length >= 5); memo.forEach((c) => assert.ok(/\[\[.+?\]\]/.test(c.text)));
  const all = JSON.stringify(topic);
  assert.ok(!/<[a-z/]/i.test(all), "원시 HTML 태그 금지");
  assert.ok(!/[₀-₉⁰-⁹²³¹]/.test(all), "유니코드 첨자 금지");
  const table = topic.tabs[0].sections.find((s) => s.kind === "table");
  assert.equal(table.rows.length, 8);
  table.rows.forEach((r) => assert.equal(r.length, 4));
});

console.log(`\n${n}개 테스트 통과`);
