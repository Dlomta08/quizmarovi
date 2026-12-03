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
    solution: "$7 - 2\\pi \\approx 0{,}72$, ამიტომ $a = \\sin 0{,}72 \\approx 0{,}66$. $b = \\cos 80^\\circ \\approx 0{,}17$. $8 - 2\\pi \\approx 1{,}72$, $c \\approx 0{,}99$.<br><br>$b < a < c$.<br><br><strong>პასუხი:</strong> გ) $b; a; c$.",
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
    question: "დაალაგეთ ზრდადობით $a = \\operatorname{tg} 2; \\quad b = \\operatorname{ctg} 3; \\quad c = \\operatorname{tg} 4.$",
    options: [
      "$a, b, c$",
      "$a, c, b$",
      "$c, a, b$",
      "$c, b, a$",
      "$b, c, a$",
      "$b, a, c$"
    ],
    correct: 5,
    solution: "$2 \\in \\left(\\frac{\\pi}{2}; \\pi\\right)$: $a = \\operatorname{tg} 2 \\approx -2{,}19$. $3$ ახლოსაა $\\pi$-სთან ($\\sin 3 \\approx 0{,}14$, $\\cos 3 \\approx -0{,}99$): $b \\approx -7$. $4 - \\pi \\approx 0{,}86$: $c = \\operatorname{tg} 0{,}86 > 0$.<br><br>$b < a < c$.<br><br><strong>პასუხი:</strong> ვ) $b, a, c$.",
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
    question: "ჩამოთვლილთაგან რომელია ლუწი? \ $f(x) = \\sin x \\cdot \\cos x \\cdot x^3;$ \ $g(x) = \\sqrt{\\cos x};$ \ $h(x) = \\operatorname{tg} x \\cdot \\operatorname{ctg} x.$",
    options: [
      "$f(x)$ და $g(x)$",
      "$f(x)$ და $h(x)$",
      "$h(x)$ და $g(x)$",
      "მხოლოდ $g(x)$",
      "მხოლოდ $f(x)$",
      "მხოლოდ $h(x)$"
    ],
    correct: [0,1,2],
    solution: "<strong>ამ ამოცანაში სწორად ჩაითვალა ა), ბ) და გ).</strong><br><br>$f(-x) = (-\\sin x)\\cos x \\cdot (-x^3) = f(x)$ — ლუწია. $g$-ის განსაზღვრის არე სიმეტრიულია და $g(-x) = g(x)$ — ლუწია. $h(x) = 1$ სიმეტრიულ არეზე ($x \\ne \\frac{\\pi k}{2}$) — ლუწია.<br><br>სამივე ფუნქცია ლუწია.<br><br><strong>პასუხი:</strong> ა) $f(x)$ და $g(x)$, ბ) $f(x)$ და $h(x)$ ან გ) $h(x)$ და $g(x)$.",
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
    solution: "პირველი წრფე სიბრტყის მართობის პარალელურია. მეორე წრფე სიბრტყესთან $30^\\circ$-ს ადგენს, მართობთან კი $90^\\circ - 30^\\circ = 60^\\circ$-ს.<br><br><strong>პასუხი:</strong> ე) $60^\\circ$.",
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
    solution: "$MO = 1$ მართობია. $OA = 1 \\cdot \\operatorname{tg} 45^\\circ = 1$, $OB = 1 \\cdot \\operatorname{tg} 60^\\circ = \\sqrt{3}$.<br><br>$OA \\perp OB$: $AB = \\sqrt{1 + 3} = 2$.<br><br><strong>პასუხი:</strong> ბ) $2$.",
    tags: ["spatial geometry"],
    area: "solid",
    topics: ["perpendicular-space"],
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
    solution: "$\\operatorname{tg}\\alpha = \\dfrac{1}{2}$, $\\sin 2\\alpha = \\dfrac{2\\operatorname{tg}\\alpha}{1 + \\operatorname{tg}^2\\alpha} = \\dfrac{1}{5/4} = 0{,}8$.<br><br><strong>პასუხი:</strong> ვ) $0{,}8$.",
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
    solution: "$A$-დან წიბომდე მანძილი $AB\\sin 45^\\circ$, ხოლო $A$-დან მეორე წახნაგამდე — $AB\\sin 45^\\circ \\cdot \\sin 45^\\circ = \\dfrac{AB}{2}$.<br><br>$\\sin\\varphi = \\dfrac{1}{2}$, $\\varphi = 30^\\circ$.<br><br><strong>პასუხი:</strong> ბ) $30^\\circ$.",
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
    solution: "$AB \\perp BC$ და $CD \\perp BC$, მაგრამ სივრცეში $BC$-ს მართობი წრფეები ერთმანეთთან ნებისმიერ კუთხეს შეიძლება ადგენდეს ($CD$ შეიძლება მოვაბრუნოთ $BC$-ს გარშემო).<br><br><strong>პასუხი:</strong> დ) შეიძლება იყოს ნებისმიერი.",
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
    solution: "სამი კოსინუსის თეორემა: $\\cos\\varphi = \\cos\\theta \\cdot \\cos\\beta$, სადაც $\\theta$ — კუთხე სიბრტყესთან, $\\beta$ — გეგმილსა და $a$-ს შორის.<br><br>$\\operatorname{tg}\\theta = \\dfrac{\\sqrt{5}}{2}$, $\\cos\\theta = \\dfrac{2}{3}$. $\\sin\\beta = \\dfrac{\\sqrt{7}}{4}$, $\\cos\\beta = \\dfrac{3}{4}$.<br><br>$\\cos\\varphi = \\dfrac{2}{3} \\cdot \\dfrac{3}{4} = \\dfrac{1}{2}$, $\\varphi = 60^\\circ$.<br><br><strong>პასუხი:</strong> ე) $60^\\circ$.",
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
    solution: "$f(x) = \\sin 2x + \\cos 2x = \\sqrt{2}\\sin\\left(2x + \\dfrac{\\pi}{4}\\right)$.<br><br>უმცირესი დადებითი პერიოდი $\\pi$.<br><br><strong>პასუხი:</strong> ბ) $\\pi$.",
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
    question: "რისი ტოლია $\\operatorname{tg}(-\\pi + 1)\\sin 900^\\circ + \\operatorname{ctg}(-675^\\circ) - \\sin^2\\left(\\dfrac{20\\pi}{7}\\right) - \\cos^2\\left(\\dfrac{6\\pi}{7}\\right)$ გამოსახულების მნიშვნელობა?",
    options: ["$0$", "$1$", "$2$", "$3$", "$4$", "$5$"],
    correct: 0,
    solution: "$\\sin 900^\\circ = \\sin 180^\\circ = 0$. $\\operatorname{ctg}(-675^\\circ) = \\operatorname{ctg} 45^\\circ = 1$. $\\sin^2\\dfrac{20\\pi}{7} = \\sin^2\\dfrac{6\\pi}{7}$.<br><br>$0 + 1 - \\left(\\sin^2\\dfrac{6\\pi}{7} + \\cos^2\\dfrac{6\\pi}{7}\\right) = 0$.<br><br><strong>პასუხი:</strong> ა) $0$.",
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
    solution: "$\\sin\\left(\\dfrac{3\\pi}{2} + \\alpha\\right) = -\\cos\\alpha$, და $\\sin\\left(\\alpha - \\dfrac{\\pi}{2}\\right) = -\\cos\\alpha$ (დანარჩენი ვარიანტები $\\cos\\alpha$, $\\sin\\alpha$ ან $-\\sin\\alpha$-ს ტოლია).<br><br><strong>პასუხი:</strong> ე) $\\sin(\\alpha - \\dfrac{\\pi}{2})$.",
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
    solution: "ფერდები $AB = BC = 6$, ფუძე $AC = 3\\sqrt{2}$. $AK = AB\\sin 30^\\circ = 3$, $BK = 3\\sqrt{3}$, $CK = \\sqrt{AC^2 - AK^2} = \\sqrt{18 - 9} = 3$.<br><br>$BK^2 + CK^2 = 27 + 9 = 36 = BC^2$, ამიტომ $\\angle BKC = 90^\\circ$.<br><br><strong>პასუხი:</strong> გ) $90^\\circ$.",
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
    solution: "$\\cos\\left(\\frac{\\pi}{4} + \\alpha\\right) + \\cos\\left(\\frac{\\pi}{4} - \\alpha\\right) = \\sqrt{2}\\cos\\alpha$ — პირველი წილადი $1$-ია.<br><br>$\\sin\\left(\\frac{\\pi}{6} - \\alpha\\right) + \\sin\\left(\\frac{\\pi}{6} + \\alpha\\right) = \\cos\\alpha$, $\\sin\\left(\\frac{\\pi}{4} - \\alpha\\right) + \\sin\\left(\\frac{\\pi}{4} + \\alpha\\right) = \\sqrt{2}\\cos\\alpha$ — მეორე შესაკრები $\\sqrt{2} \\cdot \\dfrac{1}{\\sqrt{2}} = 1$.<br><br>ჯამი $2$.<br><br><strong>პასუხი:</strong> ბ) $2$.",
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
    question: "დათვალეთ $\\operatorname{tg}\\left(\\dfrac{360^\\circ - \\alpha - \\beta}{4}\\right)$, თუ $\\cos\\left(\\dfrac{\\alpha}{4}\\right) = \\dfrac{1}{2}$ და $\\cos\\left(\\dfrac{\\beta}{4}\\right) = -\\dfrac{\\sqrt{2}}{2}$, ხოლო $1080^\\circ < \\alpha < 1440^\\circ; \\quad 720^\\circ < \\beta < 1080^\\circ.$",
    options: ["$\\sqrt{2}$", "$\\sqrt{3}$", "$\\sqrt{2} + \\sqrt{3}$", "$\\sqrt{2} - \\sqrt{3}$", "$-\\sqrt{2} + \\sqrt{3}$", "$-2 - \\sqrt{3}$"],
    correct: 5,
    solution: "$\\dfrac{\\alpha}{4} \\in (270^\\circ; 360^\\circ)$, ამიტომ $\\dfrac{\\alpha}{4} = 300^\\circ$. $\\dfrac{\\beta}{4} \\in (180^\\circ; 270^\\circ)$, ამიტომ $\\dfrac{\\beta}{4} = 225^\\circ$.<br><br>$\\dfrac{360^\\circ - \\alpha - \\beta}{4} = 90^\\circ - 300^\\circ - 225^\\circ = -435^\\circ$, $\\operatorname{tg}(-435^\\circ) = \\operatorname{tg} 105^\\circ = -2 - \\sqrt{3}$.<br><br><strong>პასუხი:</strong> ვ) $-2 - \\sqrt{3}$.",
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
    solution: "სამი მართობის თეორემით $A_1C \\perp A_1B_1$ და $B_1D \\perp A_1B_1$. $A_1C = \\dfrac{\\sqrt{3}}{\\operatorname{tg} 60^\\circ} = 1$, $B_1D = \\dfrac{\\sqrt{3}}{\\operatorname{tg} 30^\\circ} = 3$.<br><br>$A_1B_1DC$ მართკუთხა ტრაპეციაა: $S = \\dfrac{1 + 3}{2} \\cdot 3 = 6$.<br><br><strong>პასუხი:</strong> ვ) $6$.",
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
    solution: "$t = x^3 \\in (-0{,}5; 0{,}5]$. $\\dfrac{0{,}5 - t}{0{,}5 + t} = \\dfrac{1}{0{,}5 + t} - 1$ უწყვეტად იცვლება $0$-დან ($t = 0{,}5$) $+\\infty$-მდე ($t \\to -0{,}5$).<br><br><strong>პასუხი:</strong> ე) $[0; +\\infty)$.",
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
    solution: "წიბო $Ox$ ღერძია, წახნაგები $xOy$ და $xOz$. წრფეების მიმართულებები $(1; 1; 0)$ და $(1; 0; 1)$.<br><br>$\\cos\\varphi = \\dfrac{1}{\\sqrt{2}\\sqrt{2}} = \\dfrac{1}{2}$, $\\varphi = 60^\\circ$.<br><br><strong>პასუხი:</strong> დ) $60^\\circ$.",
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
    question: "$\\dfrac{\\operatorname{tg} \\alpha + \\operatorname{tg}(45^\\circ - \\alpha)}{1 - \\operatorname{tg} \\alpha \\cdot \\operatorname{tg}(45^\\circ - \\alpha)} - \\operatorname{tg} \\alpha \\cdot \\operatorname{tg} \\beta - (\\operatorname{tg} \\alpha + \\operatorname{tg} \\beta) \\cdot \\operatorname{ctg}(\\alpha + \\beta) =$",
    options: ["$0$", "$1$", "$2$", "$3$", "$4$", "$5$"],
    correct: 0,
    solution: "პირველი წილადი $\\operatorname{tg}(\\alpha + 45^\\circ - \\alpha) = 1$.<br><br>$(\\operatorname{tg}\\alpha + \\operatorname{tg}\\beta)\\operatorname{ctg}(\\alpha + \\beta) = 1 - \\operatorname{tg}\\alpha\\operatorname{tg}\\beta$, ამიტომ გამოსახულება $1 - \\operatorname{tg}\\alpha\\operatorname{tg}\\beta - 1 + \\operatorname{tg}\\alpha\\operatorname{tg}\\beta = 0$.<br><br><strong>პასუხი:</strong> ა) $0$.",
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
    question: "იპოვეთ $8\\operatorname{tg}^2 x + 18\\operatorname{ctg}^2(-x)$ გამოსახულების უმცირესი შესაძლო მნიშვნელობა?",
    options: ["$0$", "$36$", "$18$", "$8$", "$28$", "$24$"],
    correct: 5,
    solution: "$t = \\operatorname{tg}^2 x > 0$: $8t + \\dfrac{18}{t} \\ge 2\\sqrt{144} = 24$, ტოლობა $t = \\dfrac{3}{2}$-ზე.<br><br><strong>პასუხი:</strong> ვ) $24$.",
    tags: ["minimum", "expressions"],
    area: "algebra",
    topics: ["trig-identities","means"],
    grade: 10,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  //22
  {
    question: "ცნობილია, რომ $\\operatorname{ctg}\\left(\\dfrac{\\pi}{2} + \\alpha\\right) = 2$. რისი ტოლია $\\sin4 \\alpha$?",
    options: ["$-\\dfrac{24}{25}$", "$-\\dfrac{4}{5}$", "$-\\dfrac{40}{34}$", "$-\\dfrac{2}{5}$", "$\\dfrac{4}{5}$", "$\\dfrac{24}{25}$"],
    correct: 5,
    solution: "$\\operatorname{ctg}\\left(\\frac{\\pi}{2} + \\alpha\\right) = -\\operatorname{tg}\\alpha = 2$, $\\operatorname{tg}\\alpha = -2$.<br><br>$\\sin 2\\alpha = \\dfrac{-4}{5}$, $\\cos 2\\alpha = \\dfrac{1 - 4}{5} = -\\dfrac{3}{5}$. $\\sin 4\\alpha = 2 \\cdot \\left(-\\dfrac{4}{5}\\right)\\left(-\\dfrac{3}{5}\\right) = \\dfrac{24}{25}$.<br><br><strong>პასუხი:</strong> ვ) $\\dfrac{24}{25}$.",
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
    solution: "ბისექტრისის მიმართულება $\\dfrac{\\vec{AM}}{a} + \\dfrac{\\vec{AK}}{AK}$. $\\vec{KM} \\perp \\vec{KB}$, ამიტომ $\\vec{AM} \\cdot \\vec{KB} = \\vec{AK} \\cdot \\vec{KB}$, და პირობა იძლევა $\\vec{AK} \\cdot \\vec{KB}\\left(\\dfrac{1}{a} + \\dfrac{1}{AK}\\right) = 0$, ანუ $AK \\perp KB$.<br><br>$AB^2 = AK^2 + KB^2 = (a^2 - h^2) + (b^2 - h^2)$.<br><br><strong>პასუხი:</strong> ე) $\\sqrt{a^2 + b^2 - 2h^2}$.",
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
  solution: "$\\cos 2020^\\circ = \\cos 220^\\circ = a$, $\\cos 505^\\circ = \\cos 145^\\circ < 0$, ხოლო $4 \\cdot 145^\\circ = 580^\\circ \\equiv 220^\\circ$.<br><br>$\\cos 290^\\circ > 0$: $\\cos 290^\\circ = \\sqrt{\\dfrac{1 + a}{2}} = \\dfrac{\\sqrt{2 + 2a}}{2}$.<br><br>$\\cos 145^\\circ = -\\sqrt{\\dfrac{1 + \\cos 290^\\circ}{2}} = -\\dfrac{\\sqrt{2 + \\sqrt{2 + 2a}}}{2}$.<br><br><strong>პასუხი:</strong> ა) $-\\dfrac{\\sqrt{2 + \\sqrt{2 + 2a}}}{2}$.",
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
    solution: "მედიანების გადაკვეთის წერტილის მანძილი $\\dfrac{|\\pm1 \\pm 2 \\pm 3|}{3}$, ნიშნები იმის მიხედვით, სიბრტყის რომელ მხარესაა წერტილები.<br><br>შესაძლო ჯამები $6, 4, 2, 0$, მანძილები $2, \\dfrac{4}{3}, \\dfrac{2}{3}, 0$. $1$ შეუძლებელია.<br><br><strong>პასუხი:</strong> ე) $1$.",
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
