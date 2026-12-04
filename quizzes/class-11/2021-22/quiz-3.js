quizData = [
  // 1
  {
    question: "იპოვეთ $\\lim\\limits_{x\\to\\infty}\\frac{(2n + 3)!}{n^2 \\cdot (2n + 1)!}$ მიმდევრობის ზღვარი.",
    options: [],
    tags: [],
    solution: "$\\dfrac{(2n + 3)!}{(2n + 1)!} = (2n + 3)(2n + 2)$, ამიტომ გამოსახულება $\\dfrac{(2n + 3)(2n + 2)}{n^2} \\to 4$.<br><br><strong>პასუხი:</strong> $4$.",
    area: "calculus",
    topics: ["func-limit"],
    grade: 11,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  // 2
  {
    question: "იპოვეთ $\\lim\\limits_{x \\to 0}\\frac{\\sin x \\cdot e^x - 7x}{4x^2 + 8x}$ ფუნქციის ზღვარი.",
    options: [],
    tags: [],
    solution: "$x \\to 0$: $\\sin x \\cdot e^x = x + o(x)$, მრიცხველი $\\sim -6x$, მნიშვნელი $\\sim 8x$.<br><br><strong>პასუხი:</strong> $-\\dfrac{3}{4}$.",
    area: "calculus",
    topics: ["func-limit"],
    grade: 11,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  // 3
  {
    question: "იპოვეთ $f'(x)$, თუ $f(x) = \\cos{5x} + (2x - 3)^6 - 199$.",
    options: [],
    tags: [],
    solution: "$(\\cos 5x)' = -5\\sin 5x$, $((2x - 3)^6)' = 6(2x - 3)^5 \\cdot 2$.<br><br><strong>პასუხი:</strong> $f'(x) = -5\\sin 5x + 12(2x - 3)^5$.",
    area: "calculus",
    topics: ["derivative"],
    grade: 11,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  // 4
  {
    question: "იპოვეთ $a$ პარამეტრის ყველა მნიშვნელობა, თუ $f(x) = 2x^3 + 3x^2 - ax + 6$ ფუნქციის კლებადობის შუალედია $[-5; 4]$ ინტერვალი.",
    options: [],
    tags: [],
    solution: "$f'(x) = 6x^2 + 6x - a \\le 0$ ზუსტად $[-5; 4]$-ზე, ამიტომ $-5$ და $4$ ამ კვადრატული სამწევრის ფესვებია: ჯამი $-1$ ✓, ნამრავლი $-\\dfrac{a}{6} = -20$.<br><br><strong>პასუხი:</strong> $a = 120$.",
    area: "calculus",
    topics: ["monotonic-extrema","function-props"],
    grade: 11,
    difficulty: 2,
    type: ["compute"],
    method: ["parameter"],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  // 5
  {
    question: "იპოვეთ $\\alpha$ პარამეტრის ყველა მნიშვნელობა, თუ $f(x) = \\begin{cases} \\frac{x^3 - x^2}{x - 1}, & x \\ne 1 \\\\ \\cos \\alpha, & x = 1 \\end{cases}$ ფუნქცია უწყვეტია მთელ რიცხვთა ღერძზე.",
    options: [],
    tags: [],
    solution: "$x \\ne 1$-ზე $f(x) = \\dfrac{x^2(x - 1)}{x - 1} = x^2$, ზღვარი $1$-ში $1$. საჭიროა $\\cos α = 1$.<br><br><strong>პასუხი:</strong> $α = 2\\pi k$, $k \\in \\mathbb{Z}$.",
    area: "calculus",
    topics: ["continuity","nonlinear-systems","linear-systems"],
    grade: 11,
    difficulty: 2,
    type: ["compute"],
    method: ["parameter"],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  // 6
  {
    question: "ცნობილია, რომ $a_1 = x$ და ნებისმიერი ნატურალური $n$-სათვის $a_{n+1} = x^{a_n}$. იპოვეთ $x$, თუ $\\lim\\limits_{n \\to \\infty} a_n = 199$.",
    options: [],
    tags: [],
    solution: "თუ ზღვარი $L$ არსებობს, $L = x^L$. $L = 199$ იძლევა კანდიდატს $x = 199^{1/199} \\approx 1{,}027$, მაგრამ ამ $x$-ზე მიმდევრობა $a_1 = x$-დან ზრდადია და შემოსაზღვრულია $x^L = L$ განტოლების უმცირესი ფესვით ($\\approx 1{,}028$), ამიტომ სწორედ მასთან კრებადია და არა $199$-თან. ზოგადად $x^{x^{\\cdots}}$ კრებადია მხოლოდ $x \\le e^{1/e}$-ზე და მისი ზღვარი არ აღემატება $e$-ს.<br><br><strong>პასუხი:</strong> ასეთი $x$ არ არსებობს (ფორმალური ამონახსნი $x = 199^{1/199}$ ზღვარს $199$-ს არ აძლევს).",
    area: "calculus",
    topics: ["seq-limit","combinatorics"],
    grade: 11,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  // 7
  {
    question: "მართკუთხა საკოორდინატო სიბრტყეზე მოცემულია $A(1; 3)$, $B(-3; 5)$ და $C(-5; 2)$ წერტილები. იპოვეთ $ABC$ სამკუთხედის ფართობი.",
    options: [],
    tags: [],
    solution: "$S = \\dfrac{1}{2}|1(5 - 2) + (-3)(2 - 3) + (-5)(3 - 5)| = \\dfrac{1}{2}(3 + 3 + 10) = 8$.<br><br><strong>პასუხი:</strong> $8$.",
    area: "geometry",
    topics: ["line-circle-eq"],
    grade: 11,
    difficulty: 3,
    type: ["compute"],
    method: ["coordinates"],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  // 8
  {
    question: "ცილინდრის გვერდითი ზედაპირის ფართობი ორჯერ მეტია ერთი ფუძის ფართობზე, ხოლო ღერძული კვეთის ფართობია $8$. იპოვეთ ცილინდრის ზედაპირის ფართობი.",
    options: [],
    tags: [],
    solution: "$2\\pi rh = 2\\pi r^2$ ⇒ $h = r$; ღერძული კვეთა $2r \\cdot h = 2r^2 = 8$, $r = h = 2$.<br><br>$S = 2\\pi r^2 + 2\\pi rh = 8\\pi + 8\\pi = 16\\pi$.<br><br><strong>პასუხი:</strong> $16\\pi$.",
    area: "solid",
    topics: ["cylinder","cross-sections","volume-surface"],
    grade: 11,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  // 9
  {
    question: "სამკუთხედი, რომლის გვერდებია $3$, $4$ და $5$, ბრუნავს დიდი გვერდის შემცველი წრფის გარშემო. იპოვეთ მიღებულ სივრცულ სხეულში ჩახაზული სფეროს რადიუსი.",
    options: [],
    tags: [],
    solution: "მიიღება ორი კონუსი საერთო ფუძით. ჩახაზული სფეროს ცენტრი ღერძზეა (ჰიპოტენუზაზე) და ღერძულ კვეთაში ორივე კათეტის მხებია, ე.ი. მართი კუთხის ბისექტრისის ფუძეა; მისი მანძილი კათეტებამდე $\\dfrac{ab}{a + b} = \\dfrac{12}{7}$.<br><br><strong>პასუხი:</strong> $\\dfrac{12}{7}$.",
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
    question: "ოთხი სფეროდან, რომელთაგან თითოეულის ზედაპირის ფართობი $16\\pi$-ს ტოლია, თითოეული ეხება დანარჩენ სამს. იპოვეთ იმ ცილინდრის სიმაღლე, რომელშიც ეს სფეროები ისეა მოთავსებული, რომ სამი მათგანი ეხება ცილინდრის ერთ-ერთ ფუძეს და გვერდით ზედაპირს, ხოლო მეოთხე მათგანი − ცილინდრის მეორე ფუძეს.",
    options: [],
    tags: [],
    solution: "$4\\pi r^2 = 16\\pi$, $r = 2$. ცენტრები ქმნის წესიერ ტეტრაედრს წიბოთი $4$, სიმაღლით $4\\sqrt{\\frac{2}{3}} = \\dfrac{4\\sqrt{6}}{3}$. ქვედა სამი ცენტრი ფუძიდან $2$-ზეა, ზედა ცენტრიდან მეორე ფუძემდე კიდევ $2$.<br><br>$H = 2 + \\dfrac{4\\sqrt{6}}{3} + 2 = 4 + \\dfrac{4\\sqrt{6}}{3}$.<br><br><strong>პასუხი:</strong> $4 + \\dfrac{4\\sqrt{6}}{3}$.",
    area: "solid",
    topics: ["cylinder","sphere","volume-surface"],
    grade: 11,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  }
];