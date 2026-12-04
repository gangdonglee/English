/* =========================================================================
   캐시 사상 계산 로직 (순수 함수 — 브라우저·Node 공용, DOM 사용 안 함)
   - compute(): 주소 비트 분할(Tag/Index/Offset) + 단계별 풀이
   - generate(): 계산 문제 자동 생성(4지선다 + 오답 해설)
   기준: 바이트 단위 주소 지정, 캐시 용량 = 데이터 저장 용량(태그·유효비트 제외)
   ========================================================================= */
(function (root) {
  "use strict";

  const OPTIONS = {
    addrBits: [16, 24, 32, 64],
    cacheKB: [4, 8, 16, 32, 64],
    blockB: [16, 32, 64, 128],
    ways: [1, 2, 4, 8, "full"],
  };

  const log2 = (n) => Math.round(Math.log2(n));
  const isPow2 = (n) => Number.isInteger(n) && n > 0 && Math.log2(n) % 1 === 0;
  const pow = (e) => `2<sup>${e}</sup>`;
  const logx = (n) => `log<sub>2</sub>${n}`;

  function wayLabel(w) {
    if (w === 1) return "직접 사상";
    if (w === "full") return "완전 연관 사상";
    return `${w}-way 집합 연관 사상`;
  }

  /* 입력 검증: 오류 메시지 배열(빈 배열이면 유효) */
  function validate(p) {
    const errs = [];
    if (!OPTIONS.addrBits.includes(p.addrBits)) errs.push("주소 길이는 16·24·32·64비트 중에서 고르세요.");
    if (!OPTIONS.cacheKB.includes(p.cacheKB)) errs.push("캐시 용량은 4·8·16·32·64KB 중에서 고르세요.");
    if (!OPTIONS.blockB.includes(p.blockB)) errs.push("블록 크기는 16·32·64·128바이트 중에서 고르세요.");
    if (!OPTIONS.ways.includes(p.ways)) errs.push("사상 방식을 고르세요.");
    if (errs.length) return errs;
    const c = log2(p.cacheKB * 1024);
    if (c >= p.addrBits) {
      errs.push(`캐시 용량(${p.cacheKB}KB = 2^${c}B)이 주기억장치 전체(주소 공간 2^${p.addrBits}B) 이상입니다. ` +
        `캐시는 주기억장치보다 작아야 하므로 더 작은 캐시나 더 긴 주소를 고르세요.`);
    }
    const lines = (p.cacheKB * 1024) / p.blockB;
    if (p.ways !== "full" && p.ways > lines) errs.push(`Way 수(${p.ways})가 캐시 라인 수(${lines})보다 많을 수 없습니다.`);
    return errs;
  }

  /* 핵심 계산 */
  function compute(p) {
    const errors = validate(p);
    if (errors.length) return { ok: false, errors };
    const A = p.addrBits, B = p.blockB, W = p.ways;
    const cacheBytes = p.cacheKB * 1024;
    const c = log2(cacheBytes), b = log2(B);
    const lines = cacheBytes / B;
    const full = W === "full";
    const ways = full ? lines : W;               // 집합당 라인 수
    const sets = lines / ways;
    const offset = b;
    const index = log2(sets);
    const tag = A - index - offset;
    const compares = ways;
    const indexName = full ? "없음" : (W === 1 ? "Line" : "Set");

    const steps = [
      { label: "캐시 용량", expr: `${p.cacheKB}KB = ${p.cacheKB} × 1024 = ${cacheBytes.toLocaleString()}B = ${pow(c)}B` },
      { label: "블록 크기", expr: `${B}B = ${pow(b)}B` },
      { label: "① 캐시 라인 수", expr: `캐시 용량 ÷ 블록 크기 = ${pow(c)} ÷ ${pow(b)} = ${pow(c - b)} = <b>${lines.toLocaleString()}개</b>` },
      full
        ? { label: "② 집합 수", expr: `완전 연관 사상은 모든 라인이 하나의 집합 → Way 수 = 라인 수(${lines.toLocaleString()}) → <b>집합 1개</b>` }
        : { label: "② 집합 수", expr: `라인 수 ÷ Way 수 = ${lines.toLocaleString()} ÷ ${W} = <b>${sets.toLocaleString()}개</b>` +
            (W === 1 ? " (직접 사상 = 1-way, 집합 수 = 라인 수)" : "") },
      { label: "③ Offset", expr: `${logx(`(블록 크기 ${B})`)} = <b>${offset}비트</b>` },
      full
        ? { label: "④ Index", expr: `${logx("1")} = <b>0비트</b> (라인/집합 번호 필드 없음)` }
        : { label: `④ Index(${indexName})`, expr: `${logx(`(집합 수 ${sets.toLocaleString()})`)} = <b>${index}비트</b>` },
      { label: "⑤ Tag", expr: `전체 주소 − Index − Offset = ${A} − ${index} − ${offset} = <b>${tag}비트</b>` },
      { label: "태그 비교 개수", expr: full
          ? `모든 라인의 태그를 병렬 비교 → <b>${compares.toLocaleString()}개</b>`
          : `집합 안의 라인 수(Way 수)만큼 → <b>${compares}개</b>` },
    ];

    return { ok: true, errors: [], A, B, W, cacheKB: p.cacheKB, cacheBytes, lines, ways, sets, offset, index, tag, compares, indexName, full, steps };
  }

  /* ------------------------------------------------------------------
     계산 문제 자동 생성
     ------------------------------------------------------------------ */
  const PROBLEM_TYPES = [
    { id: "lines", label: "라인 수" },
    { id: "sets", label: "집합 수" },
    { id: "tag", label: "Tag 비트" },
    { id: "offset", label: "Offset 비트" },
    { id: "index", label: "Index 비트" },
    { id: "place", label: "저장 위치" },
    { id: "compare", label: "태그 비교 개수" },
  ];

  const pick = (rng, arr) => arr[Math.floor(rng() * arr.length)];
  function shuffleWith(rng, arr) {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rng() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  }

  /* 시드 고정 난수(테스트용) */
  function seeded(seed) {
    let s = seed >>> 0;
    return () => { s = (s + 0x6D2B79F5) >>> 0; let t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  }

  function randomConfig(rng, waysPool, maxLines) {
    for (let i = 0; i < 200; i++) {
      const p = { addrBits: pick(rng, OPTIONS.addrBits), cacheKB: pick(rng, OPTIONS.cacheKB), blockB: pick(rng, OPTIONS.blockB), ways: pick(rng, waysPool) };
      const r = compute(p);
      if (r.ok && (!maxLines || r.lines <= maxLines)) return r;
    }
    throw new Error("유효한 설정을 만들지 못했습니다.");
  }

  function condText(r) {
    return `주소 길이 <b>${r.A}비트</b>(바이트 단위 주소 지정), 캐시 용량 <b>${r.cacheKB}KB</b>, ` +
      `블록 크기 <b>${r.B}바이트</b>인 <b>${wayLabel(r.W)}</b> 캐시`;
  }

  /* 정답 + 오답 후보 → 서로 다른 4개 보기 */
  function buildOptions(rng, correct, cands, unit, fmt, plainFallback) {
    const seen = new Set([correct.value]);
    const wrong = [];
    for (const c of cands) {
      if (wrong.length >= 3) break;
      if (!Number.isInteger(c.value) || c.value < 0 || seen.has(c.value)) continue;
      seen.add(c.value); wrong.push(c);
    }
    const fallback = plainFallback ? [] : [
      { value: correct.value * 2, why: "2배로 계산한 실수입니다. 2의 거듭제곱 지수를 1 크게 잡았는지 확인하세요." },
      { value: correct.value + 1, why: "1만큼 큰 값입니다. 지수(로그) 계산에서 1을 더 센 실수입니다." },
      { value: correct.value / 2, why: "절반으로 계산한 실수입니다. 2의 거듭제곱 지수를 1 작게 잡았는지 확인하세요." },
      { value: correct.value - 1, why: "1만큼 작은 값입니다. 지수(로그) 계산에서 1을 덜 센 실수입니다." },
      { value: correct.value * 4, why: "4배로 계산한 실수입니다." },
      { value: correct.value + 2, why: "2만큼 큰 값입니다. 비트 수 계산 실수입니다." },
    ];
    for (const c of fallback) {
      if (wrong.length >= 3) break;
      if (!Number.isInteger(c.value) || c.value < 0 || seen.has(c.value)) continue;
      seen.add(c.value); wrong.push(c);
    }
    /* 그래도 모자라면 정답 주변 값으로 채움 (항상 보기 4개 보장) */
    for (let k = 1; wrong.length < 3; k++) {
      for (const v of [correct.value + k, correct.value - k]) {
        if (wrong.length >= 3 || v < 0 || seen.has(v)) continue;
        seen.add(v); wrong.push({ value: v, why: `정답보다 ${Math.abs(v - correct.value)}만큼 ${v > correct.value ? "큰" : "작은"} 값입니다. 계산 과정을 다시 확인하세요.` });
      }
    }
    const all = shuffleWith(rng, [{ ...correct, correct: true }, ...wrong.map((w) => ({ ...w, correct: false }))]);
    return all.map((o) => ({ ...o, text: fmt ? fmt(o.value) : `${o.value.toLocaleString()}${unit}` }));
  }

  function generate(typeId, rng = Math.random) {
    const type = typeId || pick(rng, PROBLEM_TYPES).id;
    let r, question, correct, cands, unit = "", fmt = null, steps, extra = {};

    switch (type) {
      case "lines": {
        r = randomConfig(rng, [1, 2, 4, 8, "full"]);
        question = `${condText(r)}의 <b>캐시 라인 수</b>는?`;
        correct = { value: r.lines, why: `캐시 용량 ÷ 블록 크기 = ${r.cacheBytes.toLocaleString()} ÷ ${r.B} = ${r.lines.toLocaleString()}개. 사상 방식과 무관하게 라인 수는 같습니다.` };
        cands = [
          !r.full && r.W > 1 ? { value: r.sets, why: `집합 수(라인 수 ÷ Way 수)를 구했습니다. 라인 수는 Way 수로 나누기 전 값입니다.` } : null,
          { value: r.cacheKB * 1024 * 8 / r.B, why: `캐시 용량을 비트(×8)로 바꿔 나눴습니다. 용량과 블록 크기는 모두 바이트 단위로 맞춰야 합니다.` },
          { value: r.cacheKB * 1000 / r.B, why: `1KB를 1000B로 계산했습니다. 1KB = 1024B입니다.` },
          { value: r.lines / 2, why: `라인 수를 절반으로 계산했습니다. 2의 거듭제곱 지수를 확인하세요.` },
          { value: r.lines * 2, why: `라인 수를 2배로 계산했습니다. 2의 거듭제곱 지수를 확인하세요.` },
        ].filter(Boolean);
        unit = "개";
        break;
      }
      case "sets": {
        r = randomConfig(rng, [2, 4, 8]);
        question = `${condText(r)}의 <b>집합(Set) 수</b>는?`;
        correct = { value: r.sets, why: `라인 수 ${r.lines.toLocaleString()} ÷ Way 수 ${r.W} = ${r.sets.toLocaleString()}개` };
        cands = [
          { value: r.lines, why: `라인 수를 그대로 답했습니다. 집합 수는 라인 수를 Way 수(${r.W})로 나눈 값입니다.` },
          { value: r.W, why: `"${r.W}-way"를 집합 ${r.W}개로 착각했습니다. N-way는 집합 하나에 라인이 N개라는 뜻입니다.` },
          { value: r.lines * r.W, why: `라인 수에 Way 수를 곱했습니다. 집합 수는 나눠서 구합니다.` },
          { value: r.sets / 2, why: `절반으로 계산했습니다. 라인 수를 다시 확인하세요.` },
        ];
        unit = "개";
        break;
      }
      case "offset": {
        r = randomConfig(rng, [1, 2, 4, 8, "full"]);
        question = `${condText(r)}에서 주소의 <b>Offset(블록 내 위치) 필드</b>는 몇 비트인가?`;
        correct = { value: r.offset, why: `log2(블록 크기 ${r.B}) = ${r.offset}비트. 바이트 단위 주소이므로 블록 안의 바이트 위치를 가리킵니다.` };
        cands = [
          { value: r.offset + 3, why: `블록 크기를 비트로 바꿔(×8) 로그를 취했습니다. 바이트 단위 주소이므로 바이트 수로 계산합니다.` },
          { value: log2(r.lines), why: `라인 수의 로그를 구했습니다. 이 값은 직접 사상의 Line 필드 비트 수입니다.` },
          { value: r.index !== r.offset ? r.index : -1, why: `Index(Line/Set) 필드 비트 수를 답했습니다.` },
          { value: r.B, why: `로그를 취하지 않고 블록 크기 자체를 답했습니다.` },
          { value: log2(r.cacheBytes), why: `캐시 전체 용량의 로그를 구했습니다. Offset은 블록 크기로 정합니다.` },
        ];
        unit = "비트";
        break;
      }
      case "index": {
        r = randomConfig(rng, [1, 2, 4, 8]);
        const nm = r.W === 1 ? "Line" : "Set";
        question = `${condText(r)}에서 주소의 <b>Index(${nm}) 필드</b>는 몇 비트인가?`;
        correct = { value: r.index, why: `${r.W === 1 ? "라인 수" : "집합 수"} ${r.sets.toLocaleString()} = 2^${r.index} → ${r.index}비트` };
        cands = [
          r.W > 1 ? { value: log2(r.lines), why: `라인 수(${r.lines.toLocaleString()})의 로그를 구했습니다. 집합 연관 사상은 집합 수로 계산합니다.` } : null,
          r.W > 1 ? { value: log2(r.W), why: `Way 수의 로그를 구했습니다. Way 수는 집합 하나의 라인 수일 뿐 주소 필드에 나타나지 않습니다.` } : null,
          { value: r.offset, why: `Offset 비트 수(log2 ${r.B})를 답했습니다.` },
          { value: r.A - r.offset, why: `주소에서 Offset만 뺐습니다. 그 값은 블록 번호(Tag+Index) 전체의 비트 수입니다.` },
          { value: log2(r.cacheBytes), why: `캐시 용량(바이트)의 로그를 구했습니다. 블록 크기로 나눠 라인 수부터 구해야 합니다.` },
        ].filter(Boolean);
        unit = "비트";
        break;
      }
      case "tag": {
        r = randomConfig(rng, [1, 2, 4, 8, "full"]);
        question = `${condText(r)}에서 주소의 <b>Tag 필드</b>는 몇 비트인가?`;
        correct = { value: r.tag, why: `${r.A} − Index ${r.index} − Offset ${r.offset} = ${r.tag}비트` };
        const lineBits = log2(r.lines);
        cands = [
          !r.full && r.W > 1 ? { value: r.A - lineBits - r.offset, why: `Index를 라인 수(log2 ${r.lines.toLocaleString()} = ${lineBits})로 계산했습니다. 집합 연관은 집합 수로 계산합니다.` } : null,
          r.full ? { value: r.A - lineBits - r.offset, why: `완전 연관인데 라인 번호 필드(${lineBits}비트)를 뺐습니다. 완전 연관은 Index가 없습니다(0비트).` } : null,
          { value: r.A - r.index, why: `Offset(${r.offset}비트)을 빼지 않았습니다.` },
          !r.full ? { value: r.A - r.offset, why: `Index(${r.index}비트)를 빼지 않았습니다. 이 값은 완전 연관 사상일 때의 Tag입니다.` } : null,
          { value: r.A - log2(r.cacheBytes), why: `주소에서 캐시 용량 비트(log2 ${r.cacheBytes.toLocaleString()})를 뺐습니다. 직접 사상에서만 우연히 맞는 방식입니다.` },
          { value: r.A - r.index - r.offset - 3, why: `블록 크기를 비트(×8)로 보고 Offset을 3 크게 잡았습니다.` },
        ].filter(Boolean);
        unit = "비트";
        break;
      }
      case "place": {
        r = randomConfig(rng, [1, 2, 4, 8], 512);
        const S = r.sets;
        /* 블록 번호는 주소 공간 안(0 ~ 2^(주소-Offset) − 1)에서만 출제 */
        const blocks = 2 ** (r.A - r.offset);
        const qMax = Math.min(9, Math.floor(blocks / S) - 1);
        const q = 1 + Math.floor(rng() * qMax);
        const rem = Math.floor(rng() * S);
        const X = q * S + rem;
        const word = r.W === 1 ? "라인" : "집합";
        extra = { block: X };
        question = `${condText(r)}에서 <b>주기억장치 블록 ${X}번</b>(10진수, 0번부터)이 저장될 수 있는 <b>${word} 번호</b>는?`;
        fmt = (v) => `${word} ${v}`;
        correct = { value: rem, why: `${word} 번호 = 블록 번호 mod ${word} 수 = ${X} mod ${S} = ${rem} (몫 ${q}는 태그 값)` };
        cands = [
          r.W > 1 ? { value: X % r.lines, why: `라인 수(${r.lines})로 나눴습니다. 집합 연관 사상은 집합 수(${S})로 나눕니다.` } : null,
          { value: q, why: `나눗셈의 몫을 답했습니다. 몫 ${q}는 저장 위치가 아니라 Tag 값입니다.` },
          r.W > 1 ? { value: X % r.W, why: `Way 수(${r.W})로 나눴습니다. 집합 번호는 집합 수로 나눈 나머지입니다.` } : null,
          { value: rem + 1, why: `번호를 1부터 셌습니다. 라인·집합 번호는 0번부터 시작합니다.` },
          { value: X % (S * 2), why: `${word} 수를 2배(${S * 2})로 잘못 구했습니다.` },
          rem > 0 ? { value: rem - 1, why: `나머지 계산을 1 작게 했습니다.` } : null,
        ].filter(Boolean);
        break;
      }
      case "compare": {
        r = randomConfig(rng, [1, 2, 4, 8, "full"]);
        question = `${condText(r)}에서 데이터를 찾을 때 <b>한 번에 비교하는 태그의 개수</b>는?`;
        correct = { value: r.compares, why: r.full
          ? `완전 연관은 모든 라인(${r.lines.toLocaleString()}개)의 태그를 병렬 비교합니다.`
          : r.W === 1 ? `직접 사상은 위치가 1곳으로 정해져 있어 태그 1개만 비교합니다.`
          : `${r.W}-way는 정해진 집합 안의 ${r.W}개 라인 태그만 비교합니다.` };
        cands = [
          !r.full ? { value: r.sets, why: `집합 수를 답했습니다. 비교하는 것은 한 집합 안의 라인(=Way 수)입니다.` } : null,
          !r.full ? { value: r.lines, why: `모든 라인을 비교한다고 생각했습니다. 그건 완전 연관 사상입니다.` } : null,
          { value: 1, why: r.full ? `집합이 1개라서 비교도 1번이라고 착각했습니다. 그 집합 안의 모든 라인을 비교합니다.` : `직접 사상처럼 1개만 비교한다고 생각했습니다.` },
          { value: log2(r.lines), why: `라인 수의 로그(log2 ${r.lines.toLocaleString()})를 답했습니다. 직접 사상이었다면 Line 필드의 비트 수일 뿐, 비교 개수와는 무관합니다.` },
          r.full ? { value: r.lines / 2, why: `라인의 절반만 비교한다고 생각했습니다.` } : null,
          !r.full ? { value: r.W * 2, why: `Way 수의 2배로 계산했습니다.` } : null,
        ].filter(Boolean);
        unit = "개";
        break;
      }
      default:
        throw new Error("알 수 없는 문제 유형: " + type);
    }

    steps = r.steps;
    const options = buildOptions(rng, correct, cands, unit, fmt, type === "place");
    return {
      type,
      typeLabel: PROBLEM_TYPES.find((t) => t.id === type).label,
      config: { addrBits: r.A, cacheKB: r.cacheKB, blockB: r.B, ways: r.W },
      result: r,
      question,
      options,
      answerIndex: options.findIndex((o) => o.correct),
      answerValue: correct.value,
      steps,
      ...extra,
    };
  }

  /* 사상 방식별 저장 가능 라인 (시각화용: 블록 N개, 라인 L개) */
  function placement(mode, block, lines, ways) {
    if (mode === "direct") return { lines: [block % lines], set: block % lines, tag: Math.floor(block / lines), sets: lines };
    if (mode === "full") return { lines: [...Array(lines).keys()], set: 0, tag: block, sets: 1 };
    const sets = lines / ways, s = block % sets;
    return { lines: [...Array(ways).keys()].map((k) => s * ways + k), set: s, tag: Math.floor(block / sets), sets };
  }

  const api = { OPTIONS, PROBLEM_TYPES, wayLabel, validate, compute, generate, placement, seeded, log2, isPow2 };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else root.CacheMath = api;
})(typeof window !== "undefined" ? window : globalThis);
