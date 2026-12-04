quizData = [
  // 1
  {
    question: "ამოხსენით $\\log_{\\sin 25^\\circ}|2x - 1| > \\log_{\\sin 25^\\circ} 3$ უტოლობა.",
    options: [],
    tags: ["ლოგარითმები", "უთოლობა"],
    solution: "ფუძე $\\sin 25° \\in (0; 1)$, ფუნქცია კლებადია: $0 < |2x - 1| < 3$.<br><br>$-3 < 2x - 1 < 3$, $2x \\ne 1$.<br><br><strong>პასუხი:</strong> $x \\in \\left(-1; \\dfrac{1}{2}\\right) \\cup \\left(\\dfrac{1}{2}; 2\\right)$.",
    area: "algebra",
    topics: ["trig-ineq","log-ineq"],
    grade: 11,
    difficulty: 2,
    type: ["solve"],
    method: ["absolute"],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // 2
  {
    question: "ამოხსენით $(x - 4)\\sqrt{\\log_3 x - 1} \\geq 0$ უტოლობა.",
    options: [],
    tags: ["ლოგარითმები", "უთოლობა", "რადიკალები"],
    solution: "არე: $\\log_3 x \\ge 1$, ანუ $x \\ge 3$. $x = 3$-ზე ფესვი ნულია — ამონახსნია. $x > 3$-ზე საჭიროა $x - 4 \\ge 0$.<br><br><strong>პასუხი:</strong> $x \\in \\{3\\} \\cup [4; +\\infty)$.",
    area: "algebra",
    topics: ["square-roots","log-ineq"],
    grade: 11,
    difficulty: 2,
    type: ["solve"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // 3
  {
    question: "ამოხსენით $4^{\\log_2 x} + x^2 < 8$ უტოლობა.",
    options: [],
    tags: ["ლოგარითმები", "კვანტორები", "უთოლობა"],
    solution: "$x > 0$, $4^{\\log_2 x} = x^2$: $2x^2 < 8$, $x^2 < 4$.<br><br><strong>პასუხი:</strong> $x \\in (0; 2)$.",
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
    question: "იპოვეთ წესიერ ექვსკუთხა პრიზმაზე შემოხაზული ცილინდრის მოცულობა, თუ პრიზმის ყველა წიბო $a$-ს ტოლია.",
    options: [],
    tags: ["გეომეტრია", "ცილინდრი", "პრიზმა"],
    solution: "წესიერ ექვსკუთხედზე შემოხაზული წრეწირის რადიუსი გვერდის ტოლია: $R = a$, სიმაღლე $a$.<br><br>$V = \\pi a^2 \\cdot a = \\pi a^3$.<br><br><strong>პასუხი:</strong> $\\pi a^3$.",
    area: "solid",
    topics: ["cylinder","prism"],
    grade: 11,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // 5
  {
    question: "სფეროზე მდებარე წერტილიდან გავლებულია ამ სფეროს სამი $4$-ის ტოლი სიგრძის ქორდა. ეს ქორდები ერთმანეთთან წყვილ-წყვილად $60^\\circ$-იან კუთხეებს ქმნიან. იპოვეთ ამ სფეროს მოცულობა.",
    options: [],
    tags: ["სფერული გეომეტრია", "მოცულობა"],
    solution: "ქორდები $AB = AC = AD = 4$, წყვილ-წყვილად $60°$: $BC = CD = DB = 4$, ანუ $ABCD$ წესიერი ტეტრაედრია და სფერო მასზე შემოხაზულია: $R = \\dfrac{a\\sqrt{6}}{4} = \\sqrt{6}$.<br><br>$V = \\dfrac{4}{3}\\pi(\\sqrt{6})^3 = 8\\sqrt{6}\\pi$.<br><br><strong>პასუხი:</strong> $8\\sqrt{6}\\pi$.",
    area: "solid",
    topics: ["volume-surface","sphere"],
    grade: 11,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // 6
  {
    question: "მართკუთხა საკოორდინატო სიბრტყეზე დაშტრიხეთ $\n\\begin{cases}\n\\log_{2 - x}(2 - y) > 0 \\\\\n\\log_{4 - y}(2x - 2) > 0\n\\end{cases}$ უტოლობათა სისტემის ამონახსნთა სიმრავლე.",
    options: [],
    tags: ["ლოგარითმული ფუნქცია", "სისტემა", "განტოლება"],
    solution: "$\\log_a b > 0 \\iff (a - 1)(b - 1) > 0$ (დასაშვებ არეზე). პირველი: $x < 2$, $x \\ne 1$, $y < 2$, $(1 - x)(1 - y) > 0$. მეორე: $y < 4$, $y \\ne 3$, $x > 1$, $(3 - y)(2x - 3) > 0$.<br><br>$1 < x < 2$ ⇒ $1 - x < 0$ ⇒ $y > 1$; $y < 2 < 3$ ⇒ $2x - 3 > 0$, $x > 1{,}5$.<br><br><strong>პასუხი:</strong> ღია მართკუთხედი $1{,}5 < x < 2$, $1 < y < 2$.",
    area: "algebra",
    topics: ["log-ineq","line-circle-eq","linear-systems"],
    grade: 11,
    difficulty: 3,
    type: ["solve"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // 7
  {
    question: "წესიერი სამკუთხა პირამიდის ფუძის გვერდია $6$. ფუძის წიბოსა და მისი არაგადამკვეთი გვერდითი წიბოს შუა წერტილზე გავლებული კვეთის ფართობია $6\\sqrt{6}$. იპოვეთ პირამიდის მოცულობა.",
    options: [],
    tags: ["პირამიდა", "ფართობი", "მოცულობა"],
    solution: "$SABC$, კვეთა — $ABM$, $M$ — $SC$-ს შუა. $S_{ABM} = \\dfrac{1}{2} \\cdot 6 \\cdot MH = 6\\sqrt{6}$, $MH = 2\\sqrt{6}$ ($H$ — $AB$-ს შუა). $M$-ის გეგმილი $OC$-ს შუაშია, $H$-დან $2\\sqrt{3}$-ზე, სიმაღლეზე $\\frac{h}{2}$: $12 + \\dfrac{h^2}{4} = 24$, $h = 4\\sqrt{3}$.<br><br>$V = \\dfrac{1}{3} \\cdot 9\\sqrt{3} \\cdot 4\\sqrt{3} = 36$.<br><br><strong>პასუხი:</strong> $36$.",
    area: "solid",
    topics: ["pyramid","volume-surface"],
    grade: 11,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // 8
  {
    question: "ამოხსენით $[(\\log_2 x)^3] + 2 \\cdot [(\\log_2 x)^2] - [\\log_2 x] = \\{\\log_2 x\\} + 2$ განტოლება ($[x]$ უდიდესი მთელი რიცხვია, რომელიც არ აღემატება $x$-ს, ხოლო $\\{x\\} = x - [x]$).",
    options: [],
    tags: ["ლოგარითმები", "მთელი ნაწილი", "განტოლება"],
    solution: "$t = \\log_2 x$. მარცხენა მხარე მთელია, ამიტომ $\\{t\\}$ მთელია, ანუ $0$ — $t$ მთელია. $t^3 + 2t^2 - t - 2 = (t + 2)(t - 1)(t + 1) = 0$.<br><br>$t = -2, -1, 1$.<br><br><strong>პასუხი:</strong> $x \\in \\left\\{\\dfrac{1}{4}; \\dfrac{1}{2}; 2\\right\\}$.",
    area: "algebra",
    topics: ["integer-part","log-eq"],
    grade: 11,
    difficulty: 3,
    type: ["solve"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // 9
  {
    question: "$\\omega$ სიბრტყეში მოცემულია სამკუთხედი, რომლის გვერდებია $6$, $8$ და $10$. სამი სფერო წყვილ-წყვილად ეხება ერთმანეთს. აგრეთვე, სამივე სფერო ეხება $\\omega$ სიბრტყეს მოცემული სამკუთხედის წვეროებში. იპოვეთ სფეროს რადიუსები.",
    options: [],
    tags: ["სფერული გეომეტრია", "სამკუთხედი", "რადიუსები"],
    solution: "სიბრტყის ერთ მხარეს მდებარე, ერთმანეთისა და სიბრტყის მხები სფეროების შეხების წერტილებს შორის მანძილი $2\\sqrt{r_ir_j}$. ამიტომ $r_1r_2 = 9$, $r_2r_3 = 16$, $r_1r_3 = 25$ (მონაკვეთები $6, 8, 10$), $r_1r_2r_3 = 60$.<br><br>$r_1 = \\dfrac{60}{16} = \\dfrac{15}{4}$, $r_2 = \\dfrac{60}{25} = \\dfrac{12}{5}$, $r_3 = \\dfrac{60}{9} = \\dfrac{20}{3}$.<br><br><strong>პასუხი:</strong> $\\dfrac{15}{4}$, $\\dfrac{12}{5}$, $\\dfrac{20}{3}$ (შესაბამისად $6$ და $10$, $6$ და $8$, $8$ და $10$ გვერდების საერთო წვეროებში).",
    area: "solid",
    topics: ["sphere"],
    grade: 11,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // 10
  {
    question: "იპოვეთ $a$ პარამეტრის ყველა მნიშვნელობა, რომელთათვისაც $1 + \\log_5(x^2 + 1) \\geq \\log_5(ax^2 + 4x + a)$ უტოლობა სამართლიანია ნებისმიერი $x$-სთვის.",
    options: [],
    tags: ["ლოგარითმული უთოლობა", "პარამეტრები"],
    solution: "$1 + \\log_5(x^2 + 1) = \\log_5(5x^2 + 5)$. ყველა $x$-ზე საჭიროა: $ax^2 + 4x + a > 0$ ($a > 0$, $16 - 4a^2 < 0$, ე.ი. $a > 2$) და $5x^2 + 5 \\ge ax^2 + 4x + a$, ანუ $(5 - a)x^2 - 4x + (5 - a) \\ge 0$ ($5 - a > 0$, $(5 - a)^2 \\ge 4$, ე.ი. $a \\le 3$).<br><br><strong>პასუხი:</strong> $2 < a \\le 3$.",
    area: "algebra",
    topics: ["log-ineq"],
    grade: 11,
    difficulty: 3,
    type: ["solve"],
    method: ["parameter"],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  }
];
