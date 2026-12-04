/* 컴퓨터일반 > 컴퓨터 개요 */
window.TOPICS = window.TOPICS || {};

window.TOPICS["cs-hw-sw"] = {
  "id": "cs-hw-sw",
  "title": "컴퓨터의 구성: 하드웨어(Hardware)와 소프트웨어(Software)",
  "subject": "cs",
  "path": [
    "컴퓨터일반",
    "컴퓨터 개요"
  ],
  "summary": "기능 장치, 기억 구조, 소프트웨어의 역할과 세대별 소자를 구분한다.",
  "tabs": [
    {
      "id": "theory",
      "label": "핵심 이론",
      "type": "theory",
      "sections": [
        {
          "kind": "table",
          "title": "5대 장치",
          "columns": [
            "장치",
            "역할",
            "예"
          ],
          "rows": [
            [
              "입력(Input)",
              "자료 전달",
              "키보드"
            ],
            [
              "출력(Output)",
              "결과 제시",
              "모니터"
            ],
            [
              "기억(Storage)",
              "자료·명령 저장",
              "주기억장치(Main Memory)"
            ],
            [
              "연산(Arithmetic and Logic)",
              "산술·논리 처리",
              "ALU(Arithmetic Logic Unit)"
            ],
            [
              "제어(Control)",
              "명령 해독·제어",
              "제어장치(Control Unit)"
            ]
          ]
        },
        {
          "kind": "concept",
          "title": "CPU와 버스(Bus)",
          "points": [
            "CPU는 연산장치(Arithmetic Logic Unit)와 제어장치(Control Unit), 내부의 고속 기억 공간인 레지스터(Register)로 구성된다.",
            "주소 버스(Address Bus)는 접근할 위치, 데이터 버스(Data Bus)는 명령과 자료, 제어 버스(Control Bus)는 읽기·쓰기나 인터럽트(Interrupt) 등의 신호를 전달한다."
          ]
        },
        {
          "kind": "table",
          "title": "명령어(Instruction)와 데이터의 경로",
          "columns": [
            "구조",
            "기억 공간",
            "접근 경로"
          ],
          "rows": [
            [
              "폰 노이만(Von Neumann Architecture)",
              "공유",
              "공유"
            ],
            [
              "하버드(Harvard Architecture)",
              "분리",
              "분리"
            ]
          ],
          "note": "폰 노이만 구조는 프로그램을 기억장치에 저장한다. 공유 경로의 대역폭(Bandwidth)이 명령 인출(Instruction Fetch)과 데이터 접근(Data Access)을 제한할 수 있다."
        },
        {
          "kind": "concept",
          "title": "소프트웨어 분류",
          "points": [
            "시스템 소프트웨어(System Software)에는 자원을 관리하는 운영체제(Operating System), 프로그램을 번역하는 컴파일러(Compiler), 백업 등 운영을 돕는 유틸리티(Utility)가 포함된다.",
            "문서 편집기와 회계 프로그램은 응용 소프트웨어(Application Software)다. 펌웨어(Firmware)는 장치를 제어하며 주로 플래시(Flash Memory) 등의 비휘발성 기억장치(Nonvolatile Memory)에 저장한다."
          ]
        },
        {
          "kind": "table",
          "title": "기술 세대",
          "columns": [
            "세대",
            "대표 소자"
          ],
          "rows": [
            [
              "1",
              "진공관(Vacuum Tube)"
            ],
            [
              "2",
              "트랜지스터(Transistor)"
            ],
            [
              "3",
              "집적회로(Integrated Circuit)"
            ],
            [
              "4",
              "고밀도 집적회로"
            ]
          ],
          "note": "4세대의 핵심은 마이크로프로세서(Microprocessor)의 등장이다."
        },
        {
          "kind": "tip",
          "title": "시험 포인트",
          "points": [
            "하버드 구조(Harvard Architecture)도 명령을 별도 기억장치에 저장할 수 있다.",
            "플래시(Flash Memory)에 저장한 펌웨어(Firmware)는 장치가 지원하면 갱신할 수 있다."
          ]
        }
      ]
    },
    {
      "id": "quiz",
      "label": "기출형 문제",
      "type": "quiz",
      "items": [
        {
          "id": "cs-hw-sw-q1",
          "q": "제어장치의 주된 기능은?",
          "options": [
            "산술 연산",
            "사용자 파일 저장",
            "명령 해독 및 제어 신호 생성",
            "처리 결과 출력"
          ],
          "answer": 2,
          "exp": "제어장치는 명령을 해독하고 실행에 필요한 신호를 보낸다. 산술 연산은 ALU의 역할이다.",
          "source": "기출형"
        },
        {
          "id": "cs-hw-sw-q2",
          "q": "고전적 하버드 구조의 특징은?",
          "options": [
            "명령과 데이터의 기억 공간과 접근 경로를 분리한다.",
            "명령과 데이터가 같은 경로를 공유한다.",
            "프로그램을 기억장치에 저장할 수 없다.",
            "모든 명령을 한 클록에 처리한다."
          ],
          "answer": 0,
          "exp": "하버드 구조는 명령과 데이터의 공간 및 경로를 분리한다. 양쪽이 같은 경로를 공유하는 구조는 고전적 폰 노이만 구조다.",
          "source": "기출형"
        },
        {
          "id": "cs-hw-sw-q3",
          "q": "버스와 전달 정보의 연결로 옳은 것은?",
          "options": [
            "주소 버스 — 연산 결과",
            "데이터 버스 — 쓰기 신호",
            "제어 버스 — 접근 위치",
            "주소 버스 — 접근 위치"
          ],
          "answer": 3,
          "exp": "주소 버스는 접근 위치를 전달한다. 연산 결과와 쓰기 신호는 각각 데이터 버스와 제어 버스의 용도에 해당한다.",
          "source": "기출형"
        },
        {
          "id": "cs-hw-sw-q4",
          "q": "시스템 소프트웨어는?",
          "options": [
            "회계 프로그램",
            "컴파일러",
            "동영상 편집기",
            "문서 편집기"
          ],
          "answer": 1,
          "exp": "컴파일러는 원시 프로그램을 번역한다. 문서 편집기 등 사용자의 업무를 직접 처리하는 프로그램은 응용 소프트웨어다.",
          "source": "기출형"
        },
        {
          "id": "cs-hw-sw-q5",
          "q": "세대와 대표 소자의 연결로 옳은 것은?",
          "options": [
            "1세대 — 집적회로",
            "2세대 — 진공관",
            "3세대 — 집적회로",
            "4세대 — 트랜지스터"
          ],
          "answer": 2,
          "exp": "3세대의 대표 소자는 집적회로다. 1세대는 진공관, 2세대는 트랜지스터로 구분한다.",
          "source": "기출형"
        }
      ]
    },
    {
      "id": "ox",
      "label": "OX 문제",
      "type": "ox",
      "items": [
        {
          "id": "cs-hw-sw-ox1",
          "q": "ALU는 산술 연산과 논리 연산을 수행한다.",
          "answer": "O",
          "exp": "ALU는 덧셈이나 비트 논리 연산 등을 처리한다. 연산 과정의 제어는 제어장치가 담당한다.",
          "source": "기출형"
        },
        {
          "id": "cs-hw-sw-ox2",
          "q": "레지스터는 CPU 외부에만 존재한다.",
          "answer": "X",
          "exp": "CPU 내부에는 피연산자나 중간 결과를 담는 레지스터가 있다. 레지스터는 매우 빠른 기억 공간이다.",
          "source": "기출형"
        },
        {
          "id": "cs-hw-sw-ox3",
          "q": "고전적 폰 노이만 구조는 명령과 자료의 접근 경로를 공유한다.",
          "answer": "O",
          "exp": "명령 인출과 데이터 접근에 공통 경로를 사용한다. 공유 경로의 대역폭이 병목이 될 수 있다.",
          "source": "기출형"
        },
        {
          "id": "cs-hw-sw-ox4",
          "q": "펌웨어는 어떤 경우에도 갱신할 수 없다.",
          "answer": "X",
          "exp": "플래시처럼 다시 쓸 수 있는 비휘발성 기억장치의 펌웨어는 갱신할 수 있다. 실제 갱신 가능 여부는 장치 설계에 따른다.",
          "source": "기출형"
        },
        {
          "id": "cs-hw-sw-ox5",
          "q": "백업 유틸리티는 시스템 소프트웨어로 분류할 수 있다.",
          "answer": "O",
          "exp": "백업 유틸리티는 시스템 운영을 돕는다. 운영체제와 컴파일러도 시스템 소프트웨어다.",
          "source": "기출형"
        },
        {
          "id": "cs-hw-sw-ox6",
          "q": "데이터 버스는 접근 주소를 전달하는 전용 경로다.",
          "answer": "X",
          "exp": "접근 위치는 주소 버스가 전달한다. 데이터 버스는 명령어와 데이터의 비트 패턴을 운반한다.",
          "source": "기출형"
        }
      ]
    },
    {
      "id": "memo",
      "label": "암기 카드",
      "type": "memo",
      "cards": [
        {
          "id": "cs-hw-sw-m1",
          "title": "CPU",
          "text": "산술·논리 연산은 [[ALU]], 명령 해독은 [[제어장치]]가 맡는다."
        },
        {
          "id": "cs-hw-sw-m2",
          "title": "기억 구조",
          "text": "명령·자료 경로 공유는 [[폰 노이만]], 분리는 [[하버드]] 구조다."
        },
        {
          "id": "cs-hw-sw-m3",
          "title": "버스(Bus)",
          "text": "접근 위치는 [[주소]], 읽기 신호는 [[제어]] 버스로 전달한다."
        },
        {
          "id": "cs-hw-sw-m4",
          "title": "세대",
          "text": "1세대는 [[진공관]], 2세대는 [[트랜지스터]], 3세대는 [[집적회로]]를 사용했다."
        }
      ]
    }
  ]
};

window.TOPICS["cs-perf-units"] = {
  "id": "cs-perf-units",
  "title": "컴퓨터 성능 단위",
  "subject": "cs",
  "path": [
    "컴퓨터일반",
    "컴퓨터 개요"
  ],
  "summary": "클록과 처리율을 환산하고 실행시간을 기준으로 성능을 비교한다.",
  "tabs": [
    {
      "id": "theory",
      "label": "핵심 이론",
      "type": "theory",
      "sections": [
        {
          "kind": "table",
          "title": "시간 접두어(SI Prefixes)",
          "columns": [
            "단위",
            "초 환산"
          ],
          "rows": [
            [
              "ms",
              "10^{−3}"
            ],
            [
              "μs",
              "10^{−6}"
            ],
            [
              "ns",
              "10^{−9}"
            ],
            [
              "ps",
              "10^{−12}"
            ],
            [
              "fs",
              "10^{−15}"
            ],
            [
              "as",
              "10^{−18}"
            ]
          ]
        },
        {
          "kind": "concept",
          "title": "용량과 클록(Clock)",
          "points": [
            "KB, MB, GB, TB, PB, EB는 단계마다 10^{3}배다. KiB, MiB, GiB, TiB, PiB, EiB는 단계마다 2^{10}배다.",
            "클록 주파수(Clock Frequency) f는 초당 사이클(Cycle) 수(Hz)다. 한 사이클의 시간인 주기(Clock Period) T는 1/f초다."
          ]
        },
        {
          "kind": "concept",
          "title": "CPU 실행시간(CPU Execution Time)과 처리율(Throughput)",
          "points": [
            "CPI(Cycles Per Instruction)는 명령어당 평균 사이클 수다. 명령어 종류별 CPI는 실제 실행 횟수로 가중평균한다.",
            "CPU 실행시간 = 명령어 수(Instruction Count) × CPI × 클록 주기(Clock Period). 명령어 8 × 10^{8}개, CPI 1.5, 클록 3 GHz이면 0.4초다.",
            "MIPS(Million Instructions Per Second) = f ÷ (CPI × 10^{6}). 위 CPU는 2000 MIPS다. 1 MFLOPS는 초당 10^{6}회 부동소수점 연산(Floating-Point Operation)을 뜻하며 한 명령이 여러 연산을 수행할 수 있다."
          ]
        },
        {
          "kind": "concept",
          "title": "암달의 법칙(Amdahl's Law)",
          "points": [
            "개선 전 시간 중 대상 부분의 비율이 p이고 이 부분의 속도가 s배가 되면 전체 속도(Speedup)는 1 ÷ [(1 − p) + p/s]배가 된다.",
            "실행시간(Execution Time)의 75%를 3배로 가속하면 새 시간은 원래의 50%다. 전체 속도는 2배다."
          ]
        },
        {
          "kind": "tip",
          "title": "시험 포인트",
          "points": [
            "같은 작업의 성능비는 실행시간(Execution Time)의 역비다. 명령어 수(Instruction Count)와 CPI도 달라질 수 있으므로 클록(Clock)만으로 성능을 단정할 수 없다.",
            "암달의 법칙(Amdahl's Law)의 p는 개선 전 시간을 기준으로 한다. KB의 정의가 문제에 주어지면 그 조건을 따른다."
          ]
        }
      ]
    },
    {
      "id": "quiz",
      "label": "기출형 문제",
      "type": "quiz",
      "items": [
        {
          "id": "cs-perf-units-q1",
          "q": "4 GHz 클록의 주기는?",
          "options": [
            "0.25 ns",
            "4 ns",
            "0.25 μs",
            "4 μs"
          ],
          "answer": 0,
          "exp": "주기는 4 × 10^{9} Hz의 역수로 0.25 ns다. 4 ns는 주파수의 수치를 그대로 주기에 적용한 값이다.",
          "source": "기출형"
        },
        {
          "id": "cs-perf-units-q2",
          "q": "명령어 2 × 10^{6}개, CPI 2, 클록 1 GHz의 CPU 실행시간은?",
          "options": [
            "1 ms",
            "2 ms",
            "4 ms",
            "8 ms"
          ],
          "answer": 2,
          "exp": "필요한 사이클은 4 × 10^{6}이고 초당 10^{9} 사이클로 나누면 4 ms다. 2 ms는 CPI를 빠뜨린 값이다.",
          "source": "기출형"
        },
        {
          "id": "cs-perf-units-q3",
          "q": "실행시간의 75%인 부분을 3배 빠르게 하면 전체 속도는 몇 배인가?",
          "options": [
            "1.5배",
            "2배",
            "2.25배",
            "3배"
          ],
          "answer": 1,
          "exp": "새 실행시간의 비율은 0.25 + 0.75/3 = 0.5다. 개선하지 않은 25%의 시간이 유지되므로 전체 속도가 3배가 되지는 않는다.",
          "source": "기출형"
        },
        {
          "id": "cs-perf-units-q4",
          "q": "1 MiB는 몇 KB인가? 단, 1 KB = 1000 B이다.",
          "options": [
            "1000",
            "1024",
            "1048",
            "1048.576"
          ],
          "answer": 3,
          "exp": "1 MiB는 2^{20} B이므로 바이트 수를 1000으로 나눈다. 1024는 KiB 단위의 값이다.",
          "source": "기출형"
        },
        {
          "id": "cs-perf-units-q5",
          "q": "초당 2 × 10^{9}개의 명령을 실행하고 명령마다 부동소수점 연산을 4회 수행한다. 처리율은?",
          "options": [
            "500 MFLOPS",
            "8000 MFLOPS",
            "2000 MFLOPS",
            "8000 FLOPS"
          ],
          "answer": 1,
          "exp": "초당 부동소수점 연산 수는 8 × 10^{9}회다. 2000 MFLOPS는 명령당 연산 횟수를 반영하지 않은 값이다.",
          "source": "기출형"
        },
        {
          "id": "cs-perf-units-q6",
          "q": "같은 작업에서 A는 10^{9}개 명령어를 CPI 2, 2 GHz로 실행하고 B는 2 × 10^{9}개를 CPI 1, 4 GHz로 실행한다. 성능비는?",
          "options": [
            "A가 B의 2배",
            "두 CPU의 성능이 같다.",
            "B가 A의 4배",
            "B가 A의 2배"
          ],
          "answer": 3,
          "exp": "A의 실행시간은 1초이고 B는 0.5초다. 성능은 실행시간에 반비례하며, 클록과 CPI만 비교하면 B의 명령어 수가 두 배인 점을 놓친다.",
          "source": "기출형"
        }
      ]
    },
    {
      "id": "ox",
      "label": "OX 문제",
      "type": "ox",
      "items": [
        {
          "id": "cs-perf-units-ox1",
          "q": "1 ns는 10^{−9}초다.",
          "answer": "O",
          "exp": "나노는 10^{−9}을 뜻한다. 피코는 그보다 작은 10^{−12}이다.",
          "source": "기출형"
        },
        {
          "id": "cs-perf-units-ox2",
          "q": "명령어 수와 CPI가 일정하면 주파수가 높을수록 CPU 실행시간이 줄어든다.",
          "answer": "O",
          "exp": "총 사이클 수가 일정하다. 주파수가 높으면 각 사이클의 시간이 짧아진다.",
          "source": "기출형"
        },
        {
          "id": "cs-perf-units-ox3",
          "q": "CPI는 사이클당 평균 명령어 수다.",
          "answer": "X",
          "exp": "CPI는 명령어당 평균 사이클 수다. 사이클당 명령어 수는 IPC다.",
          "source": "기출형"
        },
        {
          "id": "cs-perf-units-ox4",
          "q": "MIPS가 높은 CPU는 어떤 작업에서도 더 빨리 끝난다.",
          "answer": "X",
          "exp": "MIPS는 초당 명령어 처리율이다. 같은 작업에 더 많은 명령어가 필요하면 처리율이 높아도 실행시간이 길 수 있다.",
          "source": "기출형"
        },
        {
          "id": "cs-perf-units-ox5",
          "q": "암달의 법칙에서 개선하지 않는 부분은 전체 가속의 상한을 만든다.",
          "answer": "O",
          "exp": "개선 부분의 시간이 거의 사라져도 나머지 시간은 남는다. 개선 비율이 p이고 p가 1보다 작으면 상한은 1 ÷ (1 − p)다.",
          "source": "기출형"
        },
        {
          "id": "cs-perf-units-ox6",
          "q": "표준 단위에서 1 MB와 1 MiB는 같은 용량이다.",
          "answer": "X",
          "exp": "MB는 십진 단위이고 MiB는 이진 단위다. 각각 10^{6} B와 2^{20} B다.",
          "source": "기출형"
        }
      ]
    },
    {
      "id": "memo",
      "label": "암기 카드",
      "type": "memo",
      "cards": [
        {
          "id": "cs-perf-units-m1",
          "title": "실행시간(Execution Time)",
          "text": "명령어 수 × [[CPI]] × [[클록 주기]]가 CPU 실행시간이다."
        },
        {
          "id": "cs-perf-units-m2",
          "title": "시간 접두어(SI Prefixes)",
          "text": "나노는 [[10^{−9}]], 피코는 [[10^{−12}]]이다."
        },
        {
          "id": "cs-perf-units-m3",
          "title": "용량 단계",
          "text": "이진 단위의 배수는 [[2^{10}]], 십진 단위는 [[10^{3}]]이다."
        },
        {
          "id": "cs-perf-units-m4",
          "title": "암달의 법칙(Amdahl's Law)",
          "text": "개선 대상의 비율은 [[개선 전]] 실행시간을 기준으로 한다."
        }
      ]
    }
  ]
};
