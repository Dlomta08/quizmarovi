quizData = [
// 1
{
  question: "იპოვეთ $\\vec{m}(-3; 3; -2)$ ვექტორის სიგრძე:",
  options: ["$4$", "$2\\sqrt{5}$", "$5$", "$\\sqrt{26}$", "$2\\sqrt{6}$", "$\\sqrt{22}$"],
  correct: 5,
  solution: "$|\\vec{m}| = \\sqrt{9 + 9 + 4} = \\sqrt{22}$.<br><br><strong>პასუხი:</strong> ვ) $\\sqrt{22}$.",
  tags: ["vector", "geometry"],
  area: "geometry",
  topics: ["vectors"],
  grade: 10,
  difficulty: 1,
  type: ["compute"],
  method: ["vectors","coordinates"],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},

// 2
{
  question: "იპოვეთ კუთხის კოსინუსი $\\vec{m}(-3; \\sqrt{3}; -2)$ ვექტორსა და კოორდინატთა სისტემის $OZ$ ღერძს შორის.",
  options: ["$\\frac{1}{2}$", "$\\frac{1}{3}$", "$\\frac{1}{5}$", "$\\frac{1}{6}$", "$\\frac{\\sqrt{3}}{2}$", "$\\frac{\\sqrt{3}}{3}$"],
  correct: 0,
  solution: "$|\\vec{m}| = \\sqrt{9 + 3 + 4} = 4$. ვექტორის $Oz$ ღერძთან კუთხის კოსინუსი $\\dfrac{-2}{4} = -\\dfrac{1}{2}$, ხოლო ვექტორის წრფესა და ღერძს შორის (მახვილი) კუთხის კოსინუსი — $\\dfrac{1}{2}$.<br><br><strong>პასუხი:</strong> ა) $\\frac{1}{2}$.",
  tags: ["vector", "angle"],
  area: "geometry",
  topics: ["vectors"],
  grade: 10,
  difficulty: 1,
  type: ["compute"],
  method: ["vectors","coordinates"],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},

// 3
{
  question: "$\\sqrt{x + 5} + 1 = x$ განტოლების ამონახსნების ჯამია:",
  options: ["$1$", "$2$", "$3$", "$4$", "$5$", "$5.4$"],
  correct: 3,
  solution: "$\\sqrt{x + 5} = x - 1$, $x \\ge 1$. კვადრატში: $x^2 - 3x - 4 = 0$, $x = 4$ ან $x = -1$ (არ გამოდგება). ერთადერთი ამონახსნი $4$.<br><br><strong>პასუხი:</strong> დ) $4$.",
  tags: ["equation", "roots"],
  area: "algebra",
  topics: ["square-roots"],
  grade: 10,
  difficulty: 1,
  type: ["solve"],
  method: [],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},

// 4
{
  question: "რომელ წერტილში აისახება $(-\\sqrt{3}; 1)$ წერტილი კოორდინატთა სათავის მიმართ $150^{\\circ}$-ით (იგულისხმება საათის ისრის მოძრაობის საწინააღმდეგო მიმართულებით) მობრუნებისას?",
  options: ["$(-2; -1)$", "$(1; -\\sqrt{3})$", "$(2; -1)$", "$(-1; -\\sqrt{3})$", "$(0; -3)$", "$(\\sqrt{3}; -2)$"],
  correct: 1,
  solution: "$(-\\sqrt{3}; 1) = 2(\\cos 150°; \\sin 150°)$. $150°$-ით მობრუნებით: $2(\\cos 300°; \\sin 300°) = (1; -\\sqrt{3})$.<br><br><strong>პასუხი:</strong> ბ) $(1; -\\sqrt{3})$.",
  tags: ["rotation", "geometry"],
  area: "algebra",
  topics: ["square-roots"],
  grade: 10,
  difficulty: 1,
  type: ["compute"],
  method: [],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},

// 5
{
  question: "ყუთში დევს $2$ წითელი, $3$ შავი და $4$ თეთრი ბურთი. ყუთიდან შემთხვევით ვიღებთ $2$ ბურთს. რა არის იმის ალბათობა, რომ ერთი მათგანი იქნება თეთრი, მეორე მათგანი კი - შავი?",
  options: ["$\\frac{1}{4}$", "$\\frac{2}{3}$", "$\\frac{1}{3}$", "$\\frac{3}{4}$", "$\\frac{1}{6}$", "$\\frac{5}{6}$"],
  correct: 2,
  solution: "$\\dfrac{C_4^1 \\cdot C_3^1}{C_9^2} = \\dfrac{12}{36} = \\dfrac{1}{3}$.<br><br><strong>პასუხი:</strong> გ) $\\frac{1}{3}$.",
  tags: ["probability"],
  area: "prob-stats",
  topics: ["probability"],
  grade: 10,
  difficulty: 1,
  type: ["compute"],
  method: [],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},

// 6
{
  question: "$\\vec{x}$ არის $(1;1;1)$ ვექტორისა და $(1;1;2)$ ვექტორის ვექტორული ნამრავლი, $\\vec{y}$ არის $(1;1;3)$ ვექტორისა და $(2;1;1)$ ვექტორის ვექტორული ნამრავლი. ქვემოთჩამოთვლილთაგან, რისი ტოლია $\\vec{x}$ და $\\vec{y}$ ვექტორების სკალარული ნამრავლი?",
  options: ["$3$", "$-2$", "$-7$", "$4$", "$5$", "$-10$"],
  correct: 2,
  solution: "$\\vec{x} = (1; 1; 1) \\times (1; 1; 2) = (1; -1; 0)$, $\\vec{y} = (1; 1; 3) \\times (2; 1; 1) = (-2; 5; -1)$.<br><br>$\\vec{x} \\cdot \\vec{y} = -2 - 5 + 0 = -7$.<br><br><strong>პასუხი:</strong> გ) $-7$.",
  tags: ["vector", "dotproduct"],
  area: "geometry",
  topics: ["vectors","dot-product"],
  grade: 10,
  difficulty: 1,
  type: ["compute"],
  method: ["vectors","coordinates"],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},

// 7
{
  warning: "ყველა პასუხი ჩათვლილია",
  question: "იპოვეთ $x + y$ გამოსახულების უმცირესი მნიშვნელობა, თუ ეს რიცხვები აკმაყოფილებენ პირობას:\n\n$\\left\\{\\begin{aligned} y &\\geq x \\\\ y &\\leq -2x + 3 \\\\ y &\\geq 0{,}5x + 1 \\end{aligned}\\right.$",
  options: ["$1{,}8$", "$2$", "$2{,}2$", "$3$", "$3{,}6$", "$4$"],
  correct: [0,1,2,3,4,5],
  solution: "არე შემოსაზღვრული არ არის: მარცხნივ ქვედა საზღვარია $y = 0{,}5x + 1$, ზედა — $y = -2x + 3$. მაგ. $x = -10$, $y = -4$ ყველა პირობას აკმაყოფილებს, $x + y = -14$; $x \\to -\\infty$-ზე $x + y$ შეუზღუდავად მცირდება. უმცირესი მნიშვნელობა არ არსებობს, ამიტომ ყველა პასუხი ჩაითვალა.<br><br><strong>პასუხი:</strong> უმცირესი მნიშვნელობა არ არსებობს (ყველა პასუხი ჩათვლილია).",
  tags: ["inequalities", "optimization"],
  area: "algebra",
  topics: ["linear-systems","max-min","linear-ineq"],
  grade: 10,
  difficulty: 1,
  type: ["compute"],
  method: [],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},

// 8
{
  question: "იპოვეთ $a$-ს ყველა მნიშვნელობა, რომლისთვისაც $\\cos(1 - 2x) = 2a - 1$ განტოლებას გააჩნია ამონახსნი.",
  options: ["$a \\in \$ ∅", "$a \\in \\mathbb{R}$", "$a \\in [0{,}5; 1]$", "$a \\in [-1;1]$", "$a \\in [-1; 0{,}5]$", "$a \\in [0; 1]$"],
  correct: 5,
  solution: "$\\cos(1 - 2x) \\in [-1; 1]$: $-1 \\le 2a - 1 \\le 1$, $0 \\le a \\le 1$.<br><br><strong>პასუხი:</strong> ვ) $a \\in [0; 1]$.",
  tags: ["trigonometry", "domain"],
  area: "algebra",
  topics: ["trig-eq","function-basics"],
  grade: 10,
  difficulty: 1,
  type: ["solve"],
  method: [],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},

// 9
{
  question: "იპოვეთ $a$-ს უდიდესი უარყოფითი მნიშვნელობა, რომლისთვისაც $y = \\cos(6x - \\frac{\\pi a}{7})$ ფუნქცია უდიდეს მნიშვნელობას იღებს, როცა $x = \\pi$.",
  options: ["$-9$", "$-7$", "$-6$", "$-4$", "$-12$", "$-14$"],
  correct: 1,
  tags: ["trig", "function maximum"],
  area: "algebra",
  topics: ["trig-identities"],
  grade: 10,
  difficulty: 1,
  type: ["compute"],
  method: [],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},

// 10
{
  question: "რამდენაირად შეიძლება $29$ თეთრის გადახდა, თუ გვაქვს მხოლოდ $1$-თეთრიანი და $5$-თეთრიანი მონეტები.",
  options: ["$3$", "$5$", "$6$", "$7$", "$28$", "$29$"],
  correct: 2,
  solution: "$5$-თეთრიანების რაოდენობა $0, 1, \\ldots, 5$ — დანარჩენი $1$-თეთრიანებით ივსება. $6$ გზა.<br><br><strong>პასუხი:</strong> გ) $6$.",
  tags: ["combinatorics", "money"],
  area: "prob-stats",
  topics: ["probability","combinatorics"],
  grade: 10,
  difficulty: 2,
  type: ["compute"],
  method: [],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},

// 11
{
  question: "იპოვეთ $x$ ცვლადის დადებითი მნიშვნელობა, რომლისთვისაც ვექტორები $\\vec{a}(x; x; -1)$ და $\\vec{b}(1; x-2; 2)$ ურთიერთმართობულია.",
  options: ["$1$", "$2$", "$3$", "$4$", "$5$", "$6$"],
  correct: 1,
  solution: "$\\vec{a} \\cdot \\vec{b} = x + x(x - 2) - 2 = x^2 - x - 2 = 0$, $x = 2$ ან $-1$. დადებითი: $2$.<br><br><strong>პასუხი:</strong> ბ) $2$.",
  tags: ["vectors", "orthogonal"],
  area: "geometry",
  topics: ["vectors"],
  grade: 10,
  difficulty: 2,
  type: ["compute"],
  method: ["vectors"],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},

// 12
{
  question: "იპოვეთ $\\left(x^{-\\frac{1}{5}} + x^{\\frac{1}{3}}\\right)^{10}$ განაშალის შუა წევრი.",
  options: ["$112x^6$", "$252x^{\\frac{2}{3}}$", "$28x^5$", "$56x^3$", "$60x^2$", "$2x^8$"],
  correct: 1,
  solution: "$11$ წევრიდან შუაა $T_5$: $C_{10}^5 \\left(x^{-1/5}\\right)^5\\left(x^{1/3}\\right)^5 = 252x^{-1 + 5/3} = 252x^{2/3}$.<br><br><strong>პასუხი:</strong> ბ) $252x^{\\frac{2}{3}}$.",
  tags: ["binomial", "algebra"],
  area: "prob-stats",
  topics: ["binomial"],
  grade: 10,
  difficulty: 2,
  type: ["compute"],
  method: [],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},

// 13
{
  question: "იპოვეთ $n$, თუ: $C_{n+4}^{n+1} + C_{n+3}^n = \\frac{13(n+2)(n+3)}{6}$",
  options: ["$6$", "$9$", "$4$", "$3$", "$12$", "ასეთი $n$ არ არსებობს"],
  correct: 2,
  solution: "$C_{n+4}^{n+1} = C_{n+4}^3$, $C_{n+3}^n = C_{n+3}^3$. ჯამი: $\\dfrac{(n + 3)(n + 2)}{6}\\left[(n + 4) + (n + 1)\\right] = \\dfrac{(n + 2)(n + 3)(2n + 5)}{6}$.<br><br>$2n + 5 = 13$, $n = 4$.<br><br><strong>პასუხი:</strong> გ) $4$.",
  tags: ["combinatorics", "equations"],
  area: "prob-stats",
  topics: ["combinatorics"],
  grade: 10,
  difficulty: 2,
  type: ["compute"],
  method: [],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},

// 14
{
  question: "ოთხი მოსწავლე უნდა განაწილდეს $4$ კლასში. იპოვეთ ალბათობა იმისა, რომ ოთხივე მოსწავლე განსხვავებულ კლასში მოხვდება.",
  options: ["$\\frac{1}{3}$", "$\\frac{3}{32}$", "$\\frac{5}{16}$", "$\\frac{120}{343}$", "$\\frac{3}{128}$", "$1$"],
  correct: 1,
  solution: "ყველა განაწილება $4^4 = 256$, ხელსაყრელი $4! = 24$.<br><br>$P = \\dfrac{24}{256} = \\dfrac{3}{32}$.<br><br><strong>პასუხი:</strong> ბ) $\\frac{3}{32}$.",
  tags: ["probability", "distribution"],
  area: "prob-stats",
  topics: ["probability"],
  grade: 10,
  difficulty: 2,
  type: ["word"],
  method: [],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},

// 15
{
  question: "მოცემულია $3\\sin x + 4\\cos x = a$ განტოლება, სადაც $a$ $[-7; 8]$ შუალედიდან შემთხვევით აღებული რიცხვია. იპოვეთ ალბათობა იმისა, რომ მოცემულ განტოლებას ექნება ამონახსნი.",
  options: ["$\\frac{1}{4}$", "$\\frac{2}{3}$", "$\\frac{1}{3}$", "$\\frac{3}{4}$", "$\\frac{1}{6}$", "$\\frac{5}{6}$"],
  correct: 1,
  solution: "$3\\sin x + 4\\cos x$ იღებს ყველა მნიშვნელობას $[-5; 5]$-დან. $[-7; 8]$-ის სიგრძე $15$, ხელსაყრელის — $10$.<br><br>$P = \\dfrac{10}{15} = \\dfrac{2}{3}$.<br><br><strong>პასუხი:</strong> ბ) $\\frac{2}{3}$.",
  tags: ["probability", "trig"],
  area: "prob-stats",
  topics: ["probability","trig-eq"],
  grade: 10,
  difficulty: 2,
  type: ["solve"],
  method: [],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},

// 16
{
  question: "მართკუთხა პარალელეპიპედის წახნაგების ფართობებია $4$, $9$ და $16$. იპოვეთ ამ პარალელეპიპედის უდიდესი წიბოს სიგრძე.",
  options: ["$12$", "$9$", "$8$", "$6$", "$4$", "$3$"],
  correct: 3,
  solution: "$ab = 4$, $bc = 9$, $ac = 16$: $abc = 24$, წიბოები $\\dfrac{8}{3}$, $\\dfrac{3}{2}$, $6$.<br><br><strong>პასუხი:</strong> დ) $6$.",
  tags: ["geometry", "3D"],
  area: "solid",
  topics: ["prism"],
  grade: 10,
  difficulty: 2,
  type: ["compute"],
  method: [],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},

// 17
{
  image: "quizzes/class-10/images/image2.png",
  question: "მდინარის კალაპოტი $AC$ მონაკვეთზე წრფის ნაწილს წარმოადგენს. ჩიტი მდინარის ნაპირზე მდგარი ხის $B$ წვეროდან ჩამოფრინდა, $AC$ მონაკვეთზე მდებარე $K$ წერტილში დალია წყალი და აფრინდა მდინარის ნაპირზე მდგარი მეორე ხის $D$ წვეროში. იპოვეთ $BK+KD$-ს უმცირესი მნიშვნელობა, თუ $AB = 3$მ, $CD = 5$მ, $AC = 15$მ.",
  options: ["$20$", "$19$", "$18$", "$17$", "$16$", "$15$"],
  correct: 3,
  solution: "ავსახოთ $B$ $AC$ წრფის მიმართ: $B'$. $BK = B'K$, ამიტომ $BK + KD = B'K + KD \\ge B'D = \\sqrt{15^2 + (3 + 5)^2} = 17$ (ტოლობა, როცა $K$ ძევს $B'D$-ზე).<br><br><strong>პასუხი:</strong> დ) $17$.",
  tags: ["geometry", "minimum path"],
  area: "algebra",
  topics: ["max-min"],
  grade: 10,
  difficulty: 2,
  type: ["compute"],
  method: [],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},

// 18
{
  question: "რამდენი სამნიშნა ნატურალური რიცხვი არსებობს, რომლის ჩანაწერშიც ორი ერთნაირი ციფრი მაინც მონაწილეობს?",
  options: ["$125$", "$512$", "$196$", "$252$", "$520$", "$162$"],
  correct: 3,
  solution: "სამნიშნა რიცხვი $900$-ია, მათ შორის განსხვავებული ციფრებით — $9 \\cdot 9 \\cdot 8 = 648$.<br><br>$900 - 648 = 252$.<br><br><strong>პასუხი:</strong> დ) $252$.",
  tags: ["combinatorics", "digits"],
  area: "prob-stats",
  topics: ["combinatorics"],
  grade: 10,
  difficulty: 3,
  type: ["compute"],
  method: [],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},

// 19
{
  question: "რამდენი მთელი რიცხვი შედის $\\sqrt{2x + 3} \\geq x$ უტოლობის ამონახსნთა სიმრავლეში?",
  options: ["$5$", "$9$", "$3$", "$6$", "$4$", "$8$"],
  correct: 0,
  solution: "$x \\ge -1{,}5$. $x < 0$-ზე სრულდება — მთელი $-1$. $x \\ge 0$-ზე: $x^2 - 2x - 3 \\le 0$, $0 \\le x \\le 3$ — $0, 1, 2, 3$.<br><br>სულ $5$.<br><br><strong>პასუხი:</strong> ა) $5$.",
  tags: ["inequality", "domain"],
  area: "algebra",
  topics: ["function-basics"],
  grade: 10,
  difficulty: 3,
  type: ["solve"],
  method: [],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},

// 20
{
  question: "$A(1;1;1), B(1;7;1), C(8;0;1)$. რისი ტოლია $ABC$ სამკუთხედის ფართობი?",
  options: ["$15$", "$10$", "$35$", "$21$", "$27$", "$30$"],
  correct: 3,
  solution: "$\\vec{AB} = (0; 6; 0)$, $\\vec{AC} = (7; -1; 0)$, $|\\vec{AB} \\times \\vec{AC}| = 42$.<br><br>$S = 21$ (სამკუთხედი $z = 1$ სიბრტყეშია).<br><br><strong>პასუხი:</strong> დ) $21$.",
  tags: ["geometry", "area"],
  area: "geometry",
  topics: ["area-formulas"],
  grade: 10,
  difficulty: 3,
  type: ["compute"],
  method: ["coordinates"],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},

// 21
{
  question: "ამოხსენით უტოლობა $\\sqrt{x + 2} \\leq -x$.",
  options: ["$x \\in \$ ∅", "$x \\in \\mathbb{R}$", "$[-2;-1]$", "$[-1;0]$", "$[-1; -0{,}5]$", "$[-2; 0]$"],
  correct: 2,
  solution: "საჭიროა $-2 \\le x \\le 0$. კვადრატში: $x + 2 \\le x^2$, $(x - 2)(x + 1) \\ge 0$, $x \\le -1$ ან $x \\ge 2$.<br><br>$[-2; -1]$.<br><br><strong>პასუხი:</strong> გ) $[-2;-1]$.",
  tags: ["inequality", "roots"],
  area: "algebra",
  topics: ["square-roots"],
  grade: 10,
  difficulty: 3,
  type: ["solve"],
  method: [],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},

// 22
{
  question: "$f$ არის გარდაქმნა კოეფიციენტით $3$ და ჰომოთეტიის ცენტრით $(0; 0)$. რომელ წრფეში გადაიყვანს $f$ გარდაქმნა $y = -x + 2$ წრფეს?",
  options: ["$y = -x + 2$", "$y = -x + 4$", "$y = x + 5$", "$y = -3x + 6$", "$y = -x + 6$", "$y = -3x + 5$"],
  correct: 4,
  solution: "$X = 3x$, $Y = 3y$: $\\dfrac{Y}{3} = -\\dfrac{X}{3} + 2$, $Y = -X + 6$.<br><br><strong>პასუხი:</strong> ე) $y = -x + 6$.",
  tags: ["transformation", "homothety"],
  area: "geometry",
  topics: ["similar-figures"],
  grade: 10,
  difficulty: 3,
  type: ["compute"],
  method: ["coordinates"],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},

// 23
{
  question: "$ABCDA_1B_1C_1D_1$ კუბში $M$ არის $B_1C_1$ წიბოს შუაწერტილი, ხოლო $K$ არის $CC_1$ წიბოს შუაწერტილი. იპოვეთ კუთხე $AM$ და $B_1K$ წრფეებს შორის.",
  options: ["$60^\\circ$", "$90^\\circ$", "$45^\\circ$", "$\\arccos 0{,}4$", "$\\arccos 0{,}6$", "$\\arccos 0{,}8$"],
  correct: 1,
  solution: "წიბო $2$: $A(0;0;0)$, $B_1(2;0;2)$, $M(2;1;2)$, $K(2;2;1)$. $\\vec{AM} = (2; 1; 2)$, $\\vec{B_1K} = (0; 2; -1)$, სკალარული ნამრავლი $0 + 2 - 2 = 0$.<br><br><strong>პასუხი:</strong> ბ) $90^\\circ$.",
  tags: ["geometry", "angle"],
  area: "prob-stats",
  topics: ["combinatorics","prism","inverse-trig"],
  grade: 10,
  difficulty: 3,
  type: ["compute"],
  method: [],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},

// 24
{
  question: "კომპანიის თანამშრომლების $80\\%$ იყო ბეჯითი, ხოლო $20\\%$ იყo ზარმაცი. თანამშრომლების რაღაც ნაწილი გაუშვეს სამსახურიდან. ცნობილია, რომ ბეჯითი თანამშრომლების $10\\%$ გაუშვეს სამსახურიდან. ალბათობა იმისა, რომ სამსახურიდან გაშვებული შემთხვევით შერჩეული ადამიანი არის ბეჯითი, $0{,}32$-ის ტოლია. ზარმაცი თანამშრომლების რამდენი პროცენტი გაუშვეს სამსახურიდან?",
  options: ["$58\\%$", "$64\\%$", "$75\\%$", "$80\\%$", "$85\\%$", "$90\\%$"],
  correct: 4,
  solution: "ზარმაცების გაშვებული წილი $p$: $\\dfrac{0{,}8 \\cdot 0{,}1}{0{,}08 + 0{,}2p} = 0{,}32$, $0{,}08 = 0{,}0256 + 0{,}064p$, $p = 0{,}85$.<br><br><strong>პასუხი:</strong> ე) $85\\%$.",
  tags: ["probability", "percentage"],
  area: "prob-stats",
  topics: ["probability"],
  grade: 10,
  difficulty: 3,
  type: ["compute"],
  method: [],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},

// 25
{
  question: "ქვემოთჩამოთვლილთაგან, რისი ტოლი შეიძლება იყოს $a$, თუ ცნობილია, რომ $(x;1;a)$ და $(-x;2x;3)$ ვექტორებს შორის კუთხე ბლაგვია $x$-ის ნებისმიერი მნიშვნელობისთვის?",
  options: ["$-0{,}5$", "$-0{,}2$", "$-0{,}1$", "$0$", "$0{,}3$", "$0{,}7$"],
  correct: 0,
  solution: "ბლაგვი კუთხე ნიშნავს უარყოფით სკალარულ ნამრავლს: $-x^2 + 2x + 3a < 0$ ყველა $x$-ზე, ანუ $x^2 - 2x - 3a > 0$, $D = 4 + 12a < 0$, $a < -\\dfrac{1}{3}$. ჩამოთვლილთაგან — $-0{,}5$ (ამ დროს ვექტორები არასოდეს არის საწინააღმდეგოდ მიმართული).<br><br><strong>პასუხი:</strong> ა) $-0{,}5$.",
  tags: ["vectors", "angle"],
  area: "geometry",
  topics: ["vectors"],
  grade: 10,
  difficulty: 3,
  type: ["compute"],
  method: ["vectors"],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
}
];
