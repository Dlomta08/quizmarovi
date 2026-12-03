quizData = [
  //1
  {
    question: "რისი ტოლია $\\cos(\\alpha + \\beta) + \\cos(\\alpha - \\beta)$ გამოსახულების მნიშვნელობა?",
    options: [
      "$2 \\cos \\alpha \\cdot \\cos \\beta$",
      "$\\cos \\alpha \\cdot \\cos \\beta$",
      "$0$",
      "$1$",
      "$\\operatorname{tg} \\alpha$",
      "$\\operatorname{ctg} \\alpha$"
    ],
    correct: 0,
    solution: "$\\cos(\\alpha + \\beta) = \\cos\\alpha\\cos\\beta - \\sin\\alpha\\sin\\beta$, $\\cos(\\alpha - \\beta) = \\cos\\alpha\\cos\\beta + \\sin\\alpha\\sin\\beta$.<br><br>ჯამი $2\\cos\\alpha\\cos\\beta$.<br><br><strong>პასუხი:</strong> ა) $2 \\cos \\alpha \\cdot \\cos \\beta$.",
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
    solution: "$\\sin(\\alpha + \\beta) + \\sin(\\alpha - \\beta) = (\\sin\\alpha\\cos\\beta + \\cos\\alpha\\sin\\beta) + (\\sin\\alpha\\cos\\beta - \\cos\\alpha\\sin\\beta) = 2\\sin\\alpha\\cos\\beta$.<br><br><strong>პასუხი:</strong> ბ) $\\sin(\\alpha + \\beta) + \\sin(\\alpha - \\beta)$.",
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
    solution: "კოსინუსების სხვაობის ფორმულა: $\\cos\\alpha - \\cos\\beta = -2\\sin\\dfrac{\\alpha + \\beta}{2}\\sin\\dfrac{\\alpha - \\beta}{2}$.<br><br><strong>პასუხი:</strong> ე) $-2 \\sin\\left(\\dfrac{\\alpha - \\beta}{2}\\right) \\cdot \\sin\\left(\\dfrac{\\alpha + \\beta}{2}\\right)$.",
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
      "$\\operatorname{tg} \\alpha + \\operatorname{tg} \\beta$",
      "$\\cos(2\\alpha - \\beta)$",
      "$1$",
      "$\\dfrac{\\sqrt{3}}{2}$",
      "$-1$",
      "$\\operatorname{ctg} \\alpha + \\operatorname{ctg} \\beta$"
    ],
    correct: 0,
    solution: "$\\dfrac{\\sin\\alpha\\cos\\beta + \\cos\\alpha\\sin\\beta}{\\cos\\alpha\\cos\\beta} = \\operatorname{tg}\\alpha + \\operatorname{tg}\\beta$.<br><br><strong>პასუხი:</strong> ა) $\\operatorname{tg} \\alpha + \\operatorname{tg} \\beta$.",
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
    solution: "რომბის ფართობი $1 \\cdot 1 \\cdot \\sin 60^\\circ = \\dfrac{\\sqrt{3}}{2}$, მცირე დიაგონალი $1$ (ტოლგვერდა სამკუთხედი).<br><br>მცირე დიაგონალური კვეთა $1 \\cdot h = \\dfrac{\\sqrt{3}}{2}$, $h = \\dfrac{\\sqrt{3}}{2}$.<br><br>გვერდითი ზედაპირი $4 \\cdot 1 \\cdot h = 2\\sqrt{3}$.<br><br><strong>პასუხი:</strong> ა) $2\\sqrt{3}$.",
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
    solution: "$3\\sin x + 4\\cos x = 5\\sin(x + \\varphi)$, სადაც $\\cos\\varphi = \\frac{3}{5}$, $\\sin\\varphi = \\frac{4}{5}$. მაქსიმუმი $\\sqrt{3^2 + 4^2} = 5$.<br><br><strong>პასუხი:</strong> გ) $5$.",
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
    solution: "$\\sin x - \\sin y = 2\\sin\\dfrac{x - y}{2}\\cos\\dfrac{x + y}{2}$, $\\sin(x - y) = 2\\sin\\dfrac{x - y}{2}\\cos\\dfrac{x - y}{2}$.<br><br>ჯამი $2\\sin\\dfrac{x - y}{2}\\left(\\cos\\dfrac{x + y}{2} + \\cos\\dfrac{x - y}{2}\\right) = 4\\sin\\dfrac{x - y}{2}\\cos\\dfrac{x}{2}\\cos\\dfrac{y}{2}$.<br><br><strong>პასუხი:</strong> ბ) $4\\sin\\left(\\dfrac{x - y}{2}\\right) \\cos\\left(\\dfrac{x}{2}\\right) \\cos\\left(\\dfrac{y}{2}\\right)$.",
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
    solution: "$AC \\perp BC$ და $AC \\perp BB_1$, ამიტომ $AC \\perp CB_1$.<br><br>$CB_1 = \\sqrt{1{,}5^2 + \\frac{3}{4}} = \\sqrt{3}$, $S = \\dfrac{1}{2} \\cdot 1 \\cdot \\sqrt{3} = \\dfrac{\\sqrt{3}}{2}$.<br><br><strong>პასუხი:</strong> დ) $\\dfrac{\\sqrt{3}}{2}$.",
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
    solution: "ზედა ფუძის ყოველი წვეროდან $3$ დიაგონალი გადის: ორი ქვედა ფუძის წვეროებთან, რომლებთანაც ფუძის დიაგონალი $\\sqrt{3}b$-ა (სიგრძე $\\sqrt{3b^2 + b^2} = 2b$), და ერთი მოპირდაპირესთან (ფუძის დიაგონალი $2b$, სიგრძე $\\sqrt{5}b$).<br><br>სულ $12$ დიაგონალი $2b$ სიგრძით და $6$ — $\\sqrt{5}b$-ით: $24b + 6\\sqrt{5}b$.<br><br><strong>პასუხი:</strong> ე) $6\\sqrt{5}b + 24b$.",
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
    solution: "ეილერის ფორმულით $V - E + F = 2$: $20 - 36 + F = 2$, $F = 18$.<br><br><strong>პასუხი:</strong> ვ) $18$.",
    tags: ["geometry", "polyhedra"],
    area: "solid",
    topics: ["prism"],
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
    solution: "პარალელური დაგეგმილება პარალელურ წრფეებს პარალელურებში გადაიყვანს და პარალელური მონაკვეთების შეფარდებას ინარჩუნებს. ამიტომ ფუძეები პარალელური და არატოლი რჩება — მიიღება ტრაპეცია.<br><br><strong>პასუხი:</strong> ვ) ტრაპეცია.",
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
    solution: "ფუძის მცირე დიაგონალი $\\dfrac{3}{\\operatorname{tg} 60^\\circ} = \\sqrt{3}$. $3 = 1 + 4 - 4\\cos\\theta$, $\\theta = 60^\\circ$.<br><br>ფუძის ფართობი $1 \\cdot 2 \\cdot \\sin 60^\\circ = \\sqrt{3}$, გვერდითი ზედაპირი $6 \\cdot 3 = 18$.<br><br>სრული ზედაპირი $18 + 2\\sqrt{3}$.<br><br><strong>პასუხი:</strong> დ) $2\\sqrt{3} + 18$.",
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
    solution: "$2\\sin(3x - 7) - 1 \\in [-3; 1]$, მოდული $[0; 3]$, ერთის დამატებით $[1; 4]$.<br><br><strong>პასუხი:</strong> ა) $[1; 4]$.",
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
    question: "ჩამოთვლილთაგან რომელია ჭეშმარიტი, თუ მთელ რიცხვით ღერძზე განსაზღვრული $f, g$ და $h$ ფუნქციებისათვის, $y = (f(\\sin2 x) - g(\\cos3 x)) \\cdot h(\\operatorname{tg} 1{,}5x)$ არის ლუწი.",
    options: [
      "$f$ და $g$ კენტია, $h$ ნებისმიერია",
      "$f$ და $h$ ლუწია, $g$ ნებისმიერია",
      "$f$ და $g$ ლუწია, $h$ ნებისმიერია",
      "$f$ და $h$ კენტია, $g$ ნებისმიერია",
      "$g$ და $h$ ლუწია, $f$ ნებისმიერია",
      "$g$ და $h$ კენტია, $f$ ნებისმიერია"
    ],
    correct: 1,
    solution: "$x \\to -x$-ზე $\\sin 2x$ და $\\operatorname{tg} 1{,}5x$ ნიშანს იცვლის, $\\cos 3x$ — არა. თუ $f$ და $h$ ლუწია, $f(-\\sin 2x) = f(\\sin 2x)$, $h(-\\operatorname{tg} 1{,}5x) = h(\\operatorname{tg} 1{,}5x)$, ხოლო $g(\\cos 3x)$ ისედაც არ იცვლება.<br><br><strong>პასუხი:</strong> ბ) $f$ და $h$ ლუწია, $g$ ნებისმიერია.",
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
      "$\\dfrac{1}{8} \\operatorname{tg} 20^\\circ$",
      "$\\dfrac{3}{8}$",
      "$\\dfrac{\\sqrt{3}}{8}$",
      "$\\dfrac{\\sqrt{3}}{2}$"
    ],
    correct: 4,
    solution: "$\\sin\\alpha\\sin(60^\\circ - \\alpha)\\sin(60^\\circ + \\alpha) = \\dfrac{1}{4}\\sin 3\\alpha$. $\\alpha = 20^\\circ$: $\\dfrac{1}{4}\\sin 60^\\circ = \\dfrac{\\sqrt{3}}{8}$.<br><br><strong>პასუხი:</strong> ე) $\\dfrac{\\sqrt{3}}{8}$.",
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
    solution: "$\\cos 20^\\circ\\cos 40^\\circ\\cos 80^\\circ = \\dfrac{8\\sin 20^\\circ\\cos 20^\\circ\\cos 40^\\circ\\cos 80^\\circ}{8\\sin 20^\\circ} = \\dfrac{\\sin 160^\\circ}{8\\sin 20^\\circ} = \\dfrac{1}{8}$.<br><br>$\\cos 60^\\circ = \\dfrac{1}{2}$, ნამრავლი $\\dfrac{1}{16}$.<br><br><strong>პასუხი:</strong> ა) $\\dfrac{1}{16}$.",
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
    solution: "შესაკრებების პერიოდები $\\dfrac{2\\pi}{\\sqrt{2}}$ და $\\dfrac{2\\pi}{k}$. ჯამი პერიოდულია, როცა მათი შეფარდება $\\dfrac{k}{\\sqrt{2}}$ რაციონალურია.<br><br>$k = \\dfrac{1}{\\sqrt{2}}$: $\\dfrac{k}{\\sqrt{2}} = \\dfrac{1}{2}$.<br><br><strong>პასუხი:</strong> დ) $k = \\dfrac{1}{\\sqrt{2}}$.",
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
    solution: "ფუძის გვერდი $a$, დიაგონალური კვეთა კვადრატია: $h = a\\sqrt{2}$. პრიზმის დიაგონალი $\\sqrt{2a^2 + 2a^2} = 2a$.<br><br>დიაგონალის ბოლოდან მის არამოსაზღვრე გვერდით წახნაგამდე მანძილი $a$: $\\sin\\varphi = \\dfrac{a}{2a} = \\dfrac{1}{2}$, $\\cos\\varphi = \\dfrac{\\sqrt{3}}{2}$.<br><br><strong>პასუხი:</strong> ა) $\\dfrac{\\sqrt{3}}{2}$.",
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
    solution: "მეორე პრიზმის ფუძე პირველის ფუძის გვერდების შუაწერტილებით შედგენილი პარალელოგრამია, რომლის გვერდები დიაგონალების ნახევრებია: პერიმეტრი $10$.<br><br>გვერდითი ზედაპირი $10 \\cdot 4 = 40$.<br><br><strong>პასუხი:</strong> ვ) $40$.",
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
    solution: "$0$ მიიღწევა, როცა $a\\cos x = -3$ შესაძლებელია: $|a| \\ge 3$.<br><br>თუ $a \\ge 3$, $a\\cos x + 3 \\in [3 - a; 3 + a]$, მოდულის მნიშვნელობები $[0; a + 3]$. თუ $a \\le -3$, $a + 3 \\le 0$ და $[0; a + 3]$ აზრს კარგავს.<br><br><strong>პასუხი:</strong> ბ) $a \\geq 3$.",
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
    solution: "$t = \\sqrt{\\cos x} \\in [0; 1]$: $y = 2t^2 - 3t - \\dfrac{3}{8}$.<br><br>წვერო $t = \\dfrac{3}{4}$: $y = -\\dfrac{3}{2}$. ბოლოებში $y(0) = -\\dfrac{3}{8}$, $y(1) = -\\dfrac{11}{8}$.<br><br><strong>პასუხი:</strong> ვ) $y \\in \\left[ -\\dfrac{3}{2}; -\\dfrac{3}{8} \\right]$.",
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
    question: "რამდენი წყვეტის წერტილი ექნება $y = 3 \\operatorname{tg}(2x + 3)$ ფუნქციას, როცა $x \\in [0; 2\\pi]$?",
    options: ["$1$", "$2$", "$3$", "$4$", "$5$", "$6$"],
    correct: 3,
    solution: "წყვეტის წერტილები: $2x + 3 = \\dfrac{\\pi}{2} + \\pi k$. $x \\in [0; 2\\pi]$ ნიშნავს $\\pi k \\in \\left[3 - \\frac{\\pi}{2}; 4\\pi + 3 - \\frac{\\pi}{2}\\right] \\approx [1{,}43; 13{,}86]$.<br><br>$k = 1, 2, 3, 4$.<br><br><strong>პასუხი:</strong> დ) $4$.",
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
    solution: "ფუძის გვერდიც და გვერდითი წიბოც $a$-ა. ორი რომბი ტოლია, ამიტომ $AA_1$-ის გეგმილი $A$ კუთხის ბისექტრისაზეა და $AA_1 \\perp BC$: $BCC_1B_1$ კვადრატია, ფართობით $a^2$.<br><br>სამი კოსინუსის თეორემით $\\cos\\angle(AA_1, AB) = \\cos 60^\\circ\\cos 30^\\circ = \\dfrac{\\sqrt{3}}{4}$, $\\sin = \\dfrac{\\sqrt{13}}{4}$. თითო რომბის ფართობი $\\dfrac{\\sqrt{13}}{4}a^2$.<br><br>$a^2 + \\dfrac{\\sqrt{13}}{2}a^2 = \\dfrac{2a^2 + \\sqrt{13}a^2}{2}$.<br><br><strong>პასუხი:</strong> ბ) $\\dfrac{2a^2 + \\sqrt{13}a^2}{2}$.",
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
    solution: "მართკუთხედის ფართობი $\\dfrac{1}{2} \\cdot 36 \\cdot \\sin 60^\\circ = 9\\sqrt{3}$. სიბრტყის ერთ მხარესაა ორი მეზობელი წვერო $A$, $B$: $\\vec{OA} = \\vec{p}$, $\\vec{OB} = \\vec{q}$, $|\\vec{p}| = |\\vec{q}| = 3$.<br><br>ნორმალის გეგმილი $\\vec{m}$ მართკუთხედის სიბრტყეზე: $\\vec{m} \\cdot \\vec{p} = 1$, $\\vec{m} \\cdot \\vec{q} = 2$, $|\\vec{m}| = \\sin\\varphi$. $\\angle AOB = 60^\\circ$-ზე $|\\vec{m}|^2 = \\dfrac{1}{9} + \\dfrac{1}{3} = \\dfrac{4}{9}$ ($120^\\circ$-ზე $|\\vec{m}| > 1$ — შეუძლებელია).<br><br>$\\cos\\varphi = \\dfrac{\\sqrt{5}}{3}$, გეგმილის ფართობი $9\\sqrt{3} \\cdot \\dfrac{\\sqrt{5}}{3} = 3\\sqrt{15}$.<br><br><strong>პასუხი:</strong> ა) $3\\sqrt{15}$.",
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
