/* 컴퓨터일반 > 디지털 논리회로 */
window.TOPICS = window.TOPICS || {};

window.TOPICS["cs-boolean"] = {
  "id": "cs-boolean",
  "title": "논리 게이트(Logic Gate)와 불 대수(Boolean Algebra)",
  "subject": "cs",
  "path": [
    "컴퓨터일반",
    "디지털 논리회로"
  ],
  "summary": "게이트의 진리표와 불 대수 법칙으로 논리식을 계산한다.",
  "tabs": [
    {
      "id": "theory",
      "label": "핵심 이론",
      "type": "theory",
      "sections": [
        {
          "kind": "table",
          "title": "기본 게이트(Gate)",
          "columns": [
            "AB",
            "AND",
            "OR",
            "NOT A"
          ],
          "rows": [
            [
              "00",
              "0",
              "0",
              "1"
            ],
            [
              "01",
              "0",
              "1",
              "1"
            ],
            [
              "10",
              "0",
              "1",
              "0"
            ],
            [
              "11",
              "1",
              "1",
              "0"
            ]
          ]
        },
        {
          "kind": "table",
          "title": "반전(Inversion)과 배타 논리",
          "columns": [
            "AB",
            "NAND",
            "NOR",
            "XOR / XNOR"
          ],
          "rows": [
            [
              "00",
              "1",
              "1",
              "0 / 1"
            ],
            [
              "01",
              "1",
              "0",
              "1 / 0"
            ],
            [
              "10",
              "1",
              "0",
              "1 / 0"
            ],
            [
              "11",
              "0",
              "0",
              "0 / 1"
            ]
          ]
        },
        {
          "kind": "concept",
          "title": "기호와 논리식(Logic Expression)",
          "points": [
            "AND는 곱 AB, OR는 합 A + B, NOT은 A′로 쓴다. 회로 기호의 출력 쪽 작은 원은 출력 반전(Output Inversion)을 뜻한다.",
            "NAND는 (AB)′, NOR는 (A + B)′다. XOR는 A ⊕ B = A′B + AB′, XNOR는 (A ⊕ B)′ = AB + A′B′다. 회로도의 XOR 기호에는 OR 모양의 입력 쪽에 곡선이 하나 더 있다."
          ]
        },
        {
          "kind": "concept",
          "title": "불 대수(Boolean Algebra) 법칙",
          "points": [
            "흡수 법칙(Absorption Law)은 A + AB = A와 A(A + B) = A다. 분배 법칙(Distributive Law)은 A(B + C) = AB + AC뿐 아니라 A + BC = (A + B)(A + C)도 성립한다.",
            "드모르간 법칙(De Morgan’s Laws)은 (AB)′ = A′ + B′, (A + B)′ = A′B′다. 쌍대식(Dual Expression)은 곱과 합, 0과 1을 서로 맞바꾸어 얻으며 변수와 보수(Complement)는 유지한다."
          ]
        },
        {
          "kind": "concept",
          "title": "범용 게이트(Universal Gate)",
          "points": [
            "NAND만으로 NOT, AND, OR를 만들 수 있다. 입력을 묶으면 NOT, NAND 출력을 한 번 더 반전(Inversion)하면 AND, 두 입력을 각각 반전한 뒤 NAND에 넣으면 OR다.",
            "NOR도 단독으로 범용이다. 입력을 묶으면 NOT, NOR 출력을 반전하면 OR, 두 입력을 반전해 NOR에 넣으면 AND다."
          ]
        },
        {
          "kind": "tip",
          "title": "시험 포인트",
          "points": [
            "반전(Inversion)을 괄호 안으로 옮길 때 각각을 반전하고 AND와 OR를 바꾼다.",
            "불 대수(Boolean Algebra)의 A + A = A와 A + A′ = 1을 산술 덧셈으로 해석하지 않는다."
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
          "id": "cs-boolean-q1",
          "q": "(A + B′)′와 동치인 식은?",
          "options": [
            "A′ + B",
            "A′B",
            "AB′",
            "AB"
          ],
          "answer": 1,
          "exp": "드모르간 법칙에 따라 합의 보수는 각 항의 보수의 곱이다. A′ + B는 반전은 했지만 연산을 바꾸지 않은 식이다.",
          "source": "기출형"
        },
        {
          "id": "cs-boolean-q2",
          "q": "(A + B)(A + B′)를 간소화하면?",
          "options": [
            "B",
            "A′",
            "A + B",
            "A"
          ],
          "answer": 3,
          "exp": "분배 법칙을 역으로 적용하면 A + BB′다. BB′ = 0이므로 B는 결과에 영향을 주지 않는다.",
          "source": "기출형"
        },
        {
          "id": "cs-boolean-q3",
          "q": "다른 종류의 게이트 없이 모든 불 함수를 구성할 수 있는 한 종류의 게이트는?",
          "options": [
            "NAND",
            "AND",
            "OR",
            "XOR"
          ],
          "answer": 0,
          "exp": "NAND로 NOT을 만들 수 있고 AND와 OR도 구성할 수 있다. AND나 OR만으로는 입력을 반전할 수 없다.",
          "source": "기출형"
        },
        {
          "id": "cs-boolean-q4",
          "q": "두 입력이 다를 때에만 출력이 1인 게이트는?",
          "options": [
            "NOR",
            "XNOR",
            "XOR",
            "NAND"
          ],
          "answer": 2,
          "exp": "XOR는 입력이 01 또는 10일 때만 1이다. XNOR는 두 입력이 같을 때 1이다.",
          "source": "기출형"
        },
        {
          "id": "cs-boolean-q5",
          "q": "A + 0 = A의 쌍대식은?",
          "options": [
            "A + 1 = A",
            "A · 1 = A",
            "A′ · 1 = A",
            "A · 0 = A"
          ],
          "answer": 1,
          "exp": "쌍대식에서는 합을 곱으로, 0을 1로 바꾼다. 변수 A를 보수로 바꾸지는 않는다.",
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
          "id": "cs-boolean-ox1",
          "q": "NAND의 두 입력을 묶으면 NOT처럼 동작한다.",
          "answer": "O",
          "exp": "두 입력이 A이면 곱은 AA = A다. NAND는 이 결과를 반전해 A′를 출력한다.",
          "source": "기출형"
        },
        {
          "id": "cs-boolean-ox2",
          "q": "NOR는 두 입력이 모두 1일 때에만 0을 출력한다.",
          "answer": "X",
          "exp": "NOR는 OR의 출력을 뒤집는다. 입력에 1이 하나라도 있으면 0을 출력한다.",
          "source": "기출형"
        },
        {
          "id": "cs-boolean-ox3",
          "q": "XNOR는 두 입력이 모두 0일 때 1을 출력한다.",
          "answer": "O",
          "exp": "두 입력이 같으면 XOR 출력은 0이다. XNOR는 이를 반전해 1을 출력한다.",
          "source": "기출형"
        },
        {
          "id": "cs-boolean-ox4",
          "q": "A + AB = AB는 흡수 법칙이다.",
          "answer": "X",
          "exp": "A가 1이면 AB와 무관하게 출력이 1이다. A가 0이면 AB도 0이므로 식은 A로 간소화된다.",
          "source": "기출형"
        },
        {
          "id": "cs-boolean-ox5",
          "q": "A + BC = (A + B)(A + C)가 성립한다.",
          "answer": "O",
          "exp": "불 대수에서는 합을 곱에 분배하는 법칙도 성립한다. 우변을 전개한 뒤 흡수 법칙으로 정리하면 좌변을 얻는다.",
          "source": "기출형"
        },
        {
          "id": "cs-boolean-ox6",
          "q": "쌍대를 취할 때 모든 변수를 보수로 바꾼다.",
          "answer": "X",
          "exp": "쌍대는 합과 곱, 0과 1을 교환한다. 변수와 이미 붙어 있는 보수 기호는 유지한다.",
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
          "id": "cs-boolean-m1",
          "title": "출력 반전",
          "text": "AND를 반전하면 [[NAND]], OR를 반전하면 [[NOR]]다."
        },
        {
          "id": "cs-boolean-m2",
          "title": "드모르간",
          "text": "(AB)′ = [[A′ + B′]]다."
        },
        {
          "id": "cs-boolean-m3",
          "title": "흡수",
          "text": "A + AB = [[A]]다."
        },
        {
          "id": "cs-boolean-m4",
          "title": "입력 비교",
          "text": "서로 다르면 [[XOR]], 같으면 [[XNOR]]가 1이다."
        }
      ]
    }
  ]
};

window.TOPICS["cs-kmap"] = {
  "id": "cs-kmap",
  "title": "논리식 간소화(Logic Minimization)와 카르노 맵(Karnaugh Map)",
  "subject": "cs",
  "path": [
    "컴퓨터일반",
    "디지털 논리회로"
  ],
  "summary": "최소항과 최대항을 배치하고 인접 묶음으로 SOP와 POS를 간소화한다.",
  "tabs": [
    {
      "id": "theory",
      "label": "핵심 이론",
      "type": "theory",
      "sections": [
        {
          "kind": "table",
          "title": "표준형(Canonical Form)",
          "columns": [
            "구분",
            "항",
            "묶을 값",
            "형식"
          ],
          "rows": [
            [
              "최소항(Minterm)",
              "모든 변수의 곱",
              "1",
              "SOP(Sum of Products)"
            ],
            [
              "최대항(Maxterm)",
              "모든 변수의 합",
              "0",
              "POS(Product of Sums)"
            ]
          ],
          "note": "표준 SOP는 1인 행의 최소항을 OR하고 표준 POS는 0인 행의 최대항을 AND한다. 간소화한 식의 개별 항에는 일부 변수가 빠질 수 있다."
        },
        {
          "kind": "concept",
          "title": "항 번호와 극성(Polarity)",
          "points": [
            "변수 ABC는 A를 최상위 비트(Most Significant Bit)로 본다. 예를 들어 101은 번호 5다.",
            "최소항(Minterm) m_{5}는 AB′C로 그 행에서만 1이다. 최대항(Maxterm) M_{5}는 A′ + B + C′로 그 행에서만 0이다."
          ]
        },
        {
          "kind": "concept",
          "title": "2~4변수 카르노 맵(Karnaugh Map)",
          "points": [
            "2변수는 2×2, 3변수는 2×4, 4변수는 4×4를 쓴다. 두 비트를 쓰는 축에는 00, 01, 11, 10의 그레이 순서(Gray Code Order)를 적용한다.",
            "상하단과 좌우단은 이어지며 대각선만 닿는 칸은 인접하지 않는다. 직사각형을 이루는 2의 거듭제곱 개 칸을 묶고 필요한 경우 겹칠 수 있다.",
            "SOP는 1을 덮되 0을 포함하지 않고, POS는 0을 덮되 1을 포함하지 않는다. 묶음 안에서 변하는 변수를 지우고 일정한 변수만 남긴다."
          ]
        },
        {
          "kind": "code",
          "title": "4변수 네 모서리 묶기",
          "lang": "text",
          "code": "AB↓ CD→ 00 01 11 10\n00       1  0  0  1\n01       0  0  0  0\n11       0  0  0  0\n10       1  0  0  1",
          "note": "Σm(0, 2, 8, 10)의 네 모서리를 하나로 묶으면 B와 D가 모두 0으로 일정하다. 최소 SOP는 B′D′다."
        },
        {
          "kind": "concept",
          "title": "무관 조건(Don't Care)과 POS 극성(Polarity)",
          "points": [
            "무관 조건 X는 필요한 묶음을 확장할 때만 포함하면 된다. SOP에서는 1처럼, POS에서는 0처럼 활용하며 모든 X를 덮을 필요는 없다.",
            "POS의 한 묶음은 그 칸에서 0인 합 항(Sum Term)을 만든다. 변수가 0으로 일정하면 원변수, 1로 일정하면 보수 변수(Complemented Variable)를 쓴다."
          ]
        },
        {
          "kind": "tip",
          "title": "시험 포인트",
          "points": [
            "무조건 가장 큰 묶음부터 고르면 최소 식이 보장되는 것은 아니다. 필수 주항(Essential Prime Implicant)으로 먼저 덮고 남은 칸을 적은 항과 리터럴(Literal)로 덮는다.",
            "SOP에서 변수 0은 보수(Complement), POS에서 변수 0은 원변수로 읽는다."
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
          "id": "cs-kmap-q1",
          "q": "변수 순서가 A, B일 때 M_{2}는?",
          "options": [
            "A′ + B",
            "A + B′",
            "AB′",
            "A′B"
          ],
          "answer": 0,
          "exp": "번호 2인 행은 A = 1, B = 0이다. 이 행에서만 0인 합 항은 A′ + B이며 AB′는 최소항이다.",
          "source": "기출형"
        },
        {
          "id": "cs-kmap-q2",
          "q": "2변수 함수 F = Σm(1, 3)을 간소화하면?",
          "options": [
            "A",
            "A′",
            "B",
            "B′"
          ],
          "answer": 2,
          "exp": "01과 11에서 A만 변하고 B는 1이다. 1의 묶음이므로 남는 항은 B이며 B′는 반대 열을 덮는다.",
          "source": "기출형"
        },
        {
          "id": "cs-kmap-q3",
          "q": "A, B, C, D 순서로 F = Σm(0, 2, 8, 10)을 간소화하면?",
          "options": [
            "A′C′",
            "B′D′",
            "AC",
            "BD"
          ],
          "answer": 1,
          "exp": "네 모서리를 하나로 묶으면 A와 C는 변하고 B와 D는 0으로 일정하다. A′C′는 첫 모서리 이외의 지정된 입력을 포괄하지 못한다.",
          "source": "기출형"
        },
        {
          "id": "cs-kmap-q4",
          "q": "F = Σm(1, 5), 무관 조건 d(3, 7)인 3변수 함수의 최소 SOP는?",
          "options": [
            "B′C",
            "A′C",
            "BC",
            "C"
          ],
          "answer": 3,
          "exp": "무관 조건 3과 7을 포함하면 C가 1인 네 칸을 모두 묶을 수 있다. B′C도 지정된 1과 0을 구별하지만 더 많은 리터럴을 쓴다.",
          "source": "기출형"
        },
        {
          "id": "cs-kmap-q5",
          "q": "A, B, C 순서의 F = ΠM(0, 2, 5, 7)의 최소 POS는?",
          "options": [
            "(A + C)(A′ + C′)",
            "(A′ + C′)(A + C′)",
            "A′C′ + AC",
            "(B + C)(B′ + C′)"
          ],
          "answer": 0,
          "exp": "0과 2에서 A = C = 0이고 5와 7에서는 둘 다 1이다. 둘 다 같은 경우에 0이어야 하므로 A′C′ + AC처럼 같은 경우에 1인 식은 반대다.",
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
          "id": "cs-kmap-ox1",
          "q": "4변수 맵의 네 모서리는 하나의 4칸 묶음이 될 수 있다.",
          "answer": "O",
          "exp": "상하와 좌우 경계가 각각 연결된다. 네 모서리는 해당 경계를 가로지르는 2×2 블록이다.",
          "source": "기출형"
        },
        {
          "id": "cs-kmap-ox2",
          "q": "대각선으로 접한 두 칸은 바로 묶을 수 있다.",
          "answer": "X",
          "exp": "대각선 이동에서는 일반적으로 행과 열이 모두 바뀐다. 묶음에서 필요한 인접성은 상하 또는 좌우다.",
          "source": "기출형"
        },
        {
          "id": "cs-kmap-ox3",
          "q": "SOP 간소화에서 한 칸을 여러 묶음이 함께 덮어도 된다.",
          "answer": "O",
          "exp": "OR에서는 같은 입력 조건이 중복돼도 함수값이 달라지지 않는다. 겹침을 이용하면 더 큰 묶음을 만들기도 한다.",
          "source": "기출형"
        },
        {
          "id": "cs-kmap-ox4",
          "q": "모든 무관 조건은 적어도 하나의 묶음에 포함해야 한다.",
          "answer": "X",
          "exp": "무관 조건의 출력은 지정되지 않는다. 묶음을 더 크게 하는 데 도움이 될 때 선택해 쓸 수 있다.",
          "source": "기출형"
        },
        {
          "id": "cs-kmap-ox5",
          "q": "POS를 얻을 때 0 묶음 안에서 1로 일정한 변수는 보수로 쓴다.",
          "answer": "O",
          "exp": "합 항 전체가 0이어야 하므로 각 리터럴도 0이어야 한다. 입력값이 1인 변수에는 보수를 붙인다.",
          "source": "기출형"
        },
        {
          "id": "cs-kmap-ox6",
          "q": "인접한 세 칸의 1을 하나의 묶음으로 잡을 수 있다.",
          "answer": "X",
          "exp": "묶음 크기는 1, 2, 4, 8 등 2의 거듭제곱이어야 한다. 세 칸은 조건에 따라 겹치는 두 묶음으로 덮을 수 있다.",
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
          "id": "cs-kmap-m1",
          "title": "표준형",
          "text": "최소항의 합은 [[SOP]], 최대항의 곱은 [[POS]]다."
        },
        {
          "id": "cs-kmap-m2",
          "title": "축 순서",
          "text": "두 비트 축은 [[00·01·11·10]] 순서다."
        },
        {
          "id": "cs-kmap-m3",
          "title": "묶음 크기",
          "text": "허용되는 크기는 [[2의 거듭제곱]]이다."
        },
        {
          "id": "cs-kmap-m4",
          "title": "무관 조건",
          "text": "X는 묶음 확대에 [[선택적]]으로 사용한다."
        }
      ]
    }
  ]
};

window.TOPICS["cs-comb-circuit"] = {
  "id": "cs-comb-circuit",
  "title": "조합 논리회로(Combinational Logic Circuit)",
  "subject": "cs",
  "path": [
    "컴퓨터일반",
    "디지털 논리회로"
  ],
  "summary": "현재 입력으로 출력이 결정되는 주요 조합 회로의 기능과 식을 구분한다.",
  "tabs": [
    {
      "id": "theory",
      "label": "핵심 이론",
      "type": "theory",
      "sections": [
        {
          "kind": "table",
          "title": "덧셈·뺄셈 기본 회로",
          "columns": [
            "회로",
            "합·차",
            "올림(Carry)·빌림(Borrow)"
          ],
          "rows": [
            [
              "반가산기(Half Adder)",
              "A ⊕ B",
              "AB"
            ],
            [
              "반감산기(Half Subtractor) A − B",
              "A ⊕ B",
              "A′B"
            ],
            [
              "전가산기(Full Adder)",
              "A ⊕ B ⊕ C",
              "AB + C(A ⊕ B)"
            ]
          ],
          "note": "전가산기의 C는 하위 자리에서 올라오는 입력 캐리(Carry-in)다."
        },
        {
          "kind": "concept",
          "title": "병렬가산기(Parallel Adder)와 비교기(Comparator)",
          "points": [
            "병렬가산기는 각 비트 자리의 가산기를 연결한다. 리플 캐리(Ripple Carry) 방식에서는 하위 자리의 출력 캐리를 다음 자리의 입력 캐리로 보내므로 캐리 전파 지연(Carry Propagation Delay)이 있다.",
            "크기 비교기는 A와 B의 대소·동등 관계를 출력한다. 여러 비트에서 처음 다른 최상위 자리가 대소를 결정하며 1비트 동등 출력에는 XNOR를 쓸 수 있다."
          ]
        },
        {
          "kind": "table",
          "title": "변환과 데이터 선택",
          "columns": [
            "회로",
            "입력 → 출력",
            "역할"
          ],
          "rows": [
            [
              "디코더(Decoder)",
              "n → 2^{n}",
              "코드에 맞는 선"
            ],
            [
              "인코더(Encoder)",
              "2^{n} → n",
              "활성 선의 코드"
            ],
            [
              "MUX(Multiplexer)",
              "2^{n} → 1",
              "입력 하나 선택"
            ],
            [
              "DEMUX(Demultiplexer)",
              "1 → 2^{n}",
              "출력 경로 선택"
            ]
          ],
          "note": "MUX와 DEMUX의 화살표는 데이터 선만 센 것이다. 각각 선택선(Select Line)이 n개 필요하다."
        },
        {
          "kind": "concept",
          "title": "선택 동작과 패리티(Parity)",
          "points": [
            "일반 인코더(Encoder)는 한 입력만 활성이라고 가정한다. 여러 입력이 활성일 수 있으면 우선순위 인코더(Priority Encoder)가 정해진 우선순위로 하나를 고른다.",
            "2:1 MUX에서 선택 비트(Select Bit) S가 0이면 D_{0}, 1이면 D_{1}을 내보낸다. 식은 S′D_{0} + SD_{1}이다.",
            "짝수 패리티 발생기(Even Parity Generator)는 모든 데이터 비트를 XOR해 패리티 비트(Parity Bit)를 구한다. 홀수 패리티 비트는 이 출력을 반전한다."
          ]
        },
        {
          "kind": "tip",
          "title": "시험 포인트",
          "points": [
            "전가산기(Full Adder)의 캐리 출력(Carry-out)은 세 입력 중 두 개 이상이 1이면 1이다. 반가산기(Half Adder)에는 캐리 입력(Carry-in)이 없다.",
            "디코더(Decoder)는 입력 코드에 대응하는 선을 활성화한다. MUX는 선택된 선의 데이터 값을 출력한다."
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
          "id": "cs-comb-circuit-q1",
          "q": "반가산기의 합과 올림 출력은?",
          "options": [
            "AB, A ⊕ B",
            "A + B, AB",
            "A ⊕ B, AB",
            "A ⊕ B, A′B"
          ],
          "answer": 2,
          "exp": "반가산기에서 두 입력이 다를 때 합 비트가 1이고 둘 다 1일 때 캐리가 1이다. A′B는 A − B를 수행하는 반감산기의 빌림이다.",
          "source": "기출형"
        },
        {
          "id": "cs-comb-circuit-q2",
          "q": "A = 1, B = 0, 캐리 입력 C = 1인 전가산기의 합과 캐리 출력은?",
          "options": [
            "0, 1",
            "1, 0",
            "1, 1",
            "0, 0"
          ],
          "answer": 0,
          "exp": "세 입력의 산술 합은 2이므로 이진수 10에서 합 비트는 0, 캐리 출력은 1이다. 캐리 입력을 무시하면 1, 0을 얻는다.",
          "source": "기출형"
        },
        {
          "id": "cs-comb-circuit-q3",
          "q": "선택선이 4개인 표준 MUX의 데이터 입력선 수는?",
          "options": [
            "4",
            "8",
            "12",
            "16"
          ],
          "answer": 3,
          "exp": "4개 선택 비트로 2^{4} = 16개 입력을 구별한다. 4는 선택선의 수다.",
          "source": "기출형"
        },
        {
          "id": "cs-comb-circuit-q4",
          "q": "A − B를 계산하는 반감산기의 빌림이 1인 조건은?",
          "options": [
            "A = 1, B = 0",
            "A = 0, B = 1",
            "A = 0, B = 0",
            "A = 1, B = 1"
          ],
          "answer": 1,
          "exp": "0에서 1을 빼는 경우에만 상위 자리로부터 빌린다. 입력을 반대로 해석하면 A = 1, B = 0과 혼동하기 쉽다.",
          "source": "기출형"
        },
        {
          "id": "cs-comb-circuit-q5",
          "q": "데이터가 `1011`일 때 짝수 패리티 비트와 홀수 패리티 비트는 각각 무엇인가?",
          "options": [
            "0, 0",
            "0, 1",
            "1, 0",
            "1, 1"
          ],
          "answer": 2,
          "exp": "데이터의 1은 세 개다. 짝수 패리티는 1을 추가해 네 개로 맞추고 홀수 패리티는 0을 추가해 홀수를 유지한다.",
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
          "id": "cs-comb-circuit-ox1",
          "q": "전가산기는 하위 자리로부터의 캐리 입력을 받는다.",
          "answer": "O",
          "exp": "입력은 두 피연산 비트와 하위 캐리 비트다. 결과로 합 비트와 상위 캐리 비트를 낸다.",
          "source": "기출형"
        },
        {
          "id": "cs-comb-circuit-ox2",
          "q": "3→8 디코더는 8개의 입력 코드 중 한 코드를 해석해 대응 출력선을 활성화할 수 있다.",
          "answer": "O",
          "exp": "입력은 3비트이므로 조합이 8개다. 인에이블이 활성일 때 해당 코드의 출력선이 활성화된다.",
          "source": "기출형"
        },
        {
          "id": "cs-comb-circuit-ox3",
          "q": "DEMUX는 여러 데이터 입력 중 하나를 골라 한 출력선으로 보낸다.",
          "answer": "X",
          "exp": "그 동작은 MUX의 기능이다. DEMUX는 하나의 입력을 선택된 출력 경로로 보낸다.",
          "source": "기출형"
        },
        {
          "id": "cs-comb-circuit-ox4",
          "q": "일반 인코더는 여러 입력이 동시에 활성일 때도 우선순위를 자동으로 적용한다.",
          "answer": "X",
          "exp": "일반 인코더는 한 선만 활성이라고 가정한다. 우선순위를 적용하려면 그 동작을 구현한 우선순위 인코더가 필요하다.",
          "source": "기출형"
        },
        {
          "id": "cs-comb-circuit-ox5",
          "q": "리플 캐리 병렬가산기에는 자리 사이 캐리 전파 지연이 있다.",
          "answer": "O",
          "exp": "하위 자리에서 캐리가 결정돼야 상위 자리의 계산이 확정된다. 이 지연은 여러 자리에 걸쳐 누적될 수 있다.",
          "source": "기출형"
        },
        {
          "id": "cs-comb-circuit-ox6",
          "q": "1비트 동등 비교는 XOR의 출력을 그대로 쓰면 된다.",
          "answer": "X",
          "exp": "XOR는 두 비트가 다를 때 1이다. 같을 때 1이 필요하면 XNOR를 쓴다.",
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
          "id": "cs-comb-circuit-m1",
          "title": "반가산기",
          "text": "합은 [[A ⊕ B]], 올림은 [[AB]]다."
        },
        {
          "id": "cs-comb-circuit-m2",
          "title": "반감산기",
          "text": "A − B의 빌림은 [[A′B]]다."
        },
        {
          "id": "cs-comb-circuit-m3",
          "title": "선택 회로",
          "text": "선택선 n개의 MUX는 [[2^{n}]]개 입력에서 하나를 고른다."
        },
        {
          "id": "cs-comb-circuit-m4",
          "title": "패리티 발생",
          "text": "짝수 패리티 비트는 데이터 전체를 [[XOR]]해 구한다."
        }
      ]
    }
  ]
};

window.TOPICS["cs-seq-circuit"] = {
  "id": "cs-seq-circuit",
  "title": "순서 논리회로(Sequential Logic Circuit)",
  "subject": "cs",
  "path": [
    "컴퓨터일반",
    "디지털 논리회로"
  ],
  "summary": "저장 소자의 다음 상태를 구하고 카운터와 레지스터의 동작을 해석한다.",
  "tabs": [
    {
      "id": "theory",
      "label": "핵심 이론",
      "type": "theory",
      "sections": [
        {
          "kind": "concept",
          "title": "래치(Latch)와 플립플롭(Flip-Flop)",
          "points": [
            "순서 논리회로(Sequential Logic Circuit)는 저장된 상태와 입력에 따라 다음 상태(Next State)를 정한다. 래치는 인에이블(Enable)의 활성 레벨 동안 입력에 반응하고 에지 트리거(Edge-Triggered) 플립플롭은 지정된 상승 또는 하강 에지(Rising or Falling Edge)에서 입력을 받아들인다.",
            "이 단원에서 RS는 활성 1(Active High)인 NOR형을 기준으로 한다. Q는 현재 상태(Present State), Q+는 다음 상태다."
          ]
        },
        {
          "kind": "table",
          "title": "특성표(Characteristic Table)와 특성식(Characteristic Equation)",
          "columns": [
            "소자",
            "입력",
            "Q+ 순서",
            "특성식"
          ],
          "rows": [
            [
              "RS",
              "SR: 00·01·10·11",
              "Q·0·1·금지(Forbidden)",
              "S + R′Q"
            ],
            [
              "JK",
              "JK: 00·01·10·11",
              "Q·0·1·Q′",
              "JQ′ + K′Q"
            ],
            [
              "D",
              "D: 0·1",
              "0·1",
              "D"
            ],
            [
              "T",
              "T: 0·1",
              "Q·Q′",
              "T ⊕ Q"
            ]
          ],
          "note": "RS 특성식은 금지 입력 SR = 11을 제외하고 적용한다."
        },
        {
          "kind": "table",
          "title": "여기표(Excitation Table) (필요한 입력)",
          "columns": [
            "Q → Q+",
            "SR",
            "JK",
            "D / T"
          ],
          "rows": [
            [
              "0 → 0",
              "0X",
              "0X",
              "0 / 0"
            ],
            [
              "0 → 1",
              "10",
              "1X",
              "1 / 1"
            ],
            [
              "1 → 0",
              "01",
              "X1",
              "0 / 1"
            ],
            [
              "1 → 1",
              "X0",
              "X0",
              "1 / 0"
            ]
          ],
          "note": "X는 0이나 1 어느 쪽도 가능함을 뜻한다. SR과 JK의 두 문자 순서에 주의한다."
        },
        {
          "kind": "concept",
          "title": "카운터(Counter)",
          "points": [
            "동기 카운터(Synchronous Counter)는 각 플립플롭(Flip-Flop)에 공통 클록(Clock)을 연결한다. 비동기 리플 카운터(Asynchronous Ripple Counter)에서는 한 단계의 출력이 다음 단계의 클록이 되므로 상태 변화가 단계별로 전파된다.",
            "mod-N 카운터는 N개의 상태를 순환한다. N ≥ 2일 때 이진 부호화(Binary Encoding)에 필요한 최소 플립플롭 수는 ⌈log_{2}N⌉이다. 2의 거듭제곱이 아닌 경우 사용하지 않는 상태가 남는다."
          ]
        },
        {
          "kind": "concept",
          "title": "레지스터(Register)",
          "points": [
            "레지스터는 여러 비트를 저장하는 플립플롭(Flip-Flop)의 묶음이다. 시프트 레지스터(Shift Register)는 클록(Clock)마다 인접 자리로 비트를 옮긴다.",
            "직렬 입출력(Serial I/O)은 비트를 차례로 주고받고 병렬 입출력(Parallel I/O)은 여러 비트를 한꺼번에 전달한다. 시프트 레지스터는 직렬과 병렬 간 변환에 쓸 수 있다."
          ]
        },
        {
          "kind": "tip",
          "title": "시험 포인트",
          "points": [
            "JK의 11은 토글(Toggle)이고 활성 1 RS의 11은 금지다.",
            "특성표(Characteristic Table)는 입력에서 다음 상태(Next State)를 찾고, 여기표(Excitation Table)는 필요한 상태 전이(State Transition)에서 입력을 찾는다."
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
          "id": "cs-seq-circuit-q1",
          "q": "J = K = 1이고 현재 Q = 1일 때 JK 플립플롭의 다음 상태는?",
          "options": [
            "1",
            "0",
            "금지 상태",
            "미정"
          ],
          "answer": 1,
          "exp": "JK에서 두 입력이 1이면 현재 상태가 반전된다. 같은 입력을 RS에 넣었을 때의 금지 조건과 혼동하면 안 된다.",
          "source": "기출형"
        },
        {
          "id": "cs-seq-circuit-q2",
          "q": "활성 1 RS에서 Q를 1에서 0으로 바꾸는 SR 입력은?",
          "options": [
            "10",
            "11",
            "00",
            "01"
          ],
          "answer": 3,
          "exp": "리셋에는 R = 1, S = 0이 필요하다. 00은 유지이며 11은 금지다.",
          "source": "기출형"
        },
        {
          "id": "cs-seq-circuit-q3",
          "q": "이진 부호화로 mod-10 카운터를 만들 때 최소 플립플롭 수는?",
          "options": [
            "4",
            "3",
            "5",
            "10"
          ],
          "answer": 0,
          "exp": "3개는 8개 상태만 표현하지만 4개는 16개 상태를 표현한다. 10개를 각각 별도의 비트로 나타낼 필요는 없다.",
          "source": "기출형"
        },
        {
          "id": "cs-seq-circuit-q4",
          "q": "동기 카운터의 특징은?",
          "options": [
            "각 출력이 다음 단계의 클록이 된다.",
            "모든 플립플롭을 서로 다른 주파수에 연결한다.",
            "모든 플립플롭에 공통 클록을 준다.",
            "플립플롭에 클록을 연결하지 않는다."
          ],
          "answer": 2,
          "exp": "동기 카운터에서는 각 단계가 공통 클록의 같은 에지에 반응한다. 앞 단계 출력을 다음 클록으로 쓰는 것은 비동기 리플 방식이다.",
          "source": "기출형"
        },
        {
          "id": "cs-seq-circuit-q5",
          "q": "T 플립플롭으로 Q = 0에서 Q+ = 1의 전이를 얻으려면?",
          "options": [
            "T = 0",
            "T = 1",
            "T = 0 또는 1",
            "T 입력 없이 가능"
          ],
          "answer": 1,
          "exp": "T = 1이면 현재 상태를 반전한다. T = 0이면 Q가 그대로 유지된다.",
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
          "id": "cs-seq-circuit-ox1",
          "q": "인에이블이 활성인 래치는 해당 레벨 동안 입력 변화에 반응한다.",
          "answer": "O",
          "exp": "래치는 레벨 감응 소자다. 에지 트리거 플립플롭은 지정된 에지에서 입력을 반영한다.",
          "source": "기출형"
        },
        {
          "id": "cs-seq-circuit-ox2",
          "q": "D 플립플롭의 다음 상태는 현재 상태의 보수로 항상 정해진다.",
          "answer": "X",
          "exp": "D 플립플롭의 다음 상태는 활성 에지에서의 D 입력이다. 현재 상태를 항상 뒤집으려면 토글 동작을 사용한다.",
          "source": "기출형"
        },
        {
          "id": "cs-seq-circuit-ox3",
          "q": "JK의 여기표에서 0에서 1로 바꾸려면 J = 1이고 K는 어느 값이어도 된다.",
          "answer": "O",
          "exp": "Q = 0이면 다음 상태 식 JQ′ + K′Q는 J가 된다. K는 이 전이에 영향을 주지 않는다.",
          "source": "기출형"
        },
        {
          "id": "cs-seq-circuit-ox4",
          "q": "3개의 플립플롭으로 mod-10 이진 카운터를 구성할 수 있다.",
          "answer": "X",
          "exp": "3개의 플립플롭이 표현하는 상태는 최대 8개다. 10개 상태를 표현하려면 최소 4개가 필요하다.",
          "source": "기출형"
        },
        {
          "id": "cs-seq-circuit-ox5",
          "q": "비동기 리플 카운터에서 각 자리의 상태 변화는 단계별로 전파될 수 있다.",
          "answer": "O",
          "exp": "한 단계의 출력 에지가 다음 단계의 클록이 된다. 각 소자의 전파 지연이 더해질 수 있다.",
          "source": "기출형"
        },
        {
          "id": "cs-seq-circuit-ox6",
          "q": "시프트 레지스터는 직렬 입력을 병렬 출력으로 바꿀 수 없다.",
          "answer": "X",
          "exp": "직렬로 들어오는 비트를 클록마다 다른 자리에 저장할 수 있다. 각 자리 출력을 함께 읽으면 병렬 출력이 된다.",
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
          "id": "cs-seq-circuit-m1",
          "title": "레벨과 에지",
          "text": "래치는 [[레벨]], 에지 트리거 플립플롭은 [[에지]]에 반응한다."
        },
        {
          "id": "cs-seq-circuit-m2",
          "title": "JK",
          "text": "J = K = 1이면 [[토글]]한다."
        },
        {
          "id": "cs-seq-circuit-m3",
          "title": "최소 플립플롭",
          "text": "mod-N 이진 카운터에는 최소 [[⌈log_{2}N⌉]]개가 필요하다."
        },
        {
          "id": "cs-seq-circuit-m4",
          "title": "카운터 클록",
          "text": "동기는 [[공통 클록]], 비동기 리플은 [[앞 단계 출력]]을 사용한다."
        }
      ]
    }
  ]
};
