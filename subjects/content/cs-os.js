/* 컴퓨터일반 > 운영체제 */
window.TOPICS = window.TOPICS || {};

window.TOPICS["cs-os-overview"] = {
  id: "cs-os-overview",
  title: "운영체제(Operating System) 개요",
  subject: "cs",
  path: ["컴퓨터일반","운영체제"],
  summary: "운영체제는 하드웨어 자원을 관리하고 프로그램이 실행될 환경을 제공한다.",
  tabs: [
    { id: "theory", label: "핵심 이론", type: "theory", sections: [
      { kind: "table", title: "운영체제의 성능 목표", columns: ["지표","의미","목표"], rows: [["처리능력(Throughput)","단위 시간당 완료량","증가"],["반환시간(Turnaround Time)","제출부터 완료까지","감소"],["사용가능도(Availability)","요청 시 사용 가능성","증가"],["신뢰도(Reliability)","일정 기간 무고장 확률","증가"]] },
      { kind: "concept", title: "자원 관리와 실행 계층", points: ["프로세스 관리(Process Management)에는 생성·종료·스케줄링(Scheduling)·동기화(Synchronization)가 포함된다. 메모리 관리(Memory Management)는 할당·회수와 주소 변환(Address Translation)을 담당한다.","파일 시스템(File System)은 파일과 디렉터리를 관리하고, 입출력 관리(I/O Management)는 장치 드라이버(Device Driver)와 버퍼(Buffer) 등을 이용한다. 운영체제는 접근 권한도 검사한다.","**커널(Kernel)**은 자원 관리의 핵심이다. **셸(Shell)**은 명령을 해석하여 내장 명령이나 외부 프로그램을 실행하는 인터페이스다."] },
      { kind: "table", title: "운영 방식의 발전과 분류", columns: ["방식","핵심"], rows: [["일괄 처리(Batch Processing)","작업을 모아 처리"],["다중프로그래밍(Multiprogramming)","입출력 대기 중 전환"],["시분할(Time Sharing)","시간을 나눠 대화 처리"],["다중처리(Multiprocessing)","여러 처리기로 병렬 실행"],["실시간(Real-Time)","기한 내 처리 중시"],["분산(Distributed)","여러 컴퓨터가 협력"]], note: "이 순서는 교재의 발달 흐름을 정리한 것이다. 실제 시스템은 여러 방식을 함께 적용할 수 있다." },
      { kind: "concept", title: "시스템 호출(System Call)과 이중 모드(Dual Mode)", points: ["응용 프로그램은 **시스템 호출**을 통해 커널 서비스를 요청한다. CPU는 정해진 진입 경로로 커널 모드(Kernel Mode)에 들어간다.","사용자 모드(User Mode)에서는 특권 명령(Privileged Instruction)이 제한된다. 타이머 설정, 메모리 보호 설정 등은 커널 모드에서 수행한다.","펌웨어(Firmware)에서 시작한 **부트스트랩(Bootstrap)**은 부트로더(Bootloader) 등을 통해 커널을 적재하고 제어를 넘긴다. 커널은 장치와 내부 자료구조를 초기화한다."] },
      { kind: "tip", title: "시험 포인트", points: ["사용가능도(Availability)는 고장 빈도와 수리 속도의 영향을 함께 받는다. 신뢰도(Reliability)는 주어진 기간 동안의 무고장 동작에 초점을 둔다.","경성 실시간 시스템(Hard Real-Time System)에서는 마감 위반이 시스템 실패로 이어질 수 있다. 평균 실행 속도만으로 마감 준수를 판단할 수 없다."] },
    ] },
    { id: "quiz", label: "기출형 문제", type: "quiz", items: [
      { id: "cs-os-overview-q1", q: "단위 시간당 완료 작업 수를 나타내는 것은?", options: ["처리능력","반환시간","사용가능도","신뢰도"], answer: 0, exp: "처리능력은 일정 시간에 끝낸 작업의 수다. 반환시간은 개별 작업의 제출부터 완료까지 걸린 시간이다.", source: "기출형" },
      { id: "cs-os-overview-q2", q: "사용자 프로그램이 파일 읽기 서비스를 커널에 요청하는 인터페이스는?", options: ["장치 드라이버","시스템 호출","부트로더","타이머 인터럽트"], answer: 1, exp: "시스템 호출은 응용 프로그램이 커널 서비스를 명시적으로 요청하는 방법이다. 장치 드라이버는 운영체제가 장치의 동작을 제어하는 데 쓰인다.", source: "기출형" },
      { id: "cs-os-overview-q3", q: "한 CPU에서 작업 A가 입출력을 기다리는 동안 작업 B를 실행하는 방식의 핵심은?", options: ["다중처리","일괄 처리","다중프로그래밍","분산 처리"], answer: 2, exp: "다중프로그래밍은 한 작업이 대기할 때 다른 작업에 CPU를 배정하여 유휴 시간을 줄인다. 다중처리는 여러 처리기를 활용한다.", source: "기출형" },
      { id: "cs-os-overview-q4", q: "경성 실시간 시스템을 평가할 때 가장 직접적인 기준은?", options: ["사용자 명령 수","완료 작업의 평균 크기","동시에 열린 파일 수","작업 마감 준수"], answer: 3, exp: "경성 실시간 시스템에서는 마감 준수가 정확성의 일부다. 평균 처리량이 높아도 개별 작업의 마감을 보장할 수는 없다.", source: "기출형" },
      { id: "cs-os-overview-q5", q: "부트스트랩의 역할로 옳은 것은?", options: ["커널을 적재하고 제어를 넘긴다","셸 명령의 구문을 검사한다","입출력 요청을 디스크에 정렬한다","대기 프로세스에 자원을 할당한다"], answer: 0, exp: "부트스트랩은 전원 인가 후 운영체제의 실행을 시작시킨다. 명령 구문 해석은 셸의 역할이다.", source: "기출형" },
    ] },
    { id: "ox", label: "OX 문제", type: "ox", items: [
      { id: "cs-os-overview-ox1", q: "반환시간에는 작업 제출 후 실행을 기다린 시간도 포함된다.", answer: "O", exp: "반환시간은 제출부터 완료까지의 경과 시간이다. 작업이 준비 큐에 머문 시간도 그 구간에 포함된다.", source: "기출형" },
      { id: "cs-os-overview-ox2", q: "수리 시간이 짧아지면 사용가능도가 높아질 수 있다.", answer: "O", exp: "수리가 빨라지면 고장으로 서비스를 제공하지 못하는 시간이 줄어든다. 고장 빈도가 같아도 사용가능도는 높아질 수 있다.", source: "기출형" },
      { id: "cs-os-overview-ox3", q: "셸은 커널과 같은 개념이다.", answer: "X", exp: "셸은 사용자 명령을 해석한다. 커널은 CPU와 메모리 등의 자원에 대한 접근을 제어한다.", source: "기출형" },
      { id: "cs-os-overview-ox4", q: "사용자 모드에서 응용 프로그램은 타이머를 설정하는 특권 명령을 직접 실행할 수 있다.", answer: "X", exp: "특권 명령은 커널 모드에서 허용된다. 타이머를 보호해야 운영체제가 실행 중인 프로그램에서 CPU 제어를 되찾을 수 있다.", source: "기출형" },
      { id: "cs-os-overview-ox5", q: "시분할 방식은 시간 할당을 통해 여러 사용자의 대화식 응답을 지원한다.", answer: "O", exp: "실행 시간을 나누어 여러 작업에 CPU를 번갈아 배정한다. 각 사용자는 작업에 대한 응답을 대화식으로 받을 수 있다.", source: "기출형" },
      { id: "cs-os-overview-ox6", q: "다중프로그래밍을 구현하려면 여러 CPU가 필수다.", answer: "X", exp: "한 CPU도 여러 작업을 번갈아 실행할 수 있다. 여러 처리기를 활용하는 것은 다중처리의 특징이다.", source: "기출형" },
    ] },
    { id: "memo", label: "암기 카드", type: "memo", cards: [
      { id: "cs-os-overview-m1", title: "성능 지표", text: "단위 시간당 완료량은 [[처리능력]], 제출부터 완료까지는 [[반환시간]]이다." },
      { id: "cs-os-overview-m2", title: "실행 계층", text: "자원 관리의 핵심은 [[커널]], 명령 해석기는 [[셸]]이다." },
      { id: "cs-os-overview-m3", title: "커널 서비스", text: "사용자 프로그램은 [[시스템 호출]]을 통해 커널 서비스를 요청한다." },
      { id: "cs-os-overview-m4", title: "부팅과 특권", text: "[[부트스트랩]]은 커널 실행을 시작시키고, 특권 명령은 [[커널 모드]]에서 실행된다." },
    ] },
  ],
};

window.TOPICS["cs-process-thread"] = {
  id: "cs-process-thread",
  title: "프로세스(Process)와 스레드(Thread)",
  subject: "cs",
  path: ["컴퓨터일반","운영체제"],
  summary: "프로세스는 실행 중인 프로그램의 자원 단위이고, 스레드는 그 안에서 실행 흐름을 이룬다.",
  tabs: [
    { id: "theory", label: "핵심 이론", type: "theory", sections: [
      { kind: "concept", title: "프로세스(Process)와 PCB(Process Control Block)", points: ["**프로세스**는 실행 중인 프로그램의 인스턴스다. 같은 프로그램도 실행할 때마다 별도의 프로세스가 될 수 있다.","**PCB**는 PID(Process ID), 상태, 프로그램 카운터(Program Counter)와 레지스터 값, 스케줄링 정보, 메모리 관리 정보, 입출력·회계 정보 등을 관리한다. 다중 스레드에서는 스레드별 실행 문맥(Execution Context)을 별도 제어 블록에 둘 수 있다."] },
      { kind: "table", title: "프로세스의 메모리 영역", columns: ["영역","대표 내용"], rows: [["코드(Code)","기계어 명령"],["데이터(Data)","전역·정적 변수"],["힙(Heap)","동적 할당(Dynamic Allocation) 영역"],["스택(Stack)","호출 프레임(Call Frame)·지역 변수"]], note: "초기화되지 않았거나 0으로 초기화된 전역·정적 변수는 실행 파일에서 BSS로 구분되는 경우가 많다." },
      { kind: "concept", title: "스레드(Thread)의 공유와 독립", points: ["같은 프로세스의 스레드는 **주소 공간(Address Space)**과 열린 파일 등을 공유한다. 각 스레드는 독립적인 프로그램 카운터(Program Counter), 레지스터 문맥, 스택(Stack)을 가진다.","스레드를 나누면 일부가 대기할 때 다른 스레드가 작업을 이어갈 수 있고, 여러 코어에서 병렬 실행(Parallel Execution)이 가능하다. 공유 데이터의 갱신에는 동기화(Synchronization)가 필요하다."] },
      {"kind": "table", "title": "프로세스 vs 스레드 비교", "columns": ["구분", "프로세스(Process)", "스레드(Thread)"], "rows": [["정의", "실행 중인 프로그램", "프로세스 안의 실행 흐름"], ["단위", "자원 할당의 단위", "CPU 스케줄링·실행의 단위"], ["주소 공간", "프로세스마다 독립", "같은 프로세스의 스레드끼리 공유"], ["생성·종료 비용", "큼", "작음(경량 프로세스, LWP)"], ["문맥 교환(Context Switch)", "느림(주소 공간 전환 필요)", "빠름(주소 공간 유지)"], ["통신", "IPC 필요(파이프·메시지 큐·공유 메모리 등)", "공유 메모리로 직접(동기화 필요)"], ["오류의 영향", "다른 프로세스에 영향 적음", "한 스레드 오류가 프로세스 전체에 영향 가능"], ["제어 블록", "PCB", "TCB(Thread Control Block)"]], "note": "멀티프로세스는 안정성이 높지만 자원 소모가 크고, 멀티스레드는 자원 효율·응답성이 좋지만 공유 자원 동기화가 필요하다."},
      {"kind": "table", "title": "스레드가 공유하는 것 vs 각자 갖는 것", "columns": ["공유(프로세스 단위)", "독립(스레드 단위)"], "rows": [["코드(Code) 영역", "스택(Stack)"], ["데이터(Data) 영역(전역 변수)", "프로그램 카운터(PC)"], ["힙(Heap)", "레지스터(Register) 값"], ["열린 파일·시그널 처리기 등 자원", "스레드 ID·상태"]]},
      { kind: "table", title: "스레드 구현 방식", columns: ["구분","관리 주체","특징"], rows: [["사용자 수준(User-Level)","사용자 라이브러리","사용자 공간 전환"],["커널 수준(Kernel-Level)","운영체제 커널","커널이 직접 배정"]], note: "다대일 매핑(Many-to-One Mapping)에서 커널 실행 단위가 블록되면 그 위의 스레드도 실행할 수 없다. 일대일 매핑(One-to-One Mapping)에서는 다른 스레드가 진행할 수 있다." },
      { kind: "tip", title: "시험 포인트", points: ["**문맥 교환(Context Switch)**은 실행을 멈춘 대상의 문맥을 저장하고 다음 대상의 문맥을 복원한다. 같은 프로세스의 스레드 전환은 주소 공간(Address Space)을 그대로 쓸 수 있다.","시스템 호출(System Call)에 따른 모드 전환(Mode Switch) 뒤 같은 스레드로 복귀할 수 있다. 실행 주체의 교체 여부를 따로 확인한다."] },
    ] },
    { id: "quiz", label: "기출형 문제", type: "quiz", items: [
      { id: "cs-process-thread-q1", q: "같은 프로세스의 스레드마다 독립적으로 갖는 것은?", options: ["코드 영역","스택","힙","열린 파일 테이블"], answer: 1, exp: "스레드는 함수 호출과 복귀를 처리하기 위해 각각 스택을 가진다. 코드·힙과 열린 파일은 같은 프로세스 안에서 공유할 수 있다.", source: "기출형" },
      { id: "cs-process-thread-q2", q: "PCB의 주요 항목으로 가장 거리가 먼 것은?", options: ["프로세스 상태","저장된 CPU 문맥","프로그램 소스 원문","스케줄링 정보"], answer: 2, exp: "PCB에는 중단된 프로세스를 추적하고 실행을 재개하는 데 필요한 정보가 들어간다. 소스 원문은 프로세스 제어를 위한 항목이 아니다.", source: "기출형" },
      { id: "cs-process-thread-q3", q: "다대일 스레드 매핑의 특징은?", options: ["스레드마다 별도의 주소 공간 사용","스레드마다 커널 실행 단위 할당","한 프로세스의 스레드를 여러 코어에 동시 배정","한 커널 실행 단위에 여러 사용자 스레드 연결"], answer: 3, exp: "다대일 모델은 여러 사용자 스레드를 하나의 커널 실행 단위에 매핑한다. 그 단위가 블록되면 해당 사용자 스레드들도 함께 실행 기회를 잃는다.", source: "기출형" },
      { id: "cs-process-thread-q4", q: "동적 메모리 할당으로 얻는 영역은 일반적으로 어디인가?", options: ["힙","코드","스택","데이터"], answer: 0, exp: "동적 할당은 일반적으로 힙 영역을 사용한다. 스택은 함수 호출 프레임과 자동 변수 등을 관리한다.", source: "기출형" },
      { id: "cs-process-thread-q5", q: "실행 중인 스레드를 바꾸는 문맥 교환의 핵심은?", options: ["실행 파일 재컴파일","현재 문맥 저장과 다음 문맥 복원","공유 힙의 초기화","열린 파일 전체 닫기"], answer: 1, exp: "레지스터와 프로그램 카운터 등을 저장하고 다음 스레드의 값을 복원해야 실행을 이어갈 수 있다. 같은 프로세스 안에서는 힙과 열린 파일을 공유한다.", source: "기출형" },
      {"id": "cs-process-thread-q6", "q": "프로세스와 비교한 스레드의 특징으로 옳지 않은 것은?", "options": ["같은 프로세스의 스레드끼리 힙을 공유한다", "스레드 간 문맥 교환은 일반적으로 프로세스 간보다 빠르다", "같은 프로세스의 스레드끼리 통신하려면 반드시 IPC를 거쳐야 한다", "한 스레드의 오류가 프로세스 전체에 영향을 줄 수 있다"], "answer": 2, "exp": "같은 프로세스의 스레드는 주소 공간을 공유하므로 전역 변수·힙을 통해 직접 데이터를 주고받는다(대신 동기화가 필요). IPC가 필요한 것은 주소 공간이 분리된 프로세스 간 통신이다.", "source": "기출형"},
      {"id": "cs-process-thread-q7", "q": "자원 할당의 단위와 CPU 스케줄링(실행)의 단위를 순서대로 바르게 짝지은 것은?", "options": ["스레드 – 프로세스", "PCB – TCB", "프로세스 – 스레드", "프로세스 – 프로세스"], "answer": 2, "exp": "메모리·파일 등 자원은 프로세스 단위로 할당되고, CPU는 프로세스 안의 스레드 단위로 스케줄링된다. PCB·TCB는 각각을 관리하는 제어 블록이다.", "source": "기출형"},
    ] },
    { id: "ox", label: "OX 문제", type: "ox", items: [
      { id: "cs-process-thread-ox1", q: "같은 실행 파일을 여러 번 실행하면 각 실행은 별도 프로세스가 될 수 있다.", answer: "O", exp: "프로그램은 실행할 명령을 담은 정적 대상이다. 실행할 때마다 각 인스턴스에 별도의 PID와 실행 상태를 부여할 수 있다.", source: "기출형" },
      { id: "cs-process-thread-ox2", q: "같은 프로세스의 두 스레드는 서로 다른 프로그램 카운터를 가질 수 있다.", answer: "O", exp: "스레드마다 실행 중인 위치를 추적해야 한다. 같은 명령어 영역 안에서도 각자 다른 명령을 수행할 수 있다.", source: "기출형" },
      { id: "cs-process-thread-ox3", q: "같은 프로세스의 스레드는 힙을 각자 따로 갖는다.", answer: "X", exp: "스레드는 프로세스의 주소 공간을 공유한다. 힙 객체도 공유될 수 있어 동시에 수정할 때 동기화가 필요하다.", source: "기출형" },
      { id: "cs-process-thread-ox4", q: "모든 사용자 모드에서 커널 모드로의 전환에는 문맥 교환이 수반된다.", answer: "X", exp: "같은 스레드가 시스템 호출을 실행하고 복귀할 수 있다. 문맥 교환은 CPU가 다른 실행 주체로 넘어갈 때 일어난다.", source: "기출형" },
      { id: "cs-process-thread-ox5", q: "일대일로 매핑된 커널 수준 스레드는 여러 코어에서 병렬로 실행될 수 있다.", answer: "O", exp: "커널 스케줄러가 각 커널 스레드를 독립적으로 배정할 수 있다. 실행 가능 상태인 스레드에 서로 다른 코어를 줄 수 있다.", source: "기출형" },
      { id: "cs-process-thread-ox6", q: "사용자 수준 스레드의 전환에는 반드시 시스템 호출이 필요하다.", answer: "X", exp: "사용자 공간 라이브러리가 자체적으로 스레드 문맥을 전환할 수 있다. 커널은 이러한 전환마다 개입할 필요가 없다.", source: "기출형" },
      {"id": "cs-process-thread-ox7", "q": "스레드는 프로세스보다 생성 비용이 크고 문맥 교환도 느리다.", "answer": "X", "exp": "스레드는 프로세스의 자원과 주소 공간을 공유하므로 생성 비용이 작고, 같은 프로세스 내 스레드 전환은 주소 공간을 바꿀 필요가 없어 일반적으로 더 빠르다.", "source": "기출형"},
      {"id": "cs-process-thread-ox8", "q": "멀티프로세스 구조에서는 한 프로세스의 오류가 다른 프로세스에 영향을 주기 어렵다.", "answer": "O", "exp": "프로세스마다 주소 공간이 독립되어 있어 한 프로세스가 비정상 종료해도 다른 프로세스는 계속 실행될 수 있다. 멀티스레드는 한 스레드의 오류가 프로세스 전체를 종료시킬 수 있다.", "source": "기출형"},
    ] },
    { id: "memo", label: "암기 카드", type: "memo", cards: [
      { id: "cs-process-thread-m1", title: "실행 인스턴스", text: "실행 중인 프로그램은 [[프로세스]], 그 제어 정보는 [[PCB]]가 관리한다." },
      { id: "cs-process-thread-m2", title: "메모리 영역", text: "함수 호출 프레임은 [[스택]], 동적 할당 영역은 보통 [[힙]]이다." },
      { id: "cs-process-thread-m3", title: "공유 자원", text: "같은 프로세스의 스레드는 [[주소 공간]]을 공유하고 각자의 [[스택]]을 가진다." },
      { id: "cs-process-thread-m4", title: "실행 재개", text: "[[문맥 교환]]은 현재 실행 문맥을 저장하고 다음 실행 문맥을 복원한다." },
      {"id": "cs-process-thread-m5", "title": "프로세스 vs 스레드", "text": "자원 할당의 단위는 [[프로세스]], CPU 스케줄링(실행)의 단위는 [[스레드]]다."},
      {"id": "cs-process-thread-m6", "title": "스레드의 공유와 독립", "text": "스레드끼리 코드·데이터·[[힙]]은 공유하고, [[스택]]·PC·레지스터는 각자 가진다."},
      {"id": "cs-process-thread-m7", "title": "통신 방식", "text": "프로세스 간 통신은 [[IPC]], 스레드 간에는 공유 메모리로 직접 하되 [[동기화]]가 필요하다."},
    ] },
  ],
};

window.TOPICS["cs-process-state"] = {
  id: "cs-process-state",
  title: "프로세스 상태 전이(State Transition)",
  subject: "cs",
  path: ["컴퓨터일반","운영체제"],
  summary: "프로세스는 CPU 배정과 이벤트 발생에 따라 상태가 바뀌며, 스케줄러는 단계별로 실행을 조정한다.",
  tabs: [
    { id: "theory", label: "핵심 이론", type: "theory", sections: [
      { kind: "table", title: "기본 상태", columns: ["상태","의미"], rows: [["생성(New)","실행에 필요한 정보 준비"],["준비(Ready)","CPU 배정 대기"],["실행(Running)","CPU에서 명령 수행"],["대기(블록)(Waiting/Blocked)","이벤트 완료 대기"],["종료(Terminated)","실행이 끝난 상태"]] },
      { kind: "table", title: "주요 전이", columns: ["출발","도착","계기"], rows: [["생성(New)","준비(Ready)","시스템에 수용"],["준비","실행(Running)","디스패치(Dispatch)"],["실행","준비","시간 만료·선점(Preemption)"],["실행","대기(Waiting)","입출력 요청 등"],["대기","준비","이벤트 완료"],["실행","종료(Terminated)","실행 종료"]] },
      { kind: "concept", title: "일시 중단 상태(Suspended State)", points: ["확장 상태 모형에서 **준비 중단(Ready Suspended)**은 실행 조건을 충족했지만 메모리 복귀가 필요한 상태다. **대기 중단(Blocked Suspended)**은 메모리 복귀와 이벤트 완료가 모두 필요하다.","대기 중단 중 입출력이 완료되면 준비 중단이 된다. 준비 중단 상태의 프로세스를 다시 적재하면 준비 상태가 된다."] },
      { kind: "table", title: "스케줄러(Scheduler) 종류", columns: ["스케줄러","역할"], rows: [["장기(Long-Term)","작업 수용 결정"],["중기(Medium-Term)","중단·복귀 조절"],["단기(Short-Term)","다음 CPU 실행 결정"]], note: "장기·중기 스케줄링으로 다중프로그래밍(Multiprogramming) 정도를 조절할 수 있다. 단기 스케줄링은 빈번하다." },
      { kind: "tip", title: "시험 포인트", points: ["기본 모형에서 웨이크업(Wakeup)은 대기에서 준비로, 디스패치(Dispatch)는 준비에서 실행으로 옮긴다. 이벤트 완료 직후 CPU를 받아도 두 전이로 구분한다.","단기 스케줄러(Short-Term Scheduler)가 다음 실행 대상을 선택하면 디스패처(Dispatcher)가 문맥 복원과 CPU 제어권 인계를 수행한다."] },
    ] },
    { id: "quiz", label: "기출형 문제", type: "quiz", items: [
      { id: "cs-process-state-q1", q: "시간 할당량을 소진해 선점된 프로세스의 일반적인 전이는?", options: ["준비 → 대기","실행 → 대기","실행 → 준비","대기 → 실행"], answer: 2, exp: "시간 만료로 선점된 작업은 CPU를 다시 받으면 실행할 수 있다. 입출력을 기다릴 때의 실행 → 대기와 구별한다.", source: "기출형" },
      { id: "cs-process-state-q2", q: "대기 중단 상태에서 기다리던 입출력이 완료되었다. 메모리로 아직 복귀하지 않았다면 다음 상태는?", options: ["실행","대기","준비","준비 중단"], answer: 3, exp: "이벤트 대기 조건이 해소되므로 준비 중단으로 바뀐다. 준비 큐에서 실행 기회를 받으려면 메모리로 복귀해야 한다.", source: "기출형" },
      { id: "cs-process-state-q3", q: "준비 큐에서 다음 CPU 실행 대상을 고르는 것은?", options: ["단기 스케줄러","장기 스케줄러","중기 스케줄러","입출력 스케줄러"], answer: 0, exp: "단기 스케줄러는 실행 가능한 프로세스 중 CPU 배정 대상을 선택한다. 장기 스케줄러는 작업의 시스템 수용을 제어한다.", source: "기출형" },
      { id: "cs-process-state-q4", q: "실행 중인 프로세스가 데이터가 올 때까지 진행할 수 없게 되면?", options: ["실행 → 준비","실행 → 대기","준비 → 실행","대기 → 준비"], answer: 1, exp: "이벤트를 기다리는 상태로 넘어가는 것이 블록이다. 준비 상태의 프로세스는 CPU를 받으면 바로 진행할 수 있다.", source: "기출형" },
      { id: "cs-process-state-q5", q: "준비 상태에서 실행 상태로 넘기는 동작은?", options: ["웨이크업","스왑 아웃","디스패치","타이머 런아웃"], answer: 2, exp: "디스패치는 선택된 프로세스에 CPU 제어권을 넘긴다. 웨이크업은 대기 상태를 풀어 실행 후보가 되게 한다.", source: "기출형" },
    ] },
    { id: "ox", label: "OX 문제", type: "ox", items: [
      { id: "cs-process-state-ox1", q: "준비 상태의 프로세스는 CPU가 배정되기를 기다린다.", answer: "O", exp: "준비 상태에는 실행에 필요한 조건이 갖추어져 있다. 스케줄러가 선택하고 디스패치하면 실행 상태로 바뀐다.", source: "기출형" },
      { id: "cs-process-state-ox2", q: "기본 상태 모형에서 입출력이 완료되면 대기에서 바로 실행으로 전이한다.", answer: "X", exp: "입출력 완료는 대기 원인을 해소하므로 준비로 전이한다. CPU 배정은 별도의 디스패치 단계다.", source: "기출형" },
      { id: "cs-process-state-ox3", q: "대기 중단된 프로세스는 이벤트 완료 후에도 중단 상태에 머물 수 있다.", answer: "O", exp: "메모리에 복귀하지 않았다면 준비 중단에 해당한다. 중기 스케줄러가 복귀를 조절할 수 있다.", source: "기출형" },
      { id: "cs-process-state-ox4", q: "장기 스케줄러는 시간 할당량 만료 때마다 다음 CPU 실행 대상을 선택한다.", answer: "X", exp: "다음 실행 대상을 고르는 주체는 단기 스케줄러다. 장기 스케줄러는 새로운 작업의 수용을 제어한다.", source: "기출형" },
      { id: "cs-process-state-ox5", q: "실행 중인 프로세스는 정상 완료로 종료 상태가 될 수 있다.", answer: "O", exp: "프로그램이 실행을 끝내면 운영체제가 종료 처리를 한다. 종료 처리는 자원을 회수하고 필요한 종료 정보를 남길 수 있다.", source: "기출형" },
      { id: "cs-process-state-ox6", q: "시간 할당량을 소진한 프로세스는 입출력 완료를 기다려야 다시 실행된다.", answer: "X", exp: "시간 만료로 선점되면 보통 준비 큐로 돌아간다. 입출력 같은 이벤트 대기는 대기 상태에 해당한다.", source: "기출형" },
    ] },
    { id: "memo", label: "암기 카드", type: "memo", cards: [
      { id: "cs-process-state-m1", title: "CPU 배정", text: "준비에서 실행으로 넘기는 동작은 [[디스패치]]다." },
      { id: "cs-process-state-m2", title: "이벤트 완료", text: "기본 모형에서 웨이크업은 [[대기]] 상태를 [[준비]] 상태로 바꾼다." },
      { id: "cs-process-state-m3", title: "스케줄러", text: "작업 수용은 [[장기]], 중단과 복귀는 [[중기]], CPU 배정 대상 선택은 [[단기]] 스케줄링이다." },
      { id: "cs-process-state-m4", title: "중단 상태", text: "대기 중단 중 이벤트가 끝나면 [[준비 중단]]이 된다." },
    ] },
  ],
};

window.TOPICS["cs-concurrency"] = {
  id: "cs-concurrency",
  title: "병행 프로세스와 상호 배제(Mutual Exclusion)",
  subject: "cs",
  path: ["컴퓨터일반","운영체제"],
  summary: "공유 자원에 대한 실행 순서를 제어해 경쟁 조건을 막고 병행 실행의 안전성을 확보한다.",
  tabs: [
    { id: "theory", label: "핵심 이론", type: "theory", sections: [
      { kind: "concept", title: "경쟁 조건(Race Condition)과 임계 구역(Critical Section)", points: ["**경쟁 조건**은 공유 데이터에 접근하는 순서나 시점에 따라 결과가 달라지는 상황이다. 증가 연산도 읽기·계산·쓰기로 나뉘면 갱신이 유실될 수 있다.","**상호 배제(Mutual Exclusion)**는 같은 공유 자원의 임계 구역에 동시에 들어가지 못하게 한다. **진행(Progress)**은 임계 구역이 비었고 진입 희망자가 있을 때 선정이 무한히 미뤄지지 않는 조건이다. **한정 대기(제한된 대기, Bounded Waiting)**는 요청 후 다른 실행 주체의 선행 진입 횟수에 상한을 둔다."] },
      {"kind": "table", "title": "임계 구역 문제 해결 조건 3가지", "columns": ["조건", "의미"], "rows": [["상호 배제(Mutual Exclusion)", "한 프로세스가 임계 구역에 있으면 다른 프로세스는 들어갈 수 없다."], ["진행(Progress)", "임계 구역이 비어 있고 들어가려는 프로세스가 있으면, 진입할 프로세스 선택이 무한히 미뤄지면 안 된다."], ["한정 대기 = 제한된 대기(Bounded Waiting)", "진입을 요청한 뒤 다른 프로세스가 먼저 들어가는 횟수에 한계가 있어야 한다(기아 방지)."]], "note": "교착상태(Deadlock)의 4가지 필요조건과 헷갈리기 쉽다. 아래 비교표 참고."},
      {"kind": "table", "title": "헷갈림 주의: 임계 구역 조건 vs 교착상태 조건", "columns": ["구분", "임계 구역 해결 조건", "교착상태 필요조건"], "rows": [["개수", "3가지", "4가지"], ["내용", "상호 배제, 진행, 한정(제한된) 대기", "상호 배제, 점유와 대기, 비선점, 순환 대기"], ["성격", "올바른 동기화가 **만족해야** 할 조건", "4개가 **동시에 성립하면** 교착상태 발생 가능"], ["공통 항목", "상호 배제", "상호 배제"]]},
      { kind: "table", title: "상호 배제(Mutual Exclusion) 구현", columns: ["방법","핵심"], rows: [["데커(Dekker)","의사 표시와 양보"],["피터슨(Peterson)","의사 표시와 차례"],["TestAndSet","검사와 설정을 원자화"]], note: "고전 데커와 피터슨은 두 실행 주체를 위한 소프트웨어 해법이다. 교과서 모형은 공유 메모리 연산에 순차적 일관성(Sequential Consistency)을 가정한다." },
      { kind: "concept", title: "세마포어(Semaphore)와 모니터(Monitor)", points: ["세마포어의 **P(wait)**는 허가를 하나 얻거나 얻을 수 있을 때까지 기다린다. **V(signal)**는 허가를 반환하고 필요하면 대기자를 깨운다. 두 연산은 원자적으로 처리한다.","**이진 세마포어(Binary Semaphore)**는 허가 상태가 0 또는 1이다. **계수 세마포어(Counting Semaphore)**는 여러 개의 동일한 자원에 대한 가용 수를 관리할 수 있다.","**모니터**는 공유 데이터와 연산을 묶고 한 번에 한 실행 주체의 활성 접근을 허용한다. 조건 변수(Condition Variable)의 wait는 모니터 락을 놓고 기다리며, 복귀 시 락을 다시 얻는다."] },
      { kind: "table", title: "고전 동기화(Synchronization) 문제", columns: ["문제","조정 대상","주의점"], rows: [["생산자-소비자(Producer–Consumer)","유한 버퍼(Bounded Buffer)","빈 칸·찬 칸·락"],["판독자-기록자(Readers–Writers)","공유 데이터","기록은 배타적"],["식사하는 철학자(Dining Philosophers)","인접 포크","순환 대기(Circular Wait) 해소"]], note: "빈 버퍼에서는 빈 칸 수가 용량이고 찬 칸 수는 0이다. 판독자 우선 방식에서는 기록자가 기아(Starvation)를 겪을 수 있다." },
      { kind: "tip", title: "시험 포인트", points: ["TestAndSet으로 단순 스핀락(Spinlock)을 만들면 검사와 설정 사이의 경쟁은 막을 수 있다. 대기자가 반복 검사하므로 CPU를 사용하며 공정성이 자동 보장되지는 않는다.","생산자는 빈 칸을 확보한 뒤 버퍼 락(Buffer Lock)을 얻고, 소비자는 찬 칸을 확보한 뒤 락을 얻는다. 락을 쥔 채 빈 칸이나 찬 칸이 생기기를 기다리면 상대가 버퍼를 갱신하지 못할 수 있다."] },
    ] },
    { id: "quiz", label: "기출형 문제", type: "quiz", items: [
      { id: "cs-concurrency-q1", q: "임계 구역 진입 요청 후 다른 실행 주체가 먼저 들어가는 횟수에 상한을 두는 조건은?", options: ["진행","상호 배제","원자성","한정 대기"], answer: 3, exp: "한정 대기는 요청 이후의 선행 진입 횟수를 제한한다. 상호 배제는 진입 횟수가 아니라 동시 진입을 제한한다.", source: "기출형" },
      { id: "cs-concurrency-q2", q: "TestAndSet에 대한 설명으로 옳은 것은?", options: ["이전 값을 읽고 새 값을 쓰는 동작이 원자적이다","락 대기를 항상 수면으로 처리한다","단순 스핀락에서 진입 순서를 보장한다","공유 자원 수를 자동으로 관리한다"], answer: 0, exp: "TestAndSet은 이전 값을 읽으면서 락 값을 설정하는 원자적 명령이다. 단순 스핀락 사용 시 대기자는 반복 검사하며 진입 순서도 보장되지 않는다.", source: "기출형" },
      { id: "cs-concurrency-q3", q: "초기값이 3인 계수 세마포어에서 P를 두 번 성공한 뒤 V를 한 번 실행했다. 가용 허가 수는?", options: ["1","2","3","4"], answer: 1, exp: "성공한 P는 허가를 하나씩 소비하여 3에서 1로 줄인다. V가 하나를 반환하므로 허가는 2개다.", source: "기출형" },
      { id: "cs-concurrency-q4", q: "유한 버퍼가 비어 있을 때 소비자가 먼저 기다려야 할 조건은?", options: ["생산자가 버퍼 락을 놓았는가","빈 칸이 하나 이상인가","찬 칸이 하나 이상인가","모든 빈 칸이 채워졌는가"], answer: 2, exp: "소비하려면 채워진 칸이 하나 이상 있어야 한다. 빈 칸은 생산자가 항목을 넣기 전에 확보한다.", source: "기출형" },
      { id: "cs-concurrency-q5", q: "판독자-기록자 문제에서 허용할 수 있는 동시 접근은?", options: ["기록자 둘의 쓰기","기록 중 판독","기록자 둘과 판독자 하나의 접근","판독자 둘의 읽기"], answer: 3, exp: "읽기만 하는 판독자는 여러 명이 함께 접근할 수 있다. 기록에는 다른 기록자와 판독자의 접근을 모두 막는 배타성이 필요하다.", source: "기출형" },
    ] },
    { id: "ox", label: "OX 문제", type: "ox", items: [
      { id: "cs-concurrency-ox1", q: "상호 배제만 보장하면 한정 대기도 항상 보장된다.", answer: "X", exp: "동시 진입을 막아도 특정 실행 주체가 계속 먼저 들어갈 수 있다. 한정 대기에는 선행 진입 횟수에 상한이 필요하다.", source: "기출형" },
      { id: "cs-concurrency-ox2", q: "고전 피터슨 알고리즘은 두 실행 주체의 진입 의사와 차례를 사용한다.", answer: "O", exp: "진입 의사는 임계 구역에 들어가려는지를 나타낸다. 두 실행 주체가 모두 희망할 때 차례가 충돌을 푼다.", source: "기출형" },
      { id: "cs-concurrency-ox3", q: "세마포어의 P와 V는 원자적으로 수행되어야 한다.", answer: "O", exp: "동시에 허가를 확인하고 갱신하면 허가 하나가 중복 배정될 수 있다. 검사와 관련 상태 변경을 원자적으로 처리해야 한다.", source: "기출형" },
      { id: "cs-concurrency-ox4", q: "모니터에서 조건 변수로 대기하는 실행 주체는 모니터 락을 계속 점유한다.", answer: "X", exp: "조건 변수의 wait는 락을 놓고 대기한다. 그래야 다른 실행 주체가 들어와 대기 조건을 바꿀 수 있다.", source: "기출형" },
      { id: "cs-concurrency-ox5", q: "모든 철학자가 같은 쪽 포크를 먼저 잡으면 순환 대기가 생길 수 있다.", answer: "O", exp: "각 철학자가 잡은 포크가 이웃이 기다리는 포크가 될 수 있다. 모두의 두 번째 포크가 점유되면 진행할 수 없다.", source: "기출형" },
      { id: "cs-concurrency-ox6", q: "빈 버퍼의 찬 칸 세마포어는 버퍼 용량으로 초기화한다.", answer: "X", exp: "빈 버퍼에는 소비 가능한 항목이 없다. 찬 칸은 0, 빈 칸은 버퍼 용량으로 초기화한다.", source: "기출형" },
    ] },
    { id: "memo", label: "암기 카드", type: "memo", cards: [
      { id: "cs-concurrency-m1", title: "임계 구역 조건", text: "임계 구역의 세 조건은 [[상호 배제]], [[진행]], [[한정 대기]](제한된 대기)다." },
      {"id": "cs-concurrency-m5", "title": "조건 개수 구분", "text": "임계 구역 해결 조건은 [[3]]가지, 교착상태 필요조건은 [[4]]가지이며 둘 다 [[상호 배제]]를 포함한다."},
      { id: "cs-concurrency-m2", title: "두 실행 주체", text: "피터슨 알고리즘은 [[진입 의사]]와 [[차례]]를 사용한다." },
      { id: "cs-concurrency-m3", title: "세마포어 연산", text: "허가 획득은 [[P]], 반환은 [[V]]다." },
      { id: "cs-concurrency-m4", title: "유한 버퍼", text: "생산자는 [[빈 칸]], 소비자는 [[찬 칸]]을 먼저 확보한다." },
    ] },
  ],
};

window.TOPICS["cs-deadlock"] = {
  id: "cs-deadlock",
  title: "교착상태(Deadlock)",
  subject: "cs",
  path: ["컴퓨터일반","운영체제"],
  summary: "교착상태의 필요조건과 자원 할당 상태를 분석하여 예방·회피·탐지·회복 방법을 구분한다.",
  tabs: [
    { id: "theory", label: "핵심 이론", type: "theory", sections: [
      { kind: "table", title: "필요조건과 예방(Prevention)", columns: ["조건","성립 상황","조건 부정 예"], rows: [["상호 배제(Mutual Exclusion)","동시 사용 불가","자원을 공유 가능하게"],["점유와 대기(Hold and Wait)","보유 중 추가 요청","필요 자원을 한꺼번에 요청"],["비선점(No Preemption)","강제 회수 불가","자원을 강제로 회수(선점)"],["순환 대기(Circular Wait)","대기 관계가 순환","자원에 번호를 매겨 증가순으로만 요청"]], note: "예방은 필요조건 중 하나가 성립하지 않도록 설계한다. 강제 회수는 상태를 저장하고 복원할 수 있는 자원에 적용하기 쉽다." },
      {"kind": "concept", "title": "예방(Prevention) 방법 자세히 — 조건 하나씩 깨기", "points": ["**상호 배제 부정**: 자원을 여럿이 동시에 쓸 수 있게 한다. 다만 프린터처럼 본질적으로 공유할 수 없는 자원이 많아 현실적으로 어렵다.", "**점유와 대기 부정**: 실행 전에 필요한 자원을 **한꺼번에** 요청하거나, 자원을 가진 상태에서는 새로 요청하지 못하게 한다. 자원 낭비와 기아가 생길 수 있다.", "**비선점 부정**: 자원을 가진 프로세스가 다른 자원을 얻지 못하면 가진 자원을 **반납(선점)**시킨다. 상태 저장·복구가 쉬운 CPU·메모리에 적합하다.", "**순환 대기 부정(자원 번호 매기기, Resource Ordering)**: 모든 자원 유형에 **고유 번호**를 붙이고, 각 프로세스는 **번호가 증가하는 순서로만** 자원을 요청하게 한다. 예를 들어 R1 = 1, R2 = 2라면 R2를 가진 프로세스는 R1을 요청할 수 없으므로, 'P1은 R1을 갖고 R2 대기, P2는 R2를 갖고 R1 대기' 같은 원형 대기가 만들어지지 않는다."], "example": "시험에서는 '자원에 번호(순서)를 매겨 그 순서대로만 요청하게 한다'가 **순환 대기** 조건을 제거하는 방법으로 자주 출제된다."},
      { kind: "concept", title: "자원 할당 그래프(Resource Allocation Graph)", points: ["프로세스 → 자원은 요청 간선(Request Edge), 자원 인스턴스 → 프로세스는 할당 간선(Assignment Edge)이다.","사이클(Cycle)이 없으면 교착상태(Deadlock)가 없다. 모든 자원 유형의 인스턴스가 하나씩이면 사이클은 교착상태의 충분조건이다. 여러 인스턴스가 있으면 사이클만으로 확정할 수 없다."] },
      { kind: "concept", title: "회피(Avoidance)와 은행원 알고리즘(Banker's Algorithm)", points: ["각 프로세스의 최대 요구량을 알아야 한다. 요청을 가할당한 뒤 모든 프로세스가 완료할 수 있는 **안전 순서(Safe Sequence)**가 있는지 검사한다.","가용량을 Work에 복사한다. Need가 Work 이하인 미완료 프로세스를 골라 완료했다고 가정하고, 그 프로세스의 기존 Allocation을 Work에 더한다. 비교는 자원 종류별로 한다.","모든 프로세스를 처리할 수 있으면 안전하다. 불안전 상태(Unsafe State)에서도 당장 교착상태(Deadlock)가 발생하지 않을 수 있다."], formula: ["Need = Max − Allocation"] },
      { kind: "code", title: "은행원 알고리즘 안전 순서(Safe Sequence)", lang: "text", code: "     Allocation  Max  Need\nA      (1,0)   (2,2)  (1,2)\nB      (1,1)   (1,2)  (0,1)\nC      (1,1)   (3,3)  (2,2)\nWork: (0,1) → (1,2) → (2,2) → (3,3)\n완료:         B       A       C" },
      { kind: "concept", title: "탐지(Detection)와 회복(Recovery)", points: ["탐지는 할당을 허용하고 교착 발생 여부를 검사한다. 단일 인스턴스에서는 대기 그래프(Wait-for Graph)의 사이클을 검사할 수 있고, 복수 인스턴스에서는 현재 미충족 요청량과 가용량을 비교하는 탐지 알고리즘을 쓸 수 있다.","회복 방법은 프로세스 종료, 자원 선점, 체크포인트(Checkpoint)로의 롤백(Rollback) 등이다. 희생 대상을 반복 선정하면 기아(Starvation)가 생길 수 있다."] },
      { kind: "tip", title: "시험 포인트", points: ["교착상태 필요조건 4가지(상호 배제·점유와 대기·비선점·순환 대기)를 임계 구역 해결 조건 3가지(상호 배제·진행·한정 대기)와 혼동하지 않는다. 임계 구역 조건은 '병행 프로세스와 상호 배제' 주제에 정리되어 있다.","기아(Starvation)는 경쟁에서 계속 밀려 무기한 기다리는 현상이다. 우선순위 스케줄링(Priority Scheduling)에서는 대기 시간이 길수록 우선순위를 높이는 **에이징(Aging)**으로 완화할 수 있다.","안전성 검사에서 완료된 프로세스의 **기존 할당량**을 Work에 더한다. 남은 요구량을 빌려주었다가 완료 시 돌려받는 부분은 서로 상쇄된다."] },
    ] },
    { id: "quiz", label: "기출형 문제", type: "quiz", items: [
      { id: "cs-deadlock-q1", q: "모든 프로세스가 정해진 증가 순서로 자원을 요청하게 하면 부정되는 조건은?", options: ["순환 대기","비선점","상호 배제","점유와 대기"], answer: 0, exp: "자원 번호가 증가하는 방향으로만 요청하면 대기 관계가 출발점으로 돌아올 수 없다. 이미 얻은 낮은 번호의 자원을 보유하며 더 높은 번호를 기다리는 것은 가능하다.", source: "기출형" },
      { id: "cs-deadlock-q2", q: "다음 자원 상태에서 은행원 알고리즘의 안전 순서는?", code: "가용량: (0,1)\n      할당량   최대 요구량\nA     (1,0)      (2,2)\nB     (1,1)      (1,2)\nC     (1,1)      (3,3)", options: ["A → B → C","B → A → C","B → C → A","C → A → B"], answer: 1, exp: "초기 가용량 (0,1)로는 남은 요구량이 (0,1)인 B만 끝낼 수 있다. B의 할당량을 반환하면 (1,2)로 A를 완료할 수 있고, 그다음 (2,2)로 C를 완료할 수 있다.", source: "기출형" },
      { id: "cs-deadlock-q3", q: "자원 할당 그래프에서 사이클만으로 교착상태를 확정할 수 있는 경우는?", options: ["모든 프로세스가 실행 상태일 때","모든 요청량이 가용량 이하일 때","모든 자원 유형의 인스턴스가 하나일 때","프로세스 수가 자원 유형 수보다 많을 때"], answer: 2, exp: "각 유형의 인스턴스가 하나면 사이클 안에서 기다리는 자원을 외부의 다른 인스턴스가 대신 공급할 수 없다. 인스턴스가 여럿이면 사이클 밖의 반환으로 진행할 가능성이 있다.", source: "기출형" },
      { id: "cs-deadlock-q4", q: "은행원 알고리즘에서 가할당한 상태가 불안전하다면 어떻게 하는가?", options: ["교착 프로세스를 즉시 종료한다","최대 요구량만큼 더 할당한다","현재 요청을 무조건 확정한다","가할당을 취소하고 요청을 대기시킨다"], answer: 3, exp: "회피 방식은 안전 상태를 유지하는 할당만 확정한다. 안전 순서를 찾지 못했다고 해서 이미 교착상태라는 뜻은 아니다.", source: "기출형" },
      { id: "cs-deadlock-q5", q: "교착상태를 탐지한 뒤 적용할 수 있는 회복 조치는?", options: ["희생 프로세스를 종료하여 자원을 회수한다","새 자원에 번호를 매겨 향후 요청을 정렬한다","모든 작업의 최대 요구량을 수집한다","새 작업의 초기 우선순위를 낮춘다"], answer: 0, exp: "교착에 연루된 프로세스를 종료하면 보유 자원이 반환되어 교착을 풀 수 있다. 자원 요청에 순서를 부여하는 것은 순환 대기 예방책이다.", source: "기출형" },
    ] },
    { id: "ox", label: "OX 문제", type: "ox", items: [
      { id: "cs-deadlock-ox1", q: "자원 할당 그래프에 사이클이 없으면 교착상태가 없다.", answer: "O", exp: "교착상태에서는 진행을 막는 대기 관계가 순환한다. 사이클이 없으면 그런 순환이 성립할 수 없다.", source: "기출형" },
      { id: "cs-deadlock-ox2", q: "자원 유형마다 여러 인스턴스가 있어도 사이클은 항상 교착상태를 뜻한다.", answer: "X", exp: "사이클 밖의 프로세스가 동일 유형의 인스턴스를 반환할 수 있다. 그 반환으로 사이클 안의 요청이 충족되면 교착을 피할 수 있다.", source: "기출형" },
      { id: "cs-deadlock-ox3", q: "은행원 알고리즘의 안전성 검사에서 Need는 Max에서 Allocation을 뺀 값이다.", answer: "O", exp: "이미 보유한 자원은 최대 요구량의 일부다. 각 자원 유형별로 남은 최대 요구량을 구한다.", source: "기출형" },
      { id: "cs-deadlock-ox4", q: "불안전 상태는 이미 교착상태에 빠졌음을 뜻한다.", answer: "X", exp: "불안전 상태에서는 모든 최대 요구량을 보장하는 안전 순서를 찾을 수 없다. 실제 현재 요청에 따라 프로세스가 더 진행할 수도 있다.", source: "기출형" },
      { id: "cs-deadlock-ox5", q: "점유한 자원이 없어도 스케줄링에서 계속 밀려 기아가 생길 수 있다.", answer: "O", exp: "기아는 자원이나 CPU를 계속 배정받지 못하는 현상이다. 서로가 서로의 자원을 기다리는 순환 관계를 필요로 하지 않는다.", source: "기출형" },
      { id: "cs-deadlock-ox6", q: "은행원 알고리즘은 교착상태가 발생한 후에만 실행하는 탐지 방법이다.", answer: "X", exp: "은행원 알고리즘은 할당을 확정하기 전에 안전성을 검사하는 회피 방법이다. 탐지는 실제의 미충족 요청 관계를 바탕으로 교착 발생 여부를 확인한다.", source: "기출형" },
    ] },
    { id: "memo", label: "암기 카드", type: "memo", cards: [
      { id: "cs-deadlock-m1", title: "네 필요조건", text: "[[상호 배제]], [[점유와 대기]], [[비선점]], [[순환 대기]]가 함께 필요하다." },
      {"id": "cs-deadlock-m5", "title": "자원 번호 매기기", "text": "자원에 번호를 매겨 증가 순서로만 요청하게 하면 [[순환 대기]] 조건이 깨져 교착상태가 예방된다."},
      { id: "cs-deadlock-m2", title: "간선 방향", text: "프로세스에서 자원으로 향하면 [[요청]], 인스턴스에서 프로세스로 향하면 [[할당]]이다." },
      { id: "cs-deadlock-m3", title: "은행원 검사", text: "Need는 [[Max]]에서 [[Allocation]]을 뺀 벡터다." },
      { id: "cs-deadlock-m4", title: "오래 기다린 작업", text: "대기 시간에 따라 우선순위를 높이는 기법은 [[에이징]]이다." },
    ] },
  ],
};

window.TOPICS["cs-cpu-scheduling"] = {
  id: "cs-cpu-scheduling",
  title: "CPU 스케줄링(Scheduling)",
  subject: "cs",
  path: ["컴퓨터일반","운영체제"],
  summary: "정책별 CPU 배정 순서를 파악하고 간트 차트로 반환·대기·응답 시간을 계산한다.",
  tabs: [
    { id: "theory", label: "핵심 이론", type: "theory", sections: [
      { kind: "concept", title: "선점(Preemption)과 평가 지표", points: ["**선점형(Preemptive)**은 실행 중인 작업에서 CPU를 회수할 수 있다. **비선점형(Nonpreemptive)**은 실행 중인 작업이 완료하거나 블록되어 CPU를 내놓을 때 다음 작업을 배정한다.","CPU 이용률(CPU Utilization)은 관찰 시간 중 CPU가 바쁜 비율이고, 처리량(Throughput)은 단위 시간당 완료 작업 수다. 대기시간(Waiting Time)은 준비 큐(Ready Queue)에 머문 총시간이다."], formula: ["반환시간(Turnaround Time) = 완료 시각 − 도착 시각","응답시간(Response Time) = 최초 실행 시각 − 도착 시각","입출력 없는 단일 CPU 버스트(CPU Burst): 대기시간 = 반환시간 − 실행시간"] },
      { kind: "table", title: "배정 정책", columns: ["정책","기준","방식"], rows: [["FCFS(First-Come, First-Served)","도착 순서","비선점(Nonpreemptive)"],["SJF(Shortest Job First)","최단 실행시간","비선점"],["SRT(Shortest Remaining Time)","최단 남은 시간","선점(Preemptive)"],["RR(Round Robin)","순환 시간 배정","선점"],["우선순위(Priority)","높은 우선순위","둘 다 가능"],["HRN(HRRN)","최대 응답비","비선점"]], note: "FCFS는 긴 작업 뒤에 짧은 작업이 몰리는 호위 효과(Convoy Effect)가 나타날 수 있다. SJF와 우선순위 방식에서는 기아(Starvation)가 가능하다." },
      { kind: "concept", title: "HRN과 다중 큐(Multilevel Queue)", points: ["**HRN**은 선택 시점에 준비된 작업의 응답비(Response Ratio)를 구해 가장 큰 작업을 고른다. 기다릴수록 응답비가 커진다.","**MLQ**는 작업을 성격별 고정 큐에 배정하고, 큐 내부와 큐 사이에 각각 정책을 적용한다. **MLFQ(Multilevel Feedback Queue)**는 실행 패턴이나 대기 시간에 따라 큐 사이 이동을 허용한다."], formula: ["HRN 우선순위 = (대기시간(Waiting Time) + 서비스시간(Service Time)) ÷ 서비스시간"] },
      { kind: "code", title: "FCFS와 SRT 간트 차트(Gantt Chart)", lang: "text", code: "작업      A  B  C\n도착      0  1  2\n실행      5  2  1\nFCFS: 0 ─ A ─ 5 ─ B ─ 7 ─ C ─ 8\nSRT:  0 ─ A ─ 1 ─ B ─ 3 ─ C ─ 4\n      4 ─ A ─ 8", note: "남은 시간이 같으면 실행 중인 작업을 유지한다. FCFS의 평균 대기·반환시간은 각각 3, 17÷3이고, SRT에서는 각각 4÷3, 4다." },
      { kind: "tip", title: "시험 포인트", points: ["RR에서 시간 할당량(Time Quantum)을 매우 작게 하면 문맥 교환(Context Switch) 부담이 커진다. 모든 작업이 첫 할당 안에 완료할 만큼 크면 FCFS처럼 동작한다.","우선순위 스케줄링(Priority Scheduling)의 기아(Starvation)는 에이징(Aging)으로 완화할 수 있다. 숫자와 우선순위의 관계 및 동률·동시 도착 처리 규칙은 문제 조건을 따른다."] },
    ] },
    { id: "quiz", label: "기출형 문제", type: "quiz", items: [
      { id: "cs-cpu-scheduling-q1", q: "다음 작업을 FCFS로 처리한다. 평균 대기시간과 평균 반환시간은?", code: "작업       A  B  C\n도착       0  1  2\n실행       5  2  1", options: ["2, 14÷3","3, 17÷3","4÷3, 4","3, 8"], answer: 1, exp: "완료 시각은 A=5, B=7, C=8이고 반환시간은 5, 6, 6이다. 실행시간을 빼면 대기시간은 0, 4, 5이므로 평균은 3이다.", source: "기출형" },
      { id: "cs-cpu-scheduling-q2", q: "다음 작업을 SRT로 처리한다. 동률이면 실행 중인 작업을 유지할 때 평균 대기시간은?", code: "작업       A  B  C\n도착       0  1  2\n실행       5  2  1", options: ["1","2","4÷3","8÷3"], answer: 2, exp: "A가 시각 1에 선점되고 B는 시각 3에 끝난다. C는 시각 4, A는 시각 8에 끝나 대기시간은 A=3, B=0, C=1이다.", source: "기출형" },
      { id: "cs-cpu-scheduling-q3", q: "다음 작업을 RR로 처리한다. 할당량은 2이고, 시각 2에는 새 도착을 만료 작업보다 먼저 큐에 넣는다. 평균 대기시간은?", code: "작업       A  B  C\n도착       0  1  2\n실행       5  2  1", options: ["4÷3","5÷3","7÷3","2"], answer: 3, exp: "실행 순서는 0~2 A, 2~4 B, 4~5 C, 5~7 A, 7~8 A다. 완료 시각으로 구한 대기시간은 A=3, B=1, C=2이므로 평균은 2다.", source: "기출형" },
      { id: "cs-cpu-scheduling-q4", q: "HRN에서 대기 6, 서비스 3인 작업의 응답비는?", options: ["3","2","6","9"], answer: 0, exp: "응답비는 (6+3)÷3으로 3이다. 대기시간을 서비스시간으로만 나눈 값 2에는 서비스시간 항이 빠져 있다.", source: "기출형" },
      { id: "cs-cpu-scheduling-q5", q: "MLFQ를 MLQ와 구별하는 주요 특징은?", options: ["새 작업은 모두 비선점형으로 처리한다","작업이 큐 사이를 이동할 수 있다","실행시간이 가장 짧은 작업만 실행한다","모든 큐에 같은 시간 할당량을 준다"], answer: 1, exp: "MLFQ는 CPU 사용 패턴 등을 관찰해 작업을 다른 큐로 옮길 수 있다. 고전 MLQ는 작업을 정해진 큐에 고정 배정한다.", source: "기출형" },
    ] },
    { id: "ox", label: "OX 문제", type: "ox", items: [
      { id: "cs-cpu-scheduling-ox1", q: "반환시간과 응답시간은 모두 작업의 최초 실행 시각을 기준으로 끝난다.", answer: "X", exp: "응답시간은 도착부터 최초 실행까지다. 반환시간은 도착부터 완료까지다.", source: "기출형" },
      { id: "cs-cpu-scheduling-ox2", q: "SRT는 더 짧은 남은 실행시간을 가진 작업이 도착하면 선점할 수 있다.", answer: "O", exp: "SRT는 준비된 작업과 실행 중인 작업의 남은 시간을 비교한다. 비선점형 SJF는 실행 중인 작업이 CPU를 내놓을 때 다시 선택한다.", source: "기출형" },
      { id: "cs-cpu-scheduling-ox3", q: "RR의 시간 할당량을 과도하게 줄이면 문맥 교환 부담이 증가할 수 있다.", answer: "O", exp: "작업이 완료하기 전에 시간 만료가 반복될 수 있다. 문맥 교환이 잦아지면 실제 작업에 쓸 CPU 시간이 줄어든다.", source: "기출형" },
      { id: "cs-cpu-scheduling-ox4", q: "입출력이 없는 단일 CPU 버스트 모형에서 대기시간은 완료 시각에서 실행시간만 빼면 항상 구할 수 있다.", answer: "X", exp: "도착 시각도 빼야 한다. 완료 시각에서 도착 시각을 뺀 반환시간에서 실행시간을 빼면 대기시간이 된다.", source: "기출형" },
      { id: "cs-cpu-scheduling-ox5", q: "HRN에서 서비스시간이 같은 작업끼리는 더 오래 기다린 작업의 응답비가 더 높다.", answer: "O", exp: "두 작업의 서비스시간이 같으면 분모는 동일하다. 대기시간이 긴 작업은 분자가 더 크므로 응답비가 높다.", source: "기출형" },
      { id: "cs-cpu-scheduling-ox6", q: "에이징은 오래 기다린 작업의 우선순위를 낮춰 기아를 줄인다.", answer: "X", exp: "에이징은 오래 기다린 작업이 실행 기회를 얻도록 우선순위를 높인다. 표시 숫자의 증감 방향은 시스템의 우선순위 규칙에 따른다.", source: "기출형" },
    ] },
    { id: "memo", label: "암기 카드", type: "memo", cards: [
      { id: "cs-cpu-scheduling-m1", title: "세 시각", text: "반환시간은 [[완료]] 시각에서 도착 시각을, 응답시간은 [[최초 실행]] 시각에서 도착 시각을 뺀 값이다." },
      { id: "cs-cpu-scheduling-m2", title: "선점형 최단 작업", text: "남은 실행시간이 가장 짧은 작업을 선택하는 선점형 정책은 [[SRT]]다." },
      { id: "cs-cpu-scheduling-m3", title: "HRN 응답비", text: "[[대기시간]]과 [[서비스시간]]을 더해 서비스시간으로 나눈다." },
      { id: "cs-cpu-scheduling-m4", title: "다중 큐", text: "큐 사이 이동이 가능한 정책은 [[MLFQ]]다." },
    ] },
  ],
};

window.TOPICS["cs-memory-mgmt"] = {
  id: "cs-memory-mgmt",
  title: "기억장치 관리(Memory Management)",
  subject: "cs",
  path: ["컴퓨터일반","운영체제"],
  summary: "주기억장치의 할당·회수 방식과 실행 중 주소 변환을 이해하고 빈 영역 배치 결과를 계산한다.",
  tabs: [
    { id: "theory", label: "핵심 이론", type: "theory", sections: [
      { kind: "table", title: "기억장치 관리 전략", columns: ["전략","결정할 사항"], rows: [["반입(Fetch)","언제 가져올지"],["배치(Placement)","어디에 둘지"],["교체(Replacement)","무엇을 내보낼지"]], note: "요구 반입(Demand Fetch)은 참조할 때, 예상 반입은 참조를 예측해 미리 가져온다." },
      { kind: "table", title: "연속 할당(Contiguous Allocation)과 단편화(Fragmentation)", columns: ["구분","크기","대표 단편화"], rows: [["고정 분할(Fixed Partitioning)","분할 크기 고정","내부(Internal)"],["가변 분할(Variable Partitioning)","요구 크기에 맞춤","외부(External)"]], note: "내부 단편화는 할당받은 영역 안의 낭비다. 외부 단편화는 빈 공간이 흩어져 충분히 큰 연속 영역을 구할 수 없는 현상이다." },
      { kind: "table", title: "빈 영역 선택", columns: ["방식","선택 기준","212 요청"], rows: [["최초 적합(First Fit)","첫 번째 적합 공간","500"],["최적 적합(Best Fit)","가장 작은 적합 공간","300"],["최악 적합(Worst Fit)","가장 큰 적합 공간","600"]], note: "빈 영역은 낮은 주소부터 100, 500, 200, 300, 600이다. 세 정책은 같은 초기 상태에 독립적으로 적용한다." },
      { kind: "concept", title: "재배치(Relocation)와 주소 보호(Address Protection)", points: ["**논리 주소(Logical Address)**는 CPU가 만드는 주소이고, **물리 주소(Physical Address)**는 실제 메모리를 접근하는 데 사용하는 주소다.","기준·한계 레지스터(Base and Limit Registers) 모형에서는 논리 주소가 0 이상이고 한계(영역 길이) 미만일 때만 기준값을 더한다. 범위를 벗어나면 보호 예외를 일으킨다."], formula: ["물리 주소 = 재배치 레지스터(Relocation Register) 값 + 논리 주소"] },
      { kind: "concept", title: "공간 확보 방법", points: ["**통합(Coalescing)**은 인접한 빈 공간을 합친다. **압축(Compaction)**은 점유 영역을 이동해 흩어진 빈 공간을 모으므로 실행 중 주소 재배치가 가능해야 한다.","**오버레이(Overlay)**는 동시에 필요하지 않은 코드 부분이 같은 메모리 영역을 번갈아 사용하게 구성한다. 전통적 **스와핑(Swapping)**은 프로세스를 보조기억장치로 내보냈다가 필요할 때 복귀시킨다.","다중프로그래밍(Multiprogramming)은 여러 작업이 메모리를 나누어 쓰게 하여 한 작업이 입출력을 기다릴 때 다른 작업을 실행할 수 있게 한다."] },
      { kind: "tip", title: "시험 포인트", points: ["최적 적합(Best Fit)의 ‘최적’은 현재 요청에 대해 남는 공간이 가장 작다는 뜻이다. 이후 요청 전체의 성공을 보장하지는 않는다.","빈 영역이 주소순으로 주어졌는지 확인한다. 최초 적합(First Fit)은 문제에서 지정한 탐색 순서에서 첫 번째 적합 공간을 고른다."] },
    ] },
    { id: "quiz", label: "기출형 문제", type: "quiz", items: [
      { id: "cs-memory-mgmt-q1", q: "빈 영역이 주소순으로 100, 500, 200, 300, 600이다. 212 요청을 최적 적합으로 배치한 직후 해당 영역에 남는 빈 공간은?", options: ["288","388","88","12"], answer: 2, exp: "212를 수용할 수 있는 영역은 500, 300, 600이다. 최적 적합은 가장 작은 300을 고르므로 남은 공간은 88이다.", source: "기출형" },
      { id: "cs-memory-mgmt-q2", q: "빈 영역이 주소순으로 100, 500, 200, 300, 600이다. 212 요청에 대해 최초 적합과 최악 적합이 각각 고르는 영역은?", options: ["300, 600","500, 300","600, 500","500, 600"], answer: 3, exp: "최초 적합은 처음으로 수용 가능한 500을 고른다. 최악 적합은 수용 가능한 영역 중 가장 큰 600을 고른다.", source: "기출형" },
      { id: "cs-memory-mgmt-q3", q: "재배치 레지스터 값이 4096이고 한계가 256이다. 논리 주소 120의 물리 주소는?", options: ["4216","3976","4352","120"], answer: 0, exp: "120은 0 이상이고 한계 256 미만이므로 유효하다. 기준 주소 4096에 120을 더해 4216을 얻는다.", source: "기출형" },
      { id: "cs-memory-mgmt-q4", q: "점유 영역을 옮겨 흩어진 빈 공간을 하나로 모으는 것은?", options: ["통합","압축","오버레이","예상 반입"], answer: 1, exp: "압축은 점유 영역을 재배치하여 빈 공간을 모은다. 통합은 이동 없이 서로 인접한 빈 공간만 합친다.", source: "기출형" },
      { id: "cs-memory-mgmt-q5", q: "크기가 고정된 분할에 더 작은 작업 하나를 배치했다. 할당된 분할 안에서 사용하지 못하는 부분은?", options: ["외부 단편화","교체 비용","내부 단편화","재배치 영역"], answer: 2, exp: "분할 자체가 작업에 배정되어 남는 부분도 다른 작업이 사용할 수 없다. 외부 단편화는 미할당 공간이 여러 곳에 흩어져 생긴다.", source: "기출형" },
    ] },
    { id: "ox", label: "OX 문제", type: "ox", items: [
      { id: "cs-memory-mgmt-ox1", q: "인접한 두 빈 영역은 점유 영역을 이동하지 않고 통합할 수 있다.", answer: "O", exp: "두 영역 사이에 할당된 공간이 없으므로 하나의 연속 빈 영역으로 합칠 수 있다. 점유 영역을 옮기는 압축과 구별한다.", source: "기출형" },
      { id: "cs-memory-mgmt-ox2", q: "가변 분할에서는 모든 빈 공간의 합이 충분하면 연속 할당 요청을 반드시 처리할 수 있다.", answer: "X", exp: "가변 분할의 한 요청에는 충분히 큰 연속 영역이 필요하다. 남은 공간이 흩어져 있으면 합이 충분해도 할당에 실패할 수 있다.", source: "기출형" },
      { id: "cs-memory-mgmt-ox3", q: "최초 적합은 탐색 순서에서 최초로 발견한 수용 가능한 영역을 선택한다.", answer: "O", exp: "처음 발견한 적합 영역에서 탐색을 끝낼 수 있다. 가장 작은 적합 영역을 찾는 것은 최적 적합이다.", source: "기출형" },
      { id: "cs-memory-mgmt-ox4", q: "재배치 레지스터의 기준값을 더하는 것만으로 보호 범위 검사가 끝난다.", answer: "X", exp: "기준값을 더하면 물리 주소를 계산할 수 있다. 한계 검사를 함께 해야 프로세스에 허용된 범위를 벗어나는 접근을 막을 수 있다.", source: "기출형" },
      { id: "cs-memory-mgmt-ox5", q: "오버레이에서는 동시에 쓰지 않는 프로그램 부분을 같은 메모리 위치에 번갈아 둘 수 있다.", answer: "O", exp: "필요한 부분만 올려 실행하면 전체 프로그램을 동시에 메모리에 둘 필요가 줄어든다. 전통적으로 오버레이 구성을 프로그램 단위로 설계했다.", source: "기출형" },
      { id: "cs-memory-mgmt-ox6", q: "최악 적합은 요청이 들어가는 영역 중 가장 작은 것을 고른다.", answer: "X", exp: "최악 적합은 가장 큰 빈 영역을 고른다. 가장 작은 적합 영역을 고르는 정책은 최적 적합이다.", source: "기출형" },
    ] },
    { id: "memo", label: "암기 카드", type: "memo", cards: [
      { id: "cs-memory-mgmt-m1", title: "관리 시점", text: "언제 가져올지는 [[반입]], 어디에 둘지는 [[배치]], 무엇을 내보낼지는 [[교체]] 전략이다." },
      { id: "cs-memory-mgmt-m2", title: "단편화 위치", text: "할당 영역 안의 낭비는 [[내부 단편화]], 흩어진 빈 공간 문제는 [[외부 단편화]]다." },
      { id: "cs-memory-mgmt-m3", title: "배치 기준", text: "첫 적합은 [[최초 적합]], 최소 적합은 [[최적 적합]], 최대 적합은 [[최악 적합]]이다." },
      { id: "cs-memory-mgmt-m4", title: "주소 검사", text: "[[한계]]로 논리 주소를 검사하고 [[재배치]] 레지스터 값을 더한다." },
    ] },
  ],
};

window.TOPICS["cs-virtual-memory"] = {
  id: "cs-virtual-memory",
  title: "가상 기억장치(Virtual Memory)와 페이지 교체(Page Replacement)",
  subject: "cs",
  path: ["컴퓨터일반","운영체제"],
  summary: "가상 주소 변환과 요구 페이징을 이해하고 페이지 교체의 부재 횟수와 성능 영향을 판단한다.",
  tabs: [
    { id: "theory", label: "핵심 이론", type: "theory", sections: [
      { kind: "table", title: "페이징(Paging)과 세그먼테이션(Segmentation)", columns: ["항목","페이징","세그먼테이션"], rows: [["단위","고정 크기","가변 크기"],["주소","페이지(Page)·오프셋(Offset)","세그먼트(Segment)·오프셋"],["대표 단편화","내부(Internal)","외부(External)"],["변환","프레임 번호","기준·한계 사용"]], note: "세그먼테이션은 코드나 데이터 같은 논리 단위에 권한을 부여하기 쉽다. 페이징은 물리 프레임을 연속 배치할 필요가 없다." },
      { kind: "concept", title: "주소 변환(Address Translation)과 TLB(Translation Lookaside Buffer)", points: ["바이트 주소를 페이지 크기로 나눈 몫이 페이지 번호(Page Number), 나머지가 오프셋(Offset)이다. 페이지 테이블(Page Table)은 페이지를 프레임에 매핑하고 상주·보호·참조·수정 상태 등을 관리할 수 있다.","**TLB**는 최근 주소 변환 결과의 캐시다. TLB 미스(TLB Miss) 시 페이지 테이블에 접근한다. 메모리에 상주하는 페이지는 TLB 미스만으로 페이지 부재(Page Fault)가 발생하지 않는다.","TLB와 메모리 접근이 직렬이고 단일 단계 페이지 테이블이며 페이지 부재를 제외하면, 적중은 TLB와 메모리 1회, 미스는 TLB와 메모리 2회로 계산한다. h는 TLB 적중률(TLB Hit Rate), t는 TLB 접근 시간, m은 메모리 접근 시간이다."], formula: ["물리 주소(Physical Address) = 프레임 번호 × 페이지 크기 + 오프셋","EAT(Effective Access Time) = h × (t + m) + (1 − h) × (t + 2m)"] },
      { kind: "table", title: "페이지 교체(Page Replacement) 알고리즘", columns: ["방식","교체 대상 또는 기준"], rows: [["FIFO(First-In, First-Out)","가장 먼저 적재"],["OPT(Optimal)","다음 참조가 가장 늦음"],["LRU(Least Recently Used)","마지막 참조가 가장 오래됨"],["LFU(Least Frequently Used)","누적 참조 횟수 최소"],["NUR(NRU)","R·M 비트로 분류"],["2차 기회(Second Chance)","FIFO 후보의 R 검사"]], note: "NUR은 (R,M) 순으로 00 → 01 → 10 → 11 중 가장 낮은 비어 있지 않은 부류를 선택한다. 2차 기회는 R=1인 후보를 0으로 지우고 뒤로 보내며 R=0인 후보를 교체한다." },
      { kind: "code", title: "교체 횟수 비교", lang: "text", code: "참조: 1 2 3 4 1 2 5 1 2 3 4 5\n프레임 3개\nFIFO: F F F F F F F - - F F -\nLRU:  F F F F F F F - - F F F\nOPT:  F F F F - - F - - F F -", note: "처음에는 프레임이 모두 비어 있다. F는 페이지 부재(Page Fault)이며 각각 9회, 10회, 7회다. 같은 참조열에서 FIFO의 프레임을 4개로 늘리면 부재가 10회로 증가한다." },
      { kind: "concept", title: "요구 페이징(Demand Paging)과 스래싱(Thrashing)", points: ["요구 페이징은 실제 참조 시 페이지를 적재한다. 정당한 비상주 페이지 참조로 부재가 나면 운영체제가 페이지를 읽고 매핑(Mapping)을 갱신한 뒤 중단된 명령을 재실행한다. 빈 프레임이 없으면 교체가 필요하고, 피해 페이지(Victim Page)가 수정된 경우 보조기억장치에 기록해야 할 수 있다.","**시간 지역성(Temporal Locality)**은 최근 참조 대상의 재참조, **공간 지역성(Spatial Locality)**은 인접 주소의 참조 경향이다. **워킹 셋(Working Set)**은 최근 일정 구간에 참조된 페이지의 집합이다.","활성 작업에 필요한 프레임이 모자라 페이지 교체가 반복되는 현상을 **스래싱**이라 한다. 페이지 부재 빈도(PFF)가 높으면 프레임을 추가하거나 일부 작업을 중단하고, 낮으면 여유 프레임을 회수할 수 있다."] },
      { kind: "tip", title: "시험 포인트", points: ["**벨레이디 이상(Bélády's Anomaly)**은 프레임 수가 늘어도 부재 횟수가 증가하는 현상이다. FIFO에서 가능하고 표준 LRU와 OPT에서는 발생하지 않는다.","큰 페이지는 같은 주소 공간(Address Space)을 표현할 때 페이지 테이블(Page Table) 항목을 줄인다. 내부 단편화(Internal Fragmentation)와 불필요한 데이터 반입은 늘 수 있으며, 부재 횟수의 변화는 참조 패턴에 좌우된다."] },
    ] },
    { id: "quiz", label: "기출형 문제", type: "quiz", items: [
      { id: "cs-virtual-memory-q1", q: "페이지 크기가 1024바이트이고 논리 주소 2500의 페이지가 프레임 5에 있다. 물리 주소는?", options: ["4548","5120","6144","5572"], answer: 3, exp: "2500을 1024로 나누면 페이지 번호는 2, 오프셋은 452다. 프레임 5의 시작 주소 5120에 오프셋 452를 더한다.", source: "기출형" },
      { id: "cs-virtual-memory-q2", q: "TLB 10ns, 메모리 100ns, 적중률 80%다. 직렬 접근 단일 단계 페이지 테이블에서 부재를 제외한 유효 접근 시간은?", options: ["130ns","120ns","110ns","210ns"], answer: 0, exp: "적중은 110ns, 미스는 210ns다. 각각에 확률 0.8과 0.2를 곱해 더하면 130ns다.", source: "기출형" },
      { id: "cs-virtual-memory-q3", q: "빈 프레임 3개에 다음 참조열을 FIFO와 LRU로 각각 적용했다. 부재 횟수는?", code: "1 2 3 4 1 2 5 1 2 3 4 5", options: ["FIFO 10, LRU 9","FIFO 9, LRU 10","FIFO 9, LRU 7","FIFO 7, LRU 10"], answer: 1, exp: "첫 일곱 참조는 두 방식 모두 부재다. 이후 FIFO에서는 3과 4에서, LRU에서는 3, 4, 마지막 5에서 부재가 발생한다.", source: "기출형" },
      { id: "cs-virtual-memory-q4", q: "NUR의 교체 우선순위가 가장 높은 비트 조합은?", options: ["R=1, M=1","R=1, M=0","R=0, M=0","R=0, M=1"], answer: 2, exp: "NUR은 가장 낮은 비어 있지 않은 부류에서 희생 페이지를 고른다. 참조도 수정도 표시되지 않은 (0,0)이 가장 먼저 고려된다.", source: "기출형" },
      { id: "cs-virtual-memory-q5", q: "페이지 부재 빈도가 높고 남는 프레임도 없어 시스템이 스래싱에 빠졌다. 적절한 조치는?", options: ["다중프로그래밍 정도를 높인다","모든 프로세스의 프레임을 더 줄인다","TLB 적중률을 페이지 부재 횟수로 대체한다","일부 프로세스를 중단해 프레임을 확보한다"], answer: 3, exp: "일부 프로세스를 중단하면 활성 작업에 필요한 프레임을 더 줄 수 있다. 메모리가 부족한 상황에서 실행 작업을 늘리면 부재가 더 잦아질 수 있다.", source: "기출형" },
      { id: "cs-virtual-memory-q6", q: "빈 프레임 3개에 다음 참조열을 OPT로 처리할 때 부재 횟수는?", code: "1 2 3 4 1 2 5 1 2 3 4 5", options: ["7회","8회","9회","10회"], answer: 0, exp: "4가 처음 들어올 때 다음 참조가 가장 늦은 3을 내보내고, 5가 처음 들어올 때는 4를 내보낸다. 따라서 1, 2, 3, 4, 5의 첫 참조와 3, 4의 재참조에서 부재가 난다.", source: "기출형" },
    ] },
    { id: "ox", label: "OX 문제", type: "ox", items: [
      { id: "cs-virtual-memory-ox1", q: "페이징에서 가상 주소와 물리 주소의 페이지 내 오프셋은 같다.", answer: "O", exp: "주소 변환은 페이지 번호를 프레임 번호로 바꾼다. 프레임 안에서는 같은 오프셋의 바이트를 찾는다.", source: "기출형" },
      { id: "cs-virtual-memory-ox2", q: "TLB 미스는 언제나 페이지 부재를 뜻한다.", answer: "X", exp: "TLB에 변환이 없어도 페이지 테이블에서 상주 프레임을 찾을 수 있다. 페이지 부재는 참조한 페이지가 메모리에 상주하지 않은 경우에 발생한다.", source: "기출형" },
      { id: "cs-virtual-memory-ox3", q: "빈 프레임에 페이지를 처음 적재한 경우도 페이지 부재 횟수에 포함한다.", answer: "O", exp: "참조 시점에 페이지가 메모리에 없었으므로 부재다. 기존 페이지 교체는 빈 프레임이 없을 때 필요하다.", source: "기출형" },
      { id: "cs-virtual-memory-ox4", q: "표준 LRU에서 프레임을 늘리면 벨레이디 이상이 발생할 수 있다.", answer: "X", exp: "표준 LRU에서 작은 프레임 집합은 큰 프레임 집합에 포함되는 성질을 가진다. FIFO에는 그런 보장이 없다.", source: "기출형" },
      { id: "cs-virtual-memory-ox5", q: "2차 기회 알고리즘은 참조 비트가 1인 FIFO 후보를 당장 교체하지 않는다.", answer: "O", exp: "그 후보의 참조 비트를 0으로 바꾸고 다음 후보를 살핀다. 이후 다시 후보가 되었을 때 비트가 0이면 교체할 수 있다.", source: "기출형" },
      { id: "cs-virtual-memory-ox6", q: "페이지 크기가 커지면 같은 주소 공간의 페이지 테이블 항목 수가 반드시 증가한다.", answer: "X", exp: "동일한 주소 범위를 더 큰 페이지로 나누면 필요한 페이지 수가 줄거나 같아진다. 반면 마지막 페이지에 남는 공간은 커질 수 있다.", source: "기출형" },
    ] },
    { id: "memo", label: "암기 카드", type: "memo", cards: [
      { id: "cs-virtual-memory-m1", title: "주소 분해", text: "페이지 크기로 나눈 [[몫]]은 페이지 번호, [[나머지]]는 오프셋이다." },
      { id: "cs-virtual-memory-m2", title: "변환 캐시", text: "주소 변환 결과를 캐시하는 장치는 [[TLB]]다." },
      { id: "cs-virtual-memory-m3", title: "교체 기준", text: "다음 참조가 가장 늦은 페이지는 [[OPT]], 가장 오래 전에 참조한 페이지는 [[LRU]]가 고른다." },
      { id: "cs-virtual-memory-m4", title: "지역성과 메모리", text: "최근 일정 구간에 참조된 페이지 집합은 [[워킹 셋]], 부재가 과도하게 반복되는 현상은 [[스래싱]]이다." },
      { id: "cs-virtual-memory-m5", title: "참조·수정 비트", text: "[[NUR]]은 R·M으로 부류를 정하고, [[2차 기회]]는 R=1인 FIFO 후보를 뒤로 보낸다." },
    ] },
  ],
};

window.TOPICS["cs-disk-scheduling"] = {
  id: "cs-disk-scheduling",
  title: "디스크 스케줄링(Disk Scheduling)",
  subject: "cs",
  path: ["컴퓨터일반","운영체제"],
  summary: "회전식 디스크의 접근 시간을 구성 요소로 나누고 요청 정책에 따른 헤드 이동 거리를 계산한다.",
  tabs: [
    { id: "theory", label: "핵심 이론", type: "theory", sections: [
      { kind: "concept", title: "접근 시간(Access Time)", points: ["**탐색 시간(Seek Time)**은 원하는 실린더(Cylinder)로 헤드(Head)를 옮기는 시간이다. **회전 지연(Rotational Latency)**은 원하는 섹터(Sector)가 헤드 아래에 올 때까지 기다리는 시간이다. **전송 시간(Transfer Time)**은 데이터를 실제로 읽거나 쓰는 시간이다.","섹터의 시작 위치가 균등하면 평균 회전 지연은 반 바퀴 회전 시간이다. 대기열 지연 등은 문제에서 별도로 주어지면 따로 계산한다."], formula: ["접근 시간 = 탐색 시간 + 회전 지연 + 전송 시간","평균 회전 지연(ms) = 60000 ÷ RPM ÷ 2"] },
      { kind: "table", title: "헤드 이동 정책", columns: ["정책","이동 기준","방향 전환·복귀"], rows: [["FCFS","접수 순서","요청 순서에 따름"],["SSTF(Shortest Seek Time First)","가장 가까운 요청","거리로 재선택"],["SCAN","현재 방향 우선","물리 끝에서 반전"],["C-SCAN","한 방향만 처리","물리 끝에서 복귀"],["LOOK","현재 방향 우선","마지막 요청서 반전"],["C-LOOK","한 방향만 처리","요청 끝끼리 이동"]], note: "원형 방식은 되돌아갈 때 정규 방향의 요청을 처리하지 않는다. SSTF는 먼 요청에 기아(Starvation)를 일으킬 수 있다." },
      { kind: "code", title: "이동 거리 비교", lang: "text", code: "범위 0~99, 시작 50, 증가 방향\n요청 80, 10, 90, 20\nFCFS    50→80→10→90→20     250\nSSTF    50→20→10→80→90     120\nSCAN    50→80→90→99→20→10 138\nC-SCAN  50→80→90→99→0→10→20 168\nLOOK    50→80→90→20→10     120\nC-LOOK  50→80→90→10→20     130", note: "SSTF의 거리 동률은 낮은 실린더를 우선한다. 모든 이동을 합산하며 마지막 요청을 처리한 곳에서 계산을 끝낸다." },
      { kind: "concept", title: "묶음 처리와 회전 최적화", points: ["**N-step SCAN**은 요청을 최대 N개씩 묶고 각 묶음을 SCAN으로 처리한다. 처리 중 새로 도착한 요청을 현재 묶음에 끼워 넣지 않아 같은 위치의 연속 요청에 헤드가 붙잡히는 현상을 줄인다.","**에션바흐(Eschenbach)** 방식은 C-SCAN처럼 원형으로 이동한다. 실린더마다 한 트랙(Track) 회전분을 배정하고, 실린더 안에서는 섹터(Sector)의 회전 위치를 고려한다. 겹치는 섹터 요청은 같은 순회에서 하나만 처리한다."] },
      { kind: "tip", title: "시험 포인트", points: ["이동 거리는 연속 위치 차의 절댓값을 합한 값이다. SCAN 계열에서는 초기 방향, 물리 끝까지 가는지, 원형 복귀의 이동을 합산하는지 먼저 확인한다.","SSTF는 매번 현재 헤드(Head) 위치에서 다시 비교한다. 처음 위치에서 각 요청까지의 거리를 한 번만 정렬하면 순서가 달라질 수 있다."] },
    ] },
    { id: "quiz", label: "기출형 문제", type: "quiz", items: [
      { id: "cs-disk-scheduling-q1", q: "다음 조건에서 SCAN의 총 이동 거리는?", code: "범위 0~99, 시작 50, 증가 방향\n대기 요청: 80, 10, 90, 20\n마지막 요청 처리까지 계산", options: ["138","120","130","168"], answer: 0, exp: "증가 방향의 요청을 처리한 뒤 물리 끝 99에서 반전한다. 시작점에서 99까지 49, 99에서 최종 요청 10까지 89를 이동해 총 138이다.", source: "기출형" },
      { id: "cs-disk-scheduling-q2", q: "다음 조건에서 C-SCAN과 C-LOOK의 총 이동 거리는?", code: "범위 0~99, 시작 50, 증가 방향\n대기 요청: 80, 10, 90, 20\n복귀 이동 포함, 마지막 요청까지", options: ["138, 120","168, 130","130, 168","69, 50"], answer: 1, exp: "C-SCAN은 50에서 99까지 49, 99에서 0까지 99, 0에서 20까지 20을 이동한다. C-LOOK은 50에서 90까지 40, 90에서 10까지 80, 10에서 20까지 10을 이동한다.", source: "기출형" },
      { id: "cs-disk-scheduling-q3", q: "시작 위치가 50이고 요청 순서가 80, 10, 90, 20이다. FCFS의 총 이동 거리는?", options: ["120","168","250","260"], answer: 2, exp: "요청 순서 그대로 처리하므로 거리의 합은 30+70+80+70이다. 현재 위치에서 가장 가까운 것을 고르는 재정렬은 SSTF에 해당한다.", source: "기출형" },
      { id: "cs-disk-scheduling-q4", q: "7200 RPM 디스크에서 회전 위치가 균등하다고 가정할 때 평균 회전 지연은 약 얼마인가?", options: ["8.33ms","2.08ms","0.50ms","4.17ms"], answer: 3, exp: "한 바퀴는 60000÷7200으로 약 8.33ms다. 평균 회전 지연은 그 절반인 약 4.17ms다.", source: "기출형" },
      { id: "cs-disk-scheduling-q5", q: "처리 중인 요청 묶음을 고정해 새 요청을 현재 묶음에 넣지 않는 정책은?", options: ["N-step SCAN","SSTF","FCFS","C-LOOK"], answer: 0, exp: "N-step SCAN은 요청을 최대 N개 단위로 묶고 묶음별로 SCAN을 실행한다. SSTF는 현재 헤드와 가장 가까운 대기 요청을 고른다.", source: "기출형" },
      { id: "cs-disk-scheduling-q6", q: "시작 위치 50에서 80, 10, 90, 20을 SSTF로 처리한다. 거리 동률이면 낮은 위치를 선택할 때 순서와 총 이동 거리는?", options: ["80 → 90 → 20 → 10, 120","20 → 10 → 80 → 90, 120","20 → 10 → 80 → 90, 130","80 → 90 → 10 → 20, 130"], answer: 1, exp: "20과 80이 같은 거리이므로 처음에는 20을 선택하고 다음은 10을 고른다. 이후 80과 90을 방문하며 이동 거리는 30+10+70+10=120이다.", source: "기출형" },
    ] },
    { id: "ox", label: "OX 문제", type: "ox", items: [
      { id: "cs-disk-scheduling-ox1", q: "탐색 시간과 회전 지연은 서로 다른 물리 동작에 걸리는 시간이다.", answer: "O", exp: "탐색은 헤드를 원하는 실린더로 옮기는 동작이다. 회전 지연은 섹터가 헤드에 도달할 때까지의 대기다.", source: "기출형" },
      { id: "cs-disk-scheduling-ox2", q: "SSTF는 처음 헤드 위치를 기준으로 요청을 정렬한 뒤 그 순서를 유지한다.", answer: "X", exp: "한 요청을 처리하면 헤드 위치가 달라진다. SSTF는 바뀐 위치를 기준으로 가장 가까운 요청을 다시 선택한다.", source: "기출형" },
      { id: "cs-disk-scheduling-ox3", q: "LOOK은 현재 방향의 마지막 요청에서 반전할 수 있다.", answer: "O", exp: "현재 방향에 남은 요청이 없으면 LOOK은 물리 끝까지 갈 필요가 없다. 물리 끝을 기준으로 반전하는 교과서 모형은 SCAN이다.", source: "기출형" },
      { id: "cs-disk-scheduling-ox4", q: "C-SCAN은 복귀 중에도 역방향 요청을 일반 순서대로 처리한다.", answer: "X", exp: "C-SCAN은 한 방향으로 이동할 때만 요청을 처리한다. 반대편 끝으로 복귀하는 구간에서는 건너뛴다.", source: "기출형" },
      { id: "cs-disk-scheduling-ox5", q: "에션바흐 방식은 실린더 안의 섹터 회전 위치를 고려한다.", answer: "O", exp: "실린더를 원형으로 순회하면서 같은 실린더의 서비스 순서를 회전 위치에 맞춘다. 실린더 사이의 탐색만 고려하는 정책과 구별된다.", source: "기출형" },
      { id: "cs-disk-scheduling-ox6", q: "회전 위치가 균등할 때 평균 회전 지연은 한 바퀴의 회전 시간과 같다.", answer: "X", exp: "기다리는 각도는 0부터 한 바퀴 사이에 고르게 분포한다. 평균은 반 바퀴에 해당하는 시간이다.", source: "기출형" },
    ] },
    { id: "memo", label: "암기 카드", type: "memo", cards: [
      { id: "cs-disk-scheduling-m1", title: "접근 시간", text: "회전 디스크 접근 시간은 [[탐색 시간]], [[회전 지연]], [[전송 시간]]의 합이다." },
      { id: "cs-disk-scheduling-m2", title: "반전 위치", text: "SCAN은 [[물리 끝]], LOOK은 현재 방향의 [[마지막 요청]]에서 반전한다." },
      { id: "cs-disk-scheduling-m3", title: "원형 정책", text: "[[C-SCAN]]과 [[C-LOOK]]은 한 방향에서만 요청을 처리한다." },
      { id: "cs-disk-scheduling-m4", title: "요청 배치", text: "최대 N개씩 묶어 SCAN을 수행하는 방식은 [[N-step SCAN]]이다." },
    ] },
  ],
};

window.TOPICS["cs-file-mgmt"] = {
  id: "cs-file-mgmt",
  title: "파일 관리(File Management)",
  subject: "cs",
  path: ["컴퓨터일반","운영체제"],
  summary: "파일의 논리적 구성, 디렉터리 계층, 물리 블록 배치와 복구 방식을 구분한다.",
  tabs: [
    { id: "theory", label: "핵심 이론", type: "theory", sections: [
      { kind: "concept", title: "파일 시스템(File System)과 열린 파일", points: ["파일 시스템은 파일의 생성·삭제·열기·닫기·읽기·쓰기, 경로 해석, 저장 공간과 메타데이터(Metadata) 관리, 접근 통제를 수행한다.","유닉스 계열에서 **파일 디스크립터(File Descriptor)**는 프로세스의 열린 파일 항목을 가리키는 작은 정수다. 해당 항목을 통해 현재 오프셋, 상태 플래그 등을 담은 열린 파일 기술을 참조한다."] },
      { kind: "table", title: "파일 구조와 접근 방법", columns: ["구조","배치·탐색 방법"], rows: [["순차(Sequential)","정해진 순서로 처리"],["색인 순차(Indexed Sequential)","순차 배열과 키 색인"],["직접(Direct)","키 등으로 위치를 구함"]], note: "순차 접근(Sequential Access)은 다음 레코드(Record)를 차례로 읽고, 직접 접근(Direct Access)은 지정 위치를 읽는다. 색인 접근(Indexed Access)은 키로 레코드 위치를 찾는다. 파일 구조와 물리 블록 할당 방식은 별개다." },
      { kind: "table", title: "디렉터리(Directory) 구조", columns: ["구조","특징"], rows: [["1단계(Single-Level)","한 디렉터리로 관리"],["2단계(Two-Level)","사용자별 디렉터리"],["트리(Tree)","계층과 경로 사용"],["비순환 그래프(Acyclic Graph)","공유 허용·순환 금지"],["일반 그래프(General Graph)","순환 가능"]], note: "일반 그래프에서는 경로 탐색에 순환 검사가 필요하고, 참조 횟수만으로 해제하기 어려운 순환 참조(Circular Reference)가 생길 수 있다." },
      { kind: "table", title: "디스크 공간 할당", columns: ["방식","블록 추적","주의점"], rows: [["연속(Contiguous)","시작 블록·길이","확장·외부 단편화(External Fragmentation)"],["연결(Linked)","다음 블록 포인터","임의 접근(Random Access) 지연"],["색인(Indexed)","색인 블록·포인터","색인 공간 필요"]], note: "연속 할당은 순차·직접 접근에 유리하다. FAT(File Allocation Table)는 다음 블록 링크를 테이블에 둔다. 전통 유닉스 i-node는 직접·간접 블록 주소를 사용한다." },
      { kind: "concept", title: "백업과 복구(Recovery)", points: ["**전체 백업(Full Backup)**은 대상 전체를 저장한다. **증분 백업(Incremental Backup)**은 마지막 백업 이후 변경분, **차등 백업(Differential Backup)**은 마지막 전체 백업 이후 변경분을 저장한다.","증분 방식으로 복구할 때는 전체 백업 이후 증분본을 순서대로 적용한다. 차등 방식은 마지막 전체 백업과 그 뒤 최신 차등 백업을 적용한다."] },
      { kind: "tip", title: "시험 포인트", points: ["유닉스에서 파일 이름과 i-node 번호의 대응은 디렉터리 항목(Directory Entry)에 둔다. i-node는 소유자, 권한, 크기와 데이터 위치 등 메타데이터(Metadata)를 관리한다.","파일 디스크립터(File Descriptor) 번호는 프로세스 단위다. 서로 다른 프로세스가 같은 정수 번호를 사용해도 서로 다른 파일을 가리킬 수 있다."] },
    ] },
    { id: "quiz", label: "기출형 문제", type: "quiz", items: [
      { id: "cs-file-mgmt-q1", q: "정렬된 레코드를 순서대로 읽으면서 키 색인으로 특정 레코드도 찾을 수 있는 파일 구조는?", options: ["직접 파일","색인 순차 파일","순차 파일","연결 할당 파일"], answer: 1, exp: "색인 순차 파일은 순차 배열과 키 색인을 함께 사용한다. 연결 할당은 레코드 검색 구조와 구별되는 디스크 블록 배치 방법이다.", source: "기출형" },
      { id: "cs-file-mgmt-q2", q: "여러 디렉터리에서 같은 파일을 참조하도록 허용하면서 순환을 금하는 구조는?", options: ["1단계","2단계","비순환 그래프","일반 그래프"], answer: 2, exp: "비순환 그래프에서는 여러 경로로 같은 대상을 가리킬 수 있지만 순환은 허용하지 않는다. 일반 그래프에서는 순환이 생길 수 있다.", source: "기출형" },
      { id: "cs-file-mgmt-q3", q: "FAT에 대한 설명으로 옳은 것은?", options: ["파일마다 연속 블록만 배정한다","모든 파일 이름을 각 데이터 블록에 저장한다","각 파일에 전용 색인 블록을 반드시 둔다","다음 블록에 대한 링크를 테이블에 둔다"], answer: 3, exp: "FAT는 연결 할당의 링크 정보를 별도 테이블에 둔다. 파일의 블록들이 디스크에서 연속할 필요는 없다.", source: "기출형" },
      { id: "cs-file-mgmt-q4", q: "전체 백업 한 번 뒤 차등 백업을 여러 번 했다. 최신 상태로 복원하는 데 필요한 최소 백업 조합은?", options: ["전체본과 최신 차등본","최신 차등본만","전체본과 첫 차등본","전체본과 모든 차등본"], answer: 0, exp: "각 차등본은 마지막 전체 백업 이후의 변경분을 포함한다. 따라서 전체본에 최신 차등본을 적용하면 된다.", source: "기출형" },
      { id: "cs-file-mgmt-q5", q: "두 프로세스에서 같은 번호의 파일 디스크립터가 관찰되었다. 옳은 설명은?", options: ["항상 같은 i-node를 가리킨다","각 프로세스에서 별도로 해석된다","항상 같은 현재 오프셋을 공유한다","디스크 블록 번호가 같다"], answer: 1, exp: "파일 디스크립터는 해당 프로세스의 테이블에서 해석하는 정수다. 번호가 같다는 사실만으로 대상 파일이나 열린 파일 기술의 동일성을 판단할 수 없다.", source: "기출형" },
    ] },
    { id: "ox", label: "OX 문제", type: "ox", items: [
      { id: "cs-file-mgmt-ox1", q: "연속 할당에서는 파일의 시작 블록과 상대 블록 번호로 해당 블록 위치를 구하기 쉽다.", answer: "O", exp: "파일 블록이 붙어 있으므로 시작 번호에 상대 번호를 더할 수 있다. 이러한 특성은 임의 위치 접근에도 유리하다.", source: "기출형" },
      { id: "cs-file-mgmt-ox2", q: "전통적인 연결 할당에서 중간 블록에 접근하려면 경로 추적이 전혀 필요 없다.", answer: "X", exp: "블록마다 다음 위치에 대한 링크를 갖는 구조에서는 앞에서부터 링크를 따라가야 한다. 연속 할당은 상대 번호로 위치를 직접 계산할 수 있다.", source: "기출형" },
      { id: "cs-file-mgmt-ox3", q: "트리 디렉터리에서는 서로 다른 디렉터리에 같은 이름의 파일이 존재할 수 있다.", answer: "O", exp: "이름은 각 디렉터리 안에서 해석된다. 전체 경로가 다르면 이름이 같아도 구분할 수 있다.", source: "기출형" },
      { id: "cs-file-mgmt-ox4", q: "일반 그래프 디렉터리의 순환 탐색에서는 방문 여부를 점검할 필요가 없다.", answer: "X", exp: "같은 디렉터리를 반복 방문하는 경로가 생길 수 있다. 방문 검사를 사용하면 무한 순회를 피할 수 있다.", source: "기출형" },
      { id: "cs-file-mgmt-ox5", q: "증분 백업만 이어진 경우 복구에는 마지막 전체 백업 이후의 증분본을 순서대로 적용한다.", answer: "O", exp: "각 증분본은 이전 백업 이후의 변경분을 담는다. 일부를 건너뛰면 해당 구간의 변경사항이 빠질 수 있다.", source: "기출형" },
      { id: "cs-file-mgmt-ox6", q: "전통 유닉스에서 파일 이름은 i-node의 고유 속성으로 저장한다.", answer: "X", exp: "이름은 디렉터리 항목에서 i-node 번호와 연결된다. 여러 하드 링크가 하나의 i-node를 가리킬 수 있다.", source: "기출형" },
    ] },
    { id: "memo", label: "암기 카드", type: "memo", cards: [
      { id: "cs-file-mgmt-m1", title: "파일 구조", text: "순차 배열과 키 색인을 함께 쓰는 구조는 [[색인 순차]] 파일이다." },
      { id: "cs-file-mgmt-m2", title: "디렉터리 공유", text: "공유를 허용하되 순환을 금하는 구조는 [[비순환 그래프]]다." },
      { id: "cs-file-mgmt-m3", title: "할당 자료구조", text: "테이블로 연결 링크를 관리하는 방식은 [[FAT]]이고, 전통 유닉스의 파일 메타데이터 구조는 [[i-node]]다." },
      { id: "cs-file-mgmt-m4", title: "백업 기준", text: "마지막 백업 이후 변경분은 [[증분]], 마지막 전체 백업 이후 변경분은 [[차등]]이다." },
    ] },
  ],
};

window.TOPICS["cs-protection"] = {
  id: "cs-protection",
  title: "보호(Protection)와 보안(Security)",
  subject: "cs",
  path: ["컴퓨터일반","운영체제"],
  summary: "접근 주체가 객체에 행사할 수 있는 권한을 표현하고 인증과 암호화의 역할을 구분한다.",
  tabs: [
    { id: "theory", label: "핵심 이론", type: "theory", sections: [
      { kind: "concept", title: "보호 영역(Protection Domain)과 접근 제어 행렬(Access Control Matrix)", points: ["**보호 영역**은 실행 주체가 사용할 수 있는 객체(Object)와 접근 권한의 집합이다. 같은 객체라도 영역별로 읽기·쓰기·실행 권한이 다를 수 있다.","접근 제어 행렬의 **행**은 주체 또는 보호 영역, **열**은 객체다. 교차하는 셀에 허용 연산을 기록한다."] },
      { kind: "table", title: "접근 제어 행렬(Access Control Matrix) 구현", columns: ["방법","구성","답하는 질문"], rows: [["전역 테이블(Global Table)","영역·객체·권한","어떤 관계가 있는가"],["ACL(Access Control List)","객체별 영역·권한","누가 접근하는가"],["권한 리스트(Capability List)","영역별 객체·권한","무엇에 접근하는가"]], note: "전역 테이블에는 비어 있지 않은 관계를 튜플로 저장할 수 있다. 권한 리스트는 자격 리스트 또는 capability list라고도 부른다." },
      { kind: "concept", title: "인증(Authentication)과 인가(Authorization)", points: ["**인증**은 주장한 신원을 확인한다. 지식(비밀번호), 소유(보안 키), 생체 특성(지문)이 대표 인증 요소다.","**인가**는 확인된 주체에게 요청 연산이 허용되는지 판단한다. 다중 요소 인증(Multi-Factor Authentication)은 서로 다른 유형의 요소를 결합한다."] },
      { kind: "table", title: "암호와 해시(Hash)", columns: ["구분","특징","용도"], rows: [["대칭 키(Symmetric Key)","공유 비밀키","데이터 기밀성(Confidentiality)"],["공개 키(Public Key)","공개키·개인키(Private Key) 쌍","암호화·서명 등"],["해시","고정 길이 요약값","변경 여부 확인"]], note: "공개 키 암호화에서는 수신자 공개키로 암호화하고 수신자 개인키로 복호화(Decryption)한다. 전자서명(Digital Signature)은 서명자의 개인키로 생성하고 공개키로 검증한다. 해시 비교에는 신뢰할 수 있는 기준값이 필요하다." },
      { kind: "table", title: "악성코드(Malware) 개요", columns: ["유형","대표 특징"], rows: [["바이러스(Virus)","숙주 파일 등에 감염"],["웜(Worm)","스스로 전파"],["트로이 목마(Trojan Horse)","정상 프로그램으로 위장"],["랜섬웨어(Ransomware)","접근을 막고 금전 요구"],["스파이웨어(Spyware)","정보를 몰래 수집"]], note: "분류 기준은 서로 다르다. 하나의 악성코드가 웜처럼 전파하면서 랜섬웨어 기능을 수행할 수도 있다." },
      { kind: "tip", title: "시험 포인트", points: ["ACL은 **열**, 권한 리스트(Capability List)는 **행**을 기준으로 읽는다. 특정 파일의 접근 명단 확인은 ACL, 주체가 접근 가능한 객체 확인은 권한 리스트에 대응한다.","최소 권한 원칙(Principle of Least Privilege)은 작업에 필요한 권한만 부여하는 것이다. 서명 검증은 무결성(Integrity)과 서명자 확인에 쓰이며 메시지 내용을 숨기는 기능과 구별한다."] },
    ] },
    { id: "quiz", label: "기출형 문제", type: "quiz", items: [
      { id: "cs-protection-q1", q: "접근 제어 행렬에서 객체 하나에 해당하는 열을 기준으로 권한을 저장하는 방식은?", options: ["권한 리스트","전역 테이블","ACL","인증서"], answer: 2, exp: "ACL은 객체마다 누가 어떤 연산을 할 수 있는지 기록한다. 권한 리스트는 주체나 보호 영역의 행을 기준으로 구성한다.", source: "기출형" },
      { id: "cs-protection-q2", q: "인증이 끝난 사용자가 파일을 쓸 수 있는지 결정하는 절차는?", options: ["인증","복호화","해시 계산","인가"], answer: 3, exp: "인가는 요청한 쓰기 연산이 그 사용자에게 허용되는지 확인한다. 인증은 앞 단계에서 사용자의 신원을 확인한다.", source: "기출형" },
      { id: "cs-protection-q3", q: "공개 키 암호화로 수신자만 읽을 메시지를 보낼 때 사용하는 암호화 키는?", options: ["수신자 공개키","송신자 공개키","수신자 개인키","송신자 개인키"], answer: 0, exp: "수신자 공개키로 암호화하면 짝이 되는 수신자 개인키로 복호화한다. 송신자 개인키를 쓰는 대표적인 용도는 전자서명 생성이다.", source: "기출형" },
      { id: "cs-protection-q4", q: "접근 제어 행렬의 비어 있지 않은 항목을 영역·객체·권한의 튜플로 모아 저장하는 방식은?", options: ["ACL","전역 테이블","권한 리스트","디렉터리 트리"], answer: 1, exp: "전역 테이블은 영역과 객체의 권한 관계를 한 테이블에 기록한다. ACL은 동일 객체의 권한 정보를 객체별로 모아 둔다.", source: "기출형" },
      { id: "cs-protection-q5", q: "정상 유틸리티처럼 위장해 사용자가 실행하도록 유도하는 유형은?", options: ["웜","바이러스","트로이 목마","접근 제어 모듈"], answer: 2, exp: "트로이 목마는 의도한 기능을 숨기고 정상 프로그램인 것처럼 보인다. 웜은 자체 전파 능력, 바이러스는 숙주 감염이 분류의 중심이다.", source: "기출형" },
    ] },
    { id: "ox", label: "OX 문제", type: "ox", items: [
      { id: "cs-protection-ox1", q: "접근 제어 행렬의 같은 열에서도 보호 영역마다 권한이 다를 수 있다.", answer: "O", exp: "한 열은 동일 객체의 권한을 나타낸다. 서로 다른 행에는 각 보호 영역에 허용된 연산을 따로 기록한다.", source: "기출형" },
      { id: "cs-protection-ox2", q: "특정 주체가 접근할 수 있는 객체를 주체 기준으로 저장한 구조는 ACL이다.", answer: "X", exp: "주체 또는 보호 영역 기준의 구조는 권한 리스트다. ACL은 객체별로 접근 주체와 권한을 기록한다.", source: "기출형" },
      { id: "cs-protection-ox3", q: "비밀번호 두 개를 연달아 묻는 방식은 서로 다른 두 인증 요소를 사용한다.", answer: "X", exp: "두 비밀번호는 모두 사용자가 아는 지식 요소다. 비밀번호와 보안 키를 결합하면 지식과 소유라는 서로 다른 요소를 사용할 수 있다.", source: "기출형" },
      { id: "cs-protection-ox4", q: "대칭 키 암호에서는 암호화와 복호화에 같은 공유 비밀키를 사용한다.", answer: "O", exp: "양쪽은 해당 비밀키를 안전하게 관리해야 한다. 공개 키 방식은 대응하는 공개키와 개인키를 사용한다.", source: "기출형" },
      { id: "cs-protection-ox5", q: "전자서명은 일반적으로 서명자의 공개키로 검증한다.", answer: "O", exp: "서명자는 개인키로 서명을 생성한다. 검증자는 그에 대응하는 공개키를 이용해 서명을 확인한다.", source: "기출형" },
      { id: "cs-protection-ox6", q: "웜은 전파하려면 항상 기존 실행 파일에 자신을 삽입해야 한다.", answer: "X", exp: "웜은 독립적으로 자신을 전파할 수 있다. 숙주 파일 등에 자신을 붙여 감염시키는 방식은 바이러스의 대표 특성이다.", source: "기출형" },
    ] },
    { id: "memo", label: "암기 카드", type: "memo", cards: [
      { id: "cs-protection-m1", title: "행렬 축", text: "접근 제어 행렬의 행은 [[보호 영역]], 열은 [[객체]]다." },
      { id: "cs-protection-m2", title: "권한 저장", text: "객체별 접근 명단은 [[ACL]], 영역별 접근 대상 목록은 [[권한 리스트]]다." },
      { id: "cs-protection-m3", title: "신원과 권한", text: "신원 확인은 [[인증]], 연산 허용 여부 판단은 [[인가]]다." },
      { id: "cs-protection-m4", title: "공개 키", text: "기밀성을 위해 수신자의 [[공개키]]로 암호화하고 수신자의 [[개인키]]로 복호화한다." },
    ] },
  ],
};

window.TOPICS["cs-unix"] = {
  id: "cs-unix",
  title: "유닉스(Unix)와 리눅스(Linux)",
  subject: "cs",
  path: ["컴퓨터일반","운영체제"],
  summary: "유닉스 계열의 구조, 파일 권한·명령어, fork와 exec에 의한 프로세스 실행을 정리한다.",
  tabs: [
    { id: "theory", label: "핵심 이론", type: "theory", sections: [
      { kind: "table", title: "시스템 계층과 전통 파일 시스템(File System)", columns: ["구분","구성","역할"], rows: [["시스템","커널(Kernel)","자원·장치 관리"],["시스템","셸(Shell)","명령 해석"],["시스템","유틸리티(Utility)","사용자 작업 도구"],["디스크","부트 블록(Boot Block)","부팅용 정보"],["디스크","슈퍼 블록(Superblock)","파일 시스템 전체 정보"],["디스크","i-node 영역","파일 메타데이터(File Metadata)"],["디스크","데이터 블록(Data Block)","파일·디렉터리 내용"]], note: "부트·슈퍼·i-node·데이터 구분은 전통적인 설명이며 실제 디스크 배치는 파일 시스템에 따라 달라진다." },
      { kind: "concept", title: "파일 권한(File Permissions)과 umask", points: ["권한은 소유자(Owner)·그룹(Group)·기타 사용자(Others) 순으로 읽는다. 각 자리에서 r=4, w=2, x=1을 합한다. `chmod 755 script`는 소유자에게 rwx, 나머지에게 r-x를 부여한다.","디렉터리의 r은 항목 이름 열람, w는 항목 추가·삭제, x는 경로 탐색 권한이다. 일반적으로 항목 생성·삭제에는 상위 디렉터리의 w와 x가 함께 필요하다.","`umask`는 새로 생성할 때 요청한 권한에서 해당 비트를 지운다. 기본 ACL 등 별도 규칙이 없고 일반 파일 모드를 0666, 디렉터리를 0777로 요청했다면 umask 022에서 0644, 0755가 된다."], formula: ["생성 권한 = 요청 권한 AND (NOT umask)"] },
      { kind: "table", title: "명령과 연산자", columns: ["명령","기능"], rows: [["ls","디렉터리 항목 조회"],["cp","복사"],["mv","이동·이름 변경"],["rm","파일 이름 제거"],["chmod","모드 변경"],["chown","소유자·그룹 변경"],["ps","프로세스 정보 조회"],["kill","프로세스에 신호(Signal) 전송"],["grep","패턴 일치 행 출력"],["cat","파일 연결·출력"],["`|`","표준 출력(Standard Output) → 표준 입력(Standard Input)"]], note: "예를 들어 `ps | grep worker`는 ps의 표준 출력을 grep의 표준 입력으로 연결한다. kill에 신호를 지정하지 않으면 일반적으로 SIGTERM을 보낸다." },
      { kind: "concept", title: "fork와 exec", points: ["**fork**는 호출 프로세스를 바탕으로 자식 프로세스(Child Process)를 만든다. 성공 시 부모에는 자식 PID, 자식에는 0을 반환한다. 실패 시 호출자에 −1을 반환하며 자식이 생기지 않는다.","**exec** 계열은 현재 프로세스의 프로그램 이미지(Program Image)를 교체한다. 성공 시 호출 위치로 복귀하지 않으며 PID는 유지된다.","**파이프(Pipe)**는 프로세스 간 바이트 스트림(Byte Stream) 통신에 쓸 수 있다. 셸의 `|`는 앞 명령의 표준 출력(Standard Output)을 뒤 명령의 표준 입력(Standard Input)에 잇는다. `fork`·`exec`는 프로세스 관련 인터페이스이고 셸의 `|`는 명령 연결 문법이다."] },
      { kind: "code", title: "fork 실행 흐름", lang: "c", code: "if (fork() > 0) {\n  fork();\n}", note: "두 호출 모두 성공한다고 가정한다. 첫 fork 뒤 원래 부모만 조건문 안으로 들어가 한 번 더 fork한다. 원래 프로세스를 포함하여 총 3개가 실행된다." },
      { kind: "tip", title: "시험 포인트", points: ["연속된 fork는 해당 줄에 도달한 모든 프로세스에서 각각 실행된다. 분기에 따라 도달하는 프로세스만 세고, 문제에서 전체 수와 새 자식 수 중 무엇을 묻는지 확인한다.","umask는 산술 뺄셈이 아니다. 요청하지 않은 권한을 만들지 않으므로 0666으로 요청한 파일에 실행 비트가 추가되지 않는다."] },
    ] },
    { id: "quiz", label: "기출형 문제", type: "quiz", items: [
      { id: "cs-unix-q1", q: "chmod 755를 적용했을 때 소유자·그룹·기타의 권한은?", options: ["rwx / rwx / r-x","r-x / rwx / rwx","rw- / r-x / r-x","rwx / r-x / r-x"], answer: 3, exp: "7은 4+2+1로 읽기·쓰기·실행이다. 5는 4+1이므로 그룹과 기타 사용자는 읽기·실행 권한을 가진다.", source: "기출형" },
      { id: "cs-unix-q2", q: "기본 ACL이 없고 umask가 027이다. 일반 파일과 디렉터리를 각각 0666, 0777로 요청할 때 생성 권한은?", options: ["0640, 0750","0637, 0750","0660, 0770","0644, 0755"], answer: 0, exp: "umask 027은 그룹 쓰기와 기타 사용자의 모든 권한을 지운다. 파일은 0640, 디렉터리는 0750이며 단순히 0666에서 027을 빼면 안 된다.", source: "기출형" },
      { id: "cs-unix-q3", q: "모든 fork가 성공할 때 다음 조각이 끝나면 이 조각을 실행한 프로세스는 원래 프로세스까지 몇 개인가?", code: "if (fork() > 0) {\n  fork();\n}", options: ["2개","3개","4개","7개"], answer: 1, exp: "첫 fork 이후 자식은 반환값이 0이므로 조건문 안의 fork에 도달하지 않는다. 원래 부모만 자식을 한 번 더 만들므로 총 3개다.", source: "기출형" },
      { id: "cs-unix-q4", q: "다음 호출이 모두 성공하고 각 호출 줄에 도달한 모든 프로세스가 그 줄을 실행한다. 새로 생기는 프로세스 수는?", code: "fork();\nfork();\nfork();", options: ["3개","4개","7개","8개"], answer: 2, exp: "각 호출 뒤 전체 프로세스 수가 2, 4, 8로 늘어난다. 이 가운데 원래 프로세스 하나를 제외하면 새로 생성된 수는 7개다.", source: "기출형" },
      { id: "cs-unix-q5", q: "전통 유닉스 파일 시스템에서 파일 소유자와 권한, 데이터 위치를 관리하는 구조는?", options: ["부트 블록","슈퍼 블록","디렉터리 이름 항목","i-node"], answer: 3, exp: "i-node는 개별 파일의 메타데이터와 데이터 위치를 관리한다. 슈퍼 블록은 파일 시스템 전체의 크기와 구성 같은 정보를 담는다.", source: "기출형" },
      { id: "cs-unix-q6", q: "성공한 exec 호출의 효과는?", options: ["PID를 유지하며 프로그램 이미지를 바꾼다","자식 프로세스를 만든다","부모에게 0을 돌려준다","호출한 실행 이미지로 복귀한다"], answer: 0, exp: "exec는 현재 프로세스의 실행 이미지를 교체하고 성공 시 기존 호출 위치로 돌아가지 않는다. 새 프로세스를 만드는 것은 fork다.", source: "기출형" },
    ] },
    { id: "ox", label: "OX 문제", type: "ox", items: [
      { id: "cs-unix-ox1", q: "유닉스 계열의 셸은 명령을 해석한다.", answer: "O", exp: "셸은 사용자가 입력한 명령을 해석하여 필요한 실행을 시작한다. 자원 접근과 특권 연산 제어는 커널에서 수행한다.", source: "기출형" },
      { id: "cs-unix-ox2", q: "디렉터리의 x 권한은 그 디렉터리의 경로 탐색에 필요하다.", answer: "O", exp: "x 권한이 있으면 그 디렉터리를 지나 알려진 항목 이름을 찾을 수 있다. r 권한은 항목 목록을 읽는 데 필요하다.", source: "기출형" },
      { id: "cs-unix-ox3", q: "umask는 chmod처럼 기존 파일의 권한을 직접 수정한다.", answer: "X", exp: "umask는 이후에 생성되는 객체의 기본 권한을 제한한다. 기존 파일 권한은 chmod로 바꿀 수 있다.", source: "기출형" },
      { id: "cs-unix-ox4", q: "fork가 성공하면 부모와 자식에서 모두 0을 반환한다.", answer: "X", exp: "부모에는 자식 PID가 반환되고 자식에는 0이 반환된다. 이 차이로 동일한 프로그램 안에서 부모와 자식이 서로 다른 분기를 실행할 수 있다.", source: "기출형" },
      { id: "cs-unix-ox5", q: "셸의 파이프는 앞 명령의 표준 출력을 뒤 명령의 표준 입력으로 연결한다.", answer: "O", exp: "뒤 명령은 파이프에서 바이트 스트림을 읽을 수 있다. 표준 오류를 같은 파이프로 보내려면 별도 지정이 필요하다.", source: "기출형" },
      { id: "cs-unix-ox6", q: "kill은 지정된 프로세스를 항상 강제로 종료한다.", answer: "X", exp: "kill의 기능은 신호 전송이다. 종료 효과는 보낸 신호와 대상 프로세스의 처리 방식에 따라 다르다.", source: "기출형" },
    ] },
    { id: "memo", label: "암기 카드", type: "memo", cards: [
      { id: "cs-unix-m1", title: "권한 비트", text: "r, w, x의 8진수 가중치는 차례로 [[4]], [[2]], [[1]]이다." },
      { id: "cs-unix-m2", title: "새 파일의 권한", text: "요청 권한에서 마스크 비트를 지우는 설정은 [[umask]]다." },
      { id: "cs-unix-m3", title: "프로세스 생성", text: "[[fork]] 성공 시 자식 쪽 반환값은 [[0]]이다." },
      { id: "cs-unix-m4", title: "이미지 교체", text: "[[exec]]는 실행 이미지를 교체하면서 [[PID]]를 유지한다." },
      { id: "cs-unix-m5", title: "디스크 메타데이터", text: "파일 시스템 전체 정보는 [[슈퍼 블록]], 개별 파일 메타데이터는 [[i-node]]가 관리한다." },
    ] },
  ],
};
