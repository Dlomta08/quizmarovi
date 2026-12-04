quizData = [
  //1
  {
    question: "რისი ტოლია $\\cos(\\alpha + \\beta) + \\cos(\\alpha - \\beta)$ გამოსახულების მნიშვნელობა?",
    options: [
      "$2 \\cos \\alpha \\cdot \\cos \\beta$",
      "$\\cos \\alpha \\cdot \\cos \\beta$",
      "$0$",
      "$1$",
      "$\\tan \\alpha$",
      "$\\cot \\alpha$"
    ],
    correct: 0,
    solution: "$\\cos(α + β) = \\cos α\\cos β - \\sin α\\sin β$, $\\cos(α - β) = \\cos α\\cos β + \\sin α\\sin β$. ჯამი: $2\\cos α\\cos β$.<br><br><strong>პასუხი:</strong> ა) $2 \\cos \\alpha \\cdot \\cos \\beta$.",
    tags: ["trigonometry", "sum identity"],
    area: "algebra",
    topics: ["sum-formulas","product-sum"],
    grade: 10,
    difficulty: 1,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  //2
  {
    question: "რისი ტოლია $2 \\cdot \\sin \\alpha \\cdot \\cos \\beta$ გამოსახულების მნიშვნელობა?",
    options: [
      "$\\sin(\\alpha + \\beta) + \\sin(\\beta - \\alpha)$",
      "$\\sin(\\alpha + \\beta) + \\sin(\\alpha - \\beta)$",
      "$\\cos \\alpha \\cdot \\sin \\beta$",
      "$\\cos \\alpha \\cdot \\cos \\beta$",
      "$2$",
      "$3$"
    ],
    correct: 1,
    solution: "$\\sin(α + β) + \\sin(α - β) = 2\\sin α\\cos β$.<br><br><strong>პასუხი:</strong> ბ) $\\sin(\\alpha + \\beta) + \\sin(\\alpha - \\beta)$.",
    tags: ["trigonometry", "product-to-sum"],
    area: "algebra",
    topics: ["sum-formulas"],
    grade: 10,
    difficulty: 1,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  //3
  {
    question: "რისი ტოლია $\\cos \\alpha - \\cos \\beta$ გამოსახულების მნიშვნელობა?",
    options: [
      "$2 \\sin\\left(\\dfrac{\\alpha - \\beta}{2}\\right) \\cdot \\sin\\left(\\dfrac{\\alpha + \\beta}{2}\\right)$",
      "$2 \\cos\\left(\\dfrac{\\alpha - \\beta}{2}\\right) \\cdot \\sin\\left(\\dfrac{\\alpha + \\beta}{2}\\right)$",
      "$2 \\cos\\left(\\dfrac{\\alpha - \\beta}{2}\\right) \\cdot \\cos\\left(\\dfrac{\\alpha + \\beta}{2}\\right)$",
      "$-2 \\cos\\left(\\dfrac{\\alpha - \\beta}{2}\\right) \\cdot \\cos\\left(\\dfrac{\\alpha + \\beta}{2}\\right)$",
      "$-2 \\sin\\left(\\dfrac{\\alpha - \\beta}{2}\\right) \\cdot \\sin\\left(\\dfrac{\\alpha + \\beta}{2}\\right)$",
      "$2 \\sin\\left(\\dfrac{\\alpha - \\beta}{2}\\right) \\cdot \\sin\\left(\\dfrac{\\alpha + \\beta}{2}\\right)$"
    ],
    correct: 4,
    solution: "$\\cos α - \\cos β = -2\\sin\\dfrac{α + β}{2}\\sin\\dfrac{α - β}{2}$.<br><br><strong>პასუხი:</strong> ე) $-2 \\sin\\left(\\dfrac{\\alpha - \\beta}{2}\\right) \\cdot \\sin\\left(\\dfrac{\\alpha + \\beta}{2}\\right)$.",
    tags: ["trigonometry", "difference identity"],
    area: "algebra",
    topics: ["product-sum"],
    grade: 10,
    difficulty: 1,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  //4
  {
    question: "რისი ტოლია $\\dfrac{\\sin(\\alpha + \\beta)}{\\cos \\alpha \\cdot \\cos \\beta}$ გამოსახულების მნიშვნელობა?",
    options: [
      "$\ tg \\alpha + \ tg \\beta$",
      "$\\cos(2\\alpha - \\beta)$",
      "$1$",
      "$\\dfrac{\\sqrt{3}}{2}$",
      "$-1$",
      "$\ ctg \\alpha + \ ctg \\beta$"
    ],
    correct: 0,
    solution: "$\\dfrac{\\sin α\\cos β + \\cos α\\sin β}{\\cos α\\cos β} = \\tan α + \\tan β$.<br><br><strong>პასუხი:</strong> ა) $ tg \\alpha +  tg \\beta$.",
    tags: ["trigonometry", "identity"],
    area: "algebra",
    topics: ["sum-formulas"],
    grade: 10,
    difficulty: 1,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  //5
  {
    question: "მართი პარალელეპიპედის ფუძეა რომბი, რომელიც პარალელეპიპედის მცირე დიაგონალური კვეთის ტოლდიდია. იპოვეთ პარალელეპიპედის გვერდითი ზედაპირის ფართობი, თუ რომბის გვერდია $1$, ხოლო რომბის მახვილი კუთხეა $60^\\circ$.",
    options: [
      "$2\\sqrt{3}$",
      "$3\\sqrt{2}$",
      "$3$",
      "$\\sqrt{3} + 2\\sqrt{2}$",
      "$2$",
      "$1{,}4$"
    ],
    correct: 0,
    solution: "რომბის მცირე დიაგონალი $1$-ია (ტოლგვერდა სამკუთხედი), ფართობი $\\sin 60° = \\dfrac{\\sqrt{3}}{2}$. მცირე დიაგონალური კვეთა: $1 \\cdot h = \\dfrac{\\sqrt{3}}{2}$, $h = \\dfrac{\\sqrt{3}}{2}$.<br><br>გვერდითი ზედაპირი: $4 \\cdot 1 \\cdot \\dfrac{\\sqrt{3}}{2} = 2\\sqrt{3}$.<br><br><strong>პასუხი:</strong> ა) $2\\sqrt{3}$.",
    tags: ["geometry", "surface area"],
    area: "solid",
    topics: ["prism","rhombus-rect-sq","cross-sections"],
    grade: 10,
    difficulty: 1,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },


//6
  {
    question: "რისი ტოლია $3\\sin x + 4\\cos x$ გამოსახულების მაქსიმალური მნიშვნელობა?",
    options: ["$3$", "$4$", "$5$", "$6$", "$7$", "$8$"],
    correct: 2,
    solution: "$3\\sin x + 4\\cos x = 5\\sin(x + φ)$, სადაც $\\cos φ = \\frac{3}{5}$, $\\sin φ = \\frac{4}{5}$. მაქსიმუმი $\\sqrt{9 + 16} = 5$.<br><br><strong>პასუხი:</strong> გ) $5$.",
    tags: ["trigonometry", "maximum"],
    area: "algebra",
    topics: ["max-min"],
    grade: 10,
    difficulty: 1,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  //7
  {
    question: "დაშალეთ მამრავლებად: $\\sin x - \\sin y + \\sin(x - y)$",
    options: [
      "$2\\sin\\left(\\dfrac{x - y}{2}\\right) \\sin\\left(\\dfrac{y}{2}\\right)$",
      "$4\\sin\\left(\\dfrac{x - y}{2}\\right) \\cos\\left(\\dfrac{x}{2}\\right) \\cos\\left(\\dfrac{y}{2}\\right)$",
      "$4\\sin\\left(\\dfrac{x - y}{2}\\right) \\sin\\left(\\dfrac{y}{2}\\right)$",
      "$4\\sin\\left(\\dfrac{x - y}{2}\\right) \\cos\\left(\\dfrac{y}{2}\\right)$",
      "$2\\sin\\left(\\dfrac{x - y}{2}\\right) \\cos\\left(\\dfrac{y}{2}\\right)$",
      "$4\\sin\\left(\\dfrac{y}{2}\\right) \\cos\\left(\\dfrac{y}{2}\\right)$"
    ],
    correct: 1,
    solution: "$\\sin x - \\sin y = 2\\sin\\dfrac{x - y}{2}\\cos\\dfrac{x + y}{2}$, $\\sin(x - y) = 2\\sin\\dfrac{x - y}{2}\\cos\\dfrac{x - y}{2}$.<br><br>ჯამი: $2\\sin\\dfrac{x - y}{2}\\left(\\cos\\dfrac{x + y}{2} + \\cos\\dfrac{x - y}{2}\\right) = 4\\sin\\dfrac{x - y}{2}\\cos\\dfrac{x}{2}\\cos\\dfrac{y}{2}$.<br><br><strong>პასუხი:</strong> ბ) $4\\sin\\left(\\dfrac{x - y}{2}\\right) \\cos\\left(\\dfrac{x}{2}\\right) \\cos\\left(\\dfrac{y}{2}\\right)$.",
    tags: ["trigonometry", "factoring"],
    area: "algebra",
    topics: ["factoring","product-sum"],
    grade: 10,
    difficulty: 1,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  //8
  {
    question: "$ABCA_1B_1C_1$ მართი სამკუთხა პრიზმის ფუძეა $ABC$ მართკუთხა სამკუთხედი, რომლის $AC$ კათეტია $1$, ხოლო $BC$ კათეტია $1{,}5$. იპოვეთ $ACB_1$ სამკუთხედის ფართობი, თუ პრიზმის სიმაღლეა $\\dfrac{\\sqrt{3}}{2}$.",
    options: ["$\\dfrac{1}{2}$", "$\\dfrac{2}{3}$", "$1{,}5$", "$\\dfrac{\\sqrt{3}}{2}$", "$1$", "$1{,}4$"],
    correct: 3,
    solution: "$AC ⊥ BC$ და $AC ⊥ CC_1$, ამიტომ $AC ⊥ BCC_1B_1$ წახნაგი და $AC ⊥ CB_1$. $CB_1 = \\sqrt{2{,}25 + 0{,}75} = \\sqrt{3}$.<br><br>$S = \\dfrac{1 \\cdot \\sqrt{3}}{2} = \\dfrac{\\sqrt{3}}{2}$.<br><br><strong>პასუხი:</strong> დ) $\\dfrac{\\sqrt{3}}{2}$.",
    tags: ["geometry", "area"],
    area: "prob-stats",
    topics: ["combinatorics","prism","right-triangle"],
    grade: 10,
    difficulty: 1,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  //9
  {
    question: "წესიერი ექვსკუთხა პრიზმის თითოეული წიბოს სიგრძეა $b$. რისი ტოლია ამ ექვსკუთხა პრიზმის ყველა დიაგონალის სიგრძეთა ჯამი?",
    options: ["$18b$", "$6\\sqrt{5}b$", "$24b$", "$7\\sqrt{5}b + 14b$", "$6\\sqrt{5}b + 24b$", "$4\\sqrt{7}b + 28b$"],
    correct: 4,
    solution: "ქვედა ფუძის თითოეული წვეროდან ზედა ფუძის იმ წვეროებამდე, რომლებიც მასთან ერთ წახნაგში არ არის, გადის სამი დიაგონალი: ორი ფუძეში $\\sqrt{3}b$-იანი გეგმილით (სიგრძე $\\sqrt{b^2 + 3b^2} = 2b$) და ერთი $2b$-იანი გეგმილით (სიგრძე $\\sqrt{5}b$).<br><br>ჯამი: $6(2 \\cdot 2b + \\sqrt{5}b) = 24b + 6\\sqrt{5}b$.<br><br><strong>პასუხი:</strong> ე) $6\\sqrt{5}b + 24b$.",
    tags: ["geometry", "diagonals"],
    area: "solid",
    topics: ["prism"],
    grade: 10,
    difficulty: 1,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  //10
  {
    question: "პატარა გიგიმ სხვადასხვა ფიგურებით ააგო სასახლე ისე, რომ მიიღო სივრცული მრავალწახნაგა სხეული, რომელსაც ჰქონდა $20$ წვერო და $36$ წიბო. რამდენი წახნაგი აქვს ამ სხეულს?",
    options: ["$10$", "$14$", "$12$", "$16$", "$20$", "$18$"],
    correct: 5,
    solution: "ეილერის ფორმულა: $V - E + F = 2$, $20 - 36 + F = 2$, $F = 18$.<br><br><strong>პასუხი:</strong> ვ) $18$.",
    tags: ["geometry", "polyhedra"],
    area: "geometry",
    topics: [],
    grade: 10,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  //11
  {
    question: "რა მრავალკუთხედი შეიძლება მივიღოთ ტრაპეციის რაიმე სიბრტყეზე პარალელური დაგეგმილებით?",
    options: ["სამკუთხედი", "კვადრატი", "მართკუთხედი", "პარალელოგრამი", "რომბი", "ტრაპეცია"],
    correct: 5,
    solution: "პარალელური დაგეგმილება ინარჩუნებს წრფეთა პარალელურობას და პარალელური მონაკვეთების შეფარდებას, ამიტომ ტრაპეციის გეგმილი ისევ ტრაპეციაა (ფუძეების შეფარდებით).<br><br><strong>პასუხი:</strong> ვ) ტრაპეცია.",
    tags: ["geometry", "cross-section"],
    area: "geometry",
    topics: ["trapezoid","polygon-basics","parallelogram"],
    grade: 10,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  //12
  {
    question: "იპოვეთ $y = 2\\cos\\left(2x - \\dfrac{\\pi}{4}\\right) + 1$ ფუნქციის გრაფიკის ორდინატათა ღერძთან კვეთის წერტილის ორდინატა.",
    options: ["$2$", "$3$", "$-\\sqrt{2} + 1$", "$-\\sqrt{2} - 1$", "$\\sqrt{2} + 1$", "$\\sqrt{2} - 1$"],
    correct: 4,
    solution: "$x = 0$: $y = 2\\cos\\left(-\\dfrac{\\pi}{4}\\right) + 1 = \\sqrt{2} + 1$.<br><br><strong>პასუხი:</strong> ე) $\\sqrt{2} + 1$.",
    tags: ["functions", "graph"],
    area: "solid",
    topics: ["cross-sections"],
    grade: 10,
    difficulty: 2,
    type: ["graph"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  //13
  {
    question: "მართი პრიზმის ფუძეა პარალელოგრამი $1$ და $2$-ის ტოლი გვერდებით. პრიზმის სიმაღლეა $3$, ხოლო მცირე დიაგონალი დახრილია ფუძის სიბრტყისადმი $60^\\circ$-იანი კუთხით. იპოვეთ პრიზმის სრული ზედაპირის ფართობი?",
    options: ["$\\sqrt{5} + 38$", "$\\sqrt{15} + 18$", "$\\sqrt{35} + 8$", "$2\\sqrt{3} + 18$", "$\\sqrt{7{,}5} + 18$", "$\\sqrt{35} + 9$"],
    correct: 3,
    solution: "მცირე დიაგონალის გეგმილი — ფუძის მცირე დიაგონალი: $3\\cot 60° = \\sqrt{3}$. $3 = 1 + 4 - 4\\cos θ$, $\\cos θ = \\dfrac{1}{2}$, $θ = 60°$; ფუძის ფართობი $1 \\cdot 2 \\cdot \\sin 60° = \\sqrt{3}$.<br><br>$S = 2\\sqrt{3} + 2(1 + 2) \\cdot 3 = 2\\sqrt{3} + 18$.<br><br><strong>პასუხი:</strong> დ) $2\\sqrt{3} + 18$.",
    tags: ["geometry", "surface area"],
    area: "geometry",
    topics: ["parallelogram","prism"],
    grade: 10,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  //14
  {
    question: "დაადგინეთ $y = |2\\sin(3x - 7) - 1| + 1$ ფუნქციის მნიშვნელობათა სიმრავლე.",
    options: ["$[1; 4]$", "$[1; 5]$", "$[1; 3]$", "$[1; 4{,}5]$", "$[0; 4]$", "$\\mathbb{R}$"],
    correct: 0,
    solution: "$2\\sin(3x - 7) - 1 \\in [-3; 1]$, მოდული $\\in [0; 3]$, $+1$: $[1; 4]$.<br><br><strong>პასუხი:</strong> ა) $[1; 4]$.",
    tags: ["functions", "range"],
    area: "algebra",
    topics: ["function-basics"],
    grade: 10,
    difficulty: 2,
    type: ["compute"],
    method: ["absolute"],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  //15
  {
    question: "ჩამოთვლილთაგან რომელია ჭეშმარიტი, თუ მთელ რიცხვით ღერძზე განსაზღვრული $f, g$ და $h$ ფუნქციებისათვის, $y = (f(\\sin2 x) - g(\\cos3 x)) \\cdot h(\ tg 1{,}5x)$ არის ლუწი.",
    options: [
      "$f$ და $g$ კენტია, $h$ ნებისმიერია",
      "$f$ და $h$ ლუწია, $g$ ნებისმიერია",
      "$f$ და $g$ ლუწია, $h$ ნებისმიერია",
      "$f$ და $h$ კენტია, $g$ ნებისმიერია",
      "$g$ და $h$ ლუწია, $f$ ნებისმიერია",
      "$g$ და $h$ კენტია, $f$ ნებისმიერია"
    ],
    correct: 1,
    solution: "$\\cos 3x$ ლუწია, ამიტომ $g(\\cos 3x)$ ლუწია ნებისმიერი $g$-სთვის. $\\sin 2x$ და $\\tan 1{,}5x$ კენტია, ამიტომ $f(\\sin 2x)$ და $h(\\tan 1{,}5x)$ ლუწია, როცა $f$ და $h$ ლუწია. მაშინ $(\\text{ლუწი} - \\text{ლუწი}) \\cdot \\text{ლუწი}$ ლუწია.<br><br><strong>პასუხი:</strong> ბ) $f$ და $h$ ლუწია, $g$ ნებისმიერია.",
    tags: ["even/odd", "functions"],
    area: "algebra",
    topics: ["function-props","sum-formulas"],
    grade: 10,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  //16
  {
    question: "გამოთვალეთ გამოსახულების მნიშვნელობა: $\\sin 20^\\circ \\cdot \\sin 40^\\circ \\cdot \\sin 80^\\circ$",
    options: [
      "$\\sin 40^\\circ + \\sin 20^\\circ$",
      "$\\dfrac{1}{4} \\cos 10^\\circ$",
      "$\\dfrac{1}{8} \ tg 20^\\circ$",
      "$\\dfrac{3}{8}$",
      "$\\dfrac{\\sqrt{3}}{8}$",
      "$\\dfrac{\\sqrt{3}}{2}$"
    ],
    correct: 4,
    solution: "$\\sin x\\sin(60° - x)\\sin(60° + x) = \\dfrac{1}{4}\\sin 3x$; $x = 20°$: $\\dfrac{1}{4}\\sin 60° = \\dfrac{\\sqrt{3}}{8}$.<br><br><strong>პასუხი:</strong> ე) $\\dfrac{\\sqrt{3}}{8}$.",
    tags: ["trigonometry", "product"],
    area: "algebra",
    topics: ["product-sum"],
    grade: 10,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  //17
  {
    question: "გამოთვალეთ გამოსახულების მნიშვნელობა: $\\cos 20^\\circ \\cdot \\cos 40^\\circ \\cdot \\cos 60^\\circ \\cdot \\cos 80^\\circ$",
    options: [
      "$\\dfrac{1}{16}$",
      "$\\dfrac{1}{8}$",
      "$\\dfrac{1}{4}$",
      "$\\dfrac{1}{2}$",
      "$-\\dfrac{1}{4}$",
      "$-\\dfrac{1}{8}$"
    ],
    correct: 0,
    solution: "$\\cos x\\cos(60° - x)\\cos(60° + x) = \\dfrac{1}{4}\\cos 3x$; $x = 20°$: $\\dfrac{1}{8}$. $\\cos 60° = \\dfrac{1}{2}$-ზე გამრავლებით: $\\dfrac{1}{16}$.<br><br><strong>პასუხი:</strong> ა) $\\dfrac{1}{16}$.",
    tags: ["trigonometry", "product"],
    area: "algebra",
    topics: ["trig-identities"],
    grade: 10,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  //18
  {
    question: "ჩამოთვლილთაგან რისი ტოლი უნდა იყოს $k$ პარამეტრი, რომ $f(x) = \\sin(\\sqrt{2}x) + \\sin(kx)$ ფუნქცია იყოს პერიოდული?",
    options: ["$k = 1$", "$k = 2$", "$k = \\sqrt{3}$", "$k = \\dfrac{1}{\\sqrt{2}}$", "$k \\in \\mathbb{R}$", "$k \\in \\mathbb{R} \\setminus \\{0\\}$"],
    correct: 3,
    solution: "პერიოდები $\\dfrac{2\\pi}{\\sqrt{2}}$ და $\\dfrac{2\\pi}{k}$; ჯამი პერიოდულია, როცა მათი შეფარდება $\\dfrac{k}{\\sqrt{2}}$ რაციონალურია. $k = \\dfrac{1}{\\sqrt{2}}$: $\\dfrac{1}{2}$ ✓.<br><br><strong>პასუხი:</strong> დ) $k = \\dfrac{1}{\\sqrt{2}}$.",
    tags: ["periodicity", "parameters"],
    area: "algebra",
    topics: ["function-props"],
    grade: 10,
    difficulty: 3,
    type: ["compute"],
    method: ["parameter"],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  //19
  {
    question: "წესიერი ოთხკუთხა პრიზმის დიაგონალური კვეთა კვადრატია. იპოვეთ იმ კუთხის კოსინუსი, რომელსაც პრიზმის დიაგონალი ადგენს გვერდით წახნაგთან.",
    options: ["$\\dfrac{\\sqrt{3}}{2}$", "$\\dfrac{\\sqrt{3}}{\\sqrt{7}}$", "$\\dfrac{2\\sqrt{3}}{3}$", "$\\dfrac{\\sqrt{3}}{4}$", "$\\dfrac{\\sqrt{3}}{\\sqrt{5}}$", "$\\dfrac{0{,}3\\sqrt{3}}{2}$"],
    correct: 0,
    solution: "ფუძის გვერდი $a$, დიაგონალური კვეთა კვადრატია: $h = a\\sqrt{2}$. დიაგონალი $AC_1 = \\sqrt{2a^2 + 2a^2} = 2a$. მისი გეგმილი $ABB_1A_1$ წახნაგზე — $AB_1 = \\sqrt{a^2 + 2a^2} = a\\sqrt{3}$.<br><br>$\\cos φ = \\dfrac{a\\sqrt{3}}{2a} = \\dfrac{\\sqrt{3}}{2}$.<br><br><strong>პასუხი:</strong> ა) $\\dfrac{\\sqrt{3}}{2}$.",
    tags: ["geometry", "cosine"],
    area: "solid",
    topics: ["prism","cross-sections"],
    grade: 10,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  //20
  {
    question: "პირველი მართი ოთხკუთხა პრიზმის სიმაღლეა $4$, ხოლო ფუძეში მყოფი ოთხკუთხედის დიაგონალების ჯამია $10$. მეორე ოთხკუთხა პრიზმის წვეროები ემთხვევა პირველის ფუძეების გვერდების შუაწერტილებს. იპოვეთ მეორე პრიზმის გვერდითი ზედაპირის ფართობი.",
    options: ["$20$", "$24$", "$28$", "$32$", "$36$", "$40$"],
    correct: 5,
    solution: "მეორე პრიზმის ფუძე პირველის ფუძის გვერდების შუაწერტილებით შედგენილი პარალელოგრამია; მისი გვერდები დიაგონალების ნახევრებია, პერიმეტრი $d_1 + d_2 = 10$. სიმაღლე იგივეა ($4$).<br><br>$S_{გვ} = 10 \\cdot 4 = 40$.<br><br><strong>პასუხი:</strong> ვ) $40$.",
    tags: ["geometry", "surface area"],
    area: "solid",
    topics: ["prism"],
    grade: 10,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

    //21
  {
    question: "იპოვეთ $a$ პარამეტრის ყველა შესაძლო მნიშვნელობა, თუ ცნობილია, რომ $y = |a \\cdot \\cos x + 3|$ ფუნქციის მნიშვნელობათა სიმრავლეა $[0; a + 3]$.",
    options: ["$a < 0$", "$a \\geq 3$", "$a \\leq 0$", "$a \\geq 0$", "$a \\in [2{,}5; 15]$", "$a \\in [2{,}5; 27{,}5]$"],
    correct: 1,
    solution: "$0$ უნდა მიიღწეოდეს: $a\\cos x = -3$ ამოხსნადია, $|a| \\ge 3$. $a \\ge 3$-ზე $a\\cos x + 3 \\in [3 - a; 3 + a]$, მოდული — $[0; a + 3]$ ✓. $a \\le -3$-ზე უდიდესი მნიშვნელობა $3 - a \\ne a + 3$.<br><br><strong>პასუხი:</strong> ბ) $a \\geq 3$.",
    tags: ["functions", "range", "parameters"],
    area: "algebra",
    topics: ["function-basics"],
    grade: 10,
    difficulty: 3,
    type: ["compute"],
    method: ["parameter","absolute"],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  //22
  {
    question: "დაადგინეთ $y = 2 \\cdot \\cos x - 3 \\cdot \\sqrt{\\cos x} - \\dfrac{3}{8}$ ფუნქციის მნიშვნელობათა სიმრავლე.",
    options: [
      "$y \\in \\mathbb{R}$",
      "$y \\in$ ∅",
      "$y \\in \\left[ -\\dfrac{3}{2}; -1\\dfrac{3}{8} \\right]$",
      "$y \\in [0; 1]$",
      "$y \\in [0; +\\infty)$",
      "$y \\in \\left[ -\\dfrac{3}{2}; -\\dfrac{3}{8} \\right]$"
    ],
    correct: 5,
    solution: "$t = \\sqrt{\\cos x} \\in [0; 1]$: $y = 2t^2 - 3t - \\dfrac{3}{8}$. წვერო $t = \\dfrac{3}{4}$: $y = -\\dfrac{3}{2}$; $t = 0$: $-\\dfrac{3}{8}$; $t = 1$: $-\\dfrac{11}{8}$.<br><br><strong>პასუხი:</strong> ვ) $y \\in \\left[ -\\dfrac{3}{2}; -\\dfrac{3}{8} \\right]$.",
    tags: ["functions", "domain", "range"],
    area: "algebra",
    topics: ["function-basics"],
    grade: 10,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  //23
  {
    question: "რამდენი წყვეტის წერტილი ექნება $y = 3 \ tg(2x + 3)$ ფუნქციას, როცა $x \\in [0; 2\\pi]$?",
    options: ["$1$", "$2$", "$3$", "$4$", "$5$", "$6$"],
    correct: 3,
    solution: "წყვეტა: $2x + 3 = \\dfrac{\\pi}{2} + \\pi k$, $x = \\dfrac{\\pi/2 + \\pi k - 3}{2} \\in [0; 2\\pi]$ ⇒ $\\pi k \\in [3 - \\frac{\\pi}{2}; 3 + \\frac{7\\pi}{2}] \\approx [1{,}43; 14{,}0]$, $k = 1, 2, 3, 4$.<br><br><strong>პასუხი:</strong> დ) $4$.",
    tags: ["functions", "discontinuity", "tangent"],
    area: "algebra",
    topics: ["trig-identities"],
    grade: 10,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  //24
  {
    question: "სამკუთხა პრიზმის ფუძეა ტოლგვერდა სამკუთხედი, ხოლო ორი გვერდითი წახნაგი $a$ გვერდის მქონე ტოლი რომბებია. თითოეული გვერდითი წიბო დახრილია ფუძის სიბრტყისადმი $60^\\circ$-იანი კუთხით. იპოვეთ პრიზმის გვერდითი ზედაპირის ფართობი?",
    options: [
      "$\\dfrac{\\sqrt{13}a^2}{5}$",
      "$\\dfrac{2a^2 + \\sqrt{13}a^2}{2}$",
      "$\\dfrac{4a^2 + \\sqrt{13}a^2}{2}$",
      "$\\dfrac{2\\sqrt{13}a^2}{3}$",
      "$\\dfrac{5\\sqrt{26}a^2}{7}$",
      "$\\dfrac{5\\sqrt{26}a^2}{5}$"
    ],
    correct: 1,
    solution: "ორი წახნაგი ტოლი რომბებია, ამიტომ $AA_1$ ტოლ კუთხეებს ადგენს $AB$-სა და $AC$-სთან და მისი გეგმილი $A$ კუთხის ბისექტრისაზეა, რომელიც $BC$-ს მართობულია. ამიტომ $AA_1 ⊥ BC$ და მესამე წახნაგი კვადრატია: $a^2$.<br><br>$\\cos∠(AA_1, AB) = \\cos 60° \\cos 30° = \\dfrac{\\sqrt{3}}{4}$, $\\sin = \\dfrac{\\sqrt{13}}{4}$; რომბი $\\dfrac{\\sqrt{13}}{4}a^2$.<br><br>$S = a^2 + \\dfrac{\\sqrt{13}}{2}a^2 = \\dfrac{2a^2 + \\sqrt{13}a^2}{2}$.<br><br><strong>პასუხი:</strong> ბ) $\\dfrac{2a^2 + \\sqrt{13}a^2}{2}$.",
    tags: ["geometry", "surface area"],
    area: "solid",
    topics: ["prism","isosceles","rhombus-rect-sq"],
    grade: 10,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  //25
  {
    question: "მართკუთხედის დიაგონალების გადაკვეთის წერტილზე გავლებულია სიბრტყე ისე, რომ მართკუთხედის ორი წვერო (რომლებიც სიბრტყის ერთმხარესაა) სიბრტყიდან დაშორებულები არიან $1$ და $2$ ერთეულით. მართკუთხედის დიაგონალებია $6$-ის ტოლი, ხოლო დიაგონალებს შორის $60^\\circ$-ია. იპოვეთ ამ მართკუთხედის ამავე სიბრტყეზე დაგეგმილებით მიღებული ფიგურის ფართობი.",
    options: [
      "$3\\sqrt{15}$",
      "$5\\sqrt{13}$",
      "$2\\sqrt{65}$",
      "$5\\sqrt{31}$",
      "$10\\sqrt{7}$",
      "$11\\sqrt{8}$"
    ],
    correct: 0,
    solution: "გვერდები: $3$ და $3\\sqrt{3}$, ფართობი $9\\sqrt{3}$. წერტილის მანძილი სიბრტყემდე $= \\sin φ \\cdot (\\vec{m} \\cdot \\vec{OV})$, სადაც $φ$ — სიბრტყეებს შორის კუთხე. ერთ მხარეს მეზობელი $A$ და $B$ წვეროებია. $∠AOB = 60°$-ის შემთხვევაში ($AB = 3$): $3\\cos(60° - ψ) = 2 \\cdot 3\\cos ψ$ ⇒ $\\tan ψ = \\sqrt{3}$, $\\vec{m} \\cdot \\vec{OA} = 1{,}5$, $\\sin φ = \\dfrac{1}{1{,}5} = \\dfrac{2}{3}$. ($∠AOB = 120°$ იძლევა $\\sin φ > 1$ — შეუძლებელია.)<br><br>$\\cos φ = \\dfrac{\\sqrt{5}}{3}$, გეგმილის ფართობი $9\\sqrt{3} \\cdot \\dfrac{\\sqrt{5}}{3} = 3\\sqrt{15}$.<br><br><strong>პასუხი:</strong> ა) $3\\sqrt{15}$.",
    tags: ["geometry", "spatial", "area"],
    area: "geometry",
    topics: ["rhombus-rect-sq"],
    grade: 10,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  }
];
