quizData = [
  // 1
  {
    question: "რამდენ აცდენილ წრფეთა წყვილი მიიღება თუ განვიხილავთ რომელიმე ტეტრაედრის წიბოების შემცველ ყველა წრფეს?",
    options: ["$1$", "$2$", "$3$", "$4$", "$5$", "$6$"],
    correct: 2,
    solution: "ტეტრაედრის $6$ წიბოდან აცდენილია მხოლოდ მოპირდაპირე წიბოები (საერთო წვერო არ აქვთ) — $3$ წყვილი.<br><br><strong>პასუხი:</strong> გ) $3$.",
    tags: [],
    area: "solid",
    topics: ["pyramid","parallel-space"],
    grade: 10,
    difficulty: 1,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // 2
  {
    question: "დახრილი სიბრტყესთან ადგენს $45^{\\circ}$-იან კუთხეს. ამ დახრილის გეგმილი იგივე სიბრტყეზე გავლებულ $𝒂$ წრფესთან ადგენს ასევე $45^{\\circ}$-ს. რა კუთხეს ადგენს დახრილი $a$ წრფესთან?",
    options: ["$15^\\circ$", "$22{,}5^\\circ$", "$30^\\circ$", "$45^\\circ$", "$60^\\circ$", "$75^\\circ$"],
    correct: 4,
    solution: "სამი კოსინუსის ფორმულა: $\\cos γ = \\cos 45° \\cdot \\cos 45° = \\dfrac{1}{2}$, $γ = 60°$.<br><br><strong>პასუხი:</strong> ე) $60^\\circ$.",
    tags: [],
    area: "geometry",
    topics: [],
    grade: 10,
    difficulty: 1,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // 3
  {
    question: "დაალაგეთ ზრდადობით (მცირედან დიდისკენ) $𝑎 = \\sin 4$, $𝑏 = \\tan 95^\\circ$, $𝑐 = \\cos 7$.",
    options: ["$𝑎; 𝑏; 𝑐$", "$𝑎; 𝑐; 𝑏$", "$𝑏; 𝑐; 𝑎$", "$𝑏; 𝑎; 𝑐$", "$𝑐; 𝑏; 𝑎$", "$𝑐; 𝑎; 𝑏$"],
    correct: 3,
    solution: "$\\sin 4 \\approx -0{,}76$ ($4 \\in (\\pi; \\frac{3\\pi}{2})$); $\\tan 95° \\approx -11{,}4$; $\\cos 7 = \\cos(7 - 2\\pi) \\approx \\cos 0{,}72 \\approx 0{,}75$.<br><br>$b < a < c$.<br><br><strong>პასუხი:</strong> დ) $𝑏; 𝑎; 𝑐$.",
    tags: [],
    area: "algebra",
    topics: ["numeric-ineq","function-props","reduction"],
    grade: 10,
    difficulty: 1,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // 4
  {
    question: "$\\sin(\\alpha − 90^\\circ) − \\cos(180^\\circ + \\alpha) + \\sin(\\alpha + \\beta) \\left( \\frac{1}{\\cos^2 \\beta} − 1 − \\tan^2 \\beta \\right) = $",
    options: ["$0$", "$1$", "$-1$", "$2$", "$-2$", "$3$"],
    correct: 0,
    solution: "$\\sin(α - 90°) = -\\cos α$, $-\\cos(180° + α) = \\cos α$, $\\dfrac{1}{\\cos^2 β} - 1 - \\tan^2 β = 0$.<br><br>ჯამი $0$.<br><br><strong>პასუხი:</strong> ა) $0$.",
    tags: [],
    area: "algebra",
    topics: ["reduction","sum-formulas"],
    grade: 10,
    difficulty: 1,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // 5
  {
    question: "რამდენი დიაგონალი აქვს შვიდკუთხა პრიზმას?",
    options: ["$14$", "$21$", "$28$", "$7$", "$35$", "$42$"],
    correct: 2,
    solution: "$n$-კუთხა პრიზმის თითოეული წვეროდან $n - 3$ დიაგონალი გადის, სულ $\\dfrac{2n(n - 3)}{2} = n(n - 3) = 7 \\cdot 4 = 28$.<br><br><strong>პასუხი:</strong> გ) $28$.",
    tags: [],
    area: "solid",
    topics: ["prism"],
    grade: 10,
    difficulty: 1,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
    // 6
  {
    question: "იპოვეთ $y = \\cos 4x + \\sin^2 2x$ ფუნქციის უმცირესი დადებითი პერიოდი.",
    options: ["$\\pi$", "$2\\pi$", "$3\\pi$", "$4\\pi$", "$0{,}5\\pi$", "$0{,}25\\pi$"],
    correct: 4,
    solution: "$\\sin^2 2x = \\dfrac{1 - \\cos 4x}{2}$, ამიტომ $y = \\dfrac{1}{2} + \\dfrac{\\cos 4x}{2}$, პერიოდი $\\dfrac{2\\pi}{4} = \\dfrac{\\pi}{2}$.<br><br><strong>პასუხი:</strong> ე) $0{,}5\\pi$.",
    tags: [],
    area: "algebra",
    topics: ["function-props"],
    grade: 10,
    difficulty: 1,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // 7
  {
    question: "მართი სამკუთხა პრიზმის ფუძის გვერდზე, ფუძის სიბრტყისადმი $30^{\\circ}$-იანი დახრით გავლებული სიბრტყე პრიზმას კვეთს ისე, რომ კვეთაში მიიღება სამკუთხედი, რომლის ფართობია $4\\sqrt{3}$. იპოვეთ პრიზმის ფუძის ფართობი.",
    options: ["$1$", "$2$", "$3$", "$4$", "$5$", "$6$"],
    correct: 5,
    solution: "კვეთის გეგმილი ფუძეზე მთელი ფუძეა: $S_{ფ} = S_{კვ} \\cos 30° = 4\\sqrt{3} \\cdot \\dfrac{\\sqrt{3}}{2} = 6$.<br><br><strong>პასუხი:</strong> ვ) $6$.",
    tags: [],
    area: "solid",
    topics: ["prism","cross-sections"],
    grade: 10,
    difficulty: 1,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // 8
  {
    question: "გამოთვალეთ $\\sin(\\arccos(-0{,}6))$",
    options: ["$0{,}8$", "$−0{,}8$", "$0{,}6$", "$−0{,}6$", "$−\\cos 0{,}6$", "$\\cos 0{,}6$"],
    correct: 0,
    solution: "$α = \\arccos(-0{,}6) \\in [0; \\pi]$, ამიტომ $\\sin α \\ge 0$: $\\sqrt{1 - 0{,}36} = 0{,}8$.<br><br><strong>პასუხი:</strong> ა) $0{,}8$.",
    tags: [],
    area: "algebra",
    topics: ["inverse-trig"],
    grade: 10,
    difficulty: 1,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // 9
  {
    question: "რამდენი ამონახსნი აქვს $\\sqrt{3}\\sin x + \\cos x = 2$ განტოლებას $[0; 2\\pi]$ შუალედში?",
    options: ["$1$", "$2$", "$3$", "$4$", "$5$", "$6$"],
    correct: 0,
    solution: "$2\\sin\\left(x + \\frac{\\pi}{6}\\right) = 2$, $x + \\frac{\\pi}{6} = \\frac{\\pi}{2} + 2\\pi k$, $x = \\frac{\\pi}{3} + 2\\pi k$ — $[0; 2\\pi]$-ში ერთი.<br><br><strong>პასუხი:</strong> ა) $1$.",
    tags: [],
    area: "algebra",
    topics: ["trig-eq"],
    grade: 10,
    difficulty: 1,
    type: ["solve"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // 10
  {
    question: "სამკუთხა პირამიდის ყველა წიბო $1$-ის ტოლია. ერთ-ერთი გვერდითი წიბოს შუა წერტილზე გავლებულია პირამიდის ფუძის სიბრტყის მართობული კვეთა, რომელიც ამ წიბოს მოპირდაპირე ფუძის გვერდის პარალელურად გადაკვეთს პირამიდის ფუძის სიბრტყეს. იპოვეთ კვეთაში მიღებული სამკუთხედის ფართობი.",
    options: [
      "$\\frac{1}{6\\sqrt{3}}$",
      "$\\frac{\\sqrt{3}}{16}$",
      "$\\frac{1}{6\\sqrt{6}}$",
      "$\\frac{1}{3\\sqrt{6}}$",
      "$\\frac{1}{2\\sqrt{6}}$",
      "$\\frac{1}{6\\sqrt{2}}$"
    ],
    correct: 2,
    solution: "ტეტრაედრის სიმაღლე $\\sqrt{\\frac{2}{3}}$; $SA$-ს შუაწერტილი $P$ ფუძიდან $\\dfrac{1}{\\sqrt{6}}$-ზეა, მისი გეგმილი — $AO$-ს შუაში ($O$ — ფუძის ცენტრი), $A$-დან ფუძის სიმაღლის $\\dfrac{1}{3}$-ზე. კვეთა სამკუთხედია $P$ წვეროთი და ფუძეში $BC$-ს პარალელური მონაკვეთით $\\dfrac{1}{3}$.<br><br>$S = \\dfrac{1}{2} \\cdot \\dfrac{1}{3} \\cdot \\dfrac{1}{\\sqrt{6}} = \\dfrac{1}{6\\sqrt{6}}$.<br><br><strong>პასუხი:</strong> გ) $\\frac{1}{6\\sqrt{6}}$.",
    tags: [],
    area: "solid",
    topics: ["pyramid","perpendicular-space","cross-sections"],
    grade: 10,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
    // 11
  {
    question: "წესიერი, სამკუთხა, წაკვეთილი პირამიდის ფუძის გვერდებია $1$ და $2$. ამ წაკვეთილი პირამიდის გვერდითი წიბო დიდი ფუძის გვერდთან ადგენს $60^{\\circ}$-იან კუთხეს. იპოვეთ პირამიდის სრული ზედაპირის ფართობი.",
    options: [
      "$\\frac{7\\sqrt{3}}{2}$",
      "$\\frac{7\\sqrt{2}}{2}$",
      "$\\frac{7\\sqrt{3}}{3}$",
      "$\\frac{7\\sqrt{2}}{3}$",
      "$\\frac{14}{\\sqrt{2}}$",
      "$\\frac{14}{\\sqrt{3}}$"
    ],
    correct: 0,
    solution: "გვერდითი წახნაგი ტოლფერდა ტრაპეციაა ფუძეებით $2$ და $1$, ფუძესთან $60°$: სიმაღლე $\\dfrac{1}{2}\\tan 60° = \\dfrac{\\sqrt{3}}{2}$, ფართობი $\\dfrac{3\\sqrt{3}}{4}$.<br><br>ფუძეები: $\\dfrac{\\sqrt{3}}{4}(1 + 4) = \\dfrac{5\\sqrt{3}}{4}$. სრული: $\\dfrac{9\\sqrt{3}}{4} + \\dfrac{5\\sqrt{3}}{4} = \\dfrac{7\\sqrt{3}}{2}$.<br><br><strong>პასუხი:</strong> ა) $\\frac{7\\sqrt{3}}{2}$.",
    tags: [],
    area: "solid",
    topics: ["pyramid"],
    grade: 10,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // 12
  {
    question: "ამოხსენით $\\sin2 x + \\sin x < 0$ უტოლობა. (პასუხებში ყველგან იგულისხმეთ $k ∈ \\mathbb{Z}$)",
    options: [
      "$x ∈ \\left(-\\frac{\\pi}{3} + \\pi k; \\pi k\\right) \\cup \\left(\\frac{\\pi}{3} + \\pi k; \\pi + \\pi k\\right)$",
      "$x ∈ \\left(-\\frac{2\\pi}{3} + 2\\pi k; \\pi + 2\\pi k\\right)$",
      "$x ∈ \\left(-\\frac{2\\pi}{3}; \\frac{2\\pi}{3}\\right)$",
      "$x ∈ (2\\pi k; \\pi + 2\\pi k)$",
      "$x ∈$ ∅",
      "$x ∈ \\left(-\\frac{2\\pi}{3} + 2\\pi k; 2\\pi k\\right) \\cup \\left(\\frac{2\\pi}{3} + 2\\pi k; \\pi + 2\\pi k\\right)$"
    ],
    correct: 5,
    solution: "$\\sin x(2\\cos x + 1) < 0$. $\\sin x > 0$ და $\\cos x < -\\frac{1}{2}$: $x \\in (\\frac{2\\pi}{3}; \\pi)$. $\\sin x < 0$ და $\\cos x > -\\frac{1}{2}$: $x \\in (-\\frac{2\\pi}{3}; 0)$ (პერიოდით $2\\pi$).<br><br><strong>პასუხი:</strong> ვ) $x ∈ \\left(-\\frac{2\\pi}{3} + 2\\pi k; 2\\pi k\\right) \\cup \\left(\\frac{2\\pi}{3} + 2\\pi k; \\pi + 2\\pi k\\right)$.",
    tags: [],
    area: "algebra",
    topics: ["trig-ineq","sum-formulas","product-sum"],
    grade: 10,
    difficulty: 2,
    type: ["solve"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // 13
  {
    question: "კუბის გვერდია $1$. ამ კუბში ჩახაზულია ოთხკუთხა პირამიდა ისე, რომ წვერო აქვს ერთი წახნაგის დიაგონალების გადაკვეთაზე, ხოლო ფუძე მოპირდაპირე წახნაგს ემთხვევა. იპოვეთ პირამიდის გვერდითი ზედაპირის ფართობი.",
    options: ["$\\sqrt{7}$", "$\\sqrt{6}$", "$\\sqrt{5}$", "$2\\sqrt{3}$", "$3\\sqrt{2}$", "$2\\sqrt{2}$"],
    correct: 2,
    solution: "სიმაღლე $1$, ფუძის გვერდი $1$, აპოთემა $\\sqrt{1 + \\frac{1}{4}} = \\dfrac{\\sqrt{5}}{2}$.<br><br>$S_{გვ} = 4 \\cdot \\dfrac{1}{2} \\cdot 1 \\cdot \\dfrac{\\sqrt{5}}{2} = \\sqrt{5}$.<br><br><strong>პასუხი:</strong> გ) $\\sqrt{5}$.",
    tags: [],
    area: "solid",
    topics: ["prism","pyramid"],
    grade: 10,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // 14
  {
    question: "იპოვეთ $a$ პარამეტრის ყველა მნიშვნელობა, რომლისათვისაც $\\sin^2 x + (2a + 1)\\sin x + a^2 + a = 0$ განტოლებას ექნება ამონახსნი.",
    options: [
      "$a ∈ \\mathbb{R}$",
      "$a ∈$ ∅",
      "$a ∈ [−1; 0]$",
      "$a ∈ [−2; 0]$",
      "$a ∈ [−2; 1]$",
      "$a ∈ [−1; 1]$"
    ],
    correct: 4,
    solution: "$(\\sin x + a)(\\sin x + a + 1) = 0$: $\\sin x = -a$ ან $\\sin x = -a - 1$. ამონახსნი არსებობს, თუ $-a \\in [-1; 1]$ ($a \\in [-1; 1]$) ან $-a - 1 \\in [-1; 1]$ ($a \\in [-2; 0]$).<br><br><strong>პასუხი:</strong> ე) $a ∈ [−2; 1]$.",
    tags: [],
    area: "algebra",
    topics: ["trig-eq"],
    grade: 10,
    difficulty: 2,
    type: ["solve"],
    method: ["parameter"],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // 15
  {
    question: "იპოვეთ $\\sqrt{x^2 + 2} > x − 1$ უტოლობის ამონახსნთა სიმრავლე.",
    options: [
      "$x ∈ [1; +\\infty)$",
      "$x ∈ \\mathbb{R}$",
      "$x ∈$ ∅",
      "$x ∈ (−\\infty; 1)$",
      "$x ∈ (−\\infty; 1]$",
      "$x ∈ (1; +\\infty)$"
    ],
    correct: 1,
    solution: "$x < 1$-ზე მარჯვენა მხარე უარყოფითია — სრულდება. $x \\ge 1$-ზე: $x^2 + 2 > x^2 - 2x + 1$, $x > -\\frac{1}{2}$ — სრულდება.<br><br><strong>პასუხი:</strong> ბ) $x ∈ \\mathbb{R}$.",
    tags: [],
    area: "algebra",
    topics: ["quadratic-ineq"],
    grade: 10,
    difficulty: 2,
    type: ["solve"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
    // 16
  {
    question: "საკოორდინატო სიბრტყეზე მოცემულია $y = −2x + 3$ წრფე. რა წრფეში გარდაისახება აღნიშნული წრფე $M(0;1)$ წერტილის მიმართ ჰომოთეტიით, ჰომოთეტიის კოეფიციენტით $k = 2$?",
    options: [
      "$y = −2x − 5$",
      "$y = −2x + 6$",
      "$y = −2x − 3$",
      "$y = −2x + 5$",
      "$y = −4x + 6$",
      "$y = −5x + 15$"
    ],
    correct: 3,
    solution: "ჰომოთეტია წრფეს პარალელურ წრფეში გადაიყვანს (დახრა $-2$). $(0; 3) \\to M + 2((0; 3) - M) = (0; 5)$.<br><br><strong>პასუხი:</strong> დ) $y = −2x + 5$.",
    tags: [],
    area: "geometry",
    topics: ["similar-figures","line-circle-eq","linear-func"],
    grade: 10,
    difficulty: 2,
    type: ["compute"],
    method: ["coordinates"],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // 17
  {
    question: "იპოვეთ კუთხე $\\vec{a}$ და $\\vec{b}$ არანულოვან ვექტორებს შორის, თუ ცნობილია, რომ $|\\vec{a} + \\vec{b}| = |\\vec{a} − \\vec{b}|$.",
    options: ["$30^{\\circ}$", "$45^{\\circ}$", "$60^{\\circ}$", "$90^{\\circ}$", "$120^{\\circ}$", "$180^{\\circ}$"],
    correct: 3,
    solution: "$|\\vec{a} + \\vec{b}|^2 - |\\vec{a} - \\vec{b}|^2 = 4\\vec{a} \\cdot \\vec{b} = 0$.<br><br><strong>პასუხი:</strong> დ) $90^{\\circ}$.",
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
  // 18
  {
    question: "იპოვეთ კუთხე $\\vec{v}(1; 2; −2)$ ვექტორსა და $XOY$ საკოორდინატო სიბრტყეს შორის.",
    options: [
      "$\\arcsin\\left(\\frac{2}{3}\\right)$",
      "$\\arccos\\left(\\frac{2}{3}\\right)$",
      "$\\arcsin\\left(\\frac{1}{3}\\right)$",
      "$\\arccos\\left(\\frac{1}{3}\\right)$",
      "$\\arctan(\\sqrt{3})$",
      "$\\arctan(1)$"
    ],
    correct: 0,
    solution: "$|\\vec{v}| = 3$; სიბრტყესთან კუთხის სინუსი $= \\dfrac{|z|}{|\\vec{v}|} = \\dfrac{2}{3}$.<br><br><strong>პასუხი:</strong> ა) $\\arcsin\\left(\\frac{2}{3}\\right)$.",
    tags: [],
    area: "geometry",
    topics: ["vectors","line-circle-eq","inverse-trig"],
    grade: 10,
    difficulty: 3,
    type: ["compute"],
    method: ["vectors","coordinates"],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // 19
  {
    question: "$ABC$ სამკუთხედისათვის $M$ წერტილი მედიანების გადაკვეთის წერტილია და $BN$ მედიანაა. გამოსახეთ $\\vec{KM} = c$ ვექტორი $\\vec{KN} = \\vec{a}$ და $\\vec{KB} = \\vec{b}$ ვექტორების საშუალებით თუ $K$ სივრცის რაიმე წერტილია.",
    options: [
      "$c = \\frac{1}{3}\\vec{a} + \\frac{2}{3}\\vec{b}$",
      "$c = \\frac{1}{2}\\vec{a} + \\frac{1}{2}\\vec{b}$",
      "$c = \\frac{2}{3}\\vec{a} + \\frac{1}{3}\\vec{b}$",
      "$c = \\frac{2}{5}\\vec{a} + \\frac{3}{5}\\vec{b}$",
      "$c = \\frac{3}{5}\\vec{a} + \\frac{1}{5}\\vec{b}$",
      "$c = \\frac{3}{5}\\vec{a} + \\frac{2}{5}\\vec{b}$"
    ],
    correct: 2,
    solution: "$BM : MN = 2 : 1$, ამიტომ $\\vec{KM} = \\vec{KB} + \\dfrac{2}{3}(\\vec{KN} - \\vec{KB}) = \\dfrac{2}{3}\\vec{a} + \\dfrac{1}{3}\\vec{b}$.<br><br><strong>პასუხი:</strong> გ) $c = \\frac{2}{3}\\vec{a} + \\frac{1}{3}\\vec{b}$.",
    tags: [],
    area: "geometry",
    topics: ["notable-points","vectors"],
    grade: 10,
    difficulty: 3,
    type: ["compute"],
    method: ["vectors"],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // 20
  {
    question: "სტანდარტულ კამათელს აგორებენ $4$-ჯერ. რისი ტოლია ალბათობა იმისა, რომ ზუსტად $2$-ჯერ გაგორდება $6$-იანი.",
    options: [
      "$\\frac{25}{1296}$",
      "$\\frac{2}{25}$",
      "$\\frac{1}{36}$",
      "$\\frac{25}{216}$",
      "$\\frac{4}{216}$",
      "$\\frac{4}{1296}$"
    ],
    correct: 3,
    solution: "ბერნულის ფორმულა: $C_4^2\\left(\\dfrac{1}{6}\\right)^2\\left(\\dfrac{5}{6}\\right)^2 = \\dfrac{6 \\cdot 25}{1296} = \\dfrac{25}{216}$.<br><br><strong>პასუხი:</strong> დ) $\\frac{25}{216}$.",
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
    // 21
  {
    question: "სამი სახის ტკბილეულიდან უნდა ავარჩიოთ $10$ ცალი ისე, რომ თითოეული სახის ერთი ტკბილეული მაინც იყოს შერჩეული. რამდენნაირადაა ეს შესაძლებელი?",
    options: ["$100$", "$81$", "$64$", "$49$", "$36$", "$25$"],
    correct: 4,
    solution: "$x + y + z = 10$, $x, y, z \\ge 1$: $C_9^2 = 36$.<br><br><strong>პასუხი:</strong> ე) $36$.",
    tags: [],
    area: "prob-stats",
    topics: ["combinatorics"],
    grade: 10,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // 22
  {
    question: "თაროზე ერთმანეთის გვერდით დალაგებულია $10$-ტომეული (ყველა შესაძლო განლაგება თანაბრად მოსალოდნელია). რა არის ალბათობა იმისა, რომ პირველი ტომის გვერდით აღმოჩნდება მეორე ან მესამე ტომი?",
    options: [
      "$\\frac{2}{9}$",
      "$\\frac{3}{10}$",
      "$\\frac{19}{90}$",
      "$\\frac{1}{15}$",
      "$\\frac{1}{90}$",
      "$\\frac{17}{45}$"
    ],
    correct: 5,
    solution: "$P(\\text{მე-2 ტომი გვერდით}) = \\dfrac{2 \\cdot 9 \\cdot 8!}{10!} = \\dfrac{1}{5}$, ასევე მე-3-სთვის. ორივე გვერდით ($2\\,1\\,3$ ან $3\\,1\\,2$): $\\dfrac{2 \\cdot 8!}{10!} = \\dfrac{1}{45}$.<br><br>$\\dfrac{1}{5} + \\dfrac{1}{5} - \\dfrac{1}{45} = \\dfrac{17}{45}$.<br><br><strong>პასუხი:</strong> ვ) $\\frac{17}{45}$.",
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
  // 23
  {
    question: "ამოხსენით $\\begin{cases} \\sqrt{\\sin x \\cdot \\cos y} = \\sqrt{−\\sin x} \\cdot \\sqrt{−\\cos y} \\\\ \\sqrt{\\cos x \\cdot \\sin y} = \\sqrt{\\cos x} \\cdot \\sqrt{\\sin y} \\end{cases}$ განტოლებათა სისტემა თუ ვიცით, რომ $\\sin2 x \\cdot \\sin2 y \\neq 0$. (პასუხებში ყველგან იგულისხმეთ $k, n ∈ \\mathbb{Z}$)",
    options: [
      "$x ∈ (0{,}5\\pi + 2\\pi k; \\pi + 2\\pi k); \\quad y ∈ (1{,}5\\pi + 2\\pi n; 2\\pi + 2\\pi n)$",
      "$x ∈ (2\\pi k; 0{,}5\\pi + 2\\pi k); \\quad y ∈ (2\\pi n; 0{,}5\\pi + 2\\pi n)$",
      "$x ∈ (\\pi + 2\\pi k; 1{,}5\\pi + 2\\pi k); \\quad y ∈ (\\pi + 2\\pi n; 1{,}5\\pi + 2\\pi n)$",
      "$x ∈ \\mathbb{R}; \\quad y ∈ \\mathbb{R}$",
      "$x ∈ (−0{,}5\\pi + 2\\pi k; 2\\pi k); \\quad y ∈ (0{,}5\\pi + 2\\pi n; \\pi + 2\\pi n)$",
      "$x ∈$ ∅; $\\quad y ∈$ ∅"
    ],
    correct: 4,
    solution: "პირველი ტოლობის მარჯვენა მხარის არსებობისთვის $\\sin x \\le 0$, $\\cos y \\le 0$; მეორისთვის — $\\cos x \\ge 0$, $\\sin y \\ge 0$ (და ამ დროს ტოლობები სრულდება). $\\sin 2x \\sin 2y \\ne 0$-ის გამო ყველა უტოლობა მკაცრია.<br><br>$x$ — IV მეოთხედი, $y$ — II მეოთხედი.<br><br><strong>პასუხი:</strong> ე) $x ∈ (−0{,}5\\pi + 2\\pi k; 2\\pi k); \\; y ∈ (0{,}5\\pi + 2\\pi n; \\pi + 2\\pi n)$.",
    tags: [],
    area: "algebra",
    topics: ["trig-eq","linear-systems","sum-formulas"],
    grade: 10,
    difficulty: 3,
    type: ["solve"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // 24
  {
    question: "ჩამოთვლილთაგან რომელი არაა პერიოდული ფუნქცია?",
    options: [
      "$y = \\cos|3x|$",
      "$y = \\cos^2 3x$",
      "$y = |\\cos 3x|$",
      "$y = \\sin^2 3x$",
      "$y = |\\sin 3x|$",
      "$y = \\sin(3|x|)$"
    ],
    correct: 5,
    solution: "$\\cos|3x| = \\cos 3x$ — პერიოდულია, დანარჩენი ოთხიც. $\\sin(3|x|)$ $x < 0$-ზე უდრის $-\\sin 3x$-ს, $x > 0$-ზე $\\sin 3x$-ს — სიმეტრიულია და პერიოდული არ არის.<br><br><strong>პასუხი:</strong> ვ) $y = \\sin(3|x|)$.",
    tags: [],
    area: "algebra",
    topics: ["function-props"],
    grade: 10,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // 25
  {
    question: "რამდენი ამონახსნი აქვს $\\sin 2x = \\sin 3x$ განტოლებას $[0; 2\\pi]$ სიმრავლეში?",
    options: ["$4$", "$5$", "$6$", "$7$", "$8$", "$9$"],
    correct: 3,
    solution: "$\\sin 3x - \\sin 2x = 2\\cos\\dfrac{5x}{2}\\sin\\dfrac{x}{2} = 0$. $\\sin\\frac{x}{2} = 0$: $x = 0, 2\\pi$. $\\cos\\frac{5x}{2} = 0$: $x = \\frac{\\pi}{5} + \\frac{2\\pi k}{5}$: $\\frac{\\pi}{5}, \\frac{3\\pi}{5}, \\pi, \\frac{7\\pi}{5}, \\frac{9\\pi}{5}$.<br><br>სულ $7$.<br><br><strong>პასუხი:</strong> დ) $7$.",
    tags: [],
    area: "algebra",
    topics: ["trig-eq","sum-formulas"],
    grade: 10,
    difficulty: 3,
    type: ["solve"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  }
];
