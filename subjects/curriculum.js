/* =========================================================================
   과목 · 카테고리 목차 (데이터만 — 화면은 subjects/study.js가 그림)

   ▶ 새 학습 내용 추가 방법
     1) subjects/content/<id>.js 를 만들고 window.TOPICS["<id>"] = {...} 로 등록
        (형식은 subjects/content/cache-mapping.js 참고)
     2) 아래 tree 의 알맞은 위치 topics 배열에 "<id>" 추가
     3) index.html 에 <script src="subjects/content/<파일>.js"></script> 추가 (한 파일에 여러 주제 가능)
   ▶ 새 카테고리: { name, children:[...], topics:[...] } 노드를 추가
   ▶ storeKey: 과목별 학습 기록 localStorage 키 (영어 기록 "gong9_eng_v2"와 분리)
   ========================================================================= */
window.TOPICS = window.TOPICS || {};
window.CURRICULUM = {
  subjects: [
    {
      id: "eng", name: "영어", icon: "📗", builtin: true,
      desc: "국가직 9급 기출(2016~2025) 기반 학습 — 어휘 · 어법 · 독해",
    },
    {
      id: "cs", name: "컴퓨터일반", icon: "💻", storeKey: "gong9_cs_v1",
      desc: "국가직 9급 전산직 컴퓨터일반 — 핵심 이론 · 시각화 · 계산 문제",
      /* 강의 순서(테마 1~104)를 따른 대단원 → 주제 */
      tree: [
        { name: "컴퓨터 개요", topics: ["cs-hw-sw", "cs-perf-units"] },
        { name: "자료 표현", topics: ["cs-info-class", "cs-radix", "cs-codes", "cs-fixed-point", "cs-floating-point", "cs-op-precedence"] },
        { name: "디지털 논리회로", topics: ["cs-boolean", "cs-kmap", "cs-comb-circuit", "cs-seq-circuit"] },
        {
          name: "컴퓨터구조",
          children: [
            { name: "CPU와 명령어", topics: ["cs-cpu-components", "cs-control-unit", "cs-instruction", "cs-interrupt", "cs-micro-op", "cs-microprocessor"] },
            { name: "기억장치", topics: ["cs-main-memory", "cs-cache", "cache-mapping", "cs-raid"] },
            { name: "입출력과 병렬 처리", topics: ["cs-io", "cs-flynn", "cs-pipeline", "cs-graphics"] },
          ],
        },
        { name: "운영체제", topics: ["cs-os-overview", "cs-process-thread", "cs-process-state", "cs-concurrency", "cs-deadlock", "cs-cpu-scheduling", "cs-memory-mgmt", "cs-virtual-memory", "cs-disk-scheduling", "cs-file-mgmt", "cs-protection", "cs-unix"] },
        { name: "데이터 통신과 네트워크", topics: ["cs-datacomm-overview", "cs-transmission", "cs-modulation", "cs-multiplexing", "cs-protocol", "cs-osi", "cs-tcpip", "cs-ip", "cs-subnetting", "cs-icmp", "cs-error-flow-control", "cs-network-types", "cs-network-devices", "cs-lan", "cs-ubiquitous"] },
        { name: "자료구조와 알고리즘", topics: ["cs-ds-overview", "cs-algorithm", "cs-array-struct", "cs-linked-list", "cs-stack", "cs-queue", "cs-tree", "cs-graph", "cs-sorting", "cs-searching", "cs-hashing"] },
        { name: "데이터베이스", topics: ["cs-db-overview", "cs-db-system", "cs-data-modeling", "cs-relational-model", "cs-relational-ops", "cs-sql", "cs-view", "cs-normalization", "cs-query-opt", "cs-transaction", "cs-distributed-db", "cs-dw"] },
        { name: "소프트웨어 공학", topics: ["cs-sdlc", "cs-project-mgmt", "cs-requirements", "cs-design", "cs-oop", "cs-testing", "cs-quality"] },
        { name: "프로그래밍 언어", topics: ["cs-prog-lang", "cs-c-io", "cs-c-lang", "cs-python"] },
      ],
    },
    {
      id: "sec", name: "정보보호론", icon: "🔐", storeKey: "gong9_sec_v1",
      desc: "국가직 9급 전산직 정보보호론",
      tree: [],
    },
  ],
};
