quizData = [
  // 1
  {
    question: "რამდენ აცდენილ წრფეთა წყვილი მიიღება თუ განვიხილავთ რომელიმე ტეტრაედრის წიბოების შემცველ ყველა წრფეს?",
    options: ["$1$", "$2$", "$3$", "$4$", "$5$", "$6$"],
    correct: 2,
    solution: "ტეტრაედრის $6$ წიბოდან აცდენილია მხოლოდ მოპირდაპირე წიბოები (საერთო წვეროს არმქონე), ასეთი წყვილი $3$-ია.<br><br><strong>პასუხი:</strong> გ) $3$.",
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
    solution: "სამი კოსინუსის თეორემით $\\cos\\varphi = \\cos 45^\\circ \\cdot \\cos 45^\\circ = \\dfrac{1}{2}$, $\\varphi = 60^\\circ$.<br><br><strong>პასუხი:</strong> ე) $60^\\circ$.",
    tags: [],
    area: "solid",
    topics: ["angles-space","perpendicular-space"],
    grade: 10,
    difficulty: 1,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // 3
  {
    question: "დაალაგეთ ზრდადობით (მცირედან დიდისკენ) $𝑎 = \\sin 4$, $𝑏 = \\operatorname{tg} 95^\\circ$, $𝑐 = \\cos 7$.",
    options: ["$𝑎; 𝑏; 𝑐$", "$𝑎; 𝑐; 𝑏$", "$𝑏; 𝑐; 𝑎$", "$𝑏; 𝑎; 𝑐$", "$𝑐; 𝑏; 𝑎$", "$𝑐; 𝑎; 𝑏$"],
    correct: 3,
    solution: "$4 \\in \\left(\\pi; \\frac{3\\pi}{2}\\right)$: $a = \\sin 4 \\approx -0{,}76$. $b = \\operatorname{tg} 95^\\circ \\approx -11{,}4$. $7 - 2\\pi \\approx 0{,}72$: $c = \\cos 0{,}72 \\approx 0{,}75$.<br><br>$b < a < c$.<br><br><strong>პასუხი:</strong> დ) $b; a; c$.",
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
    question: "$\\sin(\\alpha − 90^\\circ) − \\cos(180^\\circ + \\alpha) + \\sin(\\alpha + \\beta) \\left( \\frac{1}{\\cos^2 \\beta} − 1 − \\operatorname{tg}^2 \\beta \\right) = $",
    options: ["$0$", "$1$", "$-1$", "$2$", "$-2$", "$3$"],
    correct: 0,
    solution: "$\\sin(\\alpha - 90^\\circ) = -\\cos\\alpha$, $-\\cos(180^\\circ + \\alpha) = \\cos\\alpha$. ფრჩხილში $\\dfrac{1}{\\cos^2\\beta} - 1 - \\operatorname{tg}^2\\beta = 0$.<br><br>ჯამი $0$.<br><br><strong>პასუხი:</strong> ა) $0$.",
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
    solution: "ზედა ფუძის ყოველი წვერო უერთდება ქვედა ფუძის $7 - 3 = 4$ წვეროს, რომლებიც მასთან ერთ წახნაგზე არ არის.<br><br>$7 \\cdot 4 = 28$.<br><br><strong>პასუხი:</strong> გ) $28$.",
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
    solution: "$\\sin^2 2x = \\dfrac{1 - \\cos 4x}{2}$, ამიტომ $y = \\dfrac{1}{2} + \\dfrac{1}{2}\\cos 4x$.<br><br>პერიოდი $\\dfrac{2\\pi}{4} = \\dfrac{\\pi}{2}$.<br><br><strong>პასუხი:</strong> ე) $0{,}5\\pi$.",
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
    solution: "კვეთის სამკუთხედის გეგმილი ფუძის სიბრტყეზე პრიზმის ფუძეა, ამიტომ $S_{\\text{ფ}} = S_{\\text{კვ}}\\cos 30^\\circ = 4\\sqrt{3} \\cdot \\dfrac{\\sqrt{3}}{2} = 6$.<br><br><strong>პასუხი:</strong> ვ) $6$.",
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
    solution: "$\\arccos(-0{,}6) \\in [0; \\pi]$, სადაც სინუსი არაუარყოფითია: $\\sin = \\sqrt{1 - 0{,}36} = 0{,}8$.<br><br><strong>პასუხი:</strong> ა) $0{,}8$.",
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
    solution: "$2\\sin\\left(x + \\dfrac{\\pi}{6}\\right) = 2$, $x + \\dfrac{\\pi}{6} = \\dfrac{\\pi}{2} + 2\\pi k$, $x = \\dfrac{\\pi}{3} + 2\\pi k$.<br><br>$[0; 2\\pi]$-ში მხოლოდ $\\dfrac{\\pi}{3}$.<br><br><strong>პასუხი:</strong> ა) $1$.",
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
    solution: "$DABC$ წესიერი ტეტრაედრია, $P$ — $DA$-ს შუაწერტილი, სიმაღლეზე $\\dfrac{h}{2}$, $h = \\sqrt{\\dfrac{2}{3}}$. $P$-ს გეგმილი $A$-დან მედიანაზე $\\dfrac{1}{2} \\cdot \\dfrac{1}{\\sqrt{3}} = \\dfrac{1}{2\\sqrt{3}}$ მანძილზეა.<br><br>კვეთა ფუძეს $BC$-ს პარალელურ მონაკვეთზე კვეთს, რომლის სიგრძე $\\dfrac{1/(2\\sqrt{3})}{\\sqrt{3}/2} \\cdot 1 = \\dfrac{1}{3}$. კვეთა სამკუთხედია ამ ფუძითა და $P$ წვეროთი.<br><br>$S = \\dfrac{1}{2} \\cdot \\dfrac{1}{3} \\cdot \\dfrac{1}{2}\\sqrt{\\dfrac{2}{3}} = \\dfrac{1}{6\\sqrt{6}}$.<br><br><strong>პასუხი:</strong> გ) $\\frac{1}{6\\sqrt{6}}$.",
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
    solution: "გვერდითი წახნაგი ტოლფერდა ტრაპეციაა ფუძეებით $1$, $2$ და $60^\\circ$-იანი კუთხით: სიმაღლე $\\dfrac{1}{2}\\operatorname{tg} 60^\\circ = \\dfrac{\\sqrt{3}}{2}$, ფართობი $\\dfrac{3\\sqrt{3}}{4}$.<br><br>სრული ზედაპირი $3 \\cdot \\dfrac{3\\sqrt{3}}{4} + \\dfrac{\\sqrt{3}}{4} + \\sqrt{3} = \\dfrac{14\\sqrt{3}}{4} = \\dfrac{7\\sqrt{3}}{2}$.<br><br><strong>პასუხი:</strong> ა) $\\frac{7\\sqrt{3}}{2}$.",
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
    solution: "$\\sin x(2\\cos x + 1) < 0$.<br><br>$\\sin x > 0$ და $\\cos x < -\\frac{1}{2}$: $x \\in \\left(\\frac{2\\pi}{3}; \\pi\\right)$. $\\sin x < 0$ და $\\cos x > -\\frac{1}{2}$: $x \\in \\left(-\\frac{2\\pi}{3}; 0\\right)$ (პერიოდი $2\\pi$).<br><br><strong>პასუხი:</strong> ვ) $x ∈ \\left(-\\frac{2\\pi}{3} + 2\\pi k; 2\\pi k\\right) \\cup \\left(\\frac{2\\pi}{3} + 2\\pi k; \\pi + 2\\pi k\\right)$.",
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
    solution: "სიმაღლე $1$, ფუძე $1 \\times 1$ კვადრატი. აპოთემა $\\sqrt{1 + \\frac{1}{4}} = \\dfrac{\\sqrt{5}}{2}$.<br><br>$S = 4 \\cdot \\dfrac{1}{2} \\cdot 1 \\cdot \\dfrac{\\sqrt{5}}{2} = \\sqrt{5}$.<br><br><strong>პასუხი:</strong> გ) $\\sqrt{5}$.",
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
    solution: "$(\\sin x + a)(\\sin x + a + 1) = 0$: $\\sin x = -a$ ან $\\sin x = -a - 1$.<br><br>ამონახსნი არსებობს, როცა $a \\in [-1; 1]$ ან $a \\in [-2; 0]$, ანუ $a \\in [-2; 1]$.<br><br><strong>პასუხი:</strong> ე) $a ∈ [−2; 1]$.",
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
    solution: "ჰომოთეტია წრფეს მის პარალელურ წრფეში გადაიყვანს. $(0; 3)$-ის სახე: $(0; 1 + 2(3 - 1)) = (0; 5)$.<br><br>$y = -2x + 5$.<br><br><strong>პასუხი:</strong> დ) $y = −2x + 5$.",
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
    solution: "$|\\vec{a} + \\vec{b}|^2 - |\\vec{a} - \\vec{b}|^2 = 4\\vec{a} \\cdot \\vec{b} = 0$, ვექტორები მართობულია.<br><br><strong>პასუხი:</strong> დ) $90^{\\circ}$.",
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
      "$\\operatorname{arctg}(\\sqrt{3})$",
      "$\\operatorname{arctg}(1)$"
    ],
    correct: 0,
    solution: "$|\\vec{v}| = 3$. სიბრტყის ნორმალი $Oz$-ია, ამიტომ კუთხის სინუსი $\\dfrac{|z|}{|\\vec{v}|} = \\dfrac{2}{3}$.<br><br><strong>პასუხი:</strong> ა) $\\arcsin\\left(\\frac{2}{3}\\right)$.",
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
    solution: "$M$ მედიანას $BM : MN = 2 : 1$ შეფარდებით ყოფს: $\\vec{KM} = \\vec{KN} + \\dfrac{1}{3}(\\vec{KB} - \\vec{KN}) = \\dfrac{2}{3}\\vec{a} + \\dfrac{1}{3}\\vec{b}$.<br><br><strong>პასუხი:</strong> გ) $c = \\frac{2}{3}\\vec{a} + \\frac{1}{3}\\vec{b}$.",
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
    solution: "ბერნულის ფორმულით $C_4^2\\left(\\dfrac{1}{6}\\right)^2\\left(\\dfrac{5}{6}\\right)^2 = \\dfrac{6 \\cdot 25}{1296} = \\dfrac{25}{216}$.<br><br><strong>პასუხი:</strong> დ) $\\frac{25}{216}$.",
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
    solution: "$x + y + z = 10$, $x, y, z \\ge 1$. $x' = x - 1$ და ა.შ.: $x' + y' + z' = 7$, ამონახსნების რაოდენობა $C_9^2 = 36$.<br><br><strong>პასუხი:</strong> ე) $36$.",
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
    solution: "ალბათობა, რომ კონკრეტული ტომი პირველის გვერდითაა: $\\dfrac{2 \\cdot 9!}{10!} = \\dfrac{1}{5}$. ორივე გვერდით: $\\dfrac{2 \\cdot 8!}{10!} = \\dfrac{1}{45}$.<br><br>$\\dfrac{1}{5} + \\dfrac{1}{5} - \\dfrac{1}{45} = \\dfrac{17}{45}$.<br><br><strong>პასუხი:</strong> ვ) $\\frac{17}{45}$.",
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
    solution: "$\\sin 2x\\sin 2y \\ne 0$, ამიტომ არცერთი სინუსი და კოსინუსი $0$ არ არის. პირველ ტოლობაში მარჯვენა მხარე არსებობს მხოლოდ $\\sin x < 0$, $\\cos y < 0$-ზე, მეორეში — $\\cos x > 0$, $\\sin y > 0$-ზე; ასეთ დროს ტოლობები სრულდება.<br><br>$x$ — IV მეოთხედი, $y$ — II მეოთხედი.<br><br><strong>პასუხი:</strong> ე) $x ∈ (−0{,}5\\pi + 2\\pi k; 2\\pi k); \\quad y ∈ (0{,}5\\pi + 2\\pi n; \\pi + 2\\pi n)$.",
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
    solution: "$\\cos|3x| = \\cos 3x$, დანარჩენიც პერიოდულია. $\\sin 3|x|$ $x > 0$-ზე $\\sin 3x$-ს ემთხვევა, $x < 0$-ზე — $-\\sin 3x$-ს, ამიტომ ნებისმიერი $T > 0$ ძვრა დიდ უარყოფით $x$-ებს დადებითებზე გადაიყვანს და ფუნქციას შეცვლის.<br><br><strong>პასუხი:</strong> ვ) $y = \\sin(3|x|)$.",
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
    solution: "$\\sin 3x - \\sin 2x = 2\\cos\\dfrac{5x}{2}\\sin\\dfrac{x}{2} = 0$.<br><br>$\\sin\\dfrac{x}{2} = 0$: $x = 0, 2\\pi$. $\\cos\\dfrac{5x}{2} = 0$: $x = \\dfrac{\\pi}{5} + \\dfrac{2\\pi k}{5}$: $\\dfrac{\\pi}{5}, \\dfrac{3\\pi}{5}, \\pi, \\dfrac{7\\pi}{5}, \\dfrac{9\\pi}{5}$.<br><br>სულ $7$.<br><br><strong>პასუხი:</strong> დ) $7$.",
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
