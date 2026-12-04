quizData = [
  //1
  {
    question: "დაალაგეთ ზრდადობით $a = \\sin 7; \\quad b = \\cos 280^\\circ; \\quad c = \\sin 8.$",
    options: [
      "$a; b; c$",
      "$a; c; b$",
      "$b; a; c$",
      "$b; c; a$",
      "$c; a; b$",
      "$c; b; a$"
    ],
    correct: 2,
    solution: "$\\sin 7 = \\sin(7 - 2\\pi) \\approx \\sin 0{,}72 \\approx 0{,}66$; $\\cos 280° = \\cos 80° \\approx 0{,}17$; $\\sin 8 = \\sin(8 - 2\\pi) \\approx \\sin 1{,}72 \\approx 0{,}99$.<br><br>$b < a < c$.<br><br><strong>პასუხი:</strong> გ) $b; a; c$.",
    tags: ["trigonometry", "ordering"],
    area: "algebra",
    topics: ["numeric-ineq","function-props","reduction"],
    grade: 10,
    difficulty: 1,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  //2
  {
    question: "იპოვეთ $y = (2 \\sin^2 3x - 2 \\cos^2 3x)^2$ გამოსახულების უდიდესი შესაძლო მნიშვნელობა?",
    options: ["$0$", "$12$", "$18$", "$4$", "$2$", "$6$"],
    correct: 3,
    solution: "$2\\sin^2 3x - 2\\cos^2 3x = -2\\cos 6x$, ამიტომ $y = 4\\cos^2 6x \\le 4$.<br><br><strong>პასუხი:</strong> დ) $4$.",
    tags: ["functions", "max-value"],
    area: "algebra",
    topics: ["trig-identities"],
    grade: 10,
    difficulty: 1,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  //3
  {
    question: "დაალაგეთ ზრდადობით $a = \ tg 2; \\quad b = \ctg 3; \\quad c = \ tg 4.$",
    options: [
      "$a, b, c$",
      "$a, c, b$",
      "$c, a, b$",
      "$c, b, a$",
      "$b, c, a$",
      "$b, a, c$"
    ],
    correct: 5,
    solution: "$2 \\in \\left(\\frac{\\pi}{2}; \\pi\\right)$: $\\tan 2 \\approx -2{,}19$. $\\cot 3 = \\dfrac{\\cos 3}{\\sin 3} \\approx \\dfrac{-0{,}99}{0{,}14} \\approx -7{,}0$. $\\tan 4 = \\tan(4 - \\pi) \\approx \\tan 0{,}86 \\approx 1{,}16$.<br><br>$b < a < c$.<br><br><strong>პასუხი:</strong> ვ) $b, a, c$.",
    tags: ["trigonometry", "ordering"],
    area: "algebra",
    topics: ["numeric-ineq","function-props"],
    grade: 10,
    difficulty: 1,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  //4
  {
    warning: "სამი პასუხია ჩათვლილი",
    question: "ჩამოთვლილთაგან რომელია ლუწი? \ $f(x) = \\sin x \\cdot \\cos x \\cdot x^3;$ \ $g(x) = \\sqrt{\\cos x};$ \ $h(x) = \ tg x \\cdot \ ctg x.$",
    options: [
      "$f(x)$ და $g(x)$",
      "$f(x)$ და $h(x)$",
      "$h(x)$ და $g(x)$",
      "მხოლოდ $g(x)$",
      "მხოლოდ $f(x)$",
      "მხოლოდ $h(x)$"
    ],
    correct: [0,1,2],
    solution: "$f$: $\\sin x \\cos x$ კენტია, $x^3$ კენტია — ნამრავლი ლუწია. $g$: $\\cos(-x) = \\cos x$, განსაზღვრის არე სიმეტრიულია — ლუწია. $h = 1$ სიმეტრიულ არეზე ($x \\ne \\frac{\\pi k}{2}$) — ლუწია.<br><br>სამივე ლუწია; ასეთი პასუხი ჩამოთვლილთა შორის არ არის, ამიტომ ჩაითვალა ყველა წყვილი (ა, ბ, გ).<br><br><strong>პასუხი:</strong> სამივე ფუნქცია ლუწია.",
    tags: ["functions", "even-odd"],
    area: "algebra",
    topics: ["function-props"],
    grade: 10,
    difficulty: 1,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  //5
  {
    question: "ორი აცდენილი წრფიდან ერთი $\\theta$ სიბრტყის მართობულია. მეორე კი $\\theta$ სიბრტყესთან ადგენს $30^\\circ$-იან კუთხეს. რისი ტოლია ამ აცდენილ წრფეებს შორის კუთხე?",
    options: ["$150^\\circ$", "$30^\\circ$", "$0^\\circ$", "შეუძლებელია განსაზღვრა", "$60^\\circ$", "$45^\\circ$"],
    correct: 4,
    solution: "პირველი წრფე $\\theta$-ს ნორმალის პარალელურია. მეორე სიბრტყესთან $30°$-ს ადგენს, ამიტომ ნორმალთან — $90° - 30° = 60°$.<br><br><strong>პასუხი:</strong> ე) $60^\\circ$.",
    tags: ["geometry", "spatial"],
    area: "solid",
    topics: ["parallel-space","perpendicular-space"],
    grade: 10,
    difficulty: 1,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  //6
  {
    question: "სიბრტყიდან $1$ ერთეულით დაშორებული $M$ წერტილიდან სიბრტყისადმი გავლებულია $MA$ და $MB$ დახრილები. პირველი მათგანი $M$ წერტილიდან სიბრტყეზე დაშვებულ მართობთან ადგენს $45^\\circ$-იან კუთხეს, მეორე კი $60^\\circ$ გრადუსიან კუთხეს. ამ დახრილების გეგმილები ერთმანეთთან $90^\\circ$-იან კუთხეს ადგენენ. იპოვეთ $AB$ მონაკვეთის სიგრძე.",
    options: ["$1$", "$2$", "$3$", "$4$", "$5$", "$6$"],
    correct: 1,
    solution: "$MK = 1$. $MA$ მართობთან $45°$-ს ადგენს: $KA = 1$. $MB$ — $60°$-ს: $KB = \\tan 60° = \\sqrt{3}$. გეგმილები მართობულია: $AB = \\sqrt{1 + 3} = 2$.<br><br><strong>პასუხი:</strong> ბ) $2$.",
    tags: ["spatial geometry"],
    area: "solid",
    topics: [],
    grade: 10,
    difficulty: 1,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  //7
  {
    question: "ცნობილია, რომ $\\sin \\alpha$ ორჯერ ნაკლებია $\\cos \\alpha$-ზე. იპოვეთ $\\sin2 \\alpha$, თუ $\\alpha \\in [0; 90^\\circ]$.",
    options: ["$0{,}2$", "$0{,}4$", "$0{,}5$", "$0{,}6$", "$0{,}7$", "$0{,}8$"],
    correct: 5,
    solution: "$\\tan α = \\dfrac{1}{2}$, $\\sin 2α = \\dfrac{2\\tan α}{1 + \\tan^2 α} = \\dfrac{1}{5/4} = 0{,}8$.<br><br><strong>პასუხი:</strong> ვ) $0{,}8$.",
    tags: ["trigonometry"],
    area: "algebra",
    topics: ["sum-formulas"],
    grade: 10,
    difficulty: 1,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  //8
  {
    question: "$45^\\circ$-იან ორწახნაგა კუთხის ერთ წახნაგში გავლებული $AB$ მონაკვეთი წიბოს კვეთს $B$ წერტილში და მასთან ადგენს $45^\\circ$-იან კუთხეს. იპოვეთ რა კუთხეს ადგენს $AB$ დახრილი მეორე წახნაგთან.",
    options: ["$15^\\circ$", "$30^\\circ$", "$0^\\circ$", "$75^\\circ$", "$60^\\circ$", "$45^\\circ$"],
    correct: 1,
    solution: "$AB = 1$. $A$-დან წიბომდე მანძილი $\\sin 45° = \\dfrac{\\sqrt{2}}{2}$, ხოლო მეორე წახნაგამდე — $\\dfrac{\\sqrt{2}}{2} \\cdot \\sin 45° = \\dfrac{1}{2}$.<br><br>$\\sin φ = \\dfrac{1/2}{1}$, $φ = 30°$.<br><br><strong>პასუხი:</strong> ბ) $30^\\circ$.",
    tags: ["spatial geometry"],
    area: "solid",
    topics: ["angles-space","cross-sections"],
    grade: 10,
    difficulty: 1,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  //9
  {
    question: "სივრცეში მოცემულია $A, B, C$ და $D$ წერტილები. ცნობილია, რომ $\\angle ABC = 90^\\circ$ და $\\angle BCD = 90^\\circ$. რა შეიძლება ითქვას $AB$ და $CD$ წრფეებს შორის კუთხეზე?",
    options: [
      "აუცილებლად მართია",
      "აუცილებლად მახვილია",
      "აუცილებლად ნულია",
      "შეიძლება იყოს ნებისმიერი",
      "აუცილებლად გაშლილია",
      "აუცილებლად ბლაგვია"
    ],
    correct: 3,
    solution: "$AB ⊥ BC$ და $CD ⊥ BC$, მაგრამ სივრცეში $AB$ და $CD$ შეიძლება მოტრიალდეს $BC$-ის გარშემო ნებისმიერად, ამიტომ მათ შორის კუთხე ნებისმიერი შეიძლება იყოს.<br><br><strong>პასუხი:</strong> დ) შეიძლება იყოს ნებისმიერი.",
    tags: ["spatial geometry"],
    area: "solid",
    topics: ["stereo-axioms"],
    grade: 10,
    difficulty: 1,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  //10
  {
    question: "დახრილი სიბრტყესთან ადგენს კუთხეს, რომლის ტანგენსი $0{,}5\\sqrt{5}$-ის ტოლია. ამ დახრილის გეგმილი სიბრტყეში მდებარე $a$ წრფესთან კი ადგენს კუთხეს, რომლის სინუსი $0{,}25\\sqrt{7}$-ის ტოლია. რისი ტოლია დახრილსა და $a$ წრფეს შორის მდებარე კუთხე?",
    options: ["$15^\\circ$", "$30^\\circ$", "$0^\\circ$", "$75^\\circ$", "$60^\\circ$", "$45^\\circ$"],
    correct: 4,
    solution: "$\\tan φ = \\dfrac{\\sqrt{5}}{2}$ ⇒ $\\cos φ = \\dfrac{2}{3}$. $\\sin ψ = \\dfrac{\\sqrt{7}}{4}$ ⇒ $\\cos ψ = \\dfrac{3}{4}$.<br><br>სამი კოსინუსის ფორმულა: $\\cos γ = \\cos φ \\cos ψ = \\dfrac{1}{2}$, $γ = 60°$.<br><br><strong>პასუხი:</strong> ე) $60^\\circ$.",
    tags: ["spatial geometry"],
    area: "solid",
    topics: ["angles-space"],
    grade: 10,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
    //11
  {
    question: "იპოვეთ $f(x)$ ფუნქციის უმცირესი დადებითი პერიოდი, თუ $f(x) = g(0{,}5x) + h(2x)$, სადაც $g(x) = \\sin(4x)$, ხოლო $h(x) = \\cos x$.",
    options: ["$\\dfrac{\\pi}{2}$", "$\\pi$", "$1{,}5\\pi$", "$2\\pi$", "$2{,}5\\pi$", "$3\\pi$"],
    correct: 1,
    solution: "$g(0{,}5x) = \\sin 2x$, $h(2x) = \\cos 2x$; $f(x) = \\sin 2x + \\cos 2x = \\sqrt{2}\\sin\\left(2x + \\frac{\\pi}{4}\\right)$ — პერიოდი $\\pi$.<br><br><strong>პასუხი:</strong> ბ) $\\pi$.",
    tags: ["periodicity", "functions"],
    area: "algebra",
    topics: ["function-props"],
    grade: 10,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  //12
  {
    question: "რისი ტოლია $\ tg(-\\pi + 1)\\sin 900^\\circ + \ ctg(-675^\\circ) - \\sin^2\\left(\\dfrac{20\\pi}{7}\\right) - \\cos^2\\left(\\dfrac{6\\pi}{7}\\right)$ გამოსახულების მნიშვნელობა?",
    options: ["$0$", "$1$", "$2$", "$3$", "$4$", "$5$"],
    correct: 0,
    solution: "$\\sin 900° = \\sin 180° = 0$; $\\cot(-675°) = \\cot 45° = 1$; $\\dfrac{20\\pi}{7} = 2\\pi + \\dfrac{6\\pi}{7}$, ამიტომ $\\sin^2\\dfrac{20\\pi}{7} + \\cos^2\\dfrac{6\\pi}{7} = 1$.<br><br>$0 + 1 - 1 = 0$.<br><br><strong>პასუხი:</strong> ა) $0$.",
    tags: ["trig identities", "simplification"],
    area: "algebra",
    topics: ["reduction"],
    grade: 10,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  //13
  {
    question: "ჩამოთვლილთაგან რისი ტოლია ნებისმიერი $\\alpha$-სთვის $\\sin\\left(\\dfrac{3\\pi}{2} + \\alpha\\right)$ გამოსახულების მნიშვნელობა?",
    options: [
      "$\\sin\\left(\\dfrac{\\pi}{2} - \\alpha\\right)$",
      "$\\cos\\left(\\dfrac{\\pi}{2} - \\alpha\\right)$",
      "$\\sin\\left(\\dfrac{\\pi}{2} + \\alpha\\right)$",
      "$\\cos(\\alpha - \\dfrac{\\pi}{2})$",
      "$\\sin(\\alpha - \\dfrac{\\pi}{2})$",
      "$\\cos(\\alpha + \\dfrac{\\pi}{2})$"
    ],
    correct: 4,
    solution: "$\\sin\\left(\\dfrac{3\\pi}{2} + α\\right) = -\\cos α$, ხოლო $\\sin\\left(α - \\dfrac{\\pi}{2}\\right) = -\\cos α$.<br><br><strong>პასუხი:</strong> ე) $\\sin(\\alpha - \\dfrac{\\pi}{2})$.",
    tags: ["trigonometry", "identity"],
    area: "algebra",
    topics: ["trig-identities"],
    grade: 10,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  //14
  {
    question: "$ABC$ ტოლფერდა სამკუთხედის გვერდებია $6; 6; 3\\sqrt{2}$. სამკუთხედის $BC$ ფერდი $\\alpha$ სიბრტყეშია. $AB$ დახრილი $\\alpha$ სიბრტყესთან $30^\\circ$-იან კუთხეს ადგენს. სიბრტყის გარეთ მდებარე $A$ წერტილიდან $\\alpha$ სიბრტყისადმი გავლებულია $AK$ მართობი. იპოვეთ $BKC$ კუთხის სიდიდე?",
    options: ["$15^\\circ$", "$30^\\circ$", "$90^\\circ$", "$75^\\circ$", "$60^\\circ$", "$45^\\circ$"],
    correct: 2,
    solution: "$AB = BC = 6$, $AC = 3\\sqrt{2}$. $AK = AB \\sin 30° = 3$, $KB = 3\\sqrt{3}$, $KC = \\sqrt{18 - 9} = 3$.<br><br>$KB^2 + KC^2 = 27 + 9 = 36 = BC^2$, ამიტომ $∠BKC = 90°$.<br><br><strong>პასუხი:</strong> გ) $90^\\circ$.",
    tags: ["geometry", "triangles"],
    area: "geometry",
    topics: ["isosceles"],
    grade: 10,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  //15
  {
    question: "$\\dfrac{\\cos\\left(\\dfrac{\\pi}{4} + \\alpha\\right) + \\cos\\left(\\dfrac{\\pi}{4} - \\alpha\\right)}{\\sqrt{2} \\cos \\alpha} + \\sqrt{2} \\cdot \\dfrac{\\sin\\left(\\dfrac{\\pi}{6} - \\alpha\\right) + \\sin\\left(\\dfrac{\\pi}{6} + \\alpha\\right)}{\\sin\\left(\\dfrac{\\pi}{4} - \\alpha\\right) + \\sin\\left(\\dfrac{\\pi}{4} + \\alpha\\right)} =$",
    options: ["$1$", "$2$", "$3$", "$4$", "$5$", "$6$"],
    correct: 1,
    solution: "$\\cos\\left(\\frac{\\pi}{4} + α\\right) + \\cos\\left(\\frac{\\pi}{4} - α\\right) = \\sqrt{2}\\cos α$ — პირველი წილადი $1$-ია. $\\sin\\left(\\frac{\\pi}{6} - α\\right) + \\sin\\left(\\frac{\\pi}{6} + α\\right) = \\cos α$, $\\sin\\left(\\frac{\\pi}{4} - α\\right) + \\sin\\left(\\frac{\\pi}{4} + α\\right) = \\sqrt{2}\\cos α$ — მეორე წევრი $\\sqrt{2} \\cdot \\dfrac{1}{\\sqrt{2}} = 1$.<br><br>ჯამი $2$.<br><br><strong>პასუხი:</strong> ბ) $2$.",
    tags: ["trigonometric identities"],
    area: "algebra",
    topics: ["trig-identities"],
    grade: 10,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  //16
  {
    question: "დათვალეთ $\ tg\\left(\\dfrac{360^\\circ - \\alpha - \\beta}{4}\\right)$, თუ $\\cos\\left(\\dfrac{\\alpha}{4}\\right) = \\dfrac{1}{2}$ და $\\cos\\left(\\dfrac{\\beta}{4}\\right) = -\\dfrac{\\sqrt{2}}{2}$, ხოლო $1080^\\circ < \\alpha < 1440^\\circ; \\quad 720^\\circ < \\beta < 1080^\\circ.$",
    options: ["$\\sqrt{2}$", "$\\sqrt{3}$", "$\\sqrt{2} + \\sqrt{3}$", "$\\sqrt{2} - \\sqrt{3}$", "$-\\sqrt{2} + \\sqrt{3}$", "$-2 - \\sqrt{3}$"],
    correct: 5,
    solution: "$\\dfrac{α}{4} \\in (270°; 360°)$, $\\cos = \\dfrac{1}{2}$ ⇒ $\\dfrac{α}{4} = 300°$. $\\dfrac{β}{4} \\in (180°; 270°)$, $\\cos = -\\dfrac{\\sqrt{2}}{2}$ ⇒ $\\dfrac{β}{4} = 225°$.<br><br>$90° - 300° - 225° = -435°$; $\\tan(-435°) = \\tan 105° = -\\tan 75° = -(2 + \\sqrt{3})$.<br><br><strong>პასუხი:</strong> ვ) $-2 - \\sqrt{3}$.",
    tags: ["trig expressions", "range"],
    area: "algebra",
    topics: ["trig-ineq","function-basics"],
    grade: 10,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  //17
  {
    question: "$AB$ მონაკვეთი სიბრტყის პარალელურია და დაშორებულია მისგან $\\sqrt{3}$ ერთეულით. სიბრტყეზე დაშვებულია $AA_1$ და $BB_1$ სიმაღლეები. ასევე გავლებულია $AB$ მონაკვეთის მართობულად სიბრტყისადმი $AC$ და $BD$ დახრილები. ერთი მათგანი სიბრტყესთან $60^\\circ$-იან, ხოლო მეორე $30^\\circ$-იან კუთხეებს ადგენენ. იპოვეთ $A_1B_1DC$ ოთხკუთხედის ფართობი, თუ $AB = 3$.",
    options: ["$1$", "$2$", "$3$", "$4$", "$5$", "$6$"],
    correct: 5,
    solution: "სამი მართობის თეორემით $A_1C ⊥ A_1B_1$ და $B_1D ⊥ A_1B_1$. გეგმილები: $A_1C = \\sqrt{3}\\cot 60° = 1$, $B_1D = \\sqrt{3}\\cot 30° = 3$; $A_1B_1 = AB = 3$.<br><br>$A_1B_1DC$ მართკუთხა ტრაპეციაა: $S = \\dfrac{1 + 3}{2} \\cdot 3 = 6$.<br><br><strong>პასუხი:</strong> ვ) $6$.",
    tags: ["spatial geometry", "area"],
    area: "prob-stats",
    topics: ["combinatorics","parallel-space"],
    grade: 10,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  //18
  {
    question: "იპოვეთ $\\dfrac{\\sqrt{0{,}5 - x^3}}{\\sqrt{0{,}5 + x^3}}$ გამოსახულების მნიშვნელობათა სიმრავლე.",
    options: ["$[0; 1)$", "$[0; 1]$", "$(0; 1)$", "$(0; 1]$", "$[0; +\\infty)$", "$[1; +\\infty)$"],
    correct: 4,
    solution: "$t = x^3 \\in (-0{,}5; 0{,}5]$. $\\dfrac{0{,}5 - t}{0{,}5 + t}$ კლებულობს $+\\infty$-დან ($t \\to -0{,}5$) $0$-მდე ($t = 0{,}5$).<br><br><strong>პასუხი:</strong> ე) $[0; +\\infty)$.",
    tags: ["domain", "inequality"],
    area: "algebra",
    topics: ["function-basics"],
    grade: 10,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  //19
  {
    question: "$90^\\circ$-იანი ორწახნაგა კუთხის თითოეულ წახნაგზე მოცემულია თითო წრფე. თითოეული მათგანი ორწახნაგა კუთხის წიბოს კვეთს $45^\\circ$-იანი კუთხით. რისი ტოლია ამ წრფეებს შორის კუთხე?",
    options: ["$0^\\circ$", "$30^\\circ$", "$45^\\circ$", "$60^\\circ$", "$90^\\circ$", "$180^\\circ$"],
    correct: 3,
    solution: "წიბო — $Oz$ ღერძი, წახნაგები — $xz$ და $yz$ სიბრტყეები. წრფეების მიმართულებები: $(1; 0; 1)$ და $(0; 1; 1)$; $\\cos φ = \\dfrac{1}{\\sqrt{2} \\cdot \\sqrt{2}} = \\dfrac{1}{2}$.<br><br><strong>პასუხი:</strong> დ) $60^\\circ$.",
    tags: ["spatial angles"],
    area: "solid",
    topics: ["angles-space","cross-sections"],
    grade: 10,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  //20
  {
    question: "$\\dfrac{\ tg \\alpha + \ tg(45^\\circ - \\alpha)}{1 - \ tg \\alpha \\cdot \ tg(45^\\circ - \\alpha)} - \ tg \\alpha \\cdot \ tg \\beta - (\ tg \\alpha + \ tg \\beta) \\cdot \ ctg(\\alpha + \\beta) =$",
    options: ["$0$", "$1$", "$2$", "$3$", "$4$", "$5$"],
    correct: 0,
    solution: "პირველი წილადი $= \\tan(α + 45° - α) = 1$. $(\\tan α + \\tan β)\\cot(α + β) = 1 - \\tan α\\tan β$.<br><br>$1 - \\tan α\\tan β - (1 - \\tan α\\tan β) = 0$.<br><br><strong>პასუხი:</strong> ა) $0$.",
    tags: ["identities", "simplification"],
    area: "algebra",
    topics: ["sum-formulas"],
    grade: 10,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  //21
  {
    question: "იპოვეთ $8\ tg^2 x + 18\ ctg^2(-x)$ გამოსახულების უმცირესი შესაძლო მნიშვნელობა?",
    options: ["$0$", "$36$", "$18$", "$8$", "$28$", "$24$"],
    correct: 5,
    solution: "$t = \\tan^2 x > 0$: $8t + \\dfrac{18}{t} \\ge 2\\sqrt{144} = 24$.<br><br><strong>პასუხი:</strong> ვ) $24$.",
    tags: ["minimum", "expressions"],
    area: "algebra",
    topics: [],
    grade: 10,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  //22
  {
    question: "ცნობილია, რომ $\ ctg\\left(\\dfrac{\\pi}{2} + \\alpha\\right) = 2$. რისი ტოლია $\\sin4 \\alpha$?",
    options: ["$-\\dfrac{24}{25}$", "$-\\dfrac{4}{5}$", "$-\\dfrac{40}{34}$", "$-\\dfrac{2}{5}$", "$\\dfrac{4}{5}$", "$\\dfrac{24}{25}$"],
    correct: 5,
    solution: "$\\cot\\left(\\frac{\\pi}{2} + α\\right) = -\\tan α = 2$, $\\tan α = -2$. $\\sin 2α = \\dfrac{-4}{5}$, $\\cos 2α = \\dfrac{1 - 4}{5} = -\\dfrac{3}{5}$.<br><br>$\\sin 4α = 2 \\cdot \\left(-\\dfrac{4}{5}\\right)\\left(-\\dfrac{3}{5}\\right) = \\dfrac{24}{25}$.<br><br><strong>პასუხი:</strong> ვ) $\\dfrac{24}{25}$.",
    tags: ["powers", "trigonometry"],
    area: "algebra",
    topics: ["trig-identities"],
    grade: 10,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  //23
  {
    question: "$M$ წერტილი სიბრტყიდან დაშორებულია $MK = h$ მანძილით. $M$ წერტილიდან გავლებულია $MA = a$ და $MB = b$ სიგრძის დახრილები. იპოვეთ $AB$ მონაკვეთის სიგრძე, თუ $MAK$ კუთხის ბისექტრისა მართობულია $KB$ წრფის.",
    options: [
      "$\\sqrt{3a^2 + b^2 - 5h^2}$",
      "$\\sqrt{a^2 - b^2 + h^2}$",
      "$\\sqrt{ab} - h$",
      "$\\sqrt{ab} + h$",
      "$\\sqrt{a^2 + b^2 - 2h^2}$",
      "შეუძლებელია დადგენა."
    ],
    correct: 4,
    solution: "$KB ⊥ MK$ (სიბრტყეშია) და $KB ⊥$ ბისექტრისა, რომელიც $MAK$ სიბრტყეში $MK$-ს არაპარალელური წრფეა. ამიტომ $KB ⊥$ $MAK$ სიბრტყე, ე.ი. $KB ⊥ KA$.<br><br>$AB^2 = KA^2 + KB^2 = (a^2 - h^2) + (b^2 - h^2)$.<br><br><strong>პასუხი:</strong> ე) $\\sqrt{a^2 + b^2 - 2h^2}$.",
    tags: ["spatial geometry", "distance"],
    area: "geometry",
    topics: ["cevians"],
    grade: 10,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  //24
  {
    question: "ცნობილია, რომ $\\cos 2020^\\circ = a$. რისი ტოლია $\\cos 505^\\circ$?",
    options: [
    "$-\\dfrac{\\sqrt{2 + \\sqrt{2 + 2a}}}{2}$",
    "$\\dfrac{\\sqrt{2 - \\sqrt{2 - 2a}}}{2}$",
    "$\\dfrac{\\sqrt{2 + \\sqrt{2 - 2a}}}{2}$",
    "$-\\dfrac{\\sqrt{2 - \\sqrt{2 + 2a}}}{2}$",
    "$\\dfrac{\\sqrt{2 + \\sqrt{2 + 2a}}}{2}$",
    "$-\\dfrac{\\sqrt{2 - \\sqrt{2 - 2a}}}{2}$"
  ],
  correct: 0,
  solution: "$θ = 505°$, $4θ = 2020°$. $\\cos 2θ = \\cos 1010° = \\cos 290° > 0$, ამიტომ $\\cos 2θ = \\sqrt{\\dfrac{1 + a}{2}} = \\dfrac{\\sqrt{2 + 2a}}{2}$. $\\cos θ = \\cos 145° < 0$: $\\cos θ = -\\sqrt{\\dfrac{1 + \\cos 2θ}{2}} = -\\dfrac{\\sqrt{2 + \\sqrt{2 + 2a}}}{2}$.<br><br><strong>პასუხი:</strong> ა) $-\\dfrac{\\sqrt{2 + \\sqrt{2 + 2a}}}{2}$.",
  tags: ["cos identity", "angle reduction"],
    area: "algebra",
    topics: ["reduction"],
    grade: 10,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  //25
  {
    question: "სიბრტყის გარეთ აღებულია სამი $A, B$ და $C$ წერტილები (შესაძლოა წერტილები არ იყოს სიბრტყის ერთ მხარეს). ეს წერტილები დაშორებული არიან სიბრტყიდან $1$, $2$ და $3$ ერთეულით. ჩამოთვლილთაგან რისი ტოლი არ შეიძლება იყოს მანძილი $ABC$ სამკუთხედის მედიანების გადაკვეთის წერტილიდან სიბრტყემდე?",
    options: ["$2$", "$\\dfrac{4}{3}$", "$\\dfrac{2}{3}$", "$0$", "$1$", "ყველა წინა პასუხი სწორია და შესაძლებელია."],
    correct: 4,
    solution: "მედიანების გადაკვეთის მანძილი $= \\dfrac{|\\pm 1 \\pm 2 \\pm 3|}{3}$ (ნიშანი — სიბრტყის რომელ მხარესაა წერტილი). შესაძლო ჯამები: $6, 4, 2, 0$ ⇒ მანძილები $2, \\frac{4}{3}, \\frac{2}{3}, 0$.<br><br>$1$ ვერ მიიღება.<br><br><strong>პასუხი:</strong> ე) $1$.",
    tags: ["spatial geometry", "median"],
    area: "geometry",
    topics: ["notable-points"],
    grade: 10,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  }
];
