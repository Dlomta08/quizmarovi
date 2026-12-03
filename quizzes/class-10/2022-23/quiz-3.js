quizData = [
  // 1
  {
    question: "ამოხსენით უტოლობა $\\sin x \\cdot \\cos x > \\frac{1}{4}$",
    options: [
      "$x \\in (\\frac{\\pi}{6} + \\pi k; \\frac{5\\pi}{6} + \\pi k);\\; k \\in \\mathbb{Z}$",
      "$x \\in (\\frac{\\pi}{12} + \\pi k; \\frac{5\\pi}{12} + \\pi k);\\; k \\in \\mathbb{Z}$",
      "$x \\in (\\frac{\\pi}{6} + 2\\pi k; \\frac{5\\pi}{6} + 2\\pi k);\\; k \\in \\mathbb{Z}$",
      "$x \\in (-\\frac{5\\pi}{6} + \\pi k; -\\frac{\\pi}{6} + \\pi k);\\; k \\in \\mathbb{Z}$",
      "$x \\in (-\\frac{5\\pi}{12} + \\pi k; -\\frac{\\pi}{12} + \\pi k);\\; k \\in \\mathbb{Z}$",
      "$x \\in (-\\frac{5\\pi}{6} + 2\\pi k; -\\frac{\\pi}{6} + 2\\pi k);\\; k \\in \\mathbb{Z}$"
    ],
    correct: 1,
    solution: "$\\sin x\\cos x = \\dfrac{1}{2}\\sin 2x > \\dfrac{1}{4}$, ანუ $\\sin 2x > \\dfrac{1}{2}$: $\\dfrac{\\pi}{6} + 2\\pi k < 2x < \\dfrac{5\\pi}{6} + 2\\pi k$.<br><br>$x \\in \\left(\\dfrac{\\pi}{12} + \\pi k; \\dfrac{5\\pi}{12} + \\pi k\\right)$.<br><br><strong>პასუხი:</strong> ბ) $x \\in (\\frac{\\pi}{12} + \\pi k; \\frac{5\\pi}{12} + \\pi k);\\; k \\in \\mathbb{Z}$.",
    tags: [],
    area: "algebra",
    topics: ["trig-ineq"],
    grade: 10,
    difficulty: 1,
    type: ["solve"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  // 2
  {
    question: "გამოთვალეთ $\\arcsin(\\sin 5)$ გამოსახულების მნიშვნელობა.",
    options: ["$5 - \\pi$", "$5$", "$5 - \\pi$", "$5 + \\pi$", "$5 + 2\\pi$", "$5 - 2\\pi$"],
    correct: 5,
    solution: "$\\sin 5 = \\sin(5 - 2\\pi)$, ხოლო $5 - 2\\pi \\approx -1{,}28 \\in \\left[-\\frac{\\pi}{2}; \\frac{\\pi}{2}\\right]$.<br><br><strong>პასუხი:</strong> ვ) $5 - 2\\pi$.",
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

  // 3
  {
    question: "ამოხსენით განტოლება და იპოვეთ უმცირესი დადებითი ამონახსნი: $4 \\sin^2 x - \\sin2 x = 3$",
    options: ["$x = 1$", "$x = 0$", "$x = 0{,}5$", "$x = \\operatorname{arctg}(-1)$", "$x = 0{,}25\\pi$", "$x = \\operatorname{arctg} 3$"],
    correct: 5,
    solution: "$4\\sin^2 x - 2\\sin x\\cos x = 3(\\sin^2 x + \\cos^2 x)$, $\\sin^2 x - 2\\sin x\\cos x - 3\\cos^2 x = 0$.<br><br>$\\operatorname{tg}^2 x - 2\\operatorname{tg} x - 3 = 0$: $\\operatorname{tg} x = 3$ ან $-1$. უმცირესი დადებითი: $\\operatorname{arctg} 3 \\approx 1{,}25 < \\dfrac{3\\pi}{4}$.<br><br><strong>პასუხი:</strong> ვ) $x = \\operatorname{arctg} 3$.",
    tags: [],
    area: "algebra",
    topics: ["trig-eq","sum-formulas","product-sum"],
    grade: 10,
    difficulty: 1,
    type: ["solve"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  // 4
  {
    question: "წესიერი სამკუთხა პირამიდის გვერდითი წიბოა $5$, ხოლო ამ პირამიდის ფუძეზე დაშვებული სიმაღლეა $3$. იპოვეთ პირამიდის გვერდითი ზედაპირის ფართობი.",
    options: ["$12\\sqrt{5}$", "$24\\sqrt{5}$", "$6\\sqrt{39}$", "$5\\sqrt{3}$", "$10\\sqrt{3}$", "$15\\sqrt{3}$"],
    correct: 2,
    solution: "ფუძეზე შემოხაზული წრეწირის რადიუსი $\\sqrt{25 - 9} = 4$, ფუძის გვერდი $4\\sqrt{3}$.<br><br>აპოთემა $\\sqrt{25 - 12} = \\sqrt{13}$. გვერდითი ზედაპირი $3 \\cdot \\dfrac{1}{2} \\cdot 4\\sqrt{3} \\cdot \\sqrt{13} = 6\\sqrt{39}$.<br><br><strong>პასუხი:</strong> გ) $6\\sqrt{39}$.",
    tags: [],
    area: "solid",
    topics: ["pyramid"],
    grade: 10,
    difficulty: 1,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  // 5
  {
    question: "რა ფიგურა შეიძლება მივიღოთ კუბის ისეთი სიბრტყის კვეთისას, რომელიც კუბის სულ ცოტა ერთ-ერთი წიბოს პარალელურია?",
    options: ["სამკუთხედი", "სამკუთხედი, ოთხკუთხედი, ხუთკუთხედი ან ექვსკუთხედი", "მხოლოდ ოთხკუთხედი", "სამკუთხედი ან ოთხკუთხედი", "ხუთკუთხედი", "ექვსკუთხედი"],
    correct: 2,
    solution: "სიბრტყე წიბოს პარალელურია, ამიტომ კუბის იმ წიბოების პარალელურ წრფეებს შეიცავს. კვეთა არის (სიბრტყის კვეთა კვადრატთან) $\\times$ წიბო, ანუ მართკუთხედი.<br><br><strong>პასუხი:</strong> გ) მხოლოდ ოთხკუთხედი.",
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
    question: "ამოხსენით განტოლება: $\\sin(5x) = \\sin(-3x)$ $($ყველა სავარაუდო პასუხში იგულისხმება $k \\in \\mathbb{Z})$.",
    options: ["$x = \\frac{\\pi}{2} + \\pi k$", "$x = \\frac{\\pi}{4} + \\pi k$", "$x = \\frac{\\pi}{4} + 2\\pi k$", "$x = \\frac{\\pi}{2} + 2\\pi k$", "$x = \\frac{\\pi}{4} + \\frac{\\pi k}{2}$", "$x = \\frac{\\pi k}{4}$"],
    correct: 5,
    solution: "$\\sin 5x + \\sin 3x = 0$, $2\\sin 4x\\cos x = 0$. $\\cos x = 0$-ის ამონახსნები $\\sin 4x = 0$-შიც შედის.<br><br>$4x = \\pi k$, $x = \\dfrac{\\pi k}{4}$.<br><br><strong>პასუხი:</strong> ვ) $x = \\frac{\\pi k}{4}$.",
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

  // 7
  {
    question: "ამოხსენით ტრიგონომეტრიულ განტოლებათა სისტემა:\n$\\begin{cases}2\\sin^2 x - 3\\sin x + 1 = 0 \\\\ 4\\cos^2 x + 2(\\sqrt{3} - 1)\\cos x - \\sqrt{3} = 0 \\end{cases}$",
    options: [
      "$x = 150^\\circ + 360^\\circ k;\\; k \\in \\mathbb{Z}$",
      "$x = (-1)^k 30^\\circ + 180^\\circ k;\\; k \\in \\mathbb{Z}$",
      "$x = \\pm 60^\\circ + 360^\\circ k;\\; k \\in \\mathbb{Z}$",
      "$x = \\pm 30^\\circ + 180^\\circ k;\\; k \\in \\mathbb{Z}$",
      "$x = (-1)^k 60^\\circ + 180^\\circ k;\\; k \\in \\mathbb{Z}$",
      "$x = 30^\\circ + 90^\\circ k;\\; k \\in \\mathbb{Z}$"
    ],
    correct: 0,
    solution: "პირველი: $\\sin x = 1$ ან $\\sin x = \\dfrac{1}{2}$. მეორე: $(2\\cos x + \\sqrt{3})(2\\cos x - 1) = 0$, $\\cos x = -\\dfrac{\\sqrt{3}}{2}$ ან $\\dfrac{1}{2}$.<br><br>ერთდროულად სრულდება მხოლოდ $\\sin x = \\dfrac{1}{2}$, $\\cos x = -\\dfrac{\\sqrt{3}}{2}$: $x = 150^\\circ + 360^\\circ k$.<br><br><strong>პასუხი:</strong> ა) $x = 150^\\circ + 360^\\circ k;\\; k \\in \\mathbb{Z}$.",
    tags: [],
    area: "algebra",
    topics: ["trig-eq","linear-systems"],
    grade: 10,
    difficulty: 1,
    type: ["solve"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  // 8
  {
    question: "ამოხსენით უტოლობა $\\cos x \\le -\\frac{\\sqrt{2}}{2}$ $($ყველა სავარაუდო პასუხში იგულისსხმება $k \\in \\mathbb{Z}).$",
    options: [
      "$x \\in [\\frac{3\\pi}{4} + 2\\pi k; \\frac{5\\pi}{4} + 2\\pi k]$",
      "$x \\in [-\\pi + 2\\pi k; -\\frac{3\\pi}{4} + 2\\pi k]$",
      "$x \\in [-\\pi + 2\\pi k; -\\frac{\\pi}{4} + 2\\pi k]$",
      "$x \\in [\\frac{\\pi}{4} + 2\\pi k; \\pi + 2\\pi k]$",
      "$x \\in [2\\pi k; \\frac{\\pi}{4} + 2\\pi k]$",
      "$x \\in [0; \\frac{3\\pi}{4}]$"
    ],
    correct: 0,
    solution: "ერთეულოვან წრეწირზე $\\cos x \\le -\\dfrac{\\sqrt{2}}{2}$ რკალია $\\dfrac{3\\pi}{4}$-დან $\\dfrac{5\\pi}{4}$-მდე.<br><br><strong>პასუხი:</strong> ა) $x \\in [\\frac{3\\pi}{4} + 2\\pi k; \\frac{5\\pi}{4} + 2\\pi k]$.",
    tags: [],
    area: "algebra",
    topics: ["trig-ineq"],
    grade: 10,
    difficulty: 1,
    type: ["solve"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  // 9
  {
    question: "წესიერი ოთხკუთხა პირამიდის ფუძის გვერდია $2$, ხოლო გვერდითი ზედაპირის ფართობია $5$. იპოვეთ ამ პირამიდის ფუძეზე დაშვებული სიმაღლე.",
    options: ["$1$", "$0{,}5$", "$0{,}75$", "$0{,}2$", "$0{,}25$", "$1{,}25$"],
    correct: 2,
    solution: "გვერდითი ზედაპირი $4 \\cdot \\dfrac{1}{2} \\cdot 2 \\cdot l = 5$, აპოთემა $l = 1{,}25$.<br><br>$h = \\sqrt{1{,}25^2 - 1^2} = 0{,}75$.<br><br><strong>პასუხი:</strong> გ) $0{,}75$.",
    tags: [],
    area: "solid",
    topics: ["pyramid"],
    grade: 10,
    difficulty: 1,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  // 10
  {
    question: "პირამიდას ფუძეში აქვს ტრაპეცია. მისი ყველა გვერდითი წახნაგი $60^\\circ$-იანი კუთხითაა დახრილი ფუძისადმი. იპოვეთ პირამიდის გვერდითი ზედაპირის ფართობი, თუ ტრაპეციის შუა ხაზია $3$, ხოლო ამ ტრაპეციაში ჩახაზული წრეწირის რადიუსია $1$.",
    options: ["$6$", "$12$", "$15$", "$18$", "$21$", "$24$"],
    correct: 1,
    solution: "ყველა წახნაგი ერთნაირად დახრილია, ამიტომ $S_{\\text{გვ}} = \\dfrac{S_{\\text{ფ}}}{\\cos 60^\\circ} = 2S_{\\text{ფ}}$.<br><br>ტრაპეციის სიმაღლე $2r = 2$, ფართობი $3 \\cdot 2 = 6$. $S_{\\text{გვ}} = 12$.<br><br><strong>პასუხი:</strong> ბ) $12$.",
    tags: [],
    area: "geometry",
    topics: ["trapezoid","pyramid","inscribed-circum"],
    grade: 10,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
    // 11
  {
    question: "ამოხსენით განტოლება: $\\cos x \\cdot \\operatorname{tg} x = 0$ $($ყველა სავარაუდო პასუხში იგულისხმება $k \\in \\mathbb{Z})$",
    options: [
      "$x = \\frac{1}{2} \\pi + \\pi k$",
      "$2\\pi k$",
      "$\\pi + 2\\pi k$",
      "$x = \\frac{1}{2} \\pi + 2\\pi k$",
      "$x = \\pi k$",
      "$x = \\frac{1}{2} \\pi k$"
    ],
    correct: 4,
    solution: "$\\cos x \\ne 0$-ზე $\\cos x \\cdot \\operatorname{tg} x = \\sin x = 0$: $x = \\pi k$ (აქ $\\cos x = \\pm 1 \\ne 0$).<br><br><strong>პასუხი:</strong> ე) $x = \\pi k$.",
    tags: [],
    area: "algebra",
    topics: ["trig-eq"],
    grade: 10,
    difficulty: 2,
    type: ["solve"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  // 12
  {
    question: "იპოვეთ განტოლების უდიდესი უარყოფითი ამონახსნი: $4\\sin x + 3\\cos x = 1$",
    options: [
      "$\\arcsin 0{,}2 - \\operatorname{arctg} 0{,}75$",
      "$-\\operatorname{arctg} 0{,}75$",
      "$-\\arcsin 0{,}2$",
      "$-\\arcsin 0{,}75$",
      "$-0{,}25\\pi$",
      "$-0{,}75\\pi$"
    ],
    correct: 0,
    solution: "$4\\sin x + 3\\cos x = 5\\sin(x + \\varphi)$, $\\varphi = \\operatorname{arctg} 0{,}75$. $\\sin(x + \\varphi) = 0{,}2$.<br><br>$x = \\arcsin 0{,}2 - \\operatorname{arctg} 0{,}75 \\approx 0{,}20 - 0{,}64 < 0$ — უდიდესი უარყოფითი (მეორე სერიის უახლოესი უარყოფითი $\\approx -3{,}98$).<br><br><strong>პასუხი:</strong> ა) $\\arcsin 0{,}2 - \\operatorname{arctg} 0{,}75$.",
    tags: [],
    area: "algebra",
    topics: ["trig-eq","inverse-trig"],
    grade: 10,
    difficulty: 2,
    type: ["solve"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  // 13
  {
    question: "რამდენი მთელი ამონახსნი აქვს $[−\\pi; 0]$ შუალედში $(2 + 2\\operatorname{tg}^2 x) \\cdot \\cos x + 1 < 0$ უტოლობას?",
    options: ["$1$", "$2$", "$3$", "$4$", "$6$", "$7$"],
    correct: 1,
    solution: "$2 + 2\\operatorname{tg}^2 x = \\dfrac{2}{\\cos^2 x}$, უტოლობა: $\\dfrac{2}{\\cos x} + 1 < 0$, რაც სრულდება მხოლოდ $\\cos x < 0$-ზე (მაშინ $-\\cos x \\le 1 < 2$).<br><br>$[-\\pi; 0]$-ზე $\\cos x < 0$, როცა $x \\in [-\\pi; -\\frac{\\pi}{2})$. მთელი: $-3$ და $-2$.<br><br><strong>პასუხი:</strong> ბ) $2$.",
    tags: [],
    area: "algebra",
    topics: ["trig-ineq"],
    grade: 10,
    difficulty: 2,
    type: ["solve"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  // 14
  {
    question: "რა ფიგურა შეიძლება მივიღოთ ტეტრაედრის სიბრტყით კვეთისას?",
    options: [
      "მხოლოდ სამკუთხედი",
      "სამკუთხედი, ოთხკუთხედი ან ხუთკუთხედი",
      "მხოლოდ ოთხკუთხედი",
      "სამკუთხედი ან ოთხკუთხედი",
      "ხუთკუთხედი",
      "ექვსკუთხედი"
    ],
    correct: 3,
    solution: "ტეტრაედრს $4$ წახნაგი აქვს, ამიტომ კვეთის მრავალკუთხედს $4$-ზე მეტი გვერდი ვერ ექნება. ორივე შემთხვევა შესაძლებელია: წვეროს მოჭრით — სამკუთხედი, ორი მოპირდაპირე წიბოს პარალელური სიბრტყით — ოთხკუთხედი.<br><br><strong>პასუხი:</strong> დ) სამკუთხედი ან ოთხკუთხედი.",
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

  // 15
  {
    question: "წესიერი ოთხკუთხა წაკვეთილი პირამიდის ფუძის გვერდებია $\\sqrt{2}$ და $3\\sqrt{2}$. იპოვეთ ამ წაკვეთილი პირამიდის დიაგონალური კვეთის ფართობი, თუ მისი დიაგონალები ურთიერთმართობულია.",
    options: ["$12$", "$13$", "$14$", "$15$", "$16$", "$17$"],
    correct: 4,
    solution: "დიაგონალური კვეთა ტოლფერდა ტრაპეციაა ფუძეებით $\\sqrt{2} \\cdot \\sqrt{2} = 2$ და $3\\sqrt{2} \\cdot \\sqrt{2} = 6$; მისი დიაგონალები პირამიდის დიაგონალებია, ურთიერთმართობული.<br><br>ასეთი ტრაპეციის სიმაღლე შუახაზის ტოლია: $h = 4$. $S = 4 \\cdot 4 = 16$.<br><br><strong>პასუხი:</strong> ე) $16$.",
    tags: [],
    area: "solid",
    topics: ["pyramid","cross-sections"],
    grade: 10,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  // 16
  {
    question: "$a$ პარამეტრის რა მნიშვნელობებისთვის აქვს $\\operatorname{tg} x = 2a - 1$ განტოლებას ერთი მაინც ამონახსნი $[0; 0{,}25\\pi]$ სიმრავლეში?",
    options: [
      "$a \\in [0; 2]$",
      "$a \\in [0{,}5; 1]$",
      "$a \\in [−1; 2]$",
      "$a \\in [−1; 0]$",
      "$a \\in [−1; 1]$",
      "$a \\in [−1; 0{,}5]$"
    ],
    correct: 1,
    solution: "$x \\in [0; \\frac{\\pi}{4}]$-ზე $\\operatorname{tg} x$ იღებს ყველა მნიშვნელობას $[0; 1]$-დან.<br><br>$0 \\le 2a - 1 \\le 1$, $a \\in [0{,}5; 1]$.<br><br><strong>პასუხი:</strong> ბ) $a \\in [0{,}5; 1]$.",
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

  // 17
  {
    question: "იპოვეთ $−\\sin^2(0{,}8x) + \\sin(0{,}8x) = \\operatorname{tg}^2(0{,}1x) − 4\\operatorname{tg}(0{,}1x) + 6$ განტოლების პირველ მეოთხედში მოთავსებული ამონახსნი.",
    options: ["$30^\\circ$", "$45^\\circ$", "$60^\\circ$", "$15^\\circ$", "$75^\\circ$", "$x \\in$ ∅"],
    correct: 5,
    solution: "მარცხენა მხარე $-\\left(s - \\frac{1}{2}\\right)^2 + \\frac{1}{4} \\le \\frac{1}{4}$, მარჯვენა $(t - 2)^2 + 2 \\ge 2$.<br><br>ტოლობა შეუძლებელია.<br><br><strong>პასუხი:</strong> ვ) $x \\in$ ∅.",
    tags: [],
    area: "algebra",
    topics: ["trig-eq","product-sum"],
    grade: 10,
    difficulty: 2,
    type: ["solve"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  // 18
  {
    question: "გამოიანგარიშეთ $\\sin(\\operatorname{arctg}(2\\sqrt{2})) + \\operatorname{tg}(\\arcsin(\\sqrt{0,1}))$",
    options: [
      "$\\frac{2\\sqrt{2}+1}{3}$",
      "$\\frac{2\\sqrt{2}-1}{3}$",
      "$\\frac{-2\\sqrt{2}-1}{3}$",
      "$\\frac{-2\\sqrt{2}+1}{3}$",
      "$\\frac{\\sqrt{2}+1}{3}$",
      "$\\frac{\\sqrt{2}-1}{3}$"
    ],
    correct: 0,
    solution: "$\\operatorname{tg}\\alpha = 2\\sqrt{2}$, $\\alpha$ მახვილი: $\\sin\\alpha = \\dfrac{2\\sqrt{2}}{3}$.<br><br>$\\sin\\beta = \\dfrac{1}{\\sqrt{10}}$, $\\cos\\beta = \\dfrac{3}{\\sqrt{10}}$, $\\operatorname{tg}\\beta = \\dfrac{1}{3}$.<br><br>ჯამი $\\dfrac{2\\sqrt{2} + 1}{3}$.<br><br><strong>პასუხი:</strong> ა) $\\frac{2\\sqrt{2}+1}{3}$.",
    tags: [],
    area: "algebra",
    topics: ["inverse-trig"],
    grade: 10,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  // 19
  {
    question: "წესიერი ოთხკუთხა პირამიდის ფუძეა კვადრატი, რომლის გვერდია $\\sqrt{6}$. ამ პირამიდის გვერდით წახნაგებს შორის ორწახნაგა კუთხეა $120^\\circ$. რისი ტოლია პირამიდის გვერდითი ზედაპირის ფართობი.",
    options: ["$3\\sqrt{3}$", "$4\\sqrt{6}$", "$12\\sqrt{6}$", "$6\\sqrt{3}$", "$3\\sqrt{6}$", "$6\\sqrt{2}$"],
    correct: 5,
    solution: "$B$-დან და $D$-დან $SC$ წიბოზე დაშვებული მართობები ერთ $H$ წერტილში ეცემა, $\\angle BHD = 120^\\circ$. $BD = 2\\sqrt{3}$, ამიტომ $BH = \\dfrac{\\sqrt{3}}{\\sin 60^\\circ} = 2$.<br><br>$SC = l$: $S_{SBC} = \\dfrac{1}{2}l \\cdot 2 = l$ და $S_{SBC} = \\dfrac{1}{2}\\sqrt{6}\\sqrt{l^2 - \\frac{3}{2}}$. აქედან $l^2 = \\dfrac{9}{2}$, $S_{SBC} = \\dfrac{3\\sqrt{2}}{2}$.<br><br>გვერდითი ზედაპირი $4 \\cdot \\dfrac{3\\sqrt{2}}{2} = 6\\sqrt{2}$.<br><br><strong>პასუხი:</strong> ვ) $6\\sqrt{2}$.",
    tags: [],
    area: "solid",
    topics: ["pyramid","angles-space","rhombus-rect-sq"],
    grade: 10,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  // 20
  {
    question: "წესიერი სამკუთხა წაკვეთილი პირამიდის ფუძეებზე შემოხაზული წრეწირის რადიუსებია $2$ და $8$. გვერდითი წიბო კი $3\\sqrt{5}$-ის ტოლია. რისი ტოლია ამ პირამიდის გვერდით წახნაგსა და ფუძის სიბრტყეს შორის კუთხე?",
    options: ["$30^\\circ$", "$45^\\circ$", "$60^\\circ$", "$15^\\circ$", "$75^\\circ$", "$67{,}5^\\circ$"],
    correct: 1,
    solution: "გვერდითი წიბოს გეგმილი $8 - 2 = 6$, სიმაღლე $\\sqrt{45 - 36} = 3$.<br><br>ჩახაზული წრეწირების რადიუსები $1$ და $4$, აპოთემის გეგმილი $3$. $\\operatorname{tg}\\varphi = \\dfrac{3}{3} = 1$, $\\varphi = 45^\\circ$.<br><br><strong>პასუხი:</strong> ბ) $45^\\circ$.",
    tags: [],
    area: "solid",
    topics: ["pyramid","inscribed-circum"],
    grade: 10,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  // 21
  {
    question: "ამოხსენით განტოლება:\n$((\\sin x + \\cos x)^2 − 1)^2 \\cdot (\\cos^4 x − \\sin^4 x)^{-2} = \\frac{1 - \\cos(4x)}{1 + \\cos(4x)}$ $($ქვემოთ მოცემულ ყველა სავარაუდო პასუხში იგულისხმება $k \\in \\mathbb{Z})$",
    options: [
      "$x = \\frac{\\pi}{2} + \\pi k$",
      "$x = \\frac{\\pi}{3} + \\pi k$",
      "$x \\in \\mathbb{R}$",
      "$x = \\frac{\\pi}{2} + 2\\pi k$",
      "$x \\neq \\frac{\\pi}{4} + \\frac{\\pi k}{2}$",
      "$x \\in$  ∅"
    ],
    correct: 4,
    solution: "$(\\sin x + \\cos x)^2 - 1 = \\sin 2x$, $\\cos^4 x - \\sin^4 x = \\cos 2x$. მარცხენა მხარე $\\operatorname{tg}^2 2x$.<br><br>მარჯვენა: $\\dfrac{1 - \\cos 4x}{1 + \\cos 4x} = \\operatorname{tg}^2 2x$. ტოლობა სრულდება ყველგან, სადაც განსაზღვრულია: $\\cos 2x \\ne 0$.<br><br><strong>პასუხი:</strong> ე) $x \\neq \\frac{\\pi}{4} + \\frac{\\pi k}{2}$.",
    tags: [],
    area: "algebra",
    topics: ["trig-eq","product-sum"],
    grade: 10,
    difficulty: 3,
    type: ["solve"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  // 22
  {
    question: "იპოვეთ უტოლობის ამონახსნთა სიმრავლე: $\\sin 3x + \\sin 5x \\le 0$, თუ $x \\in (0; 1{,}5\\pi)$",
    options: [
      "$x \\in (0; 1{,}5\\pi)$",
      "$x \\in [\\frac{\\pi}{2}; \\frac{3\\pi}{4}]$",
      "$x \\in [\\pi; \\frac{5\\pi}{4}]$",
      "$x \\in [0; \\frac{\\pi}{2}]$",
      "$x \\in [\\frac{\\pi}{4}; \\frac{3\\pi}{4}] \\cup [\\pi; \\frac{5\\pi}{4}]$",
      "$x \\in$  ∅"
    ],
    correct: 4,
    solution: "$\\sin 3x + \\sin 5x = 2\\sin 4x\\cos x \\le 0$.<br><br>$(0; \\frac{\\pi}{2})$-ზე $\\cos x > 0$, საჭიროა $\\sin 4x \\le 0$: $[\\frac{\\pi}{4}; \\frac{\\pi}{2}]$. $(\\frac{\\pi}{2}; \\frac{3\\pi}{2})$-ზე $\\cos x < 0$, საჭიროა $\\sin 4x \\ge 0$: $[\\frac{\\pi}{2}; \\frac{3\\pi}{4}]$ და $[\\pi; \\frac{5\\pi}{4}]$.<br><br><strong>პასუხი:</strong> ე) $x \\in [\\frac{\\pi}{4}; \\frac{3\\pi}{4}] \\cup [\\pi; \\frac{5\\pi}{4}]$.",
    tags: [],
    area: "algebra",
    topics: ["trig-ineq","product-sum"],
    grade: 10,
    difficulty: 3,
    type: ["solve"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  // 23
  {
    question: "იპოვეთ $a$ პარამეტრის ყველა შესაძლო მნიშვნელობა, თუ $(\\arcsin x)^2 − (a+1)\\pi \\cdot \\arcsin x + a\\pi^2 = 0$ განტოლებას აქვს ერთადერთი ამონახსნი.",
    options: [
      "$a \\in \\mathbb{R}$",
      "$a \\in (−\\infty; 0{,}5]$",
      "$a \\in [−1; 1]$",
      "$a \\in [0; 1]$",
      "$a \\in [−0{,}5; 0{,}5]$",
      "$a \\in$ ∅"
    ],
    correct: 4,
    solution: "$t = \\arcsin x \\in \\left[-\\frac{\\pi}{2}; \\frac{\\pi}{2}\\right]$: $(t - \\pi)(t - a\\pi) = 0$. $t = \\pi$ არ გამოდგება.<br><br>ერთადერთი ამონახსნია, როცა $a\\pi \\in \\left[-\\frac{\\pi}{2}; \\frac{\\pi}{2}\\right]$: $a \\in [-0{,}5; 0{,}5]$.<br><br><strong>პასუხი:</strong> ე) $a \\in [−0{,}5; 0{,}5]$.",
    tags: [],
    area: "algebra",
    topics: ["inverse-trig"],
    grade: 10,
    difficulty: 3,
    type: ["solve"],
    method: ["parameter"],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  // 24
  {
    warning: "ყველა პასუხი ჩათვლილია",
    question: "სამკუთხა პირამიდას ფუძეში აქვს ტოლფერდა მართკუთხა $ABC$ $(C$ მართი კუთხით$)$ სამკუთხედი, რომლის კათეტია $6$. პირამიდის $DC$ სიმაღლე $8$-ის ტოლია. $E$ წერტილი $ACD$ სამკუთხედში ჩახაზული წრეწირის ცენტრია, $F$ წერტილი $BCD$ სამკუთხედში ჩახაზული წრეწირის ცენტრი, ხოლო $P$ წერტილი $ABC$ სამკუთხედზე შემოხაზული წრეწირის ცენტრია. იპოვეთ სიბრტყიდან რა მანძილზე კვეთს $EFP$ სიბრტყე პირამიდის $DC$ სიმაღლეს?",
    options: ["$1$", "$2$", "$3$", "$4$", "$5$", "$6$"],
    correct: [0,1,2,3,4,5],
    solution: "<strong>ამ ამოცანაში ყველა პასუხი ჩაითვალა სწორად.</strong><br><br>$C(0; 0; 0)$, $A(6; 0; 0)$, $B(0; 6; 0)$, $D(0; 0; 8)$. $ACD$ და $BCD$ სამკუთხედებში ჩახაზული წრეწირის რადიუსი $\\frac{6 + 8 - 10}{2} = 2$: $E(2; 0; 2)$, $F(0; 2; 2)$, $P(3; 3; 0)$.<br><br>$EFP$ სიბრტყე: $x + y + 2z = 6$, $DC$-ს $z = 3$-ზე კვეთს — ფუძის სიბრტყიდან $3$-ის მანძილზე. პირობაში კი არ არის მითითებული, რომელი სიბრტყიდან იზომება მანძილი.",
    tags: [],
    area: "solid",
    topics: ["pyramid","isosceles","right-triangle"],
    grade: 10,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  // 25
  {
    question: "$ABCDA_1B_1C_1D_1$ კუბზე აღებულია სამი წერტილი. $M$ წერტილი $BC$ წიბოს შუა წერტილია, $N$ წერტილი $AA_1$ წიბოს შუა წერტილია, ხოლო $K$ წერტილი $D_1C_1$ წიბოს ყოფს შეფარდებით $D_1K : KC_1 = 1 : 3$. იპოვეთ რა შეფარდებით გაყოფს $MNK$ სიბრტყე $A_1D_1$ წიბოს.",
    options: [
      "$\\frac{2}{\\sqrt{3}+1}$",
      "$\\frac{4}{2\\sqrt{5}+1}$",
      "$\\frac{2}{\\sqrt{3}-1}$",
      "$\\frac{2}{3}$",
      "$\\frac{7}{3}$",
      "$\\frac{2}{\\sqrt{3}}$"
    ],
    correct: 4,
    solution: "კუბის წიბო $1$: $N(0; 0; \\frac{1}{2})$, $M(1; \\frac{1}{2}; 0)$, $K(\\frac{1}{4}; 1; 1)$, $A_1D_1$ — წერტილები $(0; t; 1)$.<br><br>$N + s(M - N) + u(K - N)$: $x = s + \\frac{u}{4} = 0$, $z = \\frac{1}{2} - \\frac{s}{2} + \\frac{u}{2} = 1$. აქედან $u = 0{,}8$, $s = -0{,}2$, $t = \\frac{s}{2} + u = 0{,}7$.<br><br>$A_1P : PD_1 = 0{,}7 : 0{,}3 = 7 : 3$.<br><br><strong>პასუხი:</strong> ე) $\\frac{7}{3}$.",
    tags: [],
    area: "prob-stats",
    topics: ["combinatorics"],
    grade: 10,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  }
];
