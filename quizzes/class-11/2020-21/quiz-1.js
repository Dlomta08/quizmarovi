quizData = [
  // 1
  {
    question: "ამოხსენით განტოლება: $\\log_3(3x - 20) - \\log_3(2x - 19) = \\log_{\\sqrt{3}} \\sqrt{x}$",
    options: [],
    tags: ["logarithmic equation"],
    solution: "არე: $x > \\dfrac{19}{2}$. $\\log_{\\sqrt{3}}\\sqrt{x} = \\log_3 x$, ამიტომ $\\dfrac{3x - 20}{2x - 19} = x$, $2x^2 - 22x + 20 = 0$, $x = 10$ ან $x = 1$ (არეში არ არის).<br><br><strong>პასუხი:</strong> $x = 10$.",
    area: "algebra",
    topics: ["log-eq"],
    grade: 11,
    difficulty: 2,
    type: ["solve"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  // 2
  {
    question: "$M$ წერტილი კონუსის წვეროა. ამ კონუსის მსახველი ფუძის სიბრტყესთან ადგენს $45^\\circ$-ის ტოლ კუთხეს. $MA$ და $MB$ მსახველებია. $AB = 6$სმ. მანძილი კონუსის ფუძის ცენტრიდან $AB$ ქორდამდე $4$სმ-ის ტოლია. იპოვეთ კონუსის გვერდითი ზედაპირის ფართობი.",
    options: [],
    tags: ["geometry", "cone", "surface area"],
    solution: "$45°$-ის გამო $h = R$. ქორდა $6$, ცენტრიდან $4$: $R = \\sqrt{9 + 16} = 5$, მსახველი $5\\sqrt{2}$.<br><br>$S_{გვ} = \\pi Rl = 25\\sqrt{2}\\pi$ სმ$^2$.<br><br><strong>პასუხი:</strong> $25\\sqrt{2}\\pi$ სმ$^2$.",
    area: "solid",
    topics: ["cone","volume-surface"],
    grade: 11,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  // 3
  {
    question: "ამოხსენით უტოლობა: $(0{,}11)^{\\log_2 \\dfrac{3x - 2}{4x - 1}} < 1$",
    options: [],
    tags: ["inequality", "logarithmic"],
    solution: "ფუძე $0{,}11 < 1$, ამიტომ $\\log_2\\dfrac{3x - 2}{4x - 1} > 0$, ანუ $\\dfrac{3x - 2}{4x - 1} > 1$ (არეც სრულდება). $\\dfrac{-(x + 1)}{4x - 1} > 0$, $-1 < x < \\dfrac{1}{4}$.<br><br><strong>პასუხი:</strong> $x \\in \\left(-1; \\dfrac{1}{4}\\right)$.",
    area: "algebra",
    topics: ["log-ineq"],
    grade: 11,
    difficulty: 2,
    type: ["solve"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  // 4
  {
    question: "იპოვეთ: \ ა) $\\lim\\limits_{x \\to 3} \\dfrac{x^2 - 9}{\\sqrt{x + 1} - 2}$ \ ბ) $\\lim\\limits_{x \\to \\infty} \\left(\\sqrt{x^2 + x} - \\sqrt{x^2 - x}\\right)$",
    options: [],
    tags: ["limits"],
    solution: "ა) $\\dfrac{(x - 3)(x + 3)(\\sqrt{x + 1} + 2)}{x - 3} = (x + 3)(\\sqrt{x + 1} + 2) \\to 6 \\cdot 4 = 24$.<br><br>ბ) $\\dfrac{2x}{\\sqrt{x^2 + x} + \\sqrt{x^2 - x}} \\to \\dfrac{2x}{2x} = 1$ ($x \\to +\\infty$; $x \\to -\\infty$-ზე $-1$).<br><br><strong>პასუხი:</strong> ა) $24$; ბ) $1$.",
    area: "calculus",
    topics: ["func-limit"],
    grade: 11,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  // 5
  {
    question: "მოცემულია $f(x) = x^2 \\sin3 x$ ; $g(x) = \\ln\\left(x + \\sqrt{3 + x^2}\\right)$ \ ა) იპოვეთ $f'(x)$ ; \ ბ) იპოვეთ $g'(1)$",
    options: [],
    tags: ["derivatives", "functions"],
    solution: "ა) $f'(x) = 2x\\sin 3x + 3x^2\\cos 3x$.<br><br>ბ) $g'(x) = \\dfrac{1 + \\frac{x}{\\sqrt{3 + x^2}}}{x + \\sqrt{3 + x^2}} = \\dfrac{1}{\\sqrt{3 + x^2}}$, $g'(1) = \\dfrac{1}{2}$.<br><br><strong>პასუხი:</strong> ა) $2x\\sin 3x + 3x^2\\cos 3x$; ბ) $\\dfrac{1}{2}$.",
    area: "calculus",
    topics: ["derivative"],
    grade: 11,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  // 6
  {
    question: "ცილინდრის ღერძული კვეთა კვადრატია. ცილინდრის ერთ ფუძეში გავლებულია $AD$ და $EL$ დიამეტრები, ხოლო მეორე ფუძეში გავლებულია $FK$ და $BC$ დიამეტრები ისე, რომ $ABCD$ და $EFKL$ ოთხკუთხედები ღერძული კვეთებია და ამასთან $ABCD$ და $EFKL$ სიბრტყეები ურთიერთმართობულია. იპოვეთ $AELKF$ ოთხკუთხა პირამიდის მოცულობის შეფარდება ცილინდრის მოცულობასთან.",
    options: [],
    tags: ["geometry", "cylinder", "volume ratio"],
    solution: "რადიუსი $r$, სიმაღლე $2r$. $EFKL$ კვადრატია გვერდით $2r$ (ფართობი $4r^2$), ხოლო $A$ ამ სიბრტყიდან $r$-ით არის დაშორებული (სიბრტყეები მართობულია და ღერძზე გადის).<br><br>$V_{პ} = \\dfrac{1}{3} \\cdot 4r^2 \\cdot r = \\dfrac{4r^3}{3}$, $V_{ც} = 2\\pi r^3$. შეფარდება $\\dfrac{2}{3\\pi}$.<br><br><strong>პასუხი:</strong> $\\dfrac{2}{3\\pi}$.",
    area: "solid",
    topics: ["cylinder","pyramid"],
    grade: 11,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  // 7
  {
    question: "მოცემულია $A(1; 2; 3)$ ; $B(-1; 1; 2)$ ; $C(0; 3; -2)$. იპოვეთ $ABC$ კუთხის კოსინუსი.",
    options: [],
    tags: ["vectors", "cosine", "angle between vectors"],
    solution: "$\\vec{BA} = (2; 1; 1)$, $\\vec{BC} = (1; 2; -4)$, სკალარული ნამრავლი $2 + 2 - 4 = 0$.<br><br><strong>პასუხი:</strong> $0$ ($∠ABC = 90°$).",
    area: "geometry",
    topics: ["vectors"],
    grade: 11,
    difficulty: 3,
    type: ["compute"],
    method: ["coordinates"],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  // 8
  {
    question: "იპოვეთ რომელიმე $y = f(x)$ და რომელიმე $y = g(x)$ ფუნქციები, რომ შესრულდეს: \ $\\lim\\limits_{x \\to 0} x f(x) = 2$ და $\\lim\\limits_{x \\to 2} \\dfrac{g(x)}{x - 2} = 4$",
    options: [],
    tags: ["limits", "function construction"],
    solution: "მაგალითად, $f(x) = \\dfrac{2}{x}$: $xf(x) = 2$; $g(x) = 4(x - 2)$: $\\dfrac{g(x)}{x - 2} = 4$.<br><br><strong>პასუხი:</strong> მაგ. $f(x) = \\dfrac{2}{x}$, $g(x) = 4x - 8$.",
    area: "calculus",
    topics: ["func-limit"],
    grade: 11,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  // 9
  {
    question: "$ABCDA_1B_1C_1D_1$ მართკუთხა პარალელეპიპედში $AB = 2$ ; $BC = 4$ ; $AA_1 = 6$. $M$ არის $A_1B_1$ წიბოს შუაწერტილი. იპოვეთ კუთხე $BM$ და $DC_1$ წრფეებს შორის.",
    options: [],
    tags: ["geometry", "3D", "angle between lines"],
    solution: "$B(2; 0; 0)$, $M(1; 0; 6)$, $D(0; 4; 0)$, $C_1(2; 4; 6)$. $\\vec{BM} = (-1; 0; 6)$, $\\vec{DC_1} = (2; 0; 6)$.<br><br>$\\cos φ = \\dfrac{-2 + 36}{\\sqrt{37} \\cdot 2\\sqrt{10}} = \\dfrac{17}{\\sqrt{370}}$.<br><br><strong>პასუხი:</strong> $\\arccos\\dfrac{17}{\\sqrt{370}}$.",
    area: "prob-stats",
    topics: ["combinatorics","prism"],
    grade: 11,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  // 10
  {
    question: "მოცემულია $\\vec{a} = (1; -1; 2)$. იპოვეთ ერთი მაინც წყვილი ისეთი $\\vec{b}$ და $\\vec{c}$ ვექტორებისა, რომელთათვისაც $\\vec{a}$, $\\vec{b}$ და $\\vec{c}$ ვექტორები იქნებიან წყვილ-წყვილად ურთიერთმართობული.",
    options: [],
    tags: ["vectors", "orthogonality"],
    solution: "ავიღოთ $\\vec{a}$-ს მართობული $\\vec{b} = (1; 1; 0)$ ($1 - 1 + 0 = 0$), ხოლო $\\vec{c} = \\vec{a} \\times \\vec{b} = (-2; 2; 2)$ ორივეს მართობულია.<br><br><strong>პასუხი:</strong> მაგ. $\\vec{b} = (1; 1; 0)$, $\\vec{c} = (-2; 2; 2)$.",
    area: "geometry",
    topics: ["vectors"],
    grade: 11,
    difficulty: 3,
    type: ["compute"],
    method: ["vectors","coordinates"],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  }
];
