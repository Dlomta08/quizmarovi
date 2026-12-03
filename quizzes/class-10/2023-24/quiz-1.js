quizData = [
  // Question 1
  {
    question: "\\(\\alpha\\) პარამეტრი \\([0; 199]\\) შუალედიდან იღებს მნიშვნელობებს, \\(\\beta\\) კი − \\([0; 19{,}9]\\) შუალედიდან და მართკუთხა სააკოორდინატო სიბრტყეზე განხილულია \\(A(3\\cos\\alpha; 3\\sin\\alpha)\\) და \\(B(4\\cos\\beta; 4\\sin\\beta)\\) წერტილები. იპოვეთ \\(AB\\) მონაკვეთის სიგრძის უდიდესი შესაძლო მნიშვნელობა.",
    options: ["$4$", "$5$", "$6$", "$7$", "$8$", "$9$"],
    correct: 3,
    solution: "$A$ ძევს $3$ რადიუსის წრეწირზე, $B$ — $4$ რადიუსიანზე (ცენტრი სათავეში). მოცემული შუალედები $2\\pi$-ზე გრძელია, ამიტომ წერტილები მთელ წრეწირებს შემოივლის.<br><br>$AB \\le OA + OB = 7$, ტოლობა, როცა $A$ და $B$ დიამეტრალურად საწინააღმდეგო მხარესაა.<br><br><strong>პასუხი:</strong> დ) $7$.",
    tags: ["Geometry"],
    area: "algebra",
    topics: ["trig-identities"],
    grade: 10,
    difficulty: 1,
    type: ["compute"],
    method: ["parameter"],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // Question 2
  {
    question: "ჩამოთვლილთაგან რომელი ფუნქციის მნიშვნელობები იქნება ტოლი არგუმენტის შემდეგი სამივე მნიშვნელობისათვის: \\(x_1 = \\frac{11\\pi}{5}, \\quad x_2 = -\\frac{6\\pi}{5}, \\quad x_3 = \\frac{4\\pi}{5}\\)?",
    options: ["$f(x) = \\cos x$", "$f(x) = \\cos 5x$", "$f(x) = \\sin x$", "$f(x) = \\sin(0{,}5x)$", "$f(x) = \\operatorname{tg} x$", "$f(x) = \\operatorname{ctg} x$"],
    correct: 2,
    solution: "$\\sin\\dfrac{11\\pi}{5} = \\sin\\dfrac{\\pi}{5}$, $\\sin\\left(-\\dfrac{6\\pi}{5}\\right) = \\sin\\left(2\\pi - \\dfrac{6\\pi}{5}\\right) = \\sin\\dfrac{4\\pi}{5} = \\sin\\dfrac{\\pi}{5}$.<br><br>სამივე მნიშვნელობა ტოლია. (მაგალითად, $\\cos$-ისთვის $\\cos\\frac{\\pi}{5} \\ne \\cos\\frac{4\\pi}{5}$.)<br><br><strong>პასუხი:</strong> გ) $f(x) = \\sin x$.",
    tags: ["Trigonometry"],
    area: "algebra",
    topics: ["function-basics"],
    grade: 10,
    difficulty: 1,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // Question 3
  {
    question: "რისი ტოლია \\(\\sin\\alpha \\cdot |\\sin\\alpha| + \\cos\\alpha \\cdot |\\cos\\alpha|\\) გამოსახულების მნიშვნელობა ნებისმიერი \\(\\alpha\\)-სთვის \\((1{,}5\\pi; 2\\pi)\\) შუალედიდან?",
    options: ["$0$", "$\\operatorname{tg}^{2}\\alpha$", "$1$", "$-1$", "$\\cos 2\\alpha$", "$-\\cos 2\\alpha$"],
    correct: 4,
    solution: "IV მეოთხედში $\\sin\\alpha < 0$, $\\cos\\alpha > 0$.<br><br>გამოსახულება $= -\\sin^2\\alpha + \\cos^2\\alpha = \\cos 2\\alpha$.<br><br><strong>პასუხი:</strong> ე) $\\cos 2\\alpha$.",
    tags: ["Trigonometry"],
    area: "algebra",
    topics: ["sum-formulas"],
    grade: 10,
    difficulty: 1,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // Question 4
  {
    question: "წერტილიდან სიბრტყისადმი გავლებულია ორი დახრილი, რომელთა სიგრძეთა სხვაობა $7$-ის ტოლია. მათი გეგმილების სიგრძეებია $15$ და $6$. იპოვეთ მანძილი მოცემული წერტილიდან მოცემულ სიბრტყემდე.",
    options: ["$5{,}5$", "$6$", "$6{,}5$", "$7$", "$7{,}5$", "$8$"],
    correct: 5,
    solution: "$h^2 = l_1^2 - 15^2 = l_2^2 - 6^2$, ამიტომ $l_1^2 - l_2^2 = 189$. $l_1 - l_2 = 7$, მაშინ $l_1 + l_2 = 27$, $l_1 = 17$.<br><br>$h = \\sqrt{289 - 225} = 8$.<br><br><strong>პასუხი:</strong> ვ) $8$.",
    tags: ["Geometry", "3D"],
    area: "solid",
    topics: ["distances-space"],
    grade: 10,
    difficulty: 1,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // Question 5
  {
    question: "\\(ABCD\\) პარალელოგრამის წვეროებიდან მის არაგადამკვეთ სიბრტყეზე დაშვებულია \\(AA_1\\), \\(BB_1\\), \\(CC_1\\) და \\(DD_1\\) მართობები. იპოვეთ \\(DD_1\\), თუ \\(AA_1 = 1\\), \\(BB_1 = 2\\) და \\(CC_1 = 3\\).",
    options: ["$1$", "$2$", "$3$", "$4$", "$5$", "$6$"],
    correct: 1,
    solution: "დიაგონალების საერთო შუა წერტილის მანძილი სიბრტყემდე $\\dfrac{AA_1 + CC_1}{2} = \\dfrac{BB_1 + DD_1}{2}$.<br><br>$1 + 3 = 2 + DD_1$, $DD_1 = 2$.<br><br><strong>პასუხი:</strong> ბ) $2$.",
    tags: ["Solid Geometry"],
    area: "prob-stats",
    topics: ["combinatorics","parallelogram"],
    grade: 10,
    difficulty: 1,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // Question 6
  {
    question: "ჩამოთვლილთაგან რომელი \\(f(x)\\) ფუნქციისთვისაა \\( f(x + y) = \\frac{f(x) + f(y)}{1 - f(x)f(y)} \\) ტოლობა სამართლიანი \\(x\\) და \\(y\\) ცვლადების ყველა დასაშვები მნიშვნელობისათვის?",
    options: ["$f(x) = \\operatorname{tg} x$", "$f(x) = \\operatorname{ctg} x$", "$f(x) = \\sin x$", "$f(x) = \\cos x$", "$f(x) = x^2$", "$f(x) = \\frac{1}{x}$"],
    correct: 0,
    solution: "ეს ტანგენსის შეკრების ფორმულაა: $\\operatorname{tg}(x + y) = \\dfrac{\\operatorname{tg}x + \\operatorname{tg}y}{1 - \\operatorname{tg}x\\operatorname{tg}y}$.<br><br><strong>პასუხი:</strong> ა) $f(x) = \\operatorname{tg} x$.",
    tags: ["Trigonometry"],
    area: "algebra",
    topics: ["quadratic-func"],
    grade: 10,
    difficulty: 1,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  // Question 7
  {
    question: "\\(a = \\sin \\frac{\\pi}{6}\\), \\(b = \\frac{\\pi}{6}\\) და \\(c = \\operatorname{tg} \\frac{\\pi}{6}\\) რიცხვები დაალაგეთ ზრდადობით.",
    options: ["$a < b < c$", "$a < c < b$", "$b < a < c$", "$b < c < a$", "$c < a < b$", "$c < b < a$"],
    correct: 0,
    solution: "$a = 0{,}5$, $b = \\dfrac{\\pi}{6} \\approx 0{,}524$, $c = \\dfrac{\\sqrt{3}}{3} \\approx 0{,}577$.<br><br>(საერთოდ, $0 < x < \\frac{\\pi}{2}$-ზე $\\sin x < x < \\operatorname{tg}x$.)<br><br><strong>პასუხი:</strong> ა) $a < b < c$.",
    tags: ["Comparison"],
    area: "algebra",
    topics: ["numeric-ineq","function-props"],
    grade: 10,
    difficulty: 1,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  // Question 8
  {
    question: "ჩამოთვლილთაგან რომლის ტოლია \\( \\frac{4\\sin^{3}x - 3\\sin x}{4\\cos^{3}x - 3\\cos x} \\) გამოსახულების მნიშვნელობა \\(x\\) ცვლადის ყველა დასაშვები მნიშვნელობისათვის?",
    options: ["$\\operatorname{tg} 2x$", "$-\\operatorname{tg} 3x$", "$\\operatorname{ctg} 3x$", "$-\\operatorname{ctg} 2x$", "$3\\operatorname{tg} x$", "$-2\\operatorname{ctg} x$"],
    correct: 1,
    solution: "$4\\sin^3x - 3\\sin x = -\\sin 3x$, $4\\cos^3x - 3\\cos x = \\cos 3x$.<br><br>შეფარდება $-\\operatorname{tg}3x$.<br><br><strong>პასუხი:</strong> ბ) $-\\operatorname{tg} 3x$.",
    tags: ["Trigonometric Identities"],
    area: "algebra",
    topics: ["trig-identities"],
    grade: 10,
    difficulty: 1,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  // Question 9
  {
    question: "სამკუთხედის გვერდების სიგრძეებია \\(\\sqrt{10}, \\sqrt{6}\\) და \\(4\\). \\(K\\) წერტილი სამკუთხედის სამივე წვეროდან დაშორებულია $3$-ით. იპოვეთ მანძილი \\(K\\) წერტილიდან სამკუთხედის სიბრტყემდე.",
    options: ["$\\sqrt{5}$", "$2$", "$\\sqrt{6}$", "$\\sqrt{3}$", "$2\\sqrt{2}$", "$\\sqrt{7}$"],
    correct: 0,
    solution: "$K$-ის გეგმილი სამკუთხედზე შემოხაზული წრეწირის ცენტრია. $10 + 6 = 16$, ამიტომ სამკუთხედი მართკუთხაა, ჰიპოტენუზით $4$: $R = 2$.<br><br>მანძილი $\\sqrt{9 - 4} = \\sqrt{5}$.<br><br><strong>პასუხი:</strong> ა) $\\sqrt{5}$.",
    tags: ["Geometry"],
    area: "solid",
    topics: ["distances-space"],
    grade: 10,
    difficulty: 1,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  // Question 10
  {
    question: "\\(AB\\) მონაკვეთი \\(\\alpha\\) სიბრტყის პარალელურია და მისგან $2$-ის ტოლი მანძილითაა დაშორებული. \\(B\\) წერტილიდან \\(\\alpha\\) სიბრტყისადმი გავლებულია \\(AB\\)-ს მართობული \\(BC\\) დახრილი, რომელიც \\(\\alpha\\) სიბრტყესთან $30^\\circ$-იან კუთხეს ადგენს. იპოვეთ \\(AC\\) დახრილის \\(\\alpha\\) სიბრტყეზე გეგმილის სიგრძე, თუ \\(AB = 2\\).",
    options: ["$2\\sqrt{2}$", "$3$", "$2\\sqrt{3}$", "$4$", "$2\\sqrt{5}$", "$5$"],
    correct: 3,
    solution: "$BC = \\dfrac{2}{\\sin 30^\\circ} = 4$, მისი გეგმილი $B'C = 4\\cos 30^\\circ = 2\\sqrt{3}$.<br><br>$AB$ მართობულია $BC$-სიც და $BB'$-სიც, ამიტომ $AB$-ს გეგმილი $A'B'$ ($= 2$) მართობულია $B'C$-ის.<br><br>$A'C = \\sqrt{4 + 12} = 4$.<br><br><strong>პასუხი:</strong> დ) $4$.",
    tags: ["3D Geometry"],
    area: "solid",
    topics: ["parallel-space","perpendicular-space"],
    grade: 10,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // Question 11
  {
    question: "ცნობილია, რომ \\(\\sin x = \\frac{1}{\\sqrt{5}}\\) და \\(\\sin y = \\frac{1}{\\sqrt{10}}\\) და \\(x \\in (0; 0{,}5\\pi), y \\in (0; 0{,}5\\pi)\\). იპოვეთ \\(x + y\\).",
    options: ["$\\frac{\\pi}{3}$", "$\\frac{\\pi}{6}$", "$\\frac{\\pi}{4}$", "$\\frac{\\pi}{2}$", "$\\frac{3\\pi}{4}$", "დადგენა შეუძლებელია"],
    correct: 2,
    solution: "$\\operatorname{tg}x = \\dfrac{1}{2}$, $\\operatorname{tg}y = \\dfrac{1}{3}$.<br><br>$\\operatorname{tg}(x + y) = \\dfrac{\\frac{1}{2} + \\frac{1}{3}}{1 - \\frac{1}{6}} = 1$, ხოლო $x + y \\in (0; \\pi)$, ამიტომ $x + y = \\dfrac{\\pi}{4}$.<br><br><strong>პასუხი:</strong> გ) $\\frac{\\pi}{4}$.",
    tags: ["Trigonometry"],
    area: "algebra",
    topics: ["square-roots"],
    grade: 10,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  // Question 12
  {
    question: "იპოვეთ გამოსახულების \\(\\frac{\\sin 2\\alpha + \\operatorname{tg} 2\\alpha}{\\cos 2\\alpha - \\operatorname{tg} 2\\alpha}\\) მნიშვნელობა, თუ \\(\\operatorname{tg} \\alpha = 2\\).",
    options: ["$\\frac{2}{11}$", "$-\\frac{4}{11}$", "$\\frac{6}{11}$", "$-\\frac{8}{11}$", "$\\frac{10}{11}$", "$-\\frac{12}{11}$"],
    correct: 3,
    solution: "$\\sin 2\\alpha = \\dfrac{2 \\cdot 2}{1 + 4} = \\dfrac{4}{5}$, $\\cos 2\\alpha = \\dfrac{1 - 4}{1 + 4} = -\\dfrac{3}{5}$, $\\operatorname{tg}2\\alpha = -\\dfrac{4}{3}$.<br><br>$\\dfrac{\\frac{4}{5} - \\frac{4}{3}}{-\\frac{3}{5} + \\frac{4}{3}} = \\dfrac{-\\frac{8}{15}}{\\frac{11}{15}} = -\\dfrac{8}{11}$.<br><br><strong>პასუხი:</strong> დ) $-\\frac{8}{11}$.",
    tags: ["Trigonometry"],
    area: "algebra",
    topics: ["sum-formulas"],
    grade: 10,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  // Question 13
  {
    question: "იპოვეთ \\(4(\\sin^6\\alpha + \\cos^6\\alpha)\\) გამოსახულების მნიშვნელობა, თუ \\(\\sin\\alpha + \\cos\\alpha = k\\).",
    options: ["$-k^6 - 2k^4 + k^2$", "$-2k^6 - k^2$", "$k^6 + 2k^4 - k^2$", "$k^4 - 3k^2 + 2$", "$4k^4 + 5k^2$", "$-3k^4 + 6k^2 + 1$"],
    correct: 5,
    solution: "$\\sin^6\\alpha + \\cos^6\\alpha = 1 - 3\\sin^2\\alpha\\cos^2\\alpha$, ხოლო $\\sin\\alpha\\cos\\alpha = \\dfrac{k^2 - 1}{2}$.<br><br>$4 - 3(k^2 - 1)^2 = -3k^4 + 6k^2 + 1$.<br><br><strong>პასუხი:</strong> ვ) $-3k^4 + 6k^2 + 1$.",
    tags: ["Algebra"],
    area: "algebra",
    topics: ["trig-identities"],
    grade: 10,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  // Question 14
  {
    question: "რომბის გვერდზე გავლებულია სიბრტყე, რომელიც რომბის დიაგონალებთან ადგენს $30°$-ისა და $60°$-ის ტოლ კუთხეებს. იპოვეთ რომბის მახვილი კუთხის კოსინუსი.",
    options: ["$\\frac{1}{3}$", "$\\frac{1}{2}$", "$\\frac{\\sqrt{2}}{2}$", "$\\frac{\\sqrt{3}}{2}$", "$\\frac{2}{3}$", "$\\frac{\\sqrt{3}}{3}$"],
    correct: 1,
    solution: "სიბრტყე გადის $AB$ გვერდზე, $CD \\parallel AB$, ამიტომ $C$ და $D$ სიბრტყიდან ერთნაირ $h$ მანძილზეა. $AC = 2p$ და $BD = 2q$ დიაგონალებისთვის: $h = 2p\\sin 30^\\circ = 2q\\sin 60^\\circ$, $p = \\sqrt{3}q$.<br><br>$\\operatorname{tg}\\dfrac{A}{2} = \\dfrac{q}{p} = \\dfrac{1}{\\sqrt{3}}$, $A = 60^\\circ$, $\\cos 60^\\circ = \\dfrac{1}{2}$.<br><br><strong>პასუხი:</strong> ბ) $\\frac{1}{2}$.",
    tags: ["Geometry"],
    area: "geometry",
    topics: ["acute-trig","rhombus-rect-sq"],
    grade: 10,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  // Question 15
  {
    question: "საერთო \\(AB\\) კათეტის მქონე \\(ABK\\) და \\(ABP\\) მართკუთხა სამკუთხედები $45°$-იან ორწახნაგა კუთხეს ქმნიან (ორივე სამკუთხედში \\(B\\) კუთხეა მართი). იპოვეთ ჰიპოტენუზების შემცველ წრფეებს შორის კუთხე, თუ ჰიპოტენუზების სიგრძეებია $3$ და \\(\\sqrt{2}\\) და \\(AB = 1\\).",
    options: ["$15°$", "$30°$", "$45°$", "$60°$", "$75°$", "$90°$"],
    correct: 2,
    solution: "$AK = 3$, $AP = \\sqrt{2}$, $AB = 1$: $BK = 2\\sqrt{2}$, $BP = 1$. $BK$ და $BP$ მართობულია $AB$-სი, ამიტომ $\\angle KBP = 45^\\circ$: $KP^2 = 8 + 1 - 2 \\cdot 2\\sqrt{2} \\cdot 1 \\cdot \\dfrac{\\sqrt{2}}{2} = 5$.<br><br>$AKP$-ში: $\\cos\\angle KAP = \\dfrac{9 + 2 - 5}{2 \\cdot 3\\sqrt{2}} = \\dfrac{1}{\\sqrt{2}}$, კუთხე $45^\\circ$.<br><br><strong>პასუხი:</strong> გ) $45°$.",
    tags: ["Geometry"],
    area: "geometry",
    topics: ["right-triangle","angles-space"],
    grade: 10,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // Question 16
  {
    question: "\\(a\\) პარამეტრის რამდენი მნიშვნელობისთვისაა \\(f(x) = \\sin \\left(\\frac{x}{|a^2 - 4|}\\right)\\) ფუნქციის უმცირესი დადებითი პერიოდი \\(8\\pi\\)-ის ტოლი?",
    options: ["არცერთი", "ერთი", "ორი", "სამი", "ოთხი", "ოთხზე მეტი"],
    correct: 3,
    solution: "პერიოდი $2\\pi|a^2 - 4| = 8\\pi$, ანუ $|a^2 - 4| = 4$: $a^2 = 8$ ან $a^2 = 0$.<br><br>$a = \\pm 2\\sqrt{2}$ ან $a = 0$ — სამი მნიშვნელობა.<br><br><strong>პასუხი:</strong> დ) სამი.",
    tags: ["Functions"],
    area: "algebra",
    topics: ["function-props"],
    grade: 10,
    difficulty: 2,
    type: ["compute"],
    method: ["parameter"],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  // Question 17
  {
    question: "ჩამოთვლილთაგან რომლის ტოლია \\(\\frac{\\sin(\\frac{\\pi}{2}+\\alpha) \\cdot \\operatorname{tg}(\\pi-\\alpha)}{\\cos(\\frac{3\\pi}{2}+\\alpha) \\cdot \\operatorname{ctg}(2\\pi-\\alpha)}\\) გამოსახულების მნიშვნელობა ცვლადის ყველა დასაშვები მნიშვნელობისათვის?",
    options: ["$-\\operatorname{tg}\\alpha$", "$\\operatorname{tg}\\alpha$", "$-\\operatorname{ctg}\\alpha$", "$\\operatorname{ctg}\\alpha$", "$-1$", "$1$"],
    correct: 1,
    solution: "დაყვანის ფორმულებით: $\\sin\\left(\\frac{\\pi}{2} + \\alpha\\right) = \\cos\\alpha$, $\\operatorname{tg}(\\pi - \\alpha) = -\\operatorname{tg}\\alpha$, $\\cos\\left(\\frac{3\\pi}{2} + \\alpha\\right) = \\sin\\alpha$, $\\operatorname{ctg}(2\\pi - \\alpha) = -\\operatorname{ctg}\\alpha$.<br><br>$\\dfrac{-\\cos\\alpha\\operatorname{tg}\\alpha}{-\\sin\\alpha\\operatorname{ctg}\\alpha} = \\dfrac{\\sin\\alpha}{\\cos\\alpha} = \\operatorname{tg}\\alpha$.<br><br><strong>პასუხი:</strong> ბ) $\\operatorname{tg}\\alpha$.",
    tags: ["Trigonometric Identities"],
    area: "algebra",
    topics: ["reduction"],
    grade: 10,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  // Question 18
  {
    question: "ჩამოთვლილთაგან რომლის ტოლია \\(\\cos^2(\\alpha - \\beta) - \\sin^2(\\alpha + \\beta)\\) გამოსახულების მნიშვნელობა?",
    options: ["$\\cos2\\alpha \\cdot \\cos2\\beta$", "$\\sin2\\alpha \\cdot \\sin2\\beta$", "$\\cos(2\\alpha + 2\\beta)$", "$\\sin(2\\alpha - 2\\beta)$", "$\\cos^2\\alpha \\cdot \\cos^2\\beta$", "$\\sin^2\\alpha \\cdot \\sin^2\\beta$"],
    correct: 0,
    solution: "$\\cos^2x - \\sin^2y = \\cos(x + y)\\cos(x - y)$.<br><br>$x = \\alpha - \\beta$, $y = \\alpha + \\beta$: $\\cos 2\\alpha \\cdot \\cos(-2\\beta) = \\cos 2\\alpha\\cos 2\\beta$.<br><br><strong>პასუხი:</strong> ა) $\\cos2\\alpha \\cdot \\cos2\\beta$.",
    tags: ["Trigonometry"],
    area: "algebra",
    topics: ["sum-formulas"],
    grade: 10,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  // Question 19
  {
    question: "$120°$-იანი ორწახნაგა კუთხის სხვადასხვა წახნაგებზე მდებარე \\(A\\) და \\(B\\) წერტილებიდან წიბოზე დაშვებულია \\(AA_1\\) და \\(BB_1\\) მართობები. იპოვეთ \\(\\angle AB_1B\\) კუთხის კოსინუსი, თუ \\(AA_1 = 1\\), \\(BB_1 = x\\) და \\(A_1B_1 = y\\).",
    options: ["$\\frac{-1}{2\\sqrt{1 + x^2}}$", "$\\frac{-1}{2(1 + x^2)}$", "$\\frac{-1}{2(1 + x^2 + y^2)}$", "$\\frac{-1}{2\\sqrt{1 + x^2 + y^2}}$", "$\\frac{-1}{2\\sqrt{1 + y^2}}$", "დადგენა შეუძლებელია"],
    correct: 4,
    solution: "$\\vec{B_1A} = \\vec{B_1A_1} + \\vec{A_1A}$, სადაც $\\vec{B_1A_1}$ წიბოს გასწვრივაა და $\\vec{B_1B}$-ს მართობულია.<br><br>$\\vec{B_1A} \\cdot \\vec{B_1B} = \\vec{A_1A} \\cdot \\vec{B_1B} = 1 \\cdot x \\cdot \\cos 120^\\circ = -\\dfrac{x}{2}$, $|B_1A| = \\sqrt{1 + y^2}$.<br><br>$\\cos\\angle AB_1B = \\dfrac{-\\frac{x}{2}}{x\\sqrt{1 + y^2}} = \\dfrac{-1}{2\\sqrt{1 + y^2}}$.<br><br><strong>პასუხი:</strong> ე) $\\frac{-1}{2\\sqrt{1 + y^2}}$.",
    tags: ["3D Geometry"],
    area: "prob-stats",
    topics: ["combinatorics","angles-space"],
    grade: 10,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  // Question 20
  {
    question: "შემდეგი სამი დებულებიდან რომელია ჭეშმარიტი? $(A)$ თუ სივრცეში არსებული წრფეებიდან ყოველი ორი იკვეთება და არცერთი სამი ერთ წერტილში არ იკვეთება, მაშინ ყველა მათგანი ერთ სიბრტყეშია. $(B)$ თუ სივრცეში არსებული წრფეებიდან ყოველი ორი იკვეთება და არცერთი სამი ერთ სიბრტყეში არ მდებარეობს, მაშინ ყველა მათგანი ერთ წერტილში იკვეთება. $(C)$ თუ სივრცეში არსებული წრფეებიდან ყოველი ორი იკვეთება, მაშინ ან ყველა მათგანი ერთ წერტილში იკვეთება, ან ყველა მათგანი ერთ სიბრტყეშია.",
    options: ["არცერთი", "მხოლოდ $A$", "მხოლოდ $B$", "მხოლოდ $A$ და $C$", "მხოლოდ $B$ და $C$", "სამივე"],
    correct: 5,
    solution: "(A) ორი წრფე სიბრტყეს განსაზღვრავს; ყოველი სხვა წრფე მათ ორ სხვადასხვა წერტილში კვეთს, ამიტომ ამ სიბრტყეში ძევს.<br><br>(B) თუ ორი წრფის გადაკვეთის წერტილზე მესამე არ გადის, ის ორივეს კვეთს და სამივე ერთ სიბრტყეში აღმოჩნდება — ეს აკრძალულია.<br><br>(C) თუ ყველა ერთ წერტილზე არ გადის, რაღაც სამი ერთ წერტილში არ იკვეთება — (A)-ს მსჯელობით ყველა ერთ სიბრტყეშია. სამივე ჭეშმარიტია.<br><br><strong>პასუხი:</strong> ვ) სამივე.",
    tags: ["Logic"],
    area: "solid",
    topics: ["stereo-axioms"],
    grade: 10,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // Question 21
  {
    question: "საკოორდინატო სიბრტყეზე მოცემულია \\(A(\\cos t; \\sin t)\\), \\(B(-\\cos t; -\\sin t)\\) და \\(C(\\cos(2 - t); \\sin(2 - t))\\) წერტილები. \\(t \\in (0; 1)\\) პარამეტრის რომელი მნიშვნელობისათვის იქნება \\(ABC\\) სამკუთხედის ფართობი უდიდესი?",
    options: ["$\\frac{1}{4}$", "$\\frac{4 - \\pi}{4}$", "$\\frac{\\pi}{4}$", "$\\frac{\\pi}{6}$", "$\\frac{6 - \\pi}{6}$", "$\\frac{1}{6}$"],
    correct: 1,
    solution: "$A$ და $B$ ერთეულოვანი წრეწირის დიამეტრის ბოლოებია, $AB = 2$. $C$-დან $AB$-მდე მანძილი $|\\sin((2 - t) - t)| = |\\sin(2 - 2t)|$.<br><br>$S = |\\sin(2 - 2t)|$ უდიდესია, როცა $2 - 2t = \\dfrac{\\pi}{2}$, $t = \\dfrac{4 - \\pi}{4} \\in (0; 1)$.<br><br><strong>პასუხი:</strong> ბ) $\\frac{4 - \\pi}{4}$.",
    tags: ["Geometry"],
    area: "geometry",
    topics: ["line-circle-eq","product-sum"],
    grade: 10,
    difficulty: 3,
    type: ["compute"],
    method: ["parameter","coordinates"],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  // Question 22
  {
    question: "\\(\\frac{\\pi}{2}\\)-ის არაჯერადი არგუმენტებისთვის \\(f(x)\\) ფუნქცია შემდეგი უსასრულო ჯამით განისაზღვრება: \\(f(x) = \\cos x + \\sin^ 2x + \\cos^ 3x + \\sin^ 4x + \\cos^ 5x + \\sin^ 6x + \\cos^ 7x + \\sin^ 8x + \\cos^ 9x + \\sin^{10}x + \\dots\\). იპოვეთ \\(f\\left(\\frac{2\\pi}{3}\\right)\\).",
    options: ["$\\frac{\\sqrt{3} - 1}{4}$", "$\\frac{2}{3}$", "$\\frac{\\sqrt{3} + 1}{4}$", "$\\frac{\\sqrt{3}}{4}$", "$\\frac{7}{3}$", "$\\frac{\\sqrt{3} - 1}{2}$"],
    correct: 4,
    solution: "$x = \\dfrac{2\\pi}{3}$: $\\cos x = -\\dfrac{1}{2}$, $\\sin^2 x = \\dfrac{3}{4}$.<br><br>კენტი ხარისხები: $\\dfrac{\\cos x}{1 - \\cos^2x} = \\dfrac{-\\frac{1}{2}}{\\frac{3}{4}} = -\\dfrac{2}{3}$. ლუწი ხარისხები: $\\dfrac{\\sin^2x}{1 - \\sin^2x} = \\dfrac{\\frac{3}{4}}{\\frac{1}{4}} = 3$.<br><br>$f = 3 - \\dfrac{2}{3} = \\dfrac{7}{3}$.<br><br><strong>პასუხი:</strong> ე) $\\frac{7}{3}$.",
    tags: ["Series"],
    area: "algebra",
    topics: ["divisibility","product-sum"],
    grade: 10,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  // Question 23
  {
    question: "იპოვეთ \\(f^2(x) - f(x) + 1\\) გამოსახულების მინიმალური მნიშვნელობა, თუ \\(f(x) = |\\sin x|\\).",
    options: ["$\\frac{1}{4}$", "$\\frac{1}{2}$", "$\\frac{3}{4}$", "$1$", "$\\frac{5}{4}$", "$\\frac{3}{2}$"],
    correct: 2,
    solution: "$t = |\\sin x| \\in [0; 1]$: $t^2 - t + 1 = \\left(t - \\dfrac{1}{2}\\right)^2 + \\dfrac{3}{4} \\ge \\dfrac{3}{4}$, ტოლობა $t = \\frac{1}{2}$-ზე.<br><br><strong>პასუხი:</strong> გ) $\\frac{3}{4}$.",
    tags: ["Functions"],
    area: "algebra",
    topics: ["max-min"],
    grade: 10,
    difficulty: 3,
    type: ["compute"],
    method: ["absolute"],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  // Question 24
  {
    question: "სივრცეში მდებარე ოთხი \\(A\\), \\(B\\), \\(C\\) და \\(K\\) წერტილისთვის სრულდება შემდეგი: \\(\\angle AKB = \\angle AKC = 90^\\circ\\), \\(\\angle BAC = \\gamma\\), \\(\\angle ABK = \\angle ACK = \\alpha\\) და \\(ABC\\) და \\(KBC\\) სიბრტყეებს შორის კუთხე \\(\\beta\\)-ს ტოლია. ჩამოთვლილთაგან რომელი ტოლობაა \\(\\alpha\\), \\(\\beta\\) და \\(\\gamma\\) მახვილი კუთხეებისათვის აუცილებლად ჭეშმარიტი?",
    options: ["$\\cos^2 \\beta = \\sin^2 \\alpha + \\sin^2 \\gamma$", "$\\sin^2 \\gamma = \\cos^2 \\alpha + \\cos^2 \\beta$", "$\\cos \\beta = \\sin \\alpha \\cdot \\sin \\gamma$", "$\\sin \\gamma = \\cos \\alpha \\cdot \\cos \\beta$", "$\\cos \\beta = 2\\cos \\alpha \\cdot \\operatorname{tg} \\frac{\\gamma}{2}$", "$\\cos \\frac{\\gamma}{2} = \\frac{\\sin \\alpha}{\\sin \\beta}$"],
    correct: 5,
    solution: "$AKB$ და $AKC$ მართკუთხა სამკუთხედებს საერთო $AK$ და ტოლი $\\alpha$ კუთხე აქვთ, ამიტომ $AB = AC$, $KB = KC$, ხოლო $AK \\perp KB, KC$ ნიშნავს $AK \\perp (KBC)$.<br><br>$BC$-ს შუა წერტილი $M$: $AM \\perp BC$, $KM \\perp BC$, $\\beta = \\angle AMK$. $AK = AB\\sin\\alpha$, $AM = AB\\cos\\dfrac{\\gamma}{2}$.<br><br>$\\sin\\beta = \\dfrac{AK}{AM} = \\dfrac{\\sin\\alpha}{\\cos\\frac{\\gamma}{2}}$, ანუ $\\cos\\dfrac{\\gamma}{2} = \\dfrac{\\sin\\alpha}{\\sin\\beta}$.<br><br><strong>პასუხი:</strong> ვ) $\\cos \\frac{\\gamma}{2} = \\frac{\\sin \\alpha}{\\sin \\beta}$.",
    tags: ["3D Geometry"],
    area: "solid",
    topics: ["angles-space"],
    grade: 10,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  // Question 25
  {
    question: "მახვილი ორწახნაგა კუთხის პირველ წახნაგზე მდებარე \\(A\\) წერტილიდან მეორე წახნაგზე დაშვებულია \\(AO\\) მართობი, წიბოზე კი — \\(AB\\) მართობი. \\(C\\) წერტილი წიბოზე მდებარე (\\(C \\ne B\\)) წერტილია. ცნობილია, რომ \\(\\angle ACB = \\alpha\\), \\(\\angle ACO = \\beta\\) და \\(\\angle OCB = \\angle ABO\\). ჩამოთვლილთაგან რომელი ტოლობაა აუცილებლად ჭეშმარიტი?",
    options: ["$\\sin \\beta = \\cos \\alpha$", "$\\sin^2 \\alpha + \\cos^2 \\beta = \\frac{1}{2}$", "$\\operatorname{tg}^2 \\alpha + \\operatorname{ctg}^2 \\beta = 2$", "$\\frac{\\cos^2 \\alpha}{\\cos^2 \\beta} + \\frac{\\sin^2 \\beta}{\\sin^2 \\alpha} = 1$", "$1 + \\operatorname{tg}^2 \\alpha = \\frac{1}{\\cos^2 \\beta}$", "$\\cos^2 \\alpha + \\sin^2 \\beta = \\frac{3}{4}$"],
    correct: 3,
    solution: "სამი მართობის თეორემით $OB \\perp BC$, ხოლო $\\angle ABO = \\varphi$ ორწახნაგა კუთხეა.<br><br>$ABC$, $AOC$ და $OBC$ მართკუთხა სამკუთხედებიდან: $\\cos\\alpha = \\dfrac{BC}{AC}$, $\\cos\\beta = \\dfrac{OC}{AC}$, ამიტომ $\\dfrac{\\cos\\alpha}{\\cos\\beta} = \\dfrac{BC}{OC} = \\cos\\angle OCB = \\cos\\varphi$.<br><br>$\\sin\\beta = \\dfrac{AO}{AC} = \\dfrac{AB\\sin\\varphi}{AC} = \\sin\\alpha\\sin\\varphi$, ამიტომ $\\dfrac{\\sin\\beta}{\\sin\\alpha} = \\sin\\varphi$.<br><br>$\\dfrac{\\cos^2\\alpha}{\\cos^2\\beta} + \\dfrac{\\sin^2\\beta}{\\sin^2\\alpha} = \\cos^2\\varphi + \\sin^2\\varphi = 1$.<br><br><strong>პასუხი:</strong> დ) $\\frac{\\cos^2 \\alpha}{\\cos^2 \\beta} + \\frac{\\sin^2 \\beta}{\\sin^2 \\alpha} = 1$.",
    tags: ["3D Geometry"],
    area: "solid",
    topics: ["angles-space"],
    grade: 10,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  }
];