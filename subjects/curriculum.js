/* =========================================================================
   과목 · 카테고리 목차 (데이터만 — 화면은 subjects/study.js가 그림)

   ▶ 새 학습 내용 추가 방법
     1) subjects/content/<id>.js 를 만들고 window.TOPICS["<id>"] = {...} 로 등록
        (형식은 subjects/content/cache-mapping.js 참고)
     2) 아래 tree 의 알맞은 위치 topics 배열에 "<id>" 추가
     3) index.html 에 <script src="subjects/content/<id>.js"></script> 추가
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
      tree: [
        {
          name: "컴퓨터구조",
          children: [
            { name: "CPU 및 캐시 기억장치", topics: ["cache-mapping"] },
          ],
        },
      ],
    },
    {
      id: "sec", name: "정보보호론", icon: "🔐", storeKey: "gong9_sec_v1",
      desc: "국가직 9급 전산직 정보보호론",
      tree: [],
    },
  ],
};
