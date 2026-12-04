//1
quizData = [
  {
    question: "$x$ და $y$ სიდიდეები აკმაყოფილებენ $xy = 15$ და $x^2 + y^2 = 34$ ტოლობებს. იპოვეთ $x + y$ ჯამის მინიმალური შესაძლო მნიშვნელობა.",
    options: ["$-6$", "$-8$", "$-10$", "$-12$", "$-14$", "$-16$"],
    correct: 1,
    solution: "$(x + y)^2 = x^2 + y^2 + 2xy = 34 + 30 = 64$, ამიტომ $x + y = \\pm 8$.<br><br>მინიმალური: $-8$ (მაგ. $x = -3$, $y = -5$).<br><br><strong>პასუხი:</strong> ბ) $-8$.",
    tags: ["algebra", "quadratic", "symmetry"],
    area: "geometry",
    topics: ["line-circle-eq","max-min"],
    grade: 9,
    difficulty: 1,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  //2
  {
    question: "იპოვეთ $y = -x^2 - 4x - 4$ ფუნქციის მნიშვნელობათა სიმრავლე.",
    options: ["$[0; +\\infty)$", "$[2; +\\infty)$", "$[4; +\\infty)$", "$(−\\infty; 0]$", "$(−\\infty; 2]$", "$(−\\infty; 4]$"],
    correct: 3,
    solution: "$y = -(x^2 + 4x + 4) = -(x + 2)^2 \\le 0$, ხოლო $y = 0$ მიიღწევა $x = -2$-ზე.<br><br><strong>პასუხი:</strong> დ) $(−\\infty; 0]$.",
    tags: ["functions", "quadratic"],
    area: "algebra",
    topics: ["function-basics","quadratic-func"],
    grade: 9,
    difficulty: 1,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  //3
  {
    question: "რამდენი მთელი ამონახსნი აქვს $x^2 − 8x + 3 \\geq 0$ უტოლობას?",
    options: ["არცერთი", "ერთი", "ორი", "სამი", "ოთხი", "უამრავი"],
    correct: 5,
    solution: "პარაბოლის შტოები ზემოთაა მიმართული, ამიტომ უტოლობა სრულდება ორ უსასრულო შუალედზე ფესვების გარეთ — უამრავი მთელი ამონახსნი.<br><br><strong>პასუხი:</strong> ვ) უამრავი.",
    tags: ["inequalities", "quadratic"],
    area: "algebra",
    topics: ["quadratic-ineq"],
    grade: 9,
    difficulty: 1,
    type: ["solve"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  //4
  {
    question: "სამკუთხედის გვერდების სირძეებია $\\sqrt{11}$, $\\sqrt{12}$ და $\\sqrt{23}$. იპოვეთ ამ სამკუთხედის ფართობი.",
    options: ["$\\sqrt{46}$", "$6$", "$\\sqrt{33}$", "$4\\sqrt{2}$", "$5$", "$2\\sqrt{7}$"],
    correct: 2,
    solution: "$(\\sqrt{11})^2 + (\\sqrt{12})^2 = 23 = (\\sqrt{23})^2$ — სამკუთხედი მართკუთხაა.<br><br>$S = \\dfrac{\\sqrt{11} \\cdot \\sqrt{12}}{2} = \\dfrac{\\sqrt{132}}{2} = \\sqrt{33}$.<br><br><strong>პასუხი:</strong> გ) $\\sqrt{33}$.",
    tags: ["geometry", "area"],
    area: "algebra",
    topics: ["square-roots"],
    grade: 9,
    difficulty: 1,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  //5
  {
    question: "მართკუთხა სამკუთხედში მახვილი კუთხის ბისექტრისა მოპირდაპირე კათეტს $4$-ისა და $5$-ის ტოლ მონაკვეთებად ყოფს. იპოვეთ მართკუთხა სამკუთხედის ფართობი.",
    options: ["$56$", "$41$", "$48$", "$40$", "$54$", "$60$"],
    correct: 4,
    solution: "$∠C = 90°$, $AD$ — $∠A$-ს ბისექტრისა, $CD = 4$, $DB = 5$. ბისექტრისის თვისება: $\\dfrac{AC}{AB} = \\dfrac{4}{5}$, $AC = 4k$, $AB = 5k$, ამიტომ $BC = 3k = 9$, $k = 3$.<br><br>$S = \\dfrac{12 \\cdot 9}{2} = 54$.<br><br><strong>პასუხი:</strong> ე) $54$.",
    tags: ["geometry", "bisector", "triangle"],
    area: "geometry",
    topics: ["right-triangle"],
    grade: 9,
    difficulty: 1,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
    //6
  {
    question: "იპოვეთ $5x + 1 \\geq |2x + 1|$ უტოლობის ამონახსნთა სიმრავლე?",
    options: ["$[0; +\\infty)$", "$(−1; 3)$", "$(−5; 2)$", "$(−3; 5)$", "$(−1; 1)$", "ყველა წინა პასუხი მცდარია"],
    correct: 0,
    solution: "$x \\ge -\\dfrac{1}{2}$: $5x + 1 \\ge 2x + 1$, $x \\ge 0$. $x < -\\dfrac{1}{2}$: $5x + 1 \\ge -2x - 1$, $x \\ge -\\dfrac{2}{7}$ — წინააღმდეგობა.<br><br>ამონახსნი: $x \\ge 0$.<br><br><strong>პასუხი:</strong> ა) $[0; +\\infty)$.",
    tags: ["inequalities", "absolute value"],
    area: "algebra",
    topics: ["linear-ineq"],
    grade: 9,
    difficulty: 1,
    type: ["solve"],
    method: ["absolute"],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  //7
  {
    question: "$y = x^2 + 6x − 2$ ფორმულით განსაზღვრული ფუნქციის განსაზღვრის არეა $D_x = [−4; 0]$. იპოვეთ ამ ფუნქციის მნიშვნელობათა $E_y$ სიმრავლე.",
    options: ["$[−11; −2]$", "$[−11; −10]$", "$[−10; −2]$", "$[−11; +\\infty)$", "$[−10; +\\infty)$", "$[−2; +\\infty)$"],
    correct: 0,
    solution: "წვერო $x = -3 \\in [-4; 0]$: $y(-3) = -11$ (უმცირესი). ბოლოებზე: $y(-4) = -10$, $y(0) = -2$ (უდიდესი).<br><br><strong>პასუხი:</strong> ა) $[−11; −2]$.",
    tags: ["functions", "quadratic"],
    area: "algebra",
    topics: ["function-basics","quadratic-func"],
    grade: 9,
    difficulty: 1,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  //8
  {
    question: "$a(x) = −x^2 − 4x + 3$, $b(x) = x^2 − 4x + 31$, $c(x) = x^2 + 4x + 1$ და $d(x) = −3x^2 − 12x + 13$ ფუნქციებიდან რომელი ორის ზრდადობის შუალედი ემთხვევა ერთმანეთს?",
    options: ["$a(x)$-ისა და $b(x)$-ის", "$a(x)$-ისა და $c(x)$-ის", "$a(x)$-ისა და $d(x)$-ის", "$b(x)$-ისა და $c(x)$-ის", "$b(x)$-ისა და $d(x)$-ის", "$c(x)$-ისა და $d(x)$-ის"],
    correct: 2,
    solution: "წვეროები: $a$ — $x = -2$, შტოები ქვემოთ, ზრდადია $(-\\infty; -2]$-ზე; $b$ — ზრდადია $[2; +\\infty)$-ზე; $c$ — $[-2; +\\infty)$-ზე; $d$ — $x = -2$, შტოები ქვემოთ, ზრდადია $(-\\infty; -2]$-ზე.<br><br>ემთხვევა $a$ და $d$.<br><br><strong>პასუხი:</strong> გ) $a(x)$-ისა და $d(x)$-ის.",
    tags: ["functions", "growth", "comparison"],
    area: "algebra",
    topics: ["function-props"],
    grade: 9,
    difficulty: 1,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  //9
  {
    question: "ტოლფერდა სამკუთხედის ფერდი უდრის $6$-ს, ფუძეზე დაშვებული სიმაღლე კი $4$-ს. იპოვეთ ამ სამკუთხედზე შემოხაზული წრეწირის რადიუსი.",
    options: ["$3$", "$3{,}5$", "$4$", "$4{,}5$", "$5$", "$5{,}5$"],
    correct: 3,
    solution: "ფუძის ნახევარი: $\\sqrt{36 - 16} = 2\\sqrt{5}$. $R = \\dfrac{abc}{4S} = \\dfrac{6 \\cdot 6 \\cdot 4\\sqrt{5}}{4 \\cdot 8\\sqrt{5}} = \\dfrac{9}{2}$ (ან $R = \\dfrac{\\text{ფერდი}^2}{2h} = \\dfrac{36}{8}$).<br><br><strong>პასუხი:</strong> დ) $4{,}5$.",
    tags: ["geometry", "radius", "triangle"],
    area: "geometry",
    topics: ["isosceles","inscribed-circum"],
    grade: 9,
    difficulty: 1,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  //10
  {
    question: "რომბის დიაგონალების სიგრძეებია $2a$ და $2b$. იპოვეთ რომბის კუთხის სინუსი.",
    options: [
      "$\\dfrac{(a + b)^2}{2(a^2 + b^2)}$",
      "$\\dfrac{2ab}{a^2 + b^2}$",
      "$\\dfrac{ab}{a + b}$",
      "$\\dfrac{a + b}{2}$",
      "$\\dfrac{2\\sqrt{ab}}{a + b}$",
      "$\\dfrac{4ab}{(a + b)^2}$"
    ],
    correct: 1,
    solution: "გვერდი $\\sqrt{a^2 + b^2}$, ფართობი $\\dfrac{2a \\cdot 2b}{2} = 2ab$. მეორე მხრივ $S = (a^2 + b^2)\\sin α$.<br><br>$\\sin α = \\dfrac{2ab}{a^2 + b^2}$.<br><br><strong>პასუხი:</strong> ბ) $\\dfrac{2ab}{a^2 + b^2}$.",
    tags: ["geometry", "trigonometry", "rhombus"],
    area: "geometry",
    topics: ["rhombus-rect-sq"],
    grade: 9,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
    //11
  {
    question: "იპოვეთ $x^2 − (\\sqrt{2} + 1)x + \\sqrt{2} < 0$ უტოლობის ამონახსნთა სიმრავლე?",
    options: [
      "$\\left(\\dfrac{1}{2}; \\dfrac{\\sqrt{2}}{2}\\right)$",
      "$(0; 1)$",
      "$(0; \\dfrac{\\sqrt{2}}{2})$",
      "$\\left(\\dfrac{\\sqrt{2}}{2}; 1\\right)$",
      "$\\left(\\dfrac{\\sqrt{2}}{2}; \\sqrt{2}\\right)$",
      "$(1; \\sqrt{2})$"
    ],
    correct: 5,
    solution: "$x^2 - (\\sqrt{2} + 1)x + \\sqrt{2} = (x - 1)(x - \\sqrt{2})$. ფესვებს შორის უარყოფითია: $1 < x < \\sqrt{2}$.<br><br><strong>პასუხი:</strong> ვ) $(1; \\sqrt{2})$.",
    tags: ["inequalities", "roots", "interval"],
    area: "algebra",
    topics: ["quadratic-ineq"],
    grade: 9,
    difficulty: 2,
    type: ["solve"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  //12
  {
    question: "თუ $f(x) = ax^2 + bx + c$ კვადრატული ფუნქციის $(a \\neq 0)$ გრაფიკი საკოორდინატო სიბრტყის ოთხივე მეოთხედში მდებარეობს და $D = b^2 − 4ac$ მისი დისკრიმინანტია, მაშინ აუცილებლად ...",
    options: [
      "$a > 0$",
      "$a < 0$",
      "$\\dfrac{b}{a} > 0$",
      "$\\dfrac{b}{a} < 0$",
      "$D > 0$",
      "$D < 0$"
    ],
    correct: 4,
    solution: "თუ $a > 0$, გრაფიკი I და II მეოთხედში უსასრულოდ მაღლა ადის; III და IV-ში მოსახვედრად უნდა მიიღოს უარყოფითი მნიშვნელობა, ანუ გადაკვეთოს $Ox$ ორჯერ: $D > 0$. $a < 0$-ზე ანალოგიურად.<br><br>$a$-ს და $\\dfrac{b}{a}$-ს ნიშანი აუცილებლად განსაზღვრული არ არის.<br><br><strong>პასუხი:</strong> ე) $D > 0$.",
    tags: ["functions", "discriminant", "graph"],
    area: "geometry",
    topics: ["line-circle-eq"],
    grade: 9,
    difficulty: 2,
    type: ["graph"],
    method: ["coordinates"],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  //13
  {
    question: "იპოვეთ $a$ პარამეტრის ყველა იმ მნიშვნელობათა სიმრავლე, რომელთათვისაც $3a − 2 \\cdot |2x + 1| = 6$ განტოლებას ექნება ერთი მაინც ამონახსნი.",
    options: [
      "∅",
      "$[2; 20]$",
      "$(-\\infty; 4]$",
      "$[−4; −2]$",
      "$[2; +\\infty)$",
      "$\\mathbb{R}$"
    ],
    correct: 4,
    solution: "$2|2x + 1| = 3a - 6$. მარცხენა მხარე ნებისმიერ არაუარყოფით მნიშვნელობას იღებს, ამიტომ ამონახსნი არსებობს, როცა $3a - 6 \\ge 0$, $a \\ge 2$.<br><br><strong>პასუხი:</strong> ე) $[2; +\\infty)$.",
    tags: ["equations", "absolute value", "parameters"],
    area: "algebra",
    topics: ["abs-eq","function-basics"],
    grade: 9,
    difficulty: 2,
    type: ["solve"],
    method: ["parameter","absolute"],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  //14
  {
    question: "$\\triangle ABC$-ში $AB = \\sqrt{3} + 1$, $\\angle A = 45^\\circ$ და $\\angle B = 30^\\circ$. გამოთვალეთ $\\sin \\angle C$.",
    options: [
      "$\\dfrac{1}{\\sqrt{3}}$",
      "$\\dfrac{\\sqrt{2}}{\\sqrt{3} + 1}$",
      "$\\dfrac{\\sqrt{3} + 1}{(\\sqrt{2} + 1)^2}$",
      "$\\dfrac{\\sqrt{3} + 1}{2\\sqrt{2}}$",
      "$\\dfrac{\\sqrt{2}}{\\sqrt{3}}$",
      "$\\dfrac{1}{\\sqrt{3} + 1}$"
    ],
    correct: 3,
    solution: "$∠C = 180° - 45° - 30° = 105°$. $\\sin 105° = \\sin(60° + 45°) = \\dfrac{\\sqrt{3}}{2} \\cdot \\dfrac{\\sqrt{2}}{2} + \\dfrac{1}{2} \\cdot \\dfrac{\\sqrt{2}}{2} = \\dfrac{\\sqrt{2}(\\sqrt{3} + 1)}{4} = \\dfrac{\\sqrt{3} + 1}{2\\sqrt{2}}$.<br><br><strong>პასუხი:</strong> დ) $\\dfrac{\\sqrt{3} + 1}{2\\sqrt{2}}$.",
    tags: ["geometry", "sine", "triangle"],
    area: "algebra",
    topics: ["square-roots"],
    grade: 9,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  //15
  {
    question: "სამკუთხედის პერიმეტრი არის $k$ სმ, ფართობი არის $2k$ სმ$^2$ და გვერდების სიგრძეების ნამრავლი არის $65k$ სმ$^3$.  იპოვეთ ამ სამკუთხედზე შემოხაზული და მასში ჩახაზული წრეწირების რადიუსების შეფარდება.",
    options: [
      "$\\sqrt{5}$",
      "$\\dfrac{15}{7}$",
      "$\\dfrac{65}{32}$",
      "$2$",
      "$\\dfrac{17}{8}$",
      "$\\dfrac{13}{6}$"
    ],
    correct: 2,
    solution: "$R = \\dfrac{abc}{4S} = \\dfrac{65k}{8k} = \\dfrac{65}{8}$, $r = \\dfrac{S}{p} = \\dfrac{2k}{k/2} = 4$.<br><br>$\\dfrac{R}{r} = \\dfrac{65}{32}$.<br><br><strong>პასუხი:</strong> გ) $\\dfrac{65}{32}$.",
    tags: ["geometry", "triangle", "radius"],
    area: "geometry",
    topics: ["inscribed-circum"],
    grade: 9,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
    //16
  {
    question: "იპოვეთ პარაბოლის წვეროს $y$ კოორდინატი, თუ ეს პარაბოლა $A(1; 0)$, $B(3; 0)$ და $C(0; 9)$ წერტილებზე გადადის.",
    options: ["$0$", "$-5$", "$1$", "$-2$", "$4$", "$-3$"],
    correct: 5,
    solution: "$y = a(x - 1)(x - 3)$, $C(0; 9)$: $3a = 9$, $a = 3$. წვერო $x = 2$-ზეა: $y = 3 \\cdot 1 \\cdot (-1) = -3$.<br><br><strong>პასუხი:</strong> ვ) $-3$.",
    tags: ["parabola", "vertex", "geometry"],
    area: "algebra",
    topics: ["quadratic-func"],
    grade: 9,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  //17
  {
    question: "იპოვეთ პარაბოლის $y$ ღერძთან გადაკვეთის წერტილის კოორდინატები, თუ ის $A(1; 18)$ წერტილზე გადადის და მისი წვერო $S(−1; 2)$ წერტილია.",
    options: [
      "$(0; 12)$",
      "$(0; 6)$",
      "$(0; 16)$",
      "$(0; 0)$",
      "$(0; 5)$",
      "$(0; 9)$"
    ],
    correct: 1,
    solution: "$y = a(x + 1)^2 + 2$, $A(1; 18)$: $4a + 2 = 18$, $a = 4$.<br><br>$x = 0$: $y = 4 + 2 = 6$.<br><br><strong>პასუხი:</strong> ბ) $(0; 6)$.",
    tags: ["parabola", "intercept", "geometry"],
    area: "algebra",
    topics: ["quadratic-func"],
    grade: 9,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  //18
  {
    question: "ტოლფერდა სამკუთხედის ფუძისა და ფუძეზე დაშვებული სიმაღლის სიგრძეთა ჯამი $10$-ის ტოლია. იპოვეთ ყველა ასეთი სამკუთხედის ფერდის სიგრძის უმცირესი შესაძლო მნიშვნელობა.",
    options: [
      "$2\\sqrt{5}$",
      "$5$",
      "$\\dfrac{10\\sqrt{6}}{3}$",
      "$4$",
      "$3\\sqrt{2}$",
      "$\\dfrac{20\\sqrt{2}}{3}$"
    ],
    correct: 0,
    solution: "ფუძე $b$, სიმაღლე $10 - b$. ფერდის კვადრატი: $(10 - b)^2 + \\dfrac{b^2}{4} = \\dfrac{5}{4}b^2 - 20b + 100$.<br><br>მინიმუმი $b = 8$-ზე: $80 - 160 + 100 = 20$, ფერდი $2\\sqrt{5}$.<br><br><strong>პასუხი:</strong> ა) $2\\sqrt{5}$.",
    tags: ["geometry", "isosceles triangle", "minimization"],
    area: "geometry",
    topics: ["isosceles"],
    grade: 9,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  //19
  {
    question: "$\\triangle ABC$-ში $AB = 20$, $BC = 15$ და $\\cos \\angle A = \\dfrac{4}{5}$. იპოვეთ $\\triangle ABC$-ის ფართობის უდიდესი შესაძლო მნიშვნელობისა და უმცირესი შესაძლო მნიშვნელობის სხვაობა.",
    options: ["$0$", "$320$", "$108$", "$160$", "$90$", "$180$"],
    correct: 2,
    solution: "$AC = b$: $225 = 400 + b^2 - 32b$, $b^2 - 32b + 175 = 0$, $b = 25$ ან $b = 7$ (ორი სამკუთხედი).<br><br>$\\sin A = \\dfrac{3}{5}$, $S = \\dfrac{1}{2} \\cdot 20 \\cdot b \\cdot \\dfrac{3}{5} = 6b$: $150$ ან $42$. სხვაობა $108$.<br><br><strong>პასუხი:</strong> გ) $108$.",
    tags: ["geometry", "cosine rule", "area difference"],
    area: "geometry",
    topics: ["area-formulas"],
    grade: 9,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  //20
  {
    question: "პირველი სამკუთხედის გვერდების სიგრძებია $a$ სმ, $b$ სმ და $c$ სმ, მეორე სამკუთხედისა კი − $a$ დმ, $b$ დმ და $c$ დმ. იპოვეთ მეორე სამკუთხედის სმ$^2$-ში დათვლილი ფართობის შეფარდება პირველი სამკუთხედის დმ$^2$-ში დათვლილ ფართობთან.",
    options: ["$1$", "$10$", "$10^2$", "$10^4$", "$10^8$", "ყველა წინა პასუხი მცდარია"],
    correct: 3,
    solution: "პირველის ფართობი $S$ სმ$^2 = \\dfrac{S}{100}$ დმ$^2$. მეორე $10$-ჯერ დიდია, ფართობი $100S$ სმ$^2$.<br><br>$\\dfrac{100S}{S/100} = 10^4$.<br><br><strong>პასუხი:</strong> დ) $10^4$.",
    tags: ["geometry", "area", "unit conversion"],
    area: "geometry",
    topics: ["area-formulas"],
    grade: 9,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //21
  {
    question: "ცნობილია, რომ $a + b = 15$. იპოვეთ $2a^2 + b^2$ გამოსახულების მინიმალური შესაძლო მნიშვნელობა.",
    options: [
      "$\\dfrac{500}{3}$",
      "$150$",
      "$125$",
      "$225$",
      "$\\dfrac{675}{4}$",
      "$\\dfrac{375}{4}$"
    ],
    correct: 1,
    solution: "$b = 15 - a$: $2a^2 + (15 - a)^2 = 3a^2 - 30a + 225 = 3(a - 5)^2 + 150 \\ge 150$.<br><br><strong>პასუხი:</strong> ბ) $150$.",
    tags: ["algebra", "minimization", "expressions"],
    area: "algebra",
    topics: ["max-min"],
    grade: 9,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  //22
  {
    question: "რამდენი მთელი ამონახსნი აქვს $\\dfrac{(x^2−3)(x^2−5x+4)}{(x+3)^2(x^2+2)} \\leq 0$ უტოლობას?",
    options: ["$2$", "$3$", "$5$", "$6$", "$7$", "ყველა წინა პასუხი მცდარია"],
    correct: 3,
    solution: "მნიშვნელი დადებითია ($x \\ne -3$). $(x^2 - 3)(x - 1)(x - 4) \\le 0$: ნიშნების მეთოდით ამონახსნია $[-\\sqrt{3}; 1] \\cup [\\sqrt{3}; 4]$ ($x = -3$ მასში არ შედის).<br><br>მთელი: $-1, 0, 1, 2, 3, 4$ — $6$.<br><br><strong>პასუხი:</strong> დ) $6$.",
    tags: ["inequalities", "rational expressions", "roots"],
    area: "algebra",
    topics: ["quadratic-ineq"],
    grade: 9,
    difficulty: 3,
    type: ["solve"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  //23
  {
    question: "იპოვეთ $a$ პარამეტრის იმ მნიშვნელობათა სიმრავლე, რომელთათვისაც $f(x) = −x^2 + 6x + 2a − 3$ და $g(x) = 2x^2 − 8x + a^2 + 6$ ფუნქციების მნიშვნელობათა სიმრავლეების გაერთიანება $\\mathbb{R}$-ის ტოლი იქნება.",
    options: [
      "$[−2; 4]$",
      "$[1; 3]$",
      "$[−3; 3]$",
      "$[−3; 1]$",
      "$[−3; −1]$",
      "$[2; 3]$"
    ],
    correct: 0,
    solution: "$f$-ის მნიშვნელობები: $(-\\infty; f(3)] = (-\\infty; 2a + 6]$. $g$-სი: $[g(2); +\\infty) = [a^2 - 2; +\\infty)$.<br><br>გაერთიანება $\\mathbb{R}$-ია, როცა $a^2 - 2 \\le 2a + 6$, $(a - 4)(a + 2) \\le 0$.<br><br><strong>პასუხი:</strong> ა) $[−2; 4]$.",
    tags: ["functions", "parameters", "domain"],
    area: "algebra",
    topics: ["function-basics"],
    grade: 9,
    difficulty: 3,
    type: ["compute"],
    method: ["parameter"],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  //24
  {
    question: "$\\triangle ABC$-ში ჩახაზული წრეწირი სამკუთხედის $AB$, $BC$ და $AC$ გვერდებს შესაბამისად $M$, $N$ და $K$ წერტილებში ეხება. იპოვეთ სამკუთხედის ფართობი, თუ $AM = a^2$, $BN = b^2$ და $CK = c^2$ ($a$, $b$ და $c$ დადებითი სიდიდეებია).",
    options: [
      "$abc \\cdot (a + b + c)$",
      "$abc \\cdot \\sqrt{a + b + c}$",
      "$(a^2 + b^2 + c^2) \\cdot \\sqrt{abc}$",
      "$(a + b + c) \\cdot \\sqrt{abc}$",
      "$(a + b + c)^2 \\cdot \\sqrt{abc}$",
      "$abc \\cdot \\sqrt{a^2 + b^2 + c^2}$"
    ],
    correct: 5,
    solution: "წვეროდან მხების სიგრძეები $a^2, b^2, c^2$, ნახევარპერიმეტრი $p = a^2 + b^2 + c^2$, ხოლო $p - BC = AM = a^2$ და ა.შ.<br><br>ჰერონი: $S = \\sqrt{p \\cdot a^2b^2c^2} = abc\\sqrt{a^2 + b^2 + c^2}$.<br><br><strong>პასუხი:</strong> ვ) $abc \\cdot \\sqrt{a^2 + b^2 + c^2}$.",
    tags: ["geometry", "triangle", "incenter"],
    area: "geometry",
    topics: ["inscribed-circum"],
    grade: 9,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  //25
  {
    warning: "ყველა პასუხი ჩათვლილია",
    question: "პარალელოგრამის გვერდების სიგრძეებია $1$ და $3$, ხოლო დიაგონალებს შორის კუთხის კოსინუსია $\\dfrac{3}{5}$. იპოვეთ პარალელოგრამის ფართობი.",
    options: [
      "$6$",
      "$\\dfrac{19}{4}$",
      "$\\dfrac{24}{5}$",
      "$5$",
      "$\\dfrac{16}{3}$",
      "$2\\sqrt{6}$"
    ],
    correct: [0,1,2,3,4,5],
    solution: "ნახევარდიაგონალები $p$ და $q$, მათ შორის კუთხე $φ$. კოსინუსების თეორემით: $9 = p^2 + q^2 + 2pq\\cos φ$, $1 = p^2 + q^2 - 2pq\\cos φ$. აქედან $p^2 + q^2 = 5$ და $pq = \\dfrac{2}{\\cos φ} = \\dfrac{10}{3}$.<br><br>მაგრამ $p^2 + q^2 \\ge 2pq = \\dfrac{20}{3} > 5$ — ასეთი პარალელოგრამი არ არსებობს (ფორმალურად $S = 2pq\\sin φ = \\dfrac{16}{3}$). ამიტომ ყველა პასუხი ჩაითვალა.<br><br><strong>პასუხი:</strong> პირობა წინააღმდეგობრივია (ყველა პასუხი ჩათვლილია).",
    tags: ["geometry", "parallelogram", "area"],
    area: "geometry",
    topics: ["parallelogram"],
    grade: 9,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  }
];
