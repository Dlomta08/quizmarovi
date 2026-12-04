quizData = [
  // 1
  {
    question: "ამოხსენით $4 \\sin x = 5 \\cos x$ განტოლება.",
    options: [],
    tags: [],
    solution: "$\\cos x = 0$ ამონახსნი არ არის (მაშინ $\\sin x = \\pm 1$). გავყოთ $\\cos x$-ზე: $\\tan x = \\dfrac{5}{4}$.<br><br><strong>პასუხი:</strong> $x = \\arctan\\dfrac{5}{4} + \\pi k$, $k \\in \\mathbb{Z}$.",
    area: "algebra",
    topics: ["trig-eq"],
    grade: 10,
    difficulty: 2,
    type: ["solve"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // 2
  {
    question: "გამოთვალეთ $\\cos (\\arcsin \\frac{1}{3}) - \arctg(-\\sqrt{3}) + \arcctg \\sqrt{3}$.",
    options: [],
    tags: [],
    solution: "$\\cos\\left(\\arcsin\\dfrac{1}{3}\\right) = \\sqrt{1 - \\dfrac{1}{9}} = \\dfrac{2\\sqrt{2}}{3}$; $\\arctan(-\\sqrt{3}) = -\\dfrac{\\pi}{3}$; $\\text{arcctg}\\sqrt{3} = \\dfrac{\\pi}{6}$.<br><br>$\\dfrac{2\\sqrt{2}}{3} + \\dfrac{\\pi}{3} + \\dfrac{\\pi}{6} = \\dfrac{2\\sqrt{2}}{3} + \\dfrac{\\pi}{2}$.<br><br><strong>პასუხი:</strong> $\\dfrac{2\\sqrt{2}}{3} + \\dfrac{\\pi}{2}$.",
    area: "algebra",
    topics: ["inverse-trig"],
    grade: 10,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // 3
  {
    question: "ამოხსენით $\\begin{cases} \\sin x + \\cos y = \\frac{1}{3} \\\\ \\sin x - \\cos y = \\frac{1}{2} \\end{cases}$ განტოლებათა სისტემა.",
    options: [],
    tags: [],
    solution: "შევკრიბოთ: $2\\sin x = \\dfrac{5}{6}$, $\\sin x = \\dfrac{5}{12}$. გამოვაკლოთ: $2\\cos y = -\\dfrac{1}{6}$, $\\cos y = -\\dfrac{1}{12}$.<br><br><strong>პასუხი:</strong> $x = (-1)^k\\arcsin\\dfrac{5}{12} + \\pi k$, $y = \\pm\\arccos\\left(-\\dfrac{1}{12}\\right) + 2\\pi n$; $k, n \\in \\mathbb{Z}$.",
    area: "algebra",
    topics: ["trig-eq","linear-systems"],
    grade: 10,
    difficulty: 2,
    type: ["solve"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // 4
  {
    question: "იპოვეთ $a$ პარამეტრის ყველა მნიშვნელობა, თუ ცნობილია, რომ $\\sin 2x + a \\cdot \\cos 2x$ გამოსახულების უდიდესი მნიშვნელობა $2$-ის ტოლია.",
    options: [],
    tags: [],
    solution: "$\\sin 2x + a\\cos 2x = \\sqrt{1 + a^2}\\sin(2x + φ)$, უდიდესი მნიშვნელობა $\\sqrt{1 + a^2} = 2$.<br><br><strong>პასუხი:</strong> $a = \\pm\\sqrt{3}$.",
    area: "algebra",
    topics: ["max-min","sum-formulas"],
    grade: 10,
    difficulty: 2,
    type: ["compute"],
    method: ["parameter"],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // 5
  {
    question: "ამოხსენით $\\cos(\\pi x) \\cdot \\sqrt{-x^2 - x + 6} = 0$ განტოლება.",
    options: [],
    tags: [],
    solution: "განსაზღვრის არე: $-x^2 - x + 6 \\ge 0$, ანუ $-3 \\le x \\le 2$. ფესვი ნულია $x = -3$ და $x = 2$-ზე. $\\cos \\pi x = 0$: $x = \\frac{1}{2} + k$ — არეში $-2{,}5; -1{,}5; -0{,}5; 0{,}5; 1{,}5$.<br><br><strong>პასუხი:</strong> $x \\in \\{-3; -2{,}5; -1{,}5; -0{,}5; 0{,}5; 1{,}5; 2\\}$.",
    area: "algebra",
    topics: ["trig-eq"],
    grade: 10,
    difficulty: 2,
    type: ["solve"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // 6
  {
    question: "იპოვეთ $x$, $y$, $z$ ცვლადების ყველა სამეული, რომლებიც აკმაყოფილებენ $x^2 + (y - 1)^2 + \\sin z + 1 = 0$ და $2x + y + 2z = 1 + 11\\pi$ ტოლობებს.",
    options: [],
    tags: [],
    solution: "$x^2 + (y - 1)^2 + (\\sin z + 1) = 0$ — სამი არაუარყოფითი შესაკრების ჯამი, ამიტომ $x = 0$, $y = 1$, $\\sin z = -1$.<br><br>მეორედან: $1 + 2z = 1 + 11\\pi$, $z = \\dfrac{11\\pi}{2}$; $\\sin\\dfrac{11\\pi}{2} = \\sin\\dfrac{3\\pi}{2} = -1$ ✓.<br><br><strong>პასუხი:</strong> $\\left(0; 1; \\dfrac{11\\pi}{2}\\right)$.",
    area: "algebra",
    topics: ["trig-eq"],
    grade: 10,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // 7
  {
    question: "მართკუთხა პარალელეპიპედის დიაგონალი მისი ფუძის სიბრტყესთან ქმნის $45°$-იან კუთხეს. ფუძის გვერდებია $12$ და $16$. იპოვეთ პარალელეპიპედის გვერდითი ზედაპირის ფართობი.",
    options: [],
    tags: [],
    solution: "ფუძის დიაგონალი $\\sqrt{144 + 256} = 20$; $45°$-ის გამო სიმაღლე $20$.<br><br>$S_{გვ} = 2(12 + 16) \\cdot 20 = 1120$.<br><br><strong>პასუხი:</strong> $1120$.",
    area: "solid",
    topics: ["prism"],
    grade: 10,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // 8
  {
    question: "მართკუთხა პარალელეპიპედის დიაგონალი $7$ სმ-ია, ხოლო გვერდითი წახნაგების დიაგონალებია $2\\sqrt{6}$ სმ და $\\sqrt{33}$ სმ. იპოვეთ პარალელეპიპედის ზედაპირის ფართობი.",
    options: [],
    tags: [],
    solution: "წიბოები $a, b, c$ ($c$ — სიმაღლე): $a^2 + b^2 + c^2 = 49$, $a^2 + c^2 = 24$, $b^2 + c^2 = 33$. აქედან $b^2 = 25$, $a^2 = 16$, $c^2 = 8$: $a = 4$, $b = 5$, $c = 2\\sqrt{2}$.<br><br>$S = 2(20 + 8\\sqrt{2} + 10\\sqrt{2}) = 40 + 36\\sqrt{2}$ სმ$^2$.<br><br><strong>პასუხი:</strong> $40 + 36\\sqrt{2}$ სმ$^2$.",
    area: "solid",
    topics: ["prism"],
    grade: 10,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // 9
  {
    question: "პარალელეპიპედის წახნაგები ტოლი რომბებია $2\\sqrt{2}$-ის ტოლი გვერდითა და $60°$-იანი კუთხით. იპოვეთ პარალელეპიპედის სიმაღლე.",
    options: [],
    tags: [],
    solution: "ერთ წვეროში სამი $60°$-იანი კუთხე ხვდება; წიბოთა ვექტორები $\\vec{u}, \\vec{v}, \\vec{w}$, სიგრძით $a$, წყვილ-წყვილად $60°$-ით. მოცულობა $a^3\\sqrt{1 - 3\\cos^2 60° + 2\\cos^3 60°} = \\dfrac{a^3}{\\sqrt{2}}$, ფუძე $\\dfrac{\\sqrt{3}}{2}a^2$.<br><br>$h = \\dfrac{V}{S} = \\dfrac{2a}{\\sqrt{6}} = \\dfrac{2 \\cdot 2\\sqrt{2}}{\\sqrt{6}} = \\dfrac{4\\sqrt{3}}{3}$.<br><br><strong>პასუხი:</strong> $\\dfrac{4\\sqrt{3}}{3}$.",
    area: "solid",
    topics: ["prism","rhombus-rect-sq"],
    grade: 10,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // 10
  {
    question: "$ABCA_1B_1C_1$ წესიერ სამკუთხა პრიზმის ფუძეში ძევს $ABC$ ტოლგვერდა სამკუთხედი $8$-ის ტოლი გვერდით. იპოვეთ პრიზმის გვერდითი ზედაპირის ფართობი, თუ $AB_1$ და $CA_1$ წრფეები მართობულია.",
    options: [],
    tags: [],
    solution: "$A(0;0;0)$, $B(8;0;0)$, $C(4; 4\\sqrt{3}; 0)$, $A_1(0;0;h)$, $B_1(8;0;h)$. $\\vec{AB_1} = (8; 0; h)$, $\\vec{CA_1} = (-4; -4\\sqrt{3}; h)$.<br><br>$-32 + h^2 = 0$, $h = 4\\sqrt{2}$. $S_{გვ} = 3 \\cdot 8 \\cdot 4\\sqrt{2} = 96\\sqrt{2}$.<br><br><strong>პასუხი:</strong> $96\\sqrt{2}$.",
    area: "prob-stats",
    topics: ["combinatorics","prism","isosceles"],
    grade: 10,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  }
];
