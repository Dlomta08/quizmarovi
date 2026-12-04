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
    solution: "$\\sin x\\cos x = \\dfrac{1}{2}\\sin 2x > \\dfrac{1}{4}$, ანუ $\\sin 2x > \\dfrac{1}{2}$: $\\dfrac{\\pi}{6} + 2\\pi k < 2x < \\dfrac{5\\pi}{6} + 2\\pi k$.<br><br><strong>პასუხი:</strong> ბ) $x \\in (\\frac{\\pi}{12} + \\pi k; \\frac{5\\pi}{12} + \\pi k)$.",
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
    solution: "$\\arcsin(\\sin t) = t$ მხოლოდ $t \\in \\left[-\\frac{\\pi}{2}; \\frac{\\pi}{2}\\right]$-ზე. $\\sin 5 = \\sin(5 - 2\\pi)$ და $5 - 2\\pi \\approx -1{,}28$ ამ შუალედშია.<br><br><strong>პასუხი:</strong> ვ) $5 - 2\\pi$.",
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
    options: ["$x = 1$", "$x = 0$", "$x = 0{,}5$", "$x = \\arctan(-1)$", "$x = 0{,}25\\pi$", "$x = \\arctan 3$"],
    correct: 5,
    solution: "$4\\sin^2 x - 2\\sin x\\cos x = 3\\sin^2 x + 3\\cos^2 x$, ანუ $\\sin^2 x - 2\\sin x\\cos x - 3\\cos^2 x = 0$. $\\cos x \\ne 0$-ზე: $\\tan^2 x - 2\\tan x - 3 = 0$, $\\tan x = 3$ ან $-1$.<br><br>უმცირესი დადებითი: $\\arctan 3 \\approx 1{,}25 < \\dfrac{3\\pi}{4}$.<br><br><strong>პასუხი:</strong> ვ) $x = \\arctan 3$.",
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
    solution: "ფუძეზე შემოხაზული წრეწირის რადიუსი $\\sqrt{25 - 9} = 4$, ფუძის გვერდი $4\\sqrt{3}$. აპოთემა: $\\sqrt{25 - 12} = \\sqrt{13}$.<br><br>$S_{გვ} = 3 \\cdot \\dfrac{1}{2} \\cdot 4\\sqrt{3} \\cdot \\sqrt{13} = 6\\sqrt{39}$.<br><br><strong>პასუხი:</strong> გ) $6\\sqrt{39}$.",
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
    solution: "თუ სიბრტყე წიბოს პარალელურია, ის ამ მიმართულების ოთხივე წიბოს პარალელურია; კვეთა არის მართობული წახნაგის (კვადრატის) წრფით კვეთის „გაჭიმვა“ ამ მიმართულებით — ოთხკუთხედი (მართკუთხედი).<br><br><strong>პასუხი:</strong> გ) მხოლოდ ოთხკუთხედი.",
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
    solution: "$\\sin 5x = \\sin(-3x)$: $5x = -3x + 2\\pi k$ ⇒ $x = \\dfrac{\\pi k}{4}$; ან $5x = \\pi + 3x + 2\\pi k$ ⇒ $x = \\dfrac{\\pi}{2} + \\pi k$ — ეს პირველ სერიაში შედის.<br><br><strong>პასუხი:</strong> ვ) $x = \\frac{\\pi k}{4}$.",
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
    solution: "პირველი: $\\sin x = 1$ ან $\\dfrac{1}{2}$. მეორე: $D = (\\sqrt{3} + 1)^2 \\cdot 4$, $\\cos x = \\dfrac{1}{2}$ ან $-\\dfrac{\\sqrt{3}}{2}$.<br><br>ერთდროულად: $\\sin x = \\dfrac{1}{2}$ და $\\cos x = -\\dfrac{\\sqrt{3}}{2}$, ანუ $x = 150° + 360°k$.<br><br><strong>პასუხი:</strong> ა) $x = 150^\\circ + 360^\\circ k$.",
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
    solution: "$\\cos x = -\\dfrac{\\sqrt{2}}{2}$ წერტილებში $\\dfrac{3\\pi}{4}$ და $\\dfrac{5\\pi}{4}$; მათ შორის $\\cos x$ უფრო მცირეა.<br><br><strong>პასუხი:</strong> ა) $x \\in [\\frac{3\\pi}{4} + 2\\pi k; \\frac{5\\pi}{4} + 2\\pi k]$.",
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
    solution: "$4 \\cdot \\dfrac{1}{2} \\cdot 2 \\cdot l = 5$, აპოთემა $l = 1{,}25$. $h = \\sqrt{1{,}25^2 - 1^2} = 0{,}75$.<br><br><strong>პასუხი:</strong> გ) $0{,}75$.",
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
    solution: "წახნაგები თანაბრად დახრილია, ამიტომ $S_{გვ} = \\dfrac{S_{ფ}}{\\cos 60°} = 2S_{ფ}$. ტრაპეციის სიმაღლე $2r = 2$, ფართობი $3 \\cdot 2 = 6$.<br><br>$S_{გვ} = 12$.<br><br><strong>პასუხი:</strong> ბ) $12$.",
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
    question: "ამოხსენით განტოლება: $\\cos x \\cdot \\tan x = 0$ $($ყველა სავარაუდო პასუხში იგულისხმება $k \\in \\mathbb{Z})$",
    options: [
      "$x = \\frac{1}{2} \\pi + \\pi k$",
      "$2\\pi k$",
      "$\\pi + 2\\pi k$",
      "$x = \\frac{1}{2} \\pi + 2\\pi k$",
      "$x = \\pi k$",
      "$x = \\frac{1}{2} \\pi k$"
    ],
    correct: 4,
    solution: "$\\cos x\\tan x = \\sin x$ ($\\cos x \\ne 0$). $\\sin x = 0$: $x = \\pi k$ — იქ $\\cos x \\ne 0$.<br><br><strong>პასუხი:</strong> ე) $x = \\pi k$.",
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
      "$\\arcsin 0{,}2 - \\arctan 0{,}75$",
      "$-\\arctan 0{,}75$",
      "$-\\arcsin 0{,}2$",
      "$-\\arcsin 0{,}75$",
      "$-0{,}25\\pi$",
      "$-0{,}75\\pi$"
    ],
    correct: 0,
    solution: "$4\\sin x + 3\\cos x = 5\\sin(x + φ)$, $φ = \\arctan 0{,}75$. $\\sin(x + φ) = 0{,}2$: $x = \\arcsin 0{,}2 - φ + 2\\pi k$ ან $x = \\pi - \\arcsin 0{,}2 - φ + 2\\pi k$.<br><br>$\\arcsin 0{,}2 - \\arctan 0{,}75 \\approx 0{,}20 - 0{,}64 = -0{,}44$ — უდიდესი უარყოფითი (მეორე სერიის უარყოფითები $\\approx -3{,}99$-დან იწყება).<br><br><strong>პასუხი:</strong> ა) $\\arcsin 0{,}2 - \\arctan 0{,}75$.",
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
    question: "რამდენი მთელი ამონახსნი აქვს $[−\\pi; 0]$ შუალედში $(2 + 2\\tan^2 x) \\cdot \\cos x + 1 < 0$ უტოლობას?",
    options: ["$1$", "$2$", "$3$", "$4$", "$6$", "$7$"],
    correct: 1,
    solution: "$2 + 2\\tan^2 x = \\dfrac{2}{\\cos^2 x}$, უტოლობა: $\\dfrac{2}{\\cos x} + 1 < 0$, რაც სრულდება ზუსტად მაშინ, როცა $\\cos x < 0$ (ასეთ დროს $\\dfrac{2}{\\cos x} \\le -2$).<br><br>$[-\\pi; 0]$-ზე: $x \\in [-\\pi; -\\frac{\\pi}{2})$, მთელი: $-3, -2$.<br><br><strong>პასუხი:</strong> ბ) $2$.",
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
    solution: "ტეტრაედრს $4$ წახნაგი აქვს; კვეთა ყოველ წახნაგთან მაქსიმუმ ერთ გვერდს იძლევა და ოთხივე წახნაგის გადაკვეთისას — ოთხკუთხედს. ამიტომ კვეთა სამკუთხედია ან ოთხკუთხედი.<br><br><strong>პასუხი:</strong> დ) სამკუთხედი ან ოთხკუთხედი.",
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
    solution: "დიაგონალური კვეთა ტოლფერდა ტრაპეციაა ფუძეებით (ფუძეთა დიაგონალები) $2$ და $6$, მისი დიაგონალები პირამიდის დიაგონალებია და მართობულია. ასეთ ტრაპეციაში სიმაღლე ფუძეთა ნახევარჯამია: $4$.<br><br>$S = \\dfrac{2 + 6}{2} \\cdot 4 = 16$.<br><br><strong>პასუხი:</strong> ე) $16$.",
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
    question: "$a$ პარამეტრის რა მნიშვნელობებისთვის აქვს $\\tan x = 2a - 1$ განტოლებას ერთი მაინც ამონახსნი $[0; 0{,}25\\pi]$ სიმრავლეში?",
    options: [
      "$a \\in [0; 2]$",
      "$a \\in [0{,}5; 1]$",
      "$a \\in [−1; 2]$",
      "$a \\in [−1; 0]$",
      "$a \\in [−1; 1]$",
      "$a \\in [−1; 0{,}5]$"
    ],
    correct: 1,
    solution: "$[0; \\frac{\\pi}{4}]$-ზე $\\tan x$ იღებს ყველა მნიშვნელობას $[0; 1]$-დან: $0 \\le 2a - 1 \\le 1$.<br><br><strong>პასუხი:</strong> ბ) $a \\in [0{,}5; 1]$.",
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
    question: "იპოვეთ $−\\sin^2(0{,}8x) + \\sin(0{,}8x) = \\tan^2(0{,}1x) − 4\\tan(0{,}1x) + 6$ განტოლების პირველ მეოთხედში მოთავსებული ამონახსნი.",
    options: ["$30^\\circ$", "$45^\\circ$", "$60^\\circ$", "$15^\\circ$", "$75^\\circ$", "$x \\in$ ∅"],
    correct: 5,
    solution: "მარცხნივ: $s - s^2 \\le \\dfrac{1}{4}$. მარჯვნივ: $(t - 2)^2 + 2 \\ge 2$. ტოლობა შეუძლებელია.<br><br><strong>პასუხი:</strong> ვ) $x \\in$ ∅.",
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
    question: "გამოიანგარიშეთ $\\sin(\\arctan(2\\sqrt{2})) + \\tan(\\arcsin(\\sqrt{0,1}))$",
    options: [
      "$\\frac{2\\sqrt{2}+1}{3}$",
      "$\\frac{2\\sqrt{2}-1}{3}$",
      "$\\frac{-2\\sqrt{2}-1}{3}$",
      "$\\frac{-2\\sqrt{2}+1}{3}$",
      "$\\frac{\\sqrt{2}+1}{3}$",
      "$\\frac{\\sqrt{2}-1}{3}$"
    ],
    correct: 0,
    solution: "$\\tan α = 2\\sqrt{2}$ ⇒ $\\cos α = \\dfrac{1}{3}$, $\\sin α = \\dfrac{2\\sqrt{2}}{3}$. $\\sin β = \\dfrac{1}{\\sqrt{10}}$ ⇒ $\\cos β = \\dfrac{3}{\\sqrt{10}}$, $\\tan β = \\dfrac{1}{3}$.<br><br>ჯამი: $\\dfrac{2\\sqrt{2} + 1}{3}$.<br><br><strong>პასუხი:</strong> ა) $\\frac{2\\sqrt{2}+1}{3}$.",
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
    solution: "$A$ და $C$-დან $SB$-ზე დაშვებული მართობები ერთ $K$ წერტილში ეცემა, $∠AKC = 120°$, $AC = 2\\sqrt{3}$, ამიტომ $AK = \\dfrac{\\sqrt{3}}{\\sin 60°} = 2$.<br><br>$SAB$-ის ფართობი ორნაირად: $\\dfrac{1}{2}SB \\cdot 2 = \\dfrac{1}{2}\\sqrt{6} \\cdot l$, $SB^2 = l^2 + 1{,}5$ ⇒ $1{,}5l^2 = l^2 + 1{,}5$, $l = \\sqrt{3}$.<br><br>$S_{გვ} = 4 \\cdot \\dfrac{1}{2} \\cdot \\sqrt{6} \\cdot \\sqrt{3} = 6\\sqrt{2}$.<br><br><strong>პასუხი:</strong> ვ) $6\\sqrt{2}$.",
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
    solution: "გვერდითი წიბოს გეგმილი $8 - 2 = 6$, სიმაღლე $\\sqrt{45 - 36} = 3$. ჩახაზული წრეწირების რადიუსები $1$ და $4$ (ნახევრები), აპოთემის გეგმილი $3$.<br><br>$\\tan φ = \\dfrac{3}{3} = 1$, $φ = 45°$.<br><br><strong>პასუხი:</strong> ბ) $45^\\circ$.",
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
    solution: "$(\\sin x + \\cos x)^2 - 1 = \\sin 2x$, $\\cos^4 x - \\sin^4 x = \\cos 2x$: მარცხნივ $\\tan^2 2x$. მარჯვნივ $\\dfrac{2\\sin^2 2x}{2\\cos^2 2x} = \\tan^2 2x$.<br><br>იგივეობაა ყველგან, სადაც $\\cos 2x \\ne 0$.<br><br><strong>პასუხი:</strong> ე) $x \\neq \\frac{\\pi}{4} + \\frac{\\pi k}{2}$.",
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
    solution: "$\\sin 3x + \\sin 5x = 2\\sin 4x\\cos x \\le 0$. $\\cos x > 0$ $(0; \\frac{\\pi}{2})$-ზე და $< 0$ $(\\frac{\\pi}{2}; \\frac{3\\pi}{2})$-ზე; $\\sin 4x$ ნიშანს იცვლის ყოველ $\\frac{\\pi}{4}$-ში.<br><br>ნამრავლი $\\le 0$: $\\left[\\frac{\\pi}{4}; \\frac{3\\pi}{4}\\right] \\cup \\left[\\pi; \\frac{5\\pi}{4}\\right]$.<br><br><strong>პასუხი:</strong> ე) $x \\in [\\frac{\\pi}{4}; \\frac{3\\pi}{4}] \\cup [\\pi; \\frac{5\\pi}{4}]$.",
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
    solution: "$t = \\arcsin x \\in [-\\frac{\\pi}{2}; \\frac{\\pi}{2}]$: $(t - \\pi)(t - a\\pi) = 0$. $t = \\pi$ დაუშვებელია, ამიტომ ერთადერთი ამონახსნი იქნება, როცა $a\\pi \\in [-\\frac{\\pi}{2}; \\frac{\\pi}{2}]$.<br><br><strong>პასუხი:</strong> ე) $a \\in [−0{,}5; 0{,}5]$.",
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
    solution: "$C(0; 0; 0)$, $A(6; 0; 0)$, $B(0; 6; 0)$, $D(0; 0; 8)$. მართკუთხა $ACD$-ში $r = \\dfrac{6 + 8 - 10}{2} = 2$, $E(2; 0; 2)$; ანალოგიურად $F(0; 2; 2)$; $P$ — $AB$-ს შუაწერტილი $(3; 3; 0)$.<br><br>$EFP$ სიბრტყე: $x + y + 2z = 6$; $DC$-ზე ($x = y = 0$) $z = 3$ — ფუძის სიბრტყიდან $3$-ზე. (ოლიმპიადაზე ყველა პასუხი ჩაითვალა.)<br><br><strong>პასუხი:</strong> გ) $3$.",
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
    solution: "კუბი $4$ წიბოთი: $A(0;0;0)$, $B(4;0;0)$, $D(0;4;0)$, $A_1(0;0;4)$; $M(4; 2; 0)$, $N(0; 0; 2)$, $K(1; 4; 4)$. სიბრტყე $MNK$: $6x - 5y + 7z = 14$.<br><br>$A_1D_1$ ($x = 0$, $z = 4$): $-5y + 28 = 14$, $y = 2{,}8$. $A_1P : PD_1 = 2{,}8 : 1{,}2 = 7 : 3$.<br><br><strong>პასუხი:</strong> ე) $\\frac{7}{3}$.",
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
