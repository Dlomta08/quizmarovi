quizData = [
  // 1
  {
    question: "იპოვეთ გამოსახულების მნიშვნელობა: <br><br> ა) $(2\\dfrac{2}{3})^8 \\cdot (\\dfrac{3}{8})^{8}$; $\\quad$ ბ) $\\dfrac{3^{16} \\cdot 2^{10}}{54^{5}}$.",
    options: [],
    tags: [],
    solution: "ა) $2\\dfrac{2}{3} = \\dfrac{8}{3}$, ამიტომ $\\left(\\dfrac{8}{3}\\right)^8 \\cdot \\left(\\dfrac{3}{8}\\right)^8 = \\left(\\dfrac{8}{3} \\cdot \\dfrac{3}{8}\\right)^8 = 1$.<br><br>ბ) $54 = 2 \\cdot 3^3$, $54^5 = 2^5 \\cdot 3^{15}$. $\\dfrac{3^{16} \\cdot 2^{10}}{2^5 \\cdot 3^{15}} = 3 \\cdot 2^5 = 96$.<br><br><strong>პასუხი:</strong> ა) $1$; ბ) $96$.",
    area: "algebra",
    topics: ["powers"],
    grade: 7,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // 2
  {
    question: "შეასრულეთ გამრავლება და დაიყვანეთ სტანდარტულ სახემდე: <br><br> ა) $(x + y)(2x - y)(3x + y)$; $\\quad$ ბ) $(x^{2} - 3x + 1)(x^{2} - 3x + 1)$.",
    options: [],
    tags: [],
    solution: "ა) $(x + y)(2x - y) = 2x^2 + xy - y^2$. $(2x^2 + xy - y^2)(3x + y) = 6x^3 + 2x^2y + 3x^2y + xy^2 - 3xy^2 - y^3 = 6x^3 + 5x^2y - 2xy^2 - y^3$.<br><br>ბ) $(x^2 - 3x + 1)^2 = x^4 + 9x^2 + 1 - 6x^3 + 2x^2 - 6x = x^4 - 6x^3 + 11x^2 - 6x + 1$.<br><br><strong>პასუხი:</strong> ა) $6x^3 + 5x^2y - 2xy^2 - y^3$; ბ) $x^4 - 6x^3 + 11x^2 - 6x + 1$.",
    area: "algebra",
    topics: [],
    grade: 7,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // 3
  {
    question: "მართკუთხედის სიგრძე $2$-ჯერ მეტია მის სიგანეზე. თუ მართკუთხედის სიგანეს $4$მ-ით გავზრდით მაშინ მისი ფართობი გაიზრდება $32$მ$^{2}$-ით. იპოვეთ თავდაპირველი მართკუთხედის გვერდის სიგრძე.",
    options: [],
    tags: [],
    solution: "სიგანე იყოს $x$ მ, სიგრძე $2x$ მ. ახალი ფართობი: $(x + 4) \\cdot 2x = 2x^2 + 8x$.<br><br>$2x^2 + 8x - 2x^2 = 8x = 32$, $x = 4$.<br><br><strong>პასუხი:</strong> სიგანე $4$ მ, სიგრძე $8$ მ.",
    area: "geometry",
    topics: ["rhombus-rect-sq"],
    grade: 7,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // 4
  {
    question: "სამკუთხედის წვეროებთან თითო თითოდ აღებული გარე კუთხეებიდან ერთი ორჯერ ნაკლებია მეორეზე და $20^\\circ$-ით ნაკლებია მესამეზე. იპოვეთ სამკუთხედის კუთხეები.",
    options: [],
    tags: [],
    solution: "გარე კუთხეები: $x$, $2x$ და $x + 20°$. მათი ჯამი $360°$-ია: $4x + 20° = 360°$, $x = 85°$.<br><br>გარე კუთხეებია $85°$, $170°$, $105°$, შიგა კი $95°$, $10°$, $75°$.<br><br><strong>პასუხი:</strong> $95^\\circ$, $10^\\circ$, $75^\\circ$.",
    area: "geometry",
    topics: ["angle-sum"],
    grade: 7,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // 5
  {
    question: "იპოვეთ ნამრავლის ბოლო ციფრი $3^{n+1} \\cdot 17^{n}$ სადაც $n$ ნატურალური რიცხვია.",
    options: [],
    tags: [],
    solution: "$3^{n+1} \\cdot 17^n = 3 \\cdot (3 \\cdot 17)^n = 3 \\cdot 51^n$.<br><br>$51^n$ ყოველთვის $1$-ით ბოლოვდება, ამიტომ ნამრავლი ბოლოვდება $3$-ით.<br><br><strong>პასუხი:</strong> $3$.",
    area: "algebra",
    topics: ["divisibility","powers"],
    grade: 7,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // 6
  {
    question: "$ABC$ მართკუთხა სამკუთხედში $AB$ ჰიპოტენუზაზე დაშვებულია $CD$ სიმაღლე. ცნობილია, რომ $\\angle ACD = 2\\angle BCD$ და $BD = 3{,}7$. იპოვეთ $AD$ მონაკვეთის სიგრძე.",
    options: [],
    tags: [],
    solution: "$∠ACD + ∠BCD = 90°$ და $∠ACD = 2∠BCD$, ამიტომ $∠BCD = 30°$, $∠ACD = 60°$. მაშინ $∠B = 60°$, $∠A = 30°$.<br><br>მართკუთხა $BCD$-ში $BD$ ძევს $30°$-იანი კუთხის პირდაპირ: $BC = 2BD = 7{,}4$.<br><br>მართკუთხა $ABC$-ში $BC$ ძევს $30°$-იანი კუთხის პირდაპირ: $AB = 2BC = 14{,}8$.<br><br>$AD = 14{,}8 - 3{,}7 = 11{,}1$.<br><br><strong>პასუხი:</strong> $11{,}1$.",
    area: "geometry",
    topics: ["right-triangle"],
    grade: 7,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // 7
  {
    question: "წარმოადგინეთ გამოსახულება არანულოვანი ხარისხის მრავალწევრების ნამრავლის სახით: <br><br> $(4a - 3b)(4a + 3b) - 8ac + c^{2}$",
    options: [],
    tags: [],
    solution: "$(4a - 3b)(4a + 3b) - 8ac + c^2 = 16a^2 - 8ac + c^2 - 9b^2 = (4a - c)^2 - (3b)^2$.<br><br>$= (4a - c - 3b)(4a - c + 3b)$.<br><br><strong>პასუხი:</strong> $(4a - 3b - c)(4a + 3b - c)$.",
    area: "algebra",
    topics: ["polynomials","powers"],
    grade: 7,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // 8
  {
    image: "quizzes/class-7/images/image17.png",
    question: "ნახაზის მიხედვით იპოვეთ $\\alpha + \\beta + \\delta + \\theta$, თუ $\\angle AMN = \\theta$, $\\angle ANM = \\delta$, $\\angle PKQ = \\beta$ და $\\angle BAQ = \\angle ACB = \\angle KPQ = \\alpha$.",
    options: [],
    tags: [],
    solution: "აღვნიშნოთ $∠BAC = A$. $AMN$ სამკუთხედიდან: $θ + δ = 180° - A$.<br><br>$AQC$ სამკუთხედში $∠QAC = A - α$ და $∠C = α$, ამიტომ $∠AQC = 180° - A$. $∠PQK = ∠AQC$ (ვერტიკალური).<br><br>$PKQ$ სამკუთხედიდან: $β = 180° - α - (180° - A) = A - α$.<br><br>$α + β + δ + θ = α + (A - α) + (180° - A) = 180°$.<br><br><strong>პასუხი:</strong> $180^\\circ$.",
    area: "algebra",
    topics: [],
    grade: 7,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // 9
  {
    question: "$ABC$ მართკუთხა სამკუთხედში $AB$ ჰიპოტენუზაზე დაშვებულია $CD$ სიმაღლე. დაამტკიცეთ, რომ $AD$ და $BD$ მონაკვეთების სიგრძეებიდან ერთ-ერთი არ აღემატება $CD$ მონაკვეთის სიგრძეს, ხოლო მეორე არ არის ნაკლები $CD$ მონაკვეთის სიგრძეზე.",
    options: [],
    tags: [],
    solution: "$∠A + ∠B = 90°$; ვთქვათ, $∠A \\ge ∠B$, ე.ი. $∠A \\ge 45° \\ge ∠B$.<br><br>$ADC$ სამკუთხედში $∠ACD = 90° - ∠A \\le 45° \\le ∠A$. სამკუთხედში დიდ კუთხეს დიდი გვერდი უდევს პირდაპირ, ამიტომ $AD \\le CD$.<br><br>$BDC$ სამკუთხედში $∠BCD = 90° - ∠B = ∠A \\ge 45° \\ge ∠B$, ამიტომ $BD \\ge CD$.<br><br>ე.ი. ერთი მონაკვეთი არ აღემატება $CD$-ს, მეორე კი არ არის მასზე ნაკლები.<br><br><strong>პასუხი:</strong> დამტკიცებულია.",
    area: "geometry",
    topics: ["right-triangle"],
    grade: 7,
    difficulty: 3,
    type: ["proof"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // 10
  {
    question: "იპოვეთ $(a + 2b)(a + 2b - 6) - 9$ გამოსახულების უმცირესი მნიშვნელობა.",
    options: [],
    tags: [],
    solution: "აღვნიშნოთ $t = a + 2b$: $t(t - 6) - 9 = t^2 - 6t + 9 - 18 = (t - 3)^2 - 18 \\ge -18$.<br><br>ტოლობა მიიღწევა, როცა $a + 2b = 3$ (მაგ. $a = 3$, $b = 0$).<br><br><strong>პასუხი:</strong> $-18$.",
    area: "algebra",
    topics: [],
    grade: 7,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  }
];
