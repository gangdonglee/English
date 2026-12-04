/* 컴퓨터일반 > 소프트웨어 공학 */
window.TOPICS = window.TOPICS || {};

window.TOPICS["cs-sdlc"] = {
  id: "cs-sdlc",
  title: "소프트웨어 개발 생명주기(Software Development Life Cycle)와 방법론",
  subject: "cs",
  path: ["컴퓨터일반", "소프트웨어 공학"],
  summary: "개발 과정의 구성 방식과 각 방법론이 중시하는 활동을 구분한다.",
  tabs: [
    { id: "theory", label: "핵심 이론", type: "theory", sections: [
      { kind: "concept", title: "소프트웨어 위기(Software Crisis)와 공학", points: [
        "규모와 복잡도가 커지면서 일정 지연, 비용 초과, 품질 저하, 유지보수 곤란이 두드러졌다.",
        "소프트웨어 공학(Software Engineering)은 개발·운영·유지보수에 체계적이고 규율 있으며 정량적으로 평가할 수 있는 접근을 적용하는 분야다.",
      ] },
      { kind: "table", title: "생명주기 모델(Life Cycle Model)", columns: ["모델", "핵심", "주의점"], rows: [
        ["폭포수(Waterfall)", "단계별 순차 진행", "후반 변경 부담"],
        ["프로토타입(Prototype)", "시제품으로 요구 확인", "폐기형(Throwaway)·진화형(Evolutionary)"],
        ["나선형(Spiral)", "위험 중심 반복", "위험 분석(Risk Analysis) 역량 필요"],
        ["V 모델(V-Model)", "개발과 테스트 대응", "테스트 조기 계획"],
        ["반복·점진(Iterative and Incremental)", "개선·기능 확대", "통합 관리 필요"],
      ] },
      { kind: "concept", title: "모델별 단계와 산출물", points: [
        "나선형(Spiral)의 한 주기는 **계획(Planning) → 위험 분석(Risk Analysis) → 개발(Development) → 평가(Evaluation)**로 정리한다. 위험 분석에 시제품을 활용할 수 있다.",
        "V 모델(V-Model)의 대표 대응은 사용자 요구–인수(Acceptance), 시스템 요구–시스템, 아키텍처–통합(Integration), 상세 설계–단위 테스트(Unit Testing)다.",
        "반복 개발(Iterative Development)은 기존 결과를 다시 다듬고, 점진 개발(Incremental Development)은 기능을 나누어 추가한다. 두 방식을 함께 적용할 수 있다.",
      ] },
      { kind: "concept", title: "애자일(Agile)과 대표 실천법", points: [
        "애자일 선언(Agile Manifesto)은 절차·도구보다 **개인과 상호작용**, 포괄적 문서보다 **작동하는 소프트웨어**, 계약 협상보다 **고객과의 협력**, 계획 준수보다 **변화 대응**을 더 중시한다.",
        "XP는 짝 프로그래밍(Pair Programming), 테스트 주도 개발(TDD), 리팩토링(Refactoring), 지속적 통합(Continuous Integration), 작은 릴리스를 강조한다. TDD는 실패하는 테스트 작성 → 통과 → 리팩토링 순이다.",
        "스크럼(Scrum)의 스프린트(Sprint)는 한 달 이하의 고정 길이 주기다. 제품 백로그(Product Backlog)에는 제품 개선 작업을 순서화하고, 스프린트 백로그(Sprint Backlog)에는 목표·선택된 작업·실행 계획을 담는다.",
        "제품 책임자(Product Owner)는 제품 백로그의 효과적 관리를 책임지고, 개발자는 스프린트 백로그를 만든다. 스크럼 마스터(Scrum Master)는 스크럼 정착을 돕고 장애물 제거를 촉진한다. 리뷰(Sprint Review)는 성과와 다음 방향, 회고(Sprint Retrospective)는 팀의 일하는 방식을 살핀다.",
        "린(Lean)은 낭비 제거와 가치 전달을 중시한다. 칸반(Kanban)은 흐름을 시각화하고 진행 중 작업(WIP)을 제한해 병목을 관리한다.",
      ] },
      { kind: "table", title: "개발 방법론 비교", columns: ["방법론", "분석·설계 중심"], rows: [
        ["구조적(Structured)", "기능 분해·자료 흐름(Data Flow)"],
        ["정보공학(Information Engineering)", "전사 정보·데이터"],
        ["객체지향(Object-Oriented)", "객체와 상호작용"],
        ["CBD(Component-Based Development)", "컴포넌트 조립·재사용"],
      ] },
      { kind: "tip", title: "시험 포인트", points: [
        "폭포수(Waterfall)는 앞 단계 산출물을 바탕으로 다음 단계에 들어간다. 요구가 자주 바뀌면 후반 재작업 부담이 크다.",
        "애자일 선언(Agile Manifesto)은 문서·계약·계획에도 가치가 있음을 인정한다. CBD는 명시된 인터페이스를 기준으로 컴포넌트를 조립한다.",
      ] },
    ] },
    { id: "quiz", label: "기출형 문제", type: "quiz", items: [
      { id: "cs-sdlc-q1", q: "매 주기마다 대안을 검토하고 위험을 분석한 후 개발과 평가를 수행하는 모델은?", options: ["나선형", "폭포수", "V 모델", "폐기형 프로토타입"], answer: 0, exp: "나선형은 위험 분석을 각 반복의 핵심 활동으로 둔다. 폐기형 시제품은 요구를 확인하는 수단이며 나선형의 위험 분석에도 쓰일 수 있다.", source: "기출형" },
      { id: "cs-sdlc-q2", q: "V 모델에서 상세 설계와 대표적으로 대응하는 테스트는?", options: ["인수 테스트", "단위 테스트", "통합 테스트", "시스템 테스트"], answer: 1, exp: "상세 설계는 개별 모듈의 내부 설계이므로 단위 테스트와 대응한다. 모듈 간 인터페이스를 다루는 아키텍처 설계는 통합 테스트와 대응한다.", source: "기출형" },
      { id: "cs-sdlc-q3", q: "스크럼에서 스프린트 목표와 선택된 작업, 실행 계획을 함께 담는 것은?", options: ["제품 백로그", "증분", "스프린트 백로그", "완료의 정의"], answer: 2, exp: "스프린트 백로그는 해당 스프린트에서 왜, 무엇을, 어떻게 할지를 나타낸다. 제품 백로그는 제품을 개선하는 데 필요한 작업의 순서 있는 목록이다.", source: "기출형" },
      { id: "cs-sdlc-q4", q: "전사 차원에서 정보 구조를 계획하고 데이터 모델을 중심으로 개발하는 방법론은?", options: ["구조적 방법론", "객체지향 방법론", "CBD", "정보공학 방법론"], answer: 3, exp: "정보공학은 전사 정보 요구와 데이터 구조를 중시한다. 구조적 방법론은 기능 분해와 자료 흐름 분석에 초점을 둔다.", source: "기출형" },
      { id: "cs-sdlc-q5", q: "같은 워크스테이션에서 두 개발자가 함께 코드를 작성하고 검토하는 XP 실천법은?", options: ["짝 프로그래밍", "지속적 통합", "작은 릴리스", "공동 코드 소유"], answer: 0, exp: "짝 프로그래밍에서는 두 개발자가 구현과 검토를 함께 수행한다. 공동 코드 소유는 팀원이 코드의 특정 부분을 독점하지 않고 함께 수정할 수 있다는 원칙이다.", source: "기출형" },
    ] },
    { id: "ox", label: "OX 문제", type: "ox", items: [
      { id: "cs-sdlc-ox1", q: "폭포수 모델에서는 요구 변경이 늦게 발견될수록 이전 산출물의 재작업이 커질 수 있다.", answer: "O", exp: "후속 단계는 앞 단계 산출물에 의존한다. 요구 변경은 설계와 구현에도 영향을 줄 수 있다.", source: "기출형" },
      { id: "cs-sdlc-ox2", q: "프로토타입 모델에서 만든 시제품은 반드시 최종 제품의 코드로 발전시킨다.", answer: "X", exp: "폐기형 시제품은 요구를 확인한 뒤 버릴 수 있다. 진화형은 시제품을 개선하여 제품으로 발전시킨다.", source: "기출형" },
      { id: "cs-sdlc-ox3", q: "애자일 선언은 계약 협상보다 고객과의 협력을 더 중시한다.", answer: "O", exp: "고객 협력을 중시하는 것은 애자일 선언의 가치다. 협력 과정에서 요구를 주기적으로 확인하고 조정할 수 있다.", source: "기출형" },
      { id: "cs-sdlc-ox4", q: "TDD에서는 기능 구현을 마친 다음 해당 기능의 첫 테스트를 작성한다.", answer: "X", exp: "TDD에서는 먼저 새 요구를 표현하는 테스트를 작성해 실패를 확인한다. 이어서 테스트를 통과시키고 코드를 정리한다.", source: "기출형" },
      { id: "cs-sdlc-ox5", q: "칸반은 진행 중 작업 수를 제한하여 흐름을 관리할 수 있다.", answer: "O", exp: "진행 중 작업을 제한하면 한 단계에 과도한 일이 쌓이는 것을 줄일 수 있다. 보드에 작업 상태를 표시하면 병목을 살피기 쉽다.", source: "기출형" },
      { id: "cs-sdlc-ox6", q: "스크럼 마스터는 제품 백로그의 항목 순서를 결정할 책임을 맡는다.", answer: "X", exp: "제품 백로그 순서에 대한 책임은 제품 책임자에게 있다. 스크럼 마스터는 팀이 스크럼을 효과적으로 적용하도록 돕는다.", source: "기출형" },
    ] },
    { id: "memo", label: "암기 카드", type: "memo", cards: [
      { id: "cs-sdlc-m1", title: "나선형 한 주기", text: "계획 → [[위험 분석]] → 개발 → [[평가]]." },
      { id: "cs-sdlc-m2", title: "V 모델 대응", text: "사용자 요구는 [[인수]], 상세 설계는 [[단위]] 테스트와 대응한다." },
      { id: "cs-sdlc-m3", title: "TDD 순서", text: "실패하는 [[테스트]]를 작성하고 통과시킨 뒤 [[리팩토링]]한다." },
      { id: "cs-sdlc-m4", title: "칸반의 제한 대상", text: "흐름을 관리하기 위해 [[진행 중 작업]]을 제한한다." },
    ] },
  ],
};

window.TOPICS["cs-project-mgmt"] = {
  id: "cs-project-mgmt",
  title: "프로젝트 관리(Project Management): 비용·일정",
  subject: "cs",
  path: ["컴퓨터일반", "소프트웨어 공학"],
  summary: "개발 규모와 공수를 추정하고 작업 간 선후 관계에서 일정을 산정한다.",
  tabs: [
    { id: "theory", label: "핵심 이론", type: "theory", sections: [
      { kind: "concept", title: "3P와 LOC 추정", points: [
        "3P는 사람(People), 문제(Problem), 프로세스(Process)다. 누가 일하는지, 무엇을 해결하는지, 어떻게 개발하는지를 정한다.",
        "LOC(Lines of Code)는 소스 코드 행 수를 규모 지표로 삼는다. 월간 생산성이 1인당 500 LOC일 때 12,000 LOC의 공수(Effort)는 24인월(Person-Month)이다. 같은 생산성의 4명이 계속 투입된다고 가정하면 6개월이며, 인월당 300만 원이면 인건비는 7,200만 원이다.",
        "델파이(Delphi)는 익명 의견을 수집하고 요약 결과를 공유해 여러 차례 추정을 조정하는 전문가 판단 기법이다.",
      ], formula: ["공수(인월) = 예상 LOC ÷ 1인월 생산성", "기간 = 공수 ÷ 평균 투입 인원"] },
      { kind: "table", title: "기본 COCOMO 유형", columns: ["유형", "프로젝트 특징"], rows: [
        ["조직형(Organic)", "친숙한 환경·숙련 팀"],
        ["반분리형(Semidetached)", "혼합 숙련도·중간 규모"],
        ["내장형(Embedded)", "강한 HW·운영 제약"],
      ], note: "기본 COCOMO는 KLOC를 공수(Effort) 식에 넣고 프로젝트 유형에 따라 계수와 지수를 달리한다." },
      { kind: "concept", title: "기능 점수(Function Point)와 Putnam", points: [
        "기능 점수(FP)는 외부 입력(External Input)·출력(External Output)·조회(External Inquiry), 내부 논리 파일(Internal Logical File), 외부 인터페이스 파일(External Interface File)을 유형 및 복잡도에 따라 가중 합산하여 기능 규모를 측정한다.",
        "Putnam 모형은 Rayleigh 곡선으로 시간에 따른 인력 투입을 모델링한다. 소프트웨어 방정식(Software Equation)으로 규모, 공수(Effort), 일정, 생산성의 관계를 나타낸다.",
      ] },
      { kind: "concept", title: "일정 계획과 임계 경로(Critical Path)", points: [
        "WBS(Work Breakdown Structure)는 프로젝트 범위를 계층적으로 분해해 관리할 작업 패키지(Work Package)를 정한다. 간트 차트(Gantt Chart)는 시간축 위 막대로 시작·종료 시점과 진행 상태를 보여 준다.",
        "PERT(Program Evaluation and Review Technique)는 낙관치(Optimistic Estimate) a, 최빈치(Most Likely Estimate) m, 비관치(Pessimistic Estimate) b로 기대 시간을 구한다. 전통적인 CPM(Critical Path Method)은 작업 기간을 확정값으로 두고 일정과 여유를 분석한다.",
        "임계 경로는 시작에서 종료까지 기간 합이 가장 긴 경로다. 일반적인 일정망에서 임계 활동의 총여유(Total Float)는 0이고, 임계 경로가 여러 개일 수 있다.",
      ], formula: ["PERT 기대 시간 = (a + 4m + b) ÷ 6", "총여유 = 최종 시작 − 최초 시작"] },
      { kind: "code", title: "병렬 작업의 일정 예", lang: "text", code: "A(2일) → B(5일) → D(3일) = 10일\nA(2일) → C(3일) → D(3일) = 8일", note: "A가 끝나면 B와 C를 동시에 시작할 수 있고 D는 둘 다 끝나야 시작한다. 임계 경로(Critical Path)는 A–B–D이며 C의 총여유(Total Float)는 2일이다." },
      { kind: "tip", title: "시험 포인트", points: [
        "브룩스의 법칙(Brooks's Law)은 지연된 소프트웨어 프로젝트에 인력을 추가하면 교육과 의사소통 부담으로 더 늦어질 수 있다는 뜻이다.",
        "위험은 식별 → 발생 가능성과 영향 분석 → 대응 계획 → 감시·통제 순으로 관리한다. 대응 방식에는 회피(Avoidance), 완화(Mitigation), 전가(Transfer), 수용(Acceptance)이 있다.",
      ] },
    ] },
    { id: "quiz", label: "기출형 문제", type: "quiz", items: [
      { id: "cs-project-mgmt-q1", q: "12,000 LOC를 개발한다. 생산성은 1인월당 500 LOC이고 4명이 일정하게 투입된다. 공수와 기간은?", options: ["6인월, 24개월", "24인월, 6개월", "24인월, 4개월", "48인월, 12개월"], answer: 1, exp: "12,000을 500으로 나누면 24인월이다. 일정한 생산성을 가정하고 공수를 인원 4로 나누면 6개월이므로 공수와 기간을 구분해야 한다.", source: "기출형" },
      { id: "cs-project-mgmt-q2", q: "A 완료 후 B와 C를 병렬 수행하고 둘 다 완료되면 D를 시작한다. A, B, C, D가 각각 2일, 5일, 3일, 3일 걸릴 때 전체 최소 기간은?", options: ["8일", "9일", "10일", "13일"], answer: 2, exp: "두 경로의 기간은 각각 10일과 8일이다. D는 B와 C가 모두 끝나야 하므로 긴 경로가 기준이며, 13일은 병렬 작업을 직렬로 더한 값이다.", source: "기출형" },
      { id: "cs-project-mgmt-q3", q: "PERT에서 낙관치 2일, 최빈치 5일, 비관치 8일인 작업의 기대 시간은?", options: ["2일", "4일", "6일", "5일"], answer: 3, exp: "최빈치에 가중치 4를 주어 (2 + 4 × 5 + 8) ÷ 6 = 5일로 계산한다. 낙관치만 사용하는 2일은 세 추정치를 종합한 값이 아니다.", source: "기출형" },
      { id: "cs-project-mgmt-q4", q: "기능 점수 산정에서 직접 집계하는 항목은?", options: ["외부 조회", "소스 코드 행", "투입 인월", "테스트 결함"], answer: 0, exp: "외부 조회는 기능 점수의 기능 유형 중 하나다. 소스 코드 행은 LOC 기법의 규모 지표이고 인월은 공수 단위다.", source: "기출형" },
      { id: "cs-project-mgmt-q5", q: "엄격한 하드웨어 및 운영 제약을 받는 소프트웨어에 대응하는 기본 COCOMO 유형은?", options: ["조직형", "내장형", "반분리형", "기능형"], answer: 1, exp: "내장형은 하드웨어, 운영 규칙 등 강한 제약에 묶인 개발에 대응한다. 반분리형의 대표 단서는 중간 규모와 혼합된 팀 숙련도다.", source: "기출형" },
    ] },
    { id: "ox", label: "OX 문제", type: "ox", items: [
      { id: "cs-project-mgmt-ox1", q: "WBS는 프로젝트의 작업 범위를 계층적으로 분해한다.", answer: "O", exp: "WBS는 작업 범위를 관리 가능한 단위로 나눈다. 작업의 선후 관계와 시간은 이 분해 결과를 바탕으로 별도 계획할 수 있다.", source: "기출형" },
      { id: "cs-project-mgmt-ox2", q: "임계 경로는 프로젝트에서 작업 기간 합이 가장 짧은 경로다.", answer: "X", exp: "프로젝트가 끝나려면 전체 작업이 완료되어야 한다. 선후 관계를 따라 기간 합이 가장 긴 경로가 최소 완료 시점을 결정한다.", source: "기출형" },
      { id: "cs-project-mgmt-ox3", q: "델파이는 전문가의 응답을 요약하고 후속 라운드에서 의견을 수정할 기회를 준다.", answer: "O", exp: "익명 응답과 통제된 피드백을 반복하는 방식이다. 특정 전문가의 권위가 다른 응답을 좌우하는 효과를 줄일 수 있다.", source: "기출형" },
      { id: "cs-project-mgmt-ox4", q: "Putnam 모형은 Rayleigh 곡선으로 인력 투입의 시간적 분포를 설명한다.", answer: "O", exp: "개발 기간 내 인력 투입이 시간에 따라 달라진다고 본다. 전체 기간에 동일 인원이 계속 일한다는 가정과 구별한다.", source: "기출형" },
      { id: "cs-project-mgmt-ox5", q: "브룩스의 법칙에 따르면 지연된 프로젝트는 인력을 추가하는 즉시 일정이 단축된다.", answer: "X", exp: "신규 인력의 교육과 의사소통에 기존 팀의 시간이 든다. 이 부담 때문에 오히려 지연이 심해질 수 있다.", source: "기출형" },
      { id: "cs-project-mgmt-ox6", q: "위험 대응 계획을 수립하면 이후 위험 감시는 생략해도 된다.", answer: "X", exp: "위험은 프로젝트 중에 새로 발생하거나 규모가 달라질 수 있다. 감시를 통해 기존 대응 효과를 확인하고 계획을 조정한다.", source: "기출형" },
    ] },
    { id: "memo", label: "암기 카드", type: "memo", cards: [
      { id: "cs-project-mgmt-m1", title: "프로젝트 관리 3P", text: "[[사람]], [[문제]], [[프로세스]]." },
      { id: "cs-project-mgmt-m2", title: "LOC 공수와 기간", text: "예상 LOC를 [[1인월 생산성]]으로 나누면 공수, 공수를 [[평균 투입 인원]]으로 나누면 기간이다." },
      { id: "cs-project-mgmt-m3", title: "PERT와 임계 경로", text: "PERT에서 [[최빈치]]에 가중치 4를 주며, 임계 경로는 기간 합이 가장 [[긴]] 경로다." },
      { id: "cs-project-mgmt-m4", title: "일정 계획 도구", text: "[[WBS]]는 작업을 계층 분해하고, [[간트 차트]]는 시간축에 작업을 표시한다." },
    ] },
  ],
};

window.TOPICS["cs-requirements"] = {
  id: "cs-requirements",
  title: "요구사항 분석(Requirements Analysis)",
  subject: "cs",
  path: ["컴퓨터일반", "소프트웨어 공학"],
  summary: "사용자 요구를 도출하고 분석 모델과 명세로 표현한 뒤 적합성을 확인한다.",
  tabs: [
    { id: "theory", label: "핵심 이론", type: "theory", sections: [
      { kind: "concept", title: "요구 유형과 요구 공학(Requirements Engineering)", points: [
        "기능 요구(Functional Requirement)는 시스템이 제공할 동작이다. 도서 검색, 대출 승인 등이 해당한다. 비기능 요구(Nonfunctional Requirement)는 성능, 가용성(Availability), 보안 등의 품질이나 기술·운영 제약이다.",
        "**도출(Elicitation) → 분석(Analysis) → 명세(Specification) → 검증(Validation)** 순으로 정리한다. 면담·관찰 등으로 요구를 모으고, 충돌과 우선순위를 조정한 뒤, 명세서에 기록하고 이해관계자(Stakeholder)와 점검한다.",
        "명세는 모호하지 않고 일관되며 시험 가능해야 한다. 응답이 빨라야 한다는 표현은 부하 조건과 응답 시간 기준을 정해 구체화한다.",
      ] },
      { kind: "table", title: "DFD(Data Flow Diagram) 구성 요소", columns: ["요소", "기호", "의미"], rows: [
        ["처리(Process)", "원 또는 둥근 사각형", "입력을 출력으로 변환"],
        ["자료 흐름(Data Flow)", "화살표", "자료 이동 방향"],
        ["자료 저장소(Data Store)", "평행선 또는 열린 상자", "자료 보관"],
        ["외부 개체(External Entity)", "사각형", "자료 출발·도착점"],
      ], note: "처리와 저장소의 기호는 표기법에 따라 다르다. 상위 처리와 하위 DFD는 경계를 드나드는 자료 흐름이 일치해야 한다." },
      { kind: "table", title: "자료 사전(Data Dictionary) 기호", columns: ["기호", "뜻"], rows: [
        ["`=`", "정의(Definition)"],
        ["`+`", "연결·구성(Concatenation)"],
        ["`[A | B]`", "대안 중 선택(Selection)"],
        ["`{A}`", "반복(Repetition)"],
        ["`(A)`", "생략 가능(Optional)"],
        ["`* 주석 *`", "설명"],
      ], note: "주석은 양쪽의 별표로 감싼다. 반복의 횟수 범위를 추가로 표기할 수 있다." },
      { kind: "concept", title: "구조적 분석(Structured Analysis) 도구와 유스케이스(Use Case)", points: [
        "소단위 명세서(Mini-Specification)(미니 명세)는 더 분해하지 않는 DFD 처리의 내부 논리를 구조적 영어(Structured English), 결정표(Decision Table), 결정 트리(Decision Tree) 등으로 기술한다.",
        "ERD(Entity-Relationship Diagram)는 개체·속성·관계와 대응 수(Cardinality)를 표현한다. STD(State Transition Diagram)는 상태와 사건에 따른 상태 전이(State Transition)를 표현한다.",
        "유스케이스는 액터(Actor)가 목표를 달성하기 위해 시스템과 상호작용하는 흐름이다. 액터는 사람이나 외부 시스템이 맡는 역할이며, 명세에 기본·대안·예외 흐름을 둘 수 있다.",
        "포함(include)은 공통 행동을 호출하는 관계다. 확장(extend)은 조건에 따라 기본 유스케이스의 확장점에 행동을 더한다.",
      ] },
      { kind: "tip", title: "시험 포인트", points: [
        "검토(Review)는 이해관계자가 명세의 누락·모순을 찾는 활동이고, 프로토타이핑(Prototyping)은 동작을 보여 주고 피드백으로 요구를 확인하는 방법이다.",
        "추적 매트릭스(Traceability Matrix)는 요구를 출처·설계·테스트 등과 연결한다. 변경 영향과 테스트가 빠진 요구를 확인할 수 있다.",
        "DFD는 자료의 흐름을 표현한다. 처리 내부의 제어 순서나 사건에 따른 상태 변화는 별도 모델로 기술한다.",
      ] },
    ] },
    { id: "quiz", label: "기출형 문제", type: "quiz", items: [
      { id: "cs-requirements-q1", q: "비기능 요구사항에 해당하는 것은?", options: ["회원이 비밀번호를 재설정한다.", "직원이 신규 대출을 승인한다.", "동시 접속 부하에서 응답 시간 상한을 충족한다.", "이용자가 제목으로 도서를 검색한다."], answer: 2, exp: "부하에 따른 응답 시간 한도는 성능 제약이다. 검색과 승인, 재설정은 시스템이 제공할 기능이다.", source: "기출형" },
      { id: "cs-requirements-q2", q: "자료 사전에서 주소가 생략될 수 있음을 나타내는 표기는?", options: ["{주소}", "[주소]", "=주소", "(주소)"], answer: 3, exp: "소괄호는 선택적으로 포함되는 요소를 나타낸다. 중괄호는 반복, 대괄호 표기는 대안 선택에 사용한다.", source: "기출형" },
      { id: "cs-requirements-q3", q: "최하위 DFD 처리의 조건별 업무 규칙을 결정표로 명시할 때 사용할 산출물은?", options: ["소단위 명세서", "자료 사전", "ERD", "상태 전이도"], answer: 0, exp: "소단위 명세서는 최하위 처리의 내부 논리를 기술한다. 자료 사전은 자료 이름과 구성 등을 정의하고, ERD는 데이터 관계를 표현한다.", source: "기출형" },
      { id: "cs-requirements-q4", q: "요구 변경 시 영향을 받는 설계 요소와 다시 실행할 테스트를 찾는 데 가장 직접적인 도구는?", options: ["상태 전이도", "요구사항 추적 매트릭스", "자료 사전", "프로토타입"], answer: 1, exp: "추적 매트릭스에는 요구와 설계 및 테스트 간의 연결이 기록된다. 프로토타입은 사용자 피드백을 얻는 데 효과적이지만 이러한 연결을 직접 제공하지는 않는다.", source: "기출형" },
      { id: "cs-requirements-q5", q: "주문 유스케이스는 할인 없이도 독립적으로 완료되며, 쿠폰이 있을 때만 쿠폰 할인 유스케이스가 주문의 확장점에 동작을 더한다. 이 관계는?", options: ["포함", "실체화", "확장", "일반화"], answer: 2, exp: "확장은 특정 조건에서 기본 유스케이스에 행동을 덧붙인다. 포함은 호출 지점에서 공통 행동을 재사용하는 관계다.", source: "기출형" },
    ] },
    { id: "ox", label: "OX 문제", type: "ox", items: [
      { id: "cs-requirements-ox1", q: "요구 분석에서는 상충하는 요구를 조정하고 우선순위를 정할 수 있다.", answer: "O", exp: "도출한 요구는 서로 충돌하거나 구현 제약과 맞지 않을 수 있다. 분석 과정에서 이해관계자와 조정한다.", source: "기출형" },
      { id: "cs-requirements-ox2", q: "DFD의 화살표는 명령 실행의 제어 순서를 표시한다.", answer: "X", exp: "DFD에서 화살표는 자료가 이동하는 방향이다. 실행 순서의 표현에는 흐름도 등 다른 도구를 사용한다.", source: "기출형" },
      { id: "cs-requirements-ox3", q: "상위 DFD 처리와 이를 분해한 하위 DFD 사이에는 입출력 자료 흐름의 균형이 필요하다.", answer: "O", exp: "분해 전후에 처리 경계를 넘는 자료 흐름이 일치해야 한다. 분해하면서 내부 자료 흐름은 새로 표현할 수 있다.", source: "기출형" },
      { id: "cs-requirements-ox4", q: "ERD의 주된 목적은 사건에 따른 시스템 상태의 전이를 표현하는 것이다.", answer: "X", exp: "ERD는 개체와 개체 사이의 관계를 보여 준다. 사건에 따른 상태 변화는 STD로 표현한다.", source: "기출형" },
      { id: "cs-requirements-ox5", q: "외부 결제 시스템도 유스케이스의 액터가 될 수 있다.", answer: "O", exp: "액터는 시스템 경계 밖에서 상호작용하는 역할이다. 외부 결제 시스템은 승인 정보를 주고받는 역할을 맡을 수 있다.", source: "기출형" },
      { id: "cs-requirements-ox6", q: "자료 사전의 중괄호는 대안 중 하나를 선택한다는 뜻이다.", answer: "X", exp: "중괄호는 항목의 반복을 뜻한다. 대안 선택에는 대괄호 안에 후보를 나열하고 세로줄로 구분한다.", source: "기출형" },
    ] },
    { id: "memo", label: "암기 카드", type: "memo", cards: [
      { id: "cs-requirements-m1", title: "요구 공학 흐름", text: "[[도출]] → 분석 → [[명세]] → 검증." },
      { id: "cs-requirements-m2", title: "DFD 화살표", text: "화살표는 [[자료 흐름]]을 표시한다." },
      { id: "cs-requirements-m3", title: "자료 사전 괄호", text: "`{ }`는 [[반복]], `( )`는 [[생략 가능]]을 나타낸다." },
      { id: "cs-requirements-m4", title: "분석 도구", text: "[[ERD]]는 개체 관계를, [[STD]]는 상태 전이를 표현한다." },
    ] },
  ],
};

window.TOPICS["cs-design"] = {
  id: "cs-design",
  title: "소프트웨어 설계(Software Design)",
  subject: "cs",
  path: ["컴퓨터일반", "소프트웨어 공학"],
  summary: "모듈의 내부 책임과 외부 의존을 판단하고 아키텍처와 설계 패턴을 구분한다.",
  tabs: [
    { id: "theory", label: "핵심 이론", type: "theory", sections: [
      { kind: "concept", title: "설계 원리", points: [
        "추상화(Abstraction)는 목적에 필요한 속성만 드러내는 것이다. 단계적 분해(Stepwise Refinement)는 상위 문제를 더 작은 문제로 나누어 구체화한다.",
        "모듈화(Modularization)는 시스템을 책임이 분명한 단위로 나누는 것이다. 정보 은닉(Information Hiding)은 변경 가능성이 큰 구현 결정을 인터페이스 뒤에 숨긴다.",
      ] },
      { kind: "table", title: "응집도(Cohesion) 강한 순", columns: ["응집도", "판단 기준"], rows: [
        ["기능(Functional)", "하나의 기능"],
        ["순차(Sequential)", "앞 출력이 뒤 입력"],
        ["교환·통신(Communicational)", "같은 입력 또는 출력"],
        ["절차(Procedural)", "같은 절차 순서"],
        ["시간(Temporal)", "비슷한 실행 시점"],
        ["논리(Logical)", "유사 범주·선택 수행"],
        ["우연(Coincidental)", "뚜렷한 관계 없음"],
      ] },
      { kind: "table", title: "결합도(Coupling) 약한 순", columns: ["결합도", "판단 기준"], rows: [
        ["자료(Data)", "필요한 값만 전달"],
        ["스탬프(Stamp)", "복합 자료 일부 사용"],
        ["제어(Control)", "제어 정보 전달"],
        ["외부(External)", "외부 규약·형식 공유"],
        ["공통(Common)", "전역 데이터 공유"],
        ["내용(Content)", "상대 내부 직접 접근"],
      ] },
      { kind: "table", title: "아키텍처 스타일(Architectural Style)", columns: ["스타일", "구성 방식"], rows: [
        ["계층(Layered)", "층별 서비스 제공"],
        ["MVC(Model–View–Controller)", "모델·뷰·제어 분리"],
        ["클라이언트-서버(Client–Server)", "서비스 요청·응답"],
        ["파이프-필터(Pipe and Filter)", "변환과 자료 전달"],
      ], note: "MVC의 모델은 데이터와 업무 규칙, 뷰는 표시, 컨트롤러는 입력 해석을 맡는다. 파이프-필터는 필터의 출력을 파이프로 다음 필터에 전달한다." },
      { kind: "concept", title: "GoF 디자인 패턴(Design Pattern)", points: [
        "**생성(Creational)**은 객체 생성 방식에 관한 분류다. 팩터리 메서드(Factory Method)는 생성할 구체 클래스를 하위 클래스가 정하게 하고, 싱글턴(Singleton)은 인스턴스 하나를 보장하며, 빌더(Builder)는 복잡한 객체를 단계적으로 만든다.",
        "**구조(Structural)**는 클래스나 객체의 구성 방식에 관한 분류다. 어댑터(Adapter)는 인터페이스를 변환하고, 데코레이터(Decorator)는 객체를 감싸 기능을 더하며, 퍼사드(Facade)는 하위 시스템의 단순한 창구를 제공한다.",
        "**행위(Behavioral)**는 책임과 상호작용에 관한 분류다. 옵서버(Observer)는 상태 변화 통지를, 전략(Strategy)은 알고리즘 교체를, 템플릿 메서드(Template Method)는 알고리즘 골격과 일부 단계의 재정의를 다룬다.",
      ] },
      { kind: "tip", title: "시험 포인트", points: [
        "모듈 내부의 응집도(Cohesion)는 높이고 모듈 간 결합도(Coupling)는 낮추는 것이 일반적인 목표다. 같은 자료를 쓰는 통신 응집(Communicational Cohesion)과 출력이 다음 입력이 되는 순차 응집(Sequential Cohesion)을 구분한다.",
        "호출 그래프(Call Graph)에서 팬인(Fan-In)은 해당 모듈을 직접 호출하는 서로 다른 모듈 수, 팬아웃(Fan-Out)은 해당 모듈이 직접 호출하는 서로 다른 모듈 수다. 간접 호출이나 호출 반복 횟수를 더하지 않는다.",
      ] },
    ] },
    { id: "quiz", label: "기출형 문제", type: "quiz", items: [
      { id: "cs-design-q1", q: "한 모듈 안에서 앞 처리 결과가 다음 처리의 입력으로 이어진다. 해당 응집도는?", options: ["통신 응집도", "시간 응집도", "절차 응집도", "순차 응집도"], answer: 3, exp: "순차 응집은 처리 간 자료 전달이 연속적으로 이어지는 경우다. 절차 응집은 정해진 순서를 따르지만 앞 출력과 뒤 입력의 연결이 필수는 아니다.", source: "기출형" },
      { id: "cs-design-q2", q: "호출 대상 모듈에 레코드 전체를 넘기지만 대상은 필드 하나만 사용한다. 나타나는 결합도는?", options: ["스탬프 결합도", "자료 결합도", "공통 결합도", "제어 결합도"], answer: 0, exp: "복합 자료를 통째로 넘기고 일부만 사용하면 스탬프 결합이다. 필요한 필드 값만 직접 넘기는 경우는 자료 결합으로 볼 수 있다.", source: "기출형" },
      { id: "cs-design-q3", q: "다음 호출 그래프에서 M의 팬인과 팬아웃은?", code: "A → M, B → M\nM → C, M → D, M → E\nE → F", options: ["팬인 3, 팬아웃 2", "팬인 2, 팬아웃 3", "팬인 2, 팬아웃 4", "팬인 3, 팬아웃 4"], answer: 1, exp: "M을 직접 호출하는 모듈은 A와 B이고 M이 직접 호출하는 모듈은 C, D, E다. F는 E를 통해 간접적으로 호출되므로 M의 팬아웃에서 제외한다.", source: "기출형" },
      { id: "cs-design-q4", q: "기존 클래스의 인터페이스가 호출자의 기대와 맞지 않아 중간에서 인터페이스를 변환한다. 적절한 패턴은?", options: ["전략", "옵서버", "어댑터", "빌더"], answer: 2, exp: "어댑터는 인터페이스 변환을 통해 기존 클래스를 사용할 수 있게 한다. 전략은 알고리즘을 선택·교체하는 행위 패턴이다.", source: "기출형" },
      { id: "cs-design-q5", q: "독립적인 변환 요소들을 연결하여 앞 요소의 출력이 다음 요소의 입력으로 흐르게 하는 스타일은?", options: ["MVC", "계층", "클라이언트-서버", "파이프-필터"], answer: 3, exp: "파이프-필터에서 필터는 자료를 변환하고 파이프는 자료를 전달한다. 클라이언트-서버는 서비스를 요청하는 쪽과 제공하는 쪽의 분리에 초점을 둔다.", source: "기출형" },
    ] },
    { id: "ox", label: "OX 문제", type: "ox", items: [
      { id: "cs-design-ox1", q: "모듈의 구현 결정은 정보 은닉을 통해 외부 의존으로부터 보호할 수 있다.", answer: "O", exp: "외부 모듈이 공개 인터페이스를 통해 접근하게 한다. 인터페이스를 유지하면 내부 변경이 미치는 범위를 줄일 수 있다.", source: "기출형" },
      { id: "cs-design-ox2", q: "시스템 시작 시 진행된다는 이유만으로 묶인 서로 다른 처리는 논리 응집에 해당한다.", answer: "X", exp: "같은 시점에 실행되어 묶였다면 시간 응집이다. 논리 응집은 비슷한 범주의 처리들을 묶어 선택적으로 수행하는 경우다.", source: "기출형" },
      { id: "cs-design-ox3", q: "상대 모듈의 내부 내용을 직접 변경하는 결합은 공통 결합보다 강하다.", answer: "O", exp: "상대 모듈 내부에 직접 접근하는 경우 내용 결합이다. 공통 결합은 여러 모듈이 공통 데이터를 공유하는 경우다.", source: "기출형" },
      { id: "cs-design-ox4", q: "MVC에서 데이터와 업무 규칙을 관리하는 역할은 뷰가 맡는다.", answer: "X", exp: "데이터와 업무 규칙은 모델의 책임이다. 뷰는 정보를 사용자에게 표시하는 책임을 맡는다.", source: "기출형" },
      { id: "cs-design-ox5", q: "데코레이터는 객체를 감싸 책임을 덧붙이는 구조 패턴이다.", answer: "O", exp: "감싸는 객체를 조합하여 필요한 동작을 더할 수 있다. 데코레이터는 객체 합성에 관한 구조 패턴이다.", source: "기출형" },
      { id: "cs-design-ox6", q: "팬아웃에는 직접 호출 대상과 그 대상이 호출하는 모듈을 모두 포함한다.", answer: "X", exp: "팬아웃은 해당 모듈이 직접 호출하는 모듈 수다. 뒤이어 일어나는 간접 호출은 해당 모듈의 팬아웃에 포함하지 않는다.", source: "기출형" },
    ] },
    { id: "memo", label: "암기 카드", type: "memo", cards: [
      { id: "cs-design-m1", title: "응집도 상위", text: "[[기능]] → [[순차]] → [[통신]] → 절차 순으로 약해진다." },
      { id: "cs-design-m2", title: "결합도 하위", text: "자료 → [[스탬프]] → 제어 → 외부 → [[공통]] → [[내용]] 순으로 강해진다." },
      { id: "cs-design-m3", title: "호출 방향", text: "나를 직접 호출하는 모듈 수는 [[팬인]], 내가 직접 호출하는 모듈 수는 [[팬아웃]]이다." },
      { id: "cs-design-m4", title: "패턴 분류", text: "빌더는 [[생성]], 어댑터는 [[구조]], 옵서버는 [[행위]] 패턴이다." },
    ] },
  ],
};

window.TOPICS["cs-oop"] = {
  id: "cs-oop",
  title: "객체지향(Object-Oriented) 개념과 UML",
  subject: "cs",
  path: ["컴퓨터일반", "소프트웨어 공학"],
  summary: "객체의 책임과 협력을 이해하고 UML 관계와 다이어그램을 구별한다.",
  tabs: [
    { id: "theory", label: "핵심 이론", type: "theory", sections: [
      { kind: "concept", title: "객체(Object)의 구성과 객체지향(Object-Oriented) 원리", points: [
        "클래스(Class)는 공통 속성과 동작을 정의하며 객체는 클래스의 구체적 인스턴스(Instance)다. 객체마다 식별성(Identity)과 상태(State)가 있고, 메시지(Message)는 동작 요청, 메서드(Method)는 그 동작의 구현이다.",
        "캡슐화(Encapsulation)는 상태와 관련 동작을 묶는 것이며 정보 은닉(Information Hiding)은 내부 구현에 대한 접근과 의존을 줄이는 것이다. 추상화(Abstraction)는 모델링 목적에 필요한 특성을 골라 표현한다.",
        "상속(Inheritance)은 상위 타입의 특성을 물려받아 확장하거나 특수화하는 방식이다. 다중 상속(Multiple Inheritance)은 둘 이상의 상위 클래스를 상속하며, 공통 조상이 있을 때 멤버 해석에 모호성이 생길 수 있다.",
        "다형성(Polymorphism)은 같은 호출 형식으로 타입에 따라 다른 동작을 제공하는 성질이다. 오버로딩(Overloading)은 같은 이름에 매개변수 구성이 다른 연산을 두며, 오버라이딩(Overriding)은 하위 클래스에서 상속받은 연산의 구현을 재정의한다.",
      ] },
      { kind: "table", title: "UML(Unified Modeling Language) 관계와 표기", columns: ["관계", "의미", "표기"], rows: [
        ["연관(Association)", "객체 간 구조적 연결", "실선"],
        ["집합(Aggregation)", "느슨한 전체–부분", "빈 마름모"],
        ["복합(Composition)", "강한 전체–부분", "채운 마름모"],
        ["일반화(Generalization)", "상위·하위 타입", "실선·빈 삼각형"],
        ["의존(Dependency)", "사용 대상에 의존", "점선·화살표"],
        ["실체화(Realization)", "명세를 구현", "점선·빈 삼각형"],
      ], note: "마름모는 전체 쪽, 일반화의 삼각형은 상위 타입 쪽, 실체화의 삼각형은 인터페이스 등 명세 쪽이다. 복합의 부분은 한 시점에 최대 한 전체에 속하며, 전체 삭제 시 그때 소속된 부분도 삭제된다." },
      { kind: "concept", title: "UML 다이어그램", points: [
        "**구조(Structure)**에는 클래스(Class), 객체(Object), 컴포넌트(Component), 복합 구조(Composite Structure), 배치(Deployment), 패키지(Package), 프로파일(Profile) 다이어그램이 있다. 객체 다이어그램은 특정 시점의 인스턴스와 링크를, 배치 다이어그램은 노드와 배치된 산출물을 보여 준다.",
        "**행위(Behavior)**에는 유스케이스(Use Case), 활동(Activity), 상태 머신(State Machine) 및 상호작용(Interaction) 다이어그램이 있다. 활동은 작업 흐름을, 상태 머신은 사건에 따른 상태 변화를 표현한다.",
        "상호작용은 행위의 하위 분류로 순차(Sequence), 통신(Communication), 타이밍(Timing), 상호작용 개요(Interaction Overview)가 있다. 순차는 시간에 따른 메시지 순서, 통신은 참여 객체 사이 연결과 메시지에 초점을 둔다.",
      ] },
      { kind: "concept", title: "객체지향 분석(Object-Oriented Analysis) 방법론", points: [
        "Rumbaugh의 OMT(Object Modeling Technique)는 객체 모델(Object Model)(정적 구조), 동적 모델(Dynamic Model)(상태와 사건), 기능 모델(Functional Model)(자료 흐름과 변환)로 분석한다.",
        "Booch 방법은 클래스와 객체의 정적·동적 모델을 반복적으로 발전시킨다. Jacobson의 OOSE(Object-Oriented Software Engineering)는 유스케이스(Use Case)를 중심으로 사용자와 시스템의 상호작용을 분석한다.",
      ] },
      { kind: "table", title: "SOLID 원칙", columns: ["원칙", "핵심"], rows: [
        ["S 단일 책임(Single Responsibility)", "변경 이유 하나"],
        ["O 개방 폐쇄(Open–Closed)", "확장 개방·수정 폐쇄"],
        ["L 리스코프 치환(Liskov Substitution)", "하위 타입으로 대체"],
        ["I 인터페이스 분리(Interface Segregation)", "쓰는 연산만 의존"],
        ["D 의존 역전(Dependency Inversion)", "추상화에 의존"],
      ], note: "리스코프 치환은 상위 타입의 계약을 유지해야 한다는 뜻이다. 의존 역전에서는 상위 정책과 하위 구현 모두 추상화에 의존한다." },
      { kind: "tip", title: "시험 포인트", points: [
        "반환형만 다른 선언을 일반적인 오버로딩(Overloading)으로 판단하지 않는다. Java에서는 매개변수 목록이 동일하고 반환형만 다르면 오버로딩할 수 없다.",
        "인터페이스를 구현하는 관계는 실체화(Realization)로, 상위 클래스와 하위 클래스의 분류 관계는 일반화(Generalization)로 표현한다.",
      ] },
    ] },
    { id: "quiz", label: "기출형 문제", type: "quiz", items: [
      { id: "cs-oop-q1", q: "클래스가 인터페이스에 명시된 연산을 구현한다. UML 관계는?", options: ["실체화", "일반화", "집합", "복합"], answer: 0, exp: "인터페이스 명세와 구현의 관계는 실체화다. 일반화는 상위 타입과 하위 타입의 분류 관계를 표현한다.", source: "기출형" },
      { id: "cs-oop-q2", q: "OMT에서 사건에 따라 객체의 상태가 변하는 모습을 표현하는 모델은?", options: ["객체 모델", "동적 모델", "기능 모델", "배치 모델"], answer: 1, exp: "동적 모델은 사건과 상태의 변화를 나타낸다. 객체 모델은 정적 구조를, 기능 모델은 자료 흐름과 변환을 보여 준다.", source: "기출형" },
      { id: "cs-oop-q3", q: "운영 환경의 노드에 실행 산출물이 어떻게 놓이는지 나타내는 UML 다이어그램은?", options: ["객체", "활동", "배치", "순차"], answer: 2, exp: "배치 다이어그램은 노드와 산출물의 배치를 표현한다. 객체 다이어그램은 특정 시점의 객체 인스턴스와 링크를 보여 준다.", source: "기출형" },
      { id: "cs-oop-q4", q: "호출자가 쓰지 않는 연산에 의존하지 않도록 인터페이스를 나누는 원칙은?", options: ["단일 책임", "개방 폐쇄", "의존 역전", "인터페이스 분리"], answer: 3, exp: "인터페이스 분리 원칙은 호출자별로 필요한 연산에만 의존하게 한다. 의존 역전은 구체 구현 대신 추상화에 의존하는 원칙이다.", source: "기출형" },
      { id: "cs-oop-q5", q: "상위 클래스에서 상속받은 인스턴스 메서드의 동작을 하위 클래스에서 재정의하는 것은?", options: ["오버라이딩", "오버로딩", "캡슐화", "다중 상속"], answer: 0, exp: "오버라이딩은 상속된 연산의 구현을 하위 클래스에서 재정의하는 것이다. 오버로딩은 이름이 같은 연산을 매개변수 구성으로 구분한다.", source: "기출형" },
    ] },
    { id: "ox", label: "OX 문제", type: "ox", items: [
      { id: "cs-oop-ox1", q: "서로 다른 객체가 같은 클래스에 속하면서 서로 다른 상태를 가질 수 있다.", answer: "O", exp: "클래스는 공통 속성과 동작을 정의한다. 각 객체는 속성의 구체적인 값으로 개별 상태를 가진다.", source: "기출형" },
      { id: "cs-oop-ox2", q: "복합 관계의 채운 마름모는 부분 쪽에 붙인다.", answer: "X", exp: "채운 마름모는 전체 쪽에 붙인다. 집합 관계도 전체 쪽에 마름모를 붙이며 이때는 비워 그린다.", source: "기출형" },
      { id: "cs-oop-ox3", q: "순차 다이어그램과 통신 다이어그램은 모두 상호작용 다이어그램에 속한다.", answer: "O", exp: "두 다이어그램은 참여자 사이의 메시지 교환을 표현한다. 순차는 메시지 순서, 통신은 참여자 간의 연결에 초점을 둔다.", source: "기출형" },
      { id: "cs-oop-ox4", q: "리스코프 치환 원칙은 하위 타입을 사용하면 호출자가 상위 타입의 계약을 포기해야 한다는 뜻이다.", answer: "X", exp: "호출자가 기대하는 상위 타입의 계약을 하위 타입도 지켜야 한다. 그래야 상위 타입이 필요한 위치에 하위 타입을 대신 사용할 수 있다.", source: "기출형" },
      { id: "cs-oop-ox5", q: "Jacobson의 OOSE는 유스케이스를 중요하게 사용한다.", answer: "O", exp: "OOSE는 액터가 시스템을 사용하는 시나리오를 분석의 중심에 둔다. 이러한 상호작용을 유스케이스로 표현한다.", source: "기출형" },
      { id: "cs-oop-ox6", q: "다중 상속에서는 한 클래스가 상위 클래스를 하나만 둘 수 있다.", answer: "X", exp: "다중 상속은 하나의 하위 클래스가 복수의 상위 클래스를 상속하는 방식이다. 상위 클래스를 하나만 두는 것은 단일 상속이다.", source: "기출형" },
    ] },
    { id: "memo", label: "암기 카드", type: "memo", cards: [
      { id: "cs-oop-m1", title: "요청과 구현", text: "[[메시지]]는 동작 요청이고 [[메서드]]는 동작 구현이다." },
      { id: "cs-oop-m2", title: "전체–부분", text: "빈 마름모는 [[집합]], 채운 마름모는 [[복합]]을 나타내며 [[전체]] 쪽에 붙인다." },
      { id: "cs-oop-m3", title: "OMT 세 모델", text: "정적 구조는 [[객체]], 상태는 [[동적]], 자료 변환은 [[기능]] 모델로 표현한다." },
      { id: "cs-oop-m4", title: "SOLID의 L과 D", text: "L은 [[리스코프 치환]], D는 [[의존 역전]] 원칙이다." },
    ] },
  ],
};

window.TOPICS["cs-testing"] = {
  id: "cs-testing",
  title: "소프트웨어 테스트(Software Testing)",
  subject: "cs",
  path: ["컴퓨터일반", "소프트웨어 공학"],
  summary: "테스트 설계 기법, 커버리지, 테스트 단계와 결함 수정 활동을 구분한다.",
  tabs: [
    { id: "theory", label: "핵심 이론", type: "theory", sections: [
      { kind: "concept", title: "테스트의 원리", points: [
        "테스트는 결함(Defect)이 있음을 드러낼 수 있지만 결함이 없음을 보증할 수 없다. 단순한 경우를 제외하면 완전 테스트(Exhaustive Testing)는 현실적으로 어려우므로 위험과 우선순위에 따라 대상을 정한다.",
        "초기에 테스트하면 결함 발견과 수정이 쉬워진다. 결함 집중(Defect Clustering)은 소수 영역에서 많은 결함이 발견되는 경향이며, 테스트 접근은 제품과 사용 맥락에 따라 달라진다.",
        "살충제 패러독스(Pesticide Paradox)는 같은 테스트를 계속 반복할수록 새로운 결함을 찾기 어려워진다는 뜻이다. 오류 부재의 궤변(Absence-of-Errors Fallacy)은 결함을 줄였어도 사용자 요구를 충족하지 못하면 제품이 실패할 수 있다는 뜻이다.",
      ] },
      { kind: "concept", title: "화이트박스(White-Box Testing)와 순환 복잡도(Cyclomatic Complexity)", points: [
        "화이트박스는 코드나 제어 흐름 등 내부 구조를 근거로 케이스를 고른다. 기초 경로 테스트(Basis Path Testing)는 순환 복잡도를 이용해 선형 독립인 경로들의 기저를 구한다.",
        "단일 연결 제어 흐름 그래프(Control Flow Graph)에서 E는 간선 수, N은 노드 수다. 간선 11개와 노드 8개라면 순환 복잡도는 5다. 모든 실행 경로의 수를 뜻하지는 않는다.",
        "조건 테스트(Condition Testing)는 조건식의 참·거짓과 조합을 살핀다. 루프 테스트(Loop Testing)는 가능한 범위에서 미진입, 한 번 실행, 여러 번 실행, 반복 횟수 경계 등을 확인한다.",
      ], formula: ["V(G) = E − N + 2"] },
      { kind: "table", title: "커버리지(Coverage) 기준", columns: ["기준", "충족 대상"], rows: [
        ["구문(Statement)", "실행 가능 구문 실행"],
        ["결정(Decision)", "결정 결과의 참·거짓"],
        ["조건(Condition)", "개별 조건의 참·거짓"],
        ["MC/DC(Modified Condition/Decision Coverage)", "조건별 독립 영향"],
      ], note: "결정 결과를 모두 확인해도 개별 조건이 항상 양쪽 값을 갖는 것은 아니다. MC/DC는 각 조건이 결정 결과를 독립적으로 바꿀 수 있음을 보여야 한다." },
      { kind: "concept", title: "블랙박스(Black-Box Testing)와 오류 예측(Error Guessing)", points: [
        "동치 분할(Equivalence Partitioning)은 같은 방식으로 처리할 입력을 유효·무효 동치 그룹으로 나누어 대표값을 선정한다. 경계값 분석(Boundary Value Analysis)은 순서 있는 그룹의 경계와 인접값을 집중 점검한다.",
        "원인-결과 그래프(Cause-Effect Graph)는 입력 조건과 결과의 논리 관계를 나타내며 결정표(Decision Table)로 바꾸어 케이스를 만들 수 있다. 비교 테스트(Comparison Testing)는 동일 입력을 독립 구현이나 기준 시스템에 적용해 출력을 대조한다.",
        "오류 예측은 경험을 바탕으로 오류가 날 만한 입력이나 상태를 고른다. 내부 구조 없이도 적용할 수 있으며, ISTQB 분류에서는 경험 기반 기법(Experience-Based Technique)에 해당한다.",
      ] },
      { kind: "table", title: "테스트 단계", columns: ["단계", "초점"], rows: [
        ["단위(Unit Testing)", "개별 모듈"],
        ["통합(Integration Testing)", "모듈 간 인터페이스"],
        ["시스템(System Testing)", "통합 시스템 요구"],
        ["인수(Acceptance Testing)", "사용·인도 적합성"],
      ], note: "하향식 통합(Top-Down Integration)에서는 아직 없는 하위 모듈을 스텁(Stub)이 대신하고, 상향식(Bottom-Up)에서는 드라이버(Driver)가 상위 호출자를 대신한다. 알파(Alpha Testing)는 개발자 측의 통제된 환경에서, 베타(Beta Testing)는 대표 사용자의 실제 환경에서 수행하는 인수 테스트 유형이다." },
      { kind: "tip", title: "시험 포인트", points: [
        "검증(verification)은 명세된 요구를 만족하는지, 확인(validation)은 의도한 사용과 사용자 필요에 맞는지를 살핀다. 정적 검토(Static Review)는 실행 없이 결함을 찾을 수 있다.",
        "디버깅(Debugging)은 실패의 원인을 찾아 고치는 활동이다. 확인 테스트(Confirmation Testing)(재테스트)는 원래 결함의 수정 여부를, 회귀 테스트(Regression Testing)는 변경에 따른 기존 기능의 부작용을 확인한다.",
      ] },
    ] },
    { id: "quiz", label: "기출형 문제", type: "quiz", items: [
      { id: "cs-testing-q1", q: "단일 연결 제어 흐름 그래프의 노드가 8개이고 간선이 11개이다. 순환 복잡도는?", options: ["3", "5", "11", "21"], answer: 1, exp: "순환 복잡도는 E − N + 2이므로 11 − 8 + 2 = 5이다. 3은 간선과 노드의 차만 구한 값이다.", source: "기출형" },
      { id: "cs-testing-q2", q: "복합 결정식에서 각 개별 조건이 결정 결과를 독립적으로 바꿀 수 있음을 확인하는 커버리지는?", options: ["구문", "결정", "MC/DC", "조건"], answer: 2, exp: "MC/DC는 조건별 독립 영향을 보여야 한다. 조건 커버리지는 각 조건의 참과 거짓을 확인하지만 그 조건만으로 결정 결과가 달라지는지는 요구하지 않는다.", source: "기출형" },
      { id: "cs-testing-q3", q: "유효 정수 범위가 10 이상 20 이하일 때, 두 경계값과 각 경계의 바로 안팎 값을 모두 포함한 집합은?", options: ["10, 15, 20", "9, 10, 20, 21", "11, 12, 18, 19", "9, 10, 11, 19, 20, 21"], answer: 3, exp: "하한 10의 바로 안팎은 11과 9이고, 상한 20의 바로 안팎은 19와 21이다. 9, 10, 20, 21만 고르면 범위 내부의 인접값이 빠진다.", source: "기출형" },
      { id: "cs-testing-q4", q: "하향식 통합에서 아직 작성되지 않은 피호출 하위 모듈을 대신하는 것은?", options: ["스텁", "드라이버", "결정표", "프로파일러"], answer: 0, exp: "스텁은 호출받는 하위 모듈의 동작을 흉내 낸다. 드라이버는 상향식 통합에서 하위 모듈을 호출하는 상위 모듈의 역할을 대신한다.", source: "기출형" },
      { id: "cs-testing-q5", q: "할인 계산을 수정한 후 기존 환불 기능에 부작용이 없는지 확인하는 활동은?", options: ["확인 테스트", "회귀 테스트", "알파 테스트", "디버깅"], answer: 1, exp: "수정의 영향으로 기존 기능이 깨지는지 살피는 활동은 회귀 테스트다. 확인 테스트는 원래 할인 결함이 해결되었는지 직접 확인한다.", source: "기출형" },
    ] },
    { id: "ox", label: "OX 문제", type: "ox", items: [
      { id: "cs-testing-ox1", q: "테스트를 모두 통과했어도 사용자 요구를 충족하지 못할 수 있다.", answer: "O", exp: "테스트가 확인한 범위와 실제 사용자 요구가 다를 수 있다. 오류 부재의 궤변은 이런 한계를 설명한다.", source: "기출형" },
      { id: "cs-testing-ox2", q: "결정 커버리지 100%는 항상 개별 조건 커버리지 100%도 보장한다.", answer: "X", exp: "결정 결과가 참과 거짓을 모두 가졌어도 일부 조건은 같은 값에 머무를 수 있다. 따라서 결정 결과와 개별 조건의 충족 여부를 따로 살펴야 한다.", source: "기출형" },
      { id: "cs-testing-ox3", q: "동치 분할은 무효 입력 영역에도 적용할 수 있다.", answer: "O", exp: "잘못된 입력도 기대하는 처리 방식에 따라 그룹으로 나눌 수 있다. 각 무효 그룹의 대표값으로 오류 처리 동작을 확인한다.", source: "기출형" },
      { id: "cs-testing-ox4", q: "상향식 통합에서는 아직 없는 상위 호출자를 스텁으로 대신한다.", answer: "X", exp: "상위 호출자의 역할은 드라이버가 대신한다. 스텁은 호출받는 하위 모듈을 대신한다.", source: "기출형" },
      { id: "cs-testing-ox5", q: "검증은 제품이 명세된 요구사항에 부합하는지 살피는 활동이다.", answer: "O", exp: "검증의 기준은 명시한 요구사항이다. 확인은 의도한 사용과 사용자 필요의 충족에 초점을 둔다.", source: "기출형" },
      { id: "cs-testing-ox6", q: "살충제 패러독스에 대응하려면 기존 테스트를 그대로 반복하기만 하면 된다.", answer: "X", exp: "같은 케이스를 계속 실행하면 새로운 결함을 발견하는 효과가 떨어질 수 있다. 케이스와 데이터를 갱신하거나 새로운 테스트를 보완한다.", source: "기출형" },
    ] },
    { id: "memo", label: "암기 카드", type: "memo", cards: [
      { id: "cs-testing-m1", title: "순환 복잡도의 항", text: "단일 연결 그래프에서 V(G)는 [[간선 수]] − [[노드 수]] + 2다." },
      { id: "cs-testing-m2", title: "MC/DC", text: "각 조건이 결정 결과에 주는 [[독립 영향]]을 확인한다." },
      { id: "cs-testing-m3", title: "통합 보조 모듈", text: "하향식은 [[스텁]], 상향식은 [[드라이버]]를 활용한다." },
      { id: "cs-testing-m4", title: "변경 후 테스트", text: "원래 결함의 수정은 [[확인 테스트]], 기존 기능 부작용은 [[회귀 테스트]]로 점검한다." },
    ] },
  ],
};

window.TOPICS["cs-quality"] = {
  id: "cs-quality",
  title: "소프트웨어 품질(Software Quality)과 유지보수(Maintenance)",
  subject: "cs",
  path: ["컴퓨터일반", "소프트웨어 공학"],
  summary: "제품 품질과 프로세스 성숙도를 구분하고 변경 관리와 유지보수의 목적을 파악한다.",
  tabs: [
    { id: "theory", label: "핵심 이론", type: "theory", sections: [
      { kind: "concept", title: "제품 품질 모델(Product Quality Model)의 판본별 특성", points: [
        "**ISO/IEC 9126-1:2001**의 내부·외부 품질 특성은 기능성(Functionality), 신뢰성(Reliability), 사용성(Usability), 효율성(Efficiency), 유지보수성(Maintainability), 이식성(Portability)이다. 보안성(Security)은 기능성의 하위 특성이다.",
        "**ISO/IEC 25010:2011** 제품 품질 특성은 기능 적합성(Functional Suitability), 성능 효율성(Performance Efficiency), 호환성(Compatibility), 사용성, 신뢰성, 보안성, 유지보수성, 이식성이다. 보안성과 호환성이 독립 특성이다.",
        "**ISO/IEC 25010:2023** 제품 품질 모델은 사용성을 상호작용 역량(Interaction Capability), 이식성을 유연성(Flexibility)으로 바꾸고 안전성(Safety)을 추가해 9개 특성을 둔다. 안전성과 보안성을 구분한다.",
        "응답 시간과 자원 사용은 성능 효율성, 장애 후 복구는 신뢰성, 변경과 테스트의 용이성은 유지보수성에 해당한다.",
      ] },
      { kind: "table", title: "CMMI 성숙도(Maturity) 핵심 단계", columns: ["단계", "이름", "판단 단서"], rows: [
        ["1", "초기(Initial)", "예측 곤란"],
        ["2", "관리(Managed)", "프로젝트별 관리"],
        ["3", "정의(Defined)", "조직 표준 프로세스"],
        ["4", "정량적 관리(Quantitatively Managed)", "통계·정량적 통제"],
        ["5", "최적화(Optimizing)", "지속적 개선"],
      ], note: "시험에서 다루는 전통적인 단계적 표현은 1~5단계다. 최신 CMMI 성숙도 설명에는 0단계(불완전(Incomplete))도 제시된다." },
      { kind: "concept", title: "SPICE와 형상 관리(Configuration Management)", points: [
        "SPICE는 소프트웨어 프로세스 평가(Software Process Assessment)와 개선에 쓰이는 틀로 ISO/IEC 15504 계열과 관련된다. 후속 ISO/IEC 330xx 계열은 그 일부를 대체·확장한다. 프로세스별 능력 평가와 제품 품질 특성 분류를 구분한다.",
        "형상 식별(Configuration Identification)은 관리할 항목과 버전을 정하고, 형상 통제(Configuration Control)는 변경을 심의·승인하여 반영한다. 형상 감사(Configuration Audit)는 승인 내용과 실제 산출물의 일치 여부를 확인하고, 형상 상태 기록(Configuration Status Accounting)은 항목과 변경의 이력을 기록·보고한다.",
        "베이스라인(Baseline)은 검토·승인된 산출물의 기준 버전이다. 이후 변경은 정해진 변경 통제 절차를 따른다.",
      ] },
      { kind: "table", title: "유지보수(Maintenance) 유형", columns: ["유형", "변경 목적", "예"], rows: [
        ["수정(Corrective)", "발견된 결함 해결", "계산 오류 수정"],
        ["적응(Adaptive)", "환경 변화 대응", "새 OS 지원"],
        ["완전(Perfective)", "기능·품질 개선", "검색 기능 추가"],
        ["예방(Preventive)", "잠재 결함 제거", "잠재 경계 오류 제거"],
      ] },
      { kind: "concept", title: "재공학(Reengineering)·역공학(Reverse Engineering)·재사용(Reuse)", points: [
        "역공학은 기존 코드를 분석해 구조·설계 같은 상위 표현을 추출한다. 재공학은 기존 시스템을 분석하고 재구조화하거나 다시 구현하여 개선된 형태로 재구성한다.",
        "리팩토링(Refactoring)은 관찰 가능한 외부 동작을 유지하면서 내부 구조를 개선한다. 중복 코드 제거나 복잡한 메서드의 분리가 대표적이다.",
        "재사용은 기존 코드·컴포넌트·설계 등의 자산을 새 개발에 활용하는 것이다. 개발 노력과 중복을 줄일 수 있으며 적용 환경과 인터페이스가 맞는지 검토해야 한다.",
      ] },
      { kind: "tip", title: "시험 포인트", points: [
        "Lientz·Swanson·Tompkins의 1978년 조사에서 유지보수 노력 비중은 완전(Perfective) 60.3%, 적응(Adaptive) 18.2%, 수정(Corrective) 17.4%, 기타 4.1%였다. 기타가 곧 예방(Preventive)을 뜻하지는 않으며, 실제 비중은 프로젝트마다 다르다.",
        "유지보수 유형은 변경 목적을 기준으로 판단한다. 동일한 내부 구조 개선이라도 잠재 결함을 없애려는지, 유지보수성(Maintainability)을 높이려는지에 따라 분류가 달라질 수 있다.",
      ] },
    ] },
    { id: "quiz", label: "기출형 문제", type: "quiz", items: [
      { id: "cs-quality-q1", q: "ISO/IEC 9126-1에서 기능성의 하위 특성이었으나 ISO/IEC 25010:2011 제품 품질 모델에서 독립 특성이 된 것은?", options: ["신뢰성", "사용성", "보안성", "이식성"], answer: 2, exp: "보안성은 9126-1에서 기능성의 하위 특성이며 25010:2011에서는 최상위 특성이다. 신뢰성과 사용성, 이식성은 9126-1에서도 독립 특성이었다.", source: "기출형" },
      { id: "cs-quality-q2", q: "조직 표준을 갖춘 뒤 통계적 기법으로 주요 프로세스 변동을 관리하는 CMMI 성숙도 단계는?", options: ["초기", "관리", "정의", "정량적 관리"], answer: 3, exp: "정량적 관리는 정량 목표와 통계적 기법을 이용해 프로세스를 관리하는 단계다. 정의 단계의 대표 특징은 조직 표준 프로세스를 갖추고 활용하는 것이다.", source: "기출형" },
      { id: "cs-quality-q3", q: "실제 배포 산출물이 승인된 형상 및 변경 내용에 부합하는지 확인하는 활동은?", options: ["형상 감사", "형상 식별", "형상 통제", "형상 상태 기록"], answer: 0, exp: "형상 감사는 실제 산출물과 승인 기준의 일치를 점검한다. 형상 통제는 변경의 심의와 승인 및 반영에 초점을 둔다.", source: "기출형" },
      { id: "cs-quality-q4", q: "기존 기능을 새 운영체제에서도 사용할 수 있도록 운영체제 의존 코드를 변경했다. 주된 유지보수 유형은?", options: ["수정", "적응", "완전", "예방"], answer: 1, exp: "실행 환경 변화에 대응하므로 적응 유지보수다. 수정 유지보수는 이미 발견된 결함을 고치는 활동이다.", source: "기출형" },
      { id: "cs-quality-q5", q: "기존 프로그램을 변경하지 않고 소스 코드에서 설계 정보를 복원하는 활동은?", options: ["형상 통제", "리팩토링", "역공학", "예방 유지보수"], answer: 2, exp: "역공학은 기존 구현에서 설계 등 상위 수준의 정보를 얻는 활동이다. 리팩토링은 외부 동작을 유지하면서 내부 구조를 실제로 변경한다.", source: "기출형" },
    ] },
    { id: "ox", label: "OX 문제", type: "ox", items: [
      { id: "cs-quality-ox1", q: "장애 후 데이터와 시스템 상태를 되살리는 능력은 신뢰성과 관련된다.", answer: "O", exp: "복구성은 신뢰성의 하위 특성이다. 장애로 영향을 받은 데이터와 목표 상태를 복구할 수 있는지를 살핀다.", source: "기출형" },
      { id: "cs-quality-ox2", q: "ISO/IEC 25010:2023에서는 안전성이 보안성의 하위 특성이다.", answer: "X", exp: "2023년판은 안전성을 독립적인 제품 품질 특성으로 추가했다. 보안성도 별도의 제품 품질 특성이다.", source: "기출형" },
      { id: "cs-quality-ox3", q: "CMMI의 정의 단계에서는 조직 표준 프로세스를 프로젝트 특성에 맞게 조정할 수 있다.", answer: "O", exp: "정의 단계에서는 조직 표준이 프로젝트 수행의 기준이 된다. 조정 지침에 따라 개별 프로젝트에 적합하게 적용할 수 있다.", source: "기출형" },
      { id: "cs-quality-ox4", q: "베이스라인으로 정한 산출물은 어떤 경우에도 변경할 수 없다.", answer: "X", exp: "베이스라인은 승인된 기준 버전이다. 변경이 필요할 때는 통제 절차에 따라 심의하고 승인된 내용을 반영할 수 있다.", source: "기출형" },
      { id: "cs-quality-ox5", q: "아직 장애를 일으키지 않은 잠재 결함을 미리 제거하는 것은 예방 유지보수에 해당한다.", answer: "O", exp: "예방 유지보수의 목적은 잠재 결함이 실제 장애로 이어지는 것을 막는 데 있다. 발견된 운영상의 문제를 고치는 수정 유지보수와는 목적이 다르다.", source: "기출형" },
      { id: "cs-quality-ox6", q: "고전 조사에서 나온 완전 유지보수 비중 60.3%는 모든 소프트웨어에 적용되는 고정값이다.", answer: "X", exp: "60.3%는 특정 설문 조사에서 보고한 노력의 비중이다. 운영 환경과 사용자의 개선 요구가 다르면 유지보수 활동의 분포도 달라진다.", source: "기출형" },
    ] },
    { id: "memo", label: "암기 카드", type: "memo", cards: [
      { id: "cs-quality-m1", title: "2011년판 제품 품질", text: "ISO/IEC 25010:2011에서 [[보안성]]과 [[호환성]]은 독립 특성이다." },
      { id: "cs-quality-m2", title: "CMMI 성숙도 후반", text: "3단계 [[정의]] → 4단계 [[정량적 관리]] → 5단계 [[최적화]]." },
      { id: "cs-quality-m3", title: "형상 관리", text: "변경 승인은 형상 [[통제]], 승인 내용과 실물의 일치 확인은 형상 [[감사]]다." },
      { id: "cs-quality-m4", title: "유지보수 판별", text: "환경 변화는 [[적응]], 기능 개선은 [[완전]], 잠재 결함 제거는 [[예방]]이다." },
    ] },
  ],
};
