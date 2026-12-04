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
    solution: "ჯამში $b$-ს კენტი ხარისხები იკვეცება, ლუწი კი ორმაგდება: $2\\left[(2a)^5 + C_5^2(2a)^3b^2 + C_5^4(2a)b^4\\right] = 2\\left[32a^5 + 80a^3b^2 + 10ab^4\\right]$.<br><br>$= 64a^5 + 160a^3b^2 + 20ab^4$.<br><br><strong>პასუხი:</strong> ე) $64𝑎^5 + 160𝑎^3𝑏^2 + 20𝑎𝑏^4$.",
    tags: [],
    area: "algebra",
    topics: [],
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
    solution: "$y = -x$ წრფის მიმართ სიმეტრია: $(x; y) \\to (-y; -x)$. ახალ გრაფიკზე $(x; y)$, თუ $(-y; -x)$ ძველზეა: $-x = 2y - 4$, $y = -0{,}5x + 2$.<br><br><strong>პასუხი:</strong> ბ) $𝑦 = −0{,}5𝑥 + 2$.",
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
    solution: "$\\vec{BA} = (-3; 5; 4)$, $|\\vec{BA}| = 5\\sqrt{2}$; $\\vec{OC} = (0; 0; -1)$.<br><br>$\\cos φ = \\dfrac{-4}{5\\sqrt{2}} = -0{,}4\\sqrt{2}$.<br><br><strong>პასუხი:</strong> ვ) $−0{,}4\\sqrt{2}$.",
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
    solution: "$1$-ით განსხვავებული წყვილი $10$-ია. მათგან ჯამი $3$-ის ჯერადია: $(1;2), (2;1)$ (ჯამი $3$) და $(4;5), (5;4)$ (ჯამი $9$).<br><br>$P = \\dfrac{4}{10} = 0{,}4$.<br><br><strong>პასუხი:</strong> ე) $0{,}4$.",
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
    solution: "$\\vec{AB} = (3; -5; -4)$, $\\vec{AC} = (1; -2; -5)$.<br><br>$[\\vec{AB} \\times \\vec{AC}] = (25 - 8;\\ -4 + 15;\\ -6 + 5) = (17; 11; -1)$.<br><br><strong>პასუხი:</strong> გ) $(17; 11; −1)$.",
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
    solution: "ყველა არჩევანი: $C_{14}^6 = 3003$. ხელსაყრელი: $C_4^2 \\cdot C_5^2 \\cdot C_5^2 = 6 \\cdot 10 \\cdot 10 = 600$.<br><br>$P = \\dfrac{600}{3003} = \\dfrac{200}{1001}$.<br><br><strong>პასუხი:</strong> დ) $\\frac{200}{1001}$.",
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
    solution: "$|[\\vec{AB} \\times \\vec{AC}]| = 2S_{ABC}$, ხოლო ეს ვექტორი ფუძის მართობულია და $\\vec{AA_1}$-ის ტოლია: $2S_{ABC} = 2$, $S_{ABC} = 1$, პრიზმა მართია, სიმაღლე $2$.<br><br>$V = 1 \\cdot 2 = 2$.<br><br><strong>პასუხი:</strong> ბ) $2$.",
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
    solution: "$x \\ge 1$ (განსაზღვრის არე), ამიტომ $x > 0$ და კვადრატში აყვანა შეიძლება: $4x - 4 > x^2$, $(x - 2)^2 < 0$ — შეუძლებელია.<br><br><strong>პასუხი:</strong> ვ) ∅.",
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
    solution: "$\\vec{MN} = \\dfrac{\\vec{B} + \\vec{D}}{2} - \\dfrac{\\vec{A} + \\vec{C}}{2} = \\dfrac{\\vec{AD} - \\vec{BC}}{2} = \\dfrac{1}{2}\\left(a - \\dfrac{a}{2}\\right) = 0{,}25a$.<br><br><strong>პასუხი:</strong> გ) $0{,}25𝑎$.",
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
    solution: "$x > 0$: $1 > x\\sqrt{x} = x^{3/2}$, $x < 1$.<br><br><strong>პასუხი:</strong> ა) $(0; 1)$.",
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
    solution: "$|\\vec{v}| = \\sqrt{4 + 9 + 1} = \\sqrt{14}$.<br><br><strong>პასუხი:</strong> გ) $\\sqrt{14}$.",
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
    solution: "$2x + 4y = 2(x + y) + 2y \\le 2 \\cdot 7 + 2 \\cdot 5 = 24$; მიიღწევა $x = 2$, $y = 5$-ზე.<br><br><strong>პასუხი:</strong> ვ) $24$.",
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
    solution: "$(2\\vec{a} + \\vec{b}) \\cdot (\\vec{b} - \\vec{a}) = -2 + 1 = -1$; სიგრძეები $\\sqrt{5}$ და $\\sqrt{2}$.<br><br>$\\cos φ = -\\dfrac{1}{\\sqrt{10}} = -0{,}1\\sqrt{10}$.<br><br><strong>პასუხი:</strong> ე) $−0{,}1\\sqrt{10}$.",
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
    solution: "გადანაცვლებები განმეორებით: $\\dfrac{6!}{2! \\cdot 3! \\cdot 1!} = 60$.<br><br><strong>პასუხი:</strong> ა) $60$.",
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
    solution: "წრფე გადის $(3; 0)$-ზე, დახრის კუთხე $θ = 180° - \\arctan 2$. საათის ისრით $45°$-ით მობრუნებისას: $\\tan(θ - 45°) = \\dfrac{-2 - 1}{1 + (-2) \\cdot 1} = 3$.<br><br>$y = 3(x - 3) = 3x - 9$.<br><br><strong>პასუხი:</strong> დ) $y = 3x − 9$.",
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
    solution: "არაკლებადი ოთხნიშნა ჩანაწერი $5$ კენტი ციფრით ცალსახად განისაზღვრება ციფრების ნაკრებით (განმეორებით): $C_{5+4-1}^4 = C_8^4 = 70$.<br><br><strong>პასუხი:</strong> ვ) $70$.",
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
    solution: "$\\cos x \\ge 0$, კვადრატში: $\\cos x = 2\\cos^2 x$, $\\cos x = 0$ ან $\\dfrac{1}{2}$.<br><br>$[-10; 10]$-ში: $\\cos x = 0$ — $x = \\frac{\\pi}{2} + \\pi k$, $k = -3, \\ldots, 2$ ($6$); $\\cos x = \\frac{1}{2}$ — $x = \\pm\\frac{\\pi}{3} + 2\\pi k$, $k = -1, 0, 1$ თითოეულისთვის ($6$).<br><br>სულ $12$.<br><br><strong>პასუხი:</strong> ვ) $12$.",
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
    solution: "$P(\\text{3-ის ჯერადი}) = \\frac{1}{3}$ — სამი წითელი, ლუწი ნამრავლი $1 - \\frac{1}{8} = \\frac{7}{8}$; სხვა შემთხვევაში ორი წითელი — $1 - \\frac{1}{4} = \\frac{3}{4}$.<br><br>$\\dfrac{1}{3} \\cdot \\dfrac{7}{8} + \\dfrac{2}{3} \\cdot \\dfrac{3}{4} = \\dfrac{7}{24} + \\dfrac{12}{24} = \\dfrac{19}{24}$.<br><br><strong>პასუხი:</strong> ა) $\\frac{19}{24}$.",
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
    solution: "ბინომის ფორმულა: $\\sum C_{10}^k(-2)^k = (1 - 2)^{10} = 1$.<br><br><strong>პასუხი:</strong> ა) $1$.",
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
    solution: "$P(\\text{ერთნაირი}) = \\frac{2}{8} = \\frac{1}{4}$. $P(\\text{მოგება}) = \\frac{1}{4} \\cdot 0{,}8 + \\frac{3}{4} \\cdot 0{,}2 = 0{,}35$.<br><br>ბაიესი: $\\dfrac{0{,}2}{0{,}35} = \\dfrac{4}{7}$.<br><br><strong>პასუხი:</strong> გ) $\\frac{4}{7}$.",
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
    solution: "ჰომოთეტია: $(x; y) \\to (-2x; -2y)$. $X = -2x$, $Y = -2y = -6x^2 = -6 \\cdot \\dfrac{X^2}{4} = -1{,}5X^2$.<br><br><strong>პასუხი:</strong> ვ) $y = −1{,}5x^2$.",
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
    solution: "განსაზღვრის არე $[-2; 2]$. ნულები: $x = \\pm 2$; $2x^2 + 4x + 1 = 0$ ⇒ $x = -1 \\pm \\frac{\\sqrt{2}}{2}$ (ორივე არეშია); $\\sin 2x = 0$ ⇒ $x = 0, \\pm\\frac{\\pi}{2}$.<br><br>სულ $7$ განსხვავებული ამონახსნი.<br><br><strong>პასუხი:</strong> გ) $7$.",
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
    solution: "$B(-3; 0)$, $C(3; 0)$, $A(0; 4)$, სიმაღლის შუა $M(0; 2)$. $BM$: $y = \\frac{2}{3}(x + 3)$; $AC$: $y = 4 - \\frac{4}{3}x$. გადაკვეთა $\\left(1; \\frac{10}{3}\\right)$.<br><br>$C$-დან: $CP : PA = (3 - 1) : 1 = 2 : 1$.<br><br><strong>პასუხი:</strong> ვ) $2:1$.",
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
    solution: "$AB = \\sqrt{x + \\dfrac{4}{x}} \\ge \\sqrt{2\\sqrt{4}} = 2$ (საშუალოების უტოლობა), ტოლობა $x = 2$-ზე.<br><br><strong>პასუხი:</strong> ა) $2$.",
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
