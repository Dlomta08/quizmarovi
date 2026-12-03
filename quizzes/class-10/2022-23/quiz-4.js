quizData = [
  // 1
  {
    question: "იპოვეთ ჯამის მნიშვნელობა: $(2𝑎 + 𝑏)^5 + (2𝑎 − 𝑏)^5$",
    options: [
      "$32𝑎^5 − 80𝑎^4 + 80𝑎^3 + 10𝑎$", 
      "$32𝑎^5$", 
      "$64𝑎^5 + 160𝑎^3 + 20𝑎$", 
      "$10𝑎𝑏^4$", 
      "$64𝑎^5 + 160𝑎^3𝑏^2 + 20𝑎𝑏^4$", 
      "$32𝑎^5 − 160𝑎^4𝑏 + 80𝑎^3𝑏^2 + 10𝑎𝑏^4$"
    ],
    correct: 4,
    solution: "ბინომის ფორმულით კენტი ხარისხის $b$-იანი წევრები ბათილდება, ლუწები ორმაგდება:<br><br>$2\\left[(2a)^5 + C_5^2(2a)^3b^2 + C_5^4(2a)b^4\\right] = 64a^5 + 160a^3b^2 + 20ab^4$.<br><br><strong>პასუხი:</strong> ე) $64a^5 + 160a^3b^2 + 20ab^4$.",
    tags: [],
    area: "prob-stats",
    topics: ["binomial"],
    grade: 10,
    difficulty: 1,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // 2
  {
    question: "სივრცეში მოცემულია სამი წერტილი $𝐴(−1; 2; 4)$, $𝐵(2;−3; 0)$ და $𝐶(0; 0; −1)$. იპოვეთ სკალარული ნამრავლი $(\\vec{𝐴𝐵} + \\vec{𝐵𝐶}) \\cdot \\vec{𝐵𝐶}$.",
    options: ["$2$", "$-2$", "$0$", "$-3$", "$-1$", "$3$"],
    correct: 3,
    solution: "$\\vec{AB} + \\vec{BC} = \\vec{AC} = (1; -2; -5)$, $\\vec{BC} = (-2; 3; -1)$.<br><br>$-2 - 6 + 5 = -3$.<br><br><strong>პასუხი:</strong> დ) $-3$.",
    tags: [],
    area: "geometry",
    topics: ["dot-product","vectors"],
    grade: 10,
    difficulty: 1,
    type: ["compute"],
    method: ["vectors","coordinates"],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // 3
  {
    question: "რომელი ფუნქციის გრაფიკი მიიღება $𝑦 = −2𝑥 − 4$ ფუნქციის გრაფიკის ღერძული სიმეტრიით $𝑦 = −𝑥$ წრფის გრაფიკის მიმართ?",
    options: [
      "$𝑦 = 0{,}5𝑥 − 2$", 
      "$𝑦 = −0{,}5𝑥 + 2$", 
      "$𝑦 = 2𝑥 + 4$", 
      "$𝑦 = −4𝑥 + 2$", 
      "$𝑦 = 4𝑥 + 2$", 
      "$𝑦 = −𝑥 + 2$"
    ],
    correct: 1,
    solution: "$y = -x$ წრფის მიმართ სიმეტრია $(x; y) \\to (-y; -x)$. $y = -2x - 4$-ში $x$-ის ნაცვლად $-Y$-ს, $y$-ის ნაცვლად $-X$-ს ჩავსვამთ: $-X = 2Y - 4$.<br><br>$Y = -0{,}5X + 2$.<br><br><strong>პასუხი:</strong> ბ) $y = −0{,}5x + 2$.",
    tags: [],
    area: "algebra",
    topics: ["linear-func"],
    grade: 10,
    difficulty: 1,
    type: ["graph"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // 4
  {
    question: "სივრცეში მოცემულია სამი წერტილი $𝐴(−1; 2; 4)$, $𝐵(2;−3; 0)$ და $𝐶(0; 0; −1)$. იპოვეთ კუთხის კოსინუსი $\\vec{𝐵𝐴}$ და $\\vec{𝑂𝐶}$ ვექტორებს შორის. ($𝑂$ კოორდინატთა სათავეა)",
    options: ["$−0{,}4\\sqrt{3}$", "$0{,}4\\sqrt{3}$", "$−0{,}2\\sqrt{2}$", "$0{,}2\\sqrt{3}$", "$0{,}4$", "$−0{,}4\\sqrt{2}$"],
    correct: 5,
    solution: "$\\vec{BA} = (-3; 5; 4)$, $|\\vec{BA}| = 5\\sqrt{2}$; $\\vec{OC} = (0; 0; -1)$.<br><br>$\\cos\\varphi = \\dfrac{-4}{5\\sqrt{2}} = -0{,}4\\sqrt{2}$.<br><br><strong>პასუხი:</strong> ვ) $−0{,}4\\sqrt{2}$.",
    tags: [],
    area: "geometry",
    topics: ["vectors"],
    grade: 10,
    difficulty: 1,
    type: ["compute"],
    method: ["vectors","coordinates"],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // 5
  {
    question: "ვაგორებთ ორ სტანდარტულ კამათელს. იპოვეთ პირობითი ალბათობა იმისა, რომ მოსული ქულების ჯამი $3$-ის ჯერადია, თუ ცნობილია, რომ მოსული ქულები ერთმანეთისგან $1$-ით განსხვავდება?",
    options: ["$0{,}1$", "$0{,}2$", "$0{,}3$", "$0{,}5$", "$0{,}4$", "$0{,}6$"],
    correct: 4,
    solution: "$1$-ით განსხვავებული წყვილები: $10$ (ხუთი მეზობელი წყვილი, ორ რიგში). მათგან ჯამი $3$-ის ჯერადია $(1; 2)$, $(2; 1)$, $(4; 5)$, $(5; 4)$ წყვილებისთვის.<br><br>$\\dfrac{4}{10} = 0{,}4$.<br><br><strong>პასუხი:</strong> ე) $0{,}4$.",
    tags: [],
    area: "prob-stats",
    topics: ["probability","divisibility"],
    grade: 10,
    difficulty: 1,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // 6
  {
    question: "სივრცეში მოცემულია სამი წერტილი $𝐴(−1; 2; 4)$, $𝐵(2;−3; 0)$ და $𝐶(0; 0; −1)$. იპოვეთ $[\\vec{𝐴𝐵} × \\vec{𝐴𝐶}]$ ვექტორული ნამრავლით მიღებული ვექტორის კოორდინატები. $[\\vec{i} × \\vec{j}] = \\vec{k}$",
    options: [
      "$(17; 11; 1)$", 
      "$(17; −11; −1)$", 
      "$(17; 11; −1)$", 
      "$(-17; 11; 1)$", 
      "$(-17; 11; −1)$", 
      "$(-17; -11; -1)$"
    ],
    correct: 2,
    solution: "$\\vec{AB} = (3; -5; -4)$, $\\vec{AC} = (1; -2; -5)$.<br><br>$\\left((-5)(-5) - (-4)(-2);\\ (-4) \\cdot 1 - 3(-5);\\ 3(-2) - (-5) \\cdot 1\\right) = (17; 11; -1)$.<br><br><strong>პასუხი:</strong> გ) $(17; 11; −1)$.",
    tags: [],
    area: "geometry",
    topics: ["vectors"],
    grade: 10,
    difficulty: 1,
    type: ["compute"],
    method: ["vectors","coordinates"],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // 7
  {
    question: "ყუთში $4$ შავი, $5$ თეთრი და $5$ წითელი ბურთია. შემთხვევით ვიღებთ $6$ ბურთს (ყველა ბურთი თანაბრად მოსალოდნელია). იპოვეთ ალბათობა იმისა, რომ ამოღებულებში თითოეული ფერის $2$ ბურთი იქნება?",
    options: [
      "$\\frac{201}{1000}$", 
      "$\\frac{101}{1000}$", 
      "$\\frac{201}{1001}$", 
      "$\\frac{200}{1001}$", 
      "$\\frac{100}{2001}$", 
      "$\\frac{101}{2001}$"
    ],
    correct: 3,
    solution: "$\\dfrac{C_4^2 \\cdot C_5^2 \\cdot C_5^2}{C_{14}^6} = \\dfrac{6 \\cdot 10 \\cdot 10}{3003} = \\dfrac{200}{1001}$.<br><br><strong>პასუხი:</strong> დ) $\\frac{200}{1001}$.",
    tags: [],
    area: "prob-stats",
    topics: ["probability"],
    grade: 10,
    difficulty: 1,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // 8
  {
    question: "მოცემულია $ABC A_1B_1C_1$ სამკუთხა პრიზმი ($𝐴𝐵𝐶$ ფუძით). ცნობილია, რომ ამ პრიზმის სიმაღლე $𝐴𝐴_1 = 2$. ასევე ცნობილია, რომ ვექტორული ნამრავლი $[\\vec{𝐴𝐵} × \\vec{𝐴𝐶}]$ ტოლია $\\vec{𝐴𝐴_1}$ ვექტორის. იპოვეთ პრიზმის მოცულობა.",
    options: ["$1$", "$2$", "$3$", "$4$", "$5$", "$6$"],
    correct: 1,
    solution: "$[\\vec{AB} \\times \\vec{AC}]$ ფუძის მართობულია და მისი სიგრძე ფუძის ორმაგი ფართობია: $2S = |\\vec{AA_1}| = 2$, $S = 1$. ამიტომ $AA_1$ ფუძის მართობულია და სიმაღლეა.<br><br>$V = 1 \\cdot 2 = 2$.<br><br><strong>პასუხი:</strong> ბ) $2$.",
    tags: [],
    area: "prob-stats",
    topics: ["combinatorics","prism","vectors"],
    grade: 10,
    difficulty: 1,
    type: ["compute"],
    method: ["vectors"],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // 9
  {
    question: "იპოვეთ $\\sqrt{4𝑥 − 4} > 𝑥$ უტოლობის ამონახსნთა სიმრავლე.",
    options: ["$(0; 1)$", "$(−∞; 0)$", "$(−∞; 0]$", "$(0; 4)$", "$(−1; 0)$", "∅"],
    correct: 5,
    solution: "$x \\ge 1$, ორივე მხარე დადებითია: $4x - 4 > x^2$, $(x - 2)^2 < 0$ — შეუძლებელია.<br><br><strong>პასუხი:</strong> ვ) ∅.",
    tags: [],
    area: "algebra",
    topics: ["square-roots"],
    grade: 10,
    difficulty: 1,
    type: ["solve"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // 10
  {
    question: "$ABCD$ ტრაპეციაში დიდი $AD$ ფუძე $2$-ჯერ მეტია სიგრძით მცირე $BC$ ფუძეზე. $M$ წერტილი $AC$ დიაგონალის შუა წერტილია, ხოლო $N$ წერტილი კი $BD$ დიაგონალის შუა წერტილი. გამოსახეთ $\\vec{MN}$ ვექტორი $\\vec{AD} = 𝑎$ ვექტორის საშუალებით.",
    options: ["$0{,}2𝑎$", "$0{,}5𝑎$", "$0{,}25𝑎$", "$−0{,}2𝑎$", "$−0{,}5𝑎$", "$−0{,}25𝑎$"],
    correct: 2,
    solution: "$A$ სათავეა, $\\vec{AB} = \\vec{b}$, $\\vec{AC} = \\vec{b} + \\dfrac{\\vec{a}}{2}$. $\\vec{AM} = \\dfrac{\\vec{b}}{2} + \\dfrac{\\vec{a}}{4}$, $\\vec{AN} = \\dfrac{\\vec{b} + \\vec{a}}{2}$.<br><br>$\\vec{MN} = \\dfrac{\\vec{a}}{4}$.<br><br><strong>პასუხი:</strong> გ) $0{,}25a$.",
    tags: [],
    area: "geometry",
    topics: ["trapezoid","vectors"],
    grade: 10,
    difficulty: 2,
    type: ["compute"],
    method: ["vectors"],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
    // 11
  {
    question: "დაადგინეთ $\\frac{1}{𝑥} > \\sqrt{𝑥}$ უტოლობის ამონახსნთა სიმრავლე.",
    options: ["$(0; 1)$", "$(−∞; 0)$", "$(−∞; 0]$", "$(0; 4)$", "$(−1; 0)$", "∅"],
    correct: 0,
    solution: "$x > 0$: $1 > x\\sqrt{x} = x^{\\frac{3}{2}}$, $x < 1$.<br><br><strong>პასუხი:</strong> ა) $(0; 1)$.",
    tags: [],
    area: "algebra",
    topics: ["interval-method"],
    grade: 10,
    difficulty: 2,
    type: ["solve"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // 12
  {
    question: "იპოვეთ სივრცეში მოცემული $\\vec{v} = 2\\vec{i} − 3\\vec{j} + \\vec{k}$ ვექტორის სიგრძე, თუ $\\vec{i}, \\vec{j}$ და $\\vec{k}$ ვექტორები შესაბამისად $OX$, $OY$ და $OZ$ ღერძების მიმმართველი ერთეულოვანი ვექტორებია.",
    options: ["$\\sqrt{10}$", "$\\sqrt{8}$", "$\\sqrt{14}$", "$\\sqrt{13}$", "$\\sqrt{15}$", "$2\\sqrt{3}$"],
    correct: 2,
    solution: "$|\\vec{v}| = \\sqrt{2^2 + 3^2 + 1^2} = \\sqrt{14}$.<br><br><strong>პასუხი:</strong> გ) $\\sqrt{14}$.",
    tags: [],
    area: "geometry",
    topics: ["vectors"],
    grade: 10,
    difficulty: 2,
    type: ["compute"],
    method: ["vectors"],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // 13
  {
    question: "ცნობილია, რომ $x \\in [0; 5]$, $y \\in [0; 5]$. ასევე ვიცით, რომ $x + y \\in [3; 7]$. იპოვეთ $2x + 4y$ გამოსახულების მაქსიმალური შესაძლო მნიშვნელობა.",
    options: ["$30$", "$12$", "$10$", "$18$", "$20$", "$24$"],
    correct: 5,
    solution: "$2x + 4y = 2(x + y) + 2y \\le 2 \\cdot 7 + 2 \\cdot 5 = 24$, ტოლობა $x = 2$, $y = 5$-ზე.<br><br><strong>პასუხი:</strong> ვ) $24$.",
    tags: [],
    area: "algebra",
    topics: ["max-min"],
    grade: 10,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // 14
  {
    question: "$\\vec{a}$ და $\\vec{b}$ ურთიერთმართობული ვექტორებია. თითოეულის სიგრძე ერთის ტოლია. იპოვეთ $2\\vec{a} + \\vec{b}$ და $\\vec{b} − \\vec{a}$ ვექტორებს შორის კუთხის კოსინუსი.",
    options: ["$0{,}2\\sqrt{5}$", "$−0{,}2\\sqrt{5}$", "$0{,}2\\sqrt{3}$", "$−0{,}2\\sqrt{3}$", "$−0{,}1\\sqrt{10}$", "$0{,}2\\sqrt{10}$"],
    correct: 4,
    solution: "ორთონორმირებულ ბაზისში: $(2; 1)$ და $(-1; 1)$. $\\cos\\varphi = \\dfrac{-2 + 1}{\\sqrt{5}\\sqrt{2}} = -\\dfrac{1}{\\sqrt{10}} = -0{,}1\\sqrt{10}$.<br><br><strong>პასუხი:</strong> ე) $−0{,}1\\sqrt{10}$.",
    tags: [],
    area: "geometry",
    topics: ["vectors"],
    grade: 10,
    difficulty: 2,
    type: ["compute"],
    method: ["vectors"],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // 15
  {
    question: "რამდენი განსხვავებული გზითაა შესაძლებელი ერთ მწკრივში ჩამოწერილი $6$ სიმბოლოს გადანაცვლებით განსხვავებული წყობების მიღება, თუ ეს სიმბოლოებია: $A; A; B; B; B; C$. (ერთნაირი სიმბოლოების ერთმანეთთან გადანაცვლება არ გვაძლევს ახალ წყობას)",
    options: ["$60$", "$120$", "$360$", "$240$", "$600$", "$720$"],
    correct: 0,
    solution: "$\\dfrac{6!}{2! \\cdot 3! \\cdot 1!} = \\dfrac{720}{12} = 60$.<br><br><strong>პასუხი:</strong> ა) $60$.",
    tags: [],
    area: "prob-stats",
    topics: ["combinatorics"],
    grade: 10,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // 16
  {
    question: "$y = −2x + 6$ ფუნქციის გრაფიკი მოაბრუნეს საათის ისრის მოძრაობის მიმართულებით $(3; 0)$ წერტილის ირგვლივ $45^{\\circ}$-იანი კუთხით. რომელი ფუნქციის გრაფიკი მიიღება?",
    options: ["$y = 2x − 8$", "$y = x − 1$", "$y = 4x − 10$", "$y = 3x − 9$", "$y = 4x − 16$", "$y = 4x − 12$"],
    correct: 3,
    solution: "წრფე $(3; 0)$-ზე გადის, ამიტომ მობრუნებულიც მასზე გაივლის. საათის ისრის მიმართულებით მობრუნება კუთხეს $45^\\circ$-ით ამცირებს: $k = \\dfrac{-2 - 1}{1 + (-2)} = 3$.<br><br>$y = 3(x - 3) = 3x - 9$.<br><br><strong>პასუხი:</strong> დ) $y = 3x − 9$.",
    tags: [],
    area: "algebra",
    topics: ["linear-func"],
    grade: 10,
    difficulty: 2,
    type: ["graph"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // 17
  {
    question: "რამდენი ოთხნიშნა რიცხვი შედგება მხოლოდ კენტი ციფრებით, თუ ცნობილია, რომ რიცხვში ციფრები არა კლებადობითაა დალაგებული. (ნებისმიერი მომდევნო ციფრი წინაზე არა ნაკლებია).",
    options: ["$100$", "$45$", "$60$", "$105$", "$55$", "$70$"],
    correct: 5,
    solution: "არაკლებადი რიცხვი ცალსახად განისაზღვრება იმით, რამდენჯერ შედის მასში თითოეული კენტი ციფრი $1, 3, 5, 7, 9$. ეს ჯუფდებაა განმეორებით: $C_{5 + 4 - 1}^4 = C_8^4 = 70$.<br><br><strong>პასუხი:</strong> ვ) $70$.",
    tags: [],
    area: "algebra",
    topics: ["function-props"],
    grade: 10,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // 18
  {
    question: "რამდენი ამონახსნი აქვს $[−10; 10]$ სიმრავლეში $\\sqrt{\\cos x} = \\sqrt{2} \\cdot \\cos x$ განტოლებას?",
    options: ["$2$", "$4$", "$6$", "$8$", "$10$", "$12$"],
    correct: 5,
    solution: "$\\cos x \\ge 0$; კვადრატში აყვანით $\\cos x = 2\\cos^2 x$: $\\cos x = 0$ ან $\\cos x = \\dfrac{1}{2}$.<br><br>$[-10; 10]$-ში $x = \\dfrac{\\pi}{2} + \\pi k$ — $6$ ამონახსნი ($k = -3, \\ldots, 2$), $x = \\pm\\dfrac{\\pi}{3} + 2\\pi k$ — $6$ ამონახსნი ($k = -1, 0, 1$).<br><br><strong>პასუხი:</strong> ვ) $12$.",
    tags: [],
    area: "algebra",
    topics: ["trig-eq"],
    grade: 10,
    difficulty: 3,
    type: ["solve"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // 19
  {
    question: "გვაქვს ოთხი სტანდარტული კამათელი. ერთი ყვითელი და სამი წითელი. ჯერ ვაგორებთ ყვითელ კამათელს. თუ მოვიდა $3$-ის ჯერადი ქულა მაშინ ვაგორებთ სამივე წითელ კამათელს. თუ არა და ვაგორებთ მხოლოდ ორ წითელ კამათელს. ბოლოს ერთმანეთზე ვამრავლებთ წითელ კამათლებზე მოსულ ქულებს. იპოვეთ ალბათობა იმისა, რომ მივიღებთ ნამრავლში ლუწ რიცხვს.",
    options: [
      "$\\frac{19}{24}$", 
      "$\\frac{17}{24}$", 
      "$\\frac{23}{24}$", 
      "$\\frac{11}{24}$", 
      "$\\frac{15}{24}$", 
      "$\\frac{12}{24}$"
    ],
    correct: 0,
    solution: "ნამრავლი კენტია, როცა ყველა წითელი კენტია. $\\dfrac{1}{3}$ ალბათობით სამი კამათელია: ლუწი ნამრავლი $1 - \\dfrac{1}{8} = \\dfrac{7}{8}$. $\\dfrac{2}{3}$ ალბათობით ორი: $1 - \\dfrac{1}{4} = \\dfrac{3}{4}$.<br><br>$\\dfrac{1}{3} \\cdot \\dfrac{7}{8} + \\dfrac{2}{3} \\cdot \\dfrac{3}{4} = \\dfrac{7}{24} + \\dfrac{12}{24} = \\dfrac{19}{24}$.<br><br><strong>პასუხი:</strong> ა) $\\frac{19}{24}$.",
    tags: [],
    area: "prob-stats",
    topics: ["probability","divisibility"],
    grade: 10,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // 20
  {
    question: "გამოთვალეთ $C_{10}^{0} − 2 \\cdot C_{10}^{1} + 4 \\cdot C_{10}^{2} − 8 \\cdot C_{10}^{3} + \\cdots + 2^{10} \\cdot C_{10}^{10}$ გამოსახულების მნიშვნელობა.",
    options: ["$1$", "$2$", "$3$", "$4$", "$5$", "$6$"],
    correct: 0,
    solution: "ბინომის ფორმულით ეს $(1 - 2)^{10} = 1$.<br><br><strong>პასუხი:</strong> ა) $1$.",
    tags: [],
    area: "prob-stats",
    topics: ["combinatorics","powers"],
    grade: 10,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // 21
  {
    question: "ერთდროულად ვაგდებთ სამ სტანდარტულ მონეტას. თუ სამივე მონეტაზე ერთნაირი შედეგი დადგება (სამივეზე საფასური ან სამივეზე გერბი) მაშინ ვატრიალებ რულეტს, რომელზეც მოგების ალბათობაა $0{,}8$. თუ არ დადგა სამივე მონეტაზე ერთნაირი შედეგი, მაშინ ვატრიალებ რულეტს, სადაც მოგების ალბათობაა $0{,}2$. ჩავატარეთ ექსპერიმენტი ამ წესით და რულეტზე მოვიგეთ. რა არის იმის ალბათობა, რომ სამივე მონეტაზე ერთნაირი შედეგი დადგა?",
    options: [
      "$\\frac{2}{7}$", 
      "$\\frac{3}{7}$", 
      "$\\frac{4}{7}$", 
      "$\\frac{5}{7}$", 
      "$\\frac{1}{7}$", 
      "$\\frac{6}{7}$"
    ],
    correct: 2,
    solution: "$P(\\text{ერთნაირი}) = \\dfrac{2}{8} = \\dfrac{1}{4}$. $P(\\text{მოგება}) = \\dfrac{1}{4} \\cdot 0{,}8 + \\dfrac{3}{4} \\cdot 0{,}2 = 0{,}35$.<br><br>ბაიესის ფორმულით $\\dfrac{0{,}2}{0{,}35} = \\dfrac{4}{7}$.<br><br><strong>პასუხი:</strong> გ) $\\frac{4}{7}$.",
    tags: [],
    area: "prob-stats",
    topics: ["probability"],
    grade: 10,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // 22
  {
    question: "რომელი ფუნქციის გრაფიკში გარდაიქმნება $y = 3x^2$ ფუნქციის გრაფიკი სათავის მიმართ ჰომოთეტიით, ჰომოთეტიის კოეფიციენტით $k = −2$.",
    options: [
      "$y = 3x^2$", 
      "$y = 1{,}5x^2$", 
      "$y = −3x^2$", 
      "$y = −9x^2$", 
      "$y = −6x^2$", 
      "$y = −1{,}5x^2$"
    ],
    correct: 5,
    solution: "ჰომოთეტია $(x; y) \\to (-2x; -2y)$. $Y = -2y = -6x^2$, $x = -\\dfrac{X}{2}$: $Y = -\\dfrac{6X^2}{4} = -1{,}5X^2$.<br><br><strong>პასუხი:</strong> ვ) $y = −1{,}5x^2$.",
    tags: [],
    area: "geometry",
    topics: ["similar-figures","quadratic-func"],
    grade: 10,
    difficulty: 3,
    type: ["graph"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // 23
  {
    question: "რამდენი ამონახსნი აქვს $\\sqrt{4 − x^2} \\cdot (2x^2 + 4x + 1) \\cdot \\sin(2x) = 0$ განტოლებას?",
    options: ["$3$", "$5$", "$7$", "$9$", "$11$", "$13$"],
    correct: 2,
    solution: "განსაზღვრის არე $[-2; 2]$. ფესვები: $x = \\pm 2$; $x = -1 \\pm \\dfrac{\\sqrt{2}}{2}$ (ორივე არეშია); $\\sin 2x = 0$: $x = 0, \\pm\\dfrac{\\pi}{2}$.<br><br>სულ $7$ განსხვავებული ამონახსნი.<br><br><strong>პასუხი:</strong> გ) $7$.",
    tags: [],
    area: "algebra",
    topics: ["trig-eq"],
    grade: 10,
    difficulty: 3,
    type: ["solve"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // 24
  {
    question: "ტოლფერდა სამკუთხედის სიმაღლეა $4$, ხოლო მისი ფუძეა $6$. სიმაღლის შუა წერტილზე და ფუძის ერთ-ერთ წვეროზე გავლებული წრფე რა შეფარდებით გადაკვეთს სამკუთხედის ფერდს ფუძის მხრიდან?",
    options: ["$1:3$", "$2:3$", "$2:5$", "$7:3$", "$5:2$", "$2:1$"],
    correct: 5,
    solution: "$H(0; 0)$, $A(-3; 0)$, $C(3; 0)$, $B(0; 4)$, სიმაღლის შუაწერტილი $(0; 2)$. $A$-ზე და $(0; 2)$-ზე გამავალი წრფე: $y = \\dfrac{2}{3}(x + 3)$; $BC$: $y = 4 - \\dfrac{4}{3}x$.<br><br>გადაკვეთა $\\left(1; \\frac{8}{3}\\right)$, ამიტომ $CP : PB = (3 - 1) : 1 = 2 : 1$.<br><br><strong>პასუხი:</strong> ვ) $2:1$.",
    tags: [],
    area: "geometry",
    topics: ["isosceles"],
    grade: 10,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // 25
  {
    question: "სივრცეში მოცემულია ორი წერტილი $A(\\sqrt{x}; 0; 5)$ და $B(0; \\frac{2}{\\sqrt{x}}; 5)$. მინიმუმ რა მანძილი შეიძლება იყოს ამ ორ წერტილს შორის?",
    options: ["$2$", "$4$", "$6$", "$8$", "$10$", "$12$"],
    correct: 0,
    solution: "$AB^2 = x + \\dfrac{4}{x} \\ge 2\\sqrt{4} = 4$, ტოლობა $x = 2$-ზე.<br><br>უმცირესი მანძილი $2$.<br><br><strong>პასუხი:</strong> ა) $2$.",
    tags: [],
    area: "algebra",
    topics: ["square-roots"],
    grade: 10,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  }
];
