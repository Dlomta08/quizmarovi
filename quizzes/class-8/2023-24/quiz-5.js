quizData = [
  // 1
  {
    question: "იპოვეთ $\\sqrt{|x - 3|} = 1$ განტოლების ფესვების ჯამი.",
    options: ["$4$", "$6$", "$7$", "$5$", "$0$", "$3$"],
    correct: 1,
    solution: "$|x - 3| = 1$, ამიტომ $x = 4$ ან $x = 2$.<br><br>ფესვების ჯამი $6$-ია.<br><br><strong>პასუხი:</strong> ბ) $6$.",
    tags: [],
    area: "algebra",
    topics: ["vieta","abs-eq"],
    grade: 8,
    difficulty: 1,
    type: ["solve"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // 2
  {
    question: "გამოთვალეთ $\\sqrt{12} + \\sqrt{27} - \\sqrt{75}$.",
    options: ["$-\\sqrt{5}$", "$-2\\sqrt{3}$", "$-\\sqrt{15}$", "$0$", "$1$", "$2$"],
    correct: 3,
    solution: "$\\sqrt{12} = 2\\sqrt{3}$, $\\sqrt{27} = 3\\sqrt{3}$, $\\sqrt{75} = 5\\sqrt{3}$.<br><br>$2\\sqrt{3} + 3\\sqrt{3} - 5\\sqrt{3} = 0$.<br><br><strong>პასუხი:</strong> დ) $0$.",
    tags: [],
    area: "algebra",
    topics: ["square-roots"],
    grade: 8,
    difficulty: 1,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // 3
  {
    question: "იპოვეთ $\\frac{a\\sqrt{a} - b\\sqrt{b}}{\\sqrt{a} - \\sqrt{b}} - \\sqrt{ab}$ გამოსახულების მნიშვნელობა, თუ $a = 5$ და $b = 3$.",
    options: ["$8$", "$2$", "$6$", "$4$", "$15$", "$12$"],
    correct: 0,
    solution: "კუბების სხვაობის ფორმულით $a\\sqrt{a} - b\\sqrt{b} = (\\sqrt{a} - \\sqrt{b})(a + \\sqrt{ab} + b)$.<br><br>გამოსახულება $= a + \\sqrt{ab} + b - \\sqrt{ab} = a + b = 8$.<br><br><strong>პასუხი:</strong> ა) $8$.",
    tags: [],
    area: "algebra",
    topics: ["square-roots"],
    grade: 8,
    difficulty: 1,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // 4
  {
    question: "ტრაპეციის შუახაზი დიაგონალით იყოფა $5$ და $7$ სიგრძის მონაკვეთებად. იპოვეთ ტრაპეციის ფუძეების სხვაობის მოდული.",
    options: ["$1$", "$2$", "$3$", "$4$", "$6$", "$8$"],
    correct: 3,
    solution: "დიაგონალი შუახაზს ყოფს ორ მონაკვეთად, რომლებიც ორი სამკუთხედის შუახაზებია: თითოეული შესაბამისი ფუძის ნახევარია.<br><br>ფუძეებია $10$ და $14$, სხვაობა $4$.<br><br><strong>პასუხი:</strong> დ) $4$.",
    tags: [],
    area: "geometry",
    topics: ["midline","trapezoid","divisibility"],
    grade: 8,
    difficulty: 1,
    type: ["compute"],
    method: ["absolute"],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // 5
  {
    question: "მართკუთხედის გვერდების შუა წერტილების შეერთებით მიღებული ოთხკუთხედის პერიმეტრი $48$-ის ტოლია. იპოვეთ მართკუთხედის დიაგონალი.",
    options: ["$12$", "$24$", "$48$", "$16$", "$36$", "$32$"],
    correct: 1,
    solution: "მიღებული ოთხკუთხედის ყოველი გვერდი სამკუთხედის შუახაზია და მართკუთხედის დიაგონალის ნახევრის ტოლია. მართკუთხედის დიაგონალები ტოლია, ამიტომ პერიმეტრი $= 4 \\cdot \\dfrac{d}{2} = 2d = 48$.<br><br>$d = 24$.<br><br><strong>პასუხი:</strong> ბ) $24$.",
    tags: [],
    area: "geometry",
    topics: ["rhombus-rect-sq"],
    grade: 8,
    difficulty: 1,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // 6
  {
    question: "იპოვეთ $2 - x^2 + 6x$ სამწევრის უდიდესი მნიშვნელობა.",
    options: ["$2$", "$3$", "$5$", "$6$", "$9$", "$11$"],
    correct: 5,
    solution: "$2 - x^2 + 6x = 11 - (x - 3)^2 \\le 11$, ტოლობა $x = 3$-ზე.<br><br><strong>პასუხი:</strong> ვ) $11$.",
    tags: [],
    area: "algebra",
    topics: ["special-products"],
    grade: 8,
    difficulty: 1,
    type: ["compute"],
    method: ["full-square"],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // 7
  {
    question: "იპოვეთ $x$ ცვლადის იმ მნიშვნელობათა ჯამი, რომელთათვისაც $f(x) = \\frac{x - 5}{x^2 - 3x + 2}$ ფუნქცია არ არის განსაზღვრული.",
    options: ["$-5$", "$-2$", "$0$", "$1$", "$2$", "$3$"],
    correct: 5,
    solution: "ფუნქცია განსაზღვრული არ არის, როცა $x^2 - 3x + 2 = 0$, ანუ $x = 1$ ან $x = 2$.<br><br>ჯამი $3$-ია.<br><br><strong>პასუხი:</strong> ვ) $3$.",
    tags: [],
    area: "algebra",
    topics: ["function-basics","quadratic-eq"],
    grade: 8,
    difficulty: 1,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // 8
  {
    question: "თუ $a = 10111$ და $b = 1100$ ორობით სისტემაში, მაშინ რისი ტოლია $a + b$ ათობით სისტემაში?",
    options: ["$23$", "$35$", "$42$", "$27$", "$47$", "$36$"],
    correct: 1,
    solution: "$10111_2 = 16 + 4 + 2 + 1 = 23$, $1100_2 = 8 + 4 = 12$.<br><br>$23 + 12 = 35$.<br><br><strong>პასუხი:</strong> ბ) $35$.",
    tags: [],
    area: "algebra",
    topics: ["number-systems"],
    grade: 8,
    difficulty: 1,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // 9
  {
    question: "წრეწირში ჩახაზული $ABCD$ ტრაპეციის $AC$ დიაგონალი $12$-ის ტოლია. ტრაპეციის თითოეული ფერდი შემოხაზული წრეწირის ცენტრიდან $120^\\circ$-იანი კუთხით მოჩანს. იპოვეთ ტრაპეციის შუახაზი.",
    options: ["$12$", "$6$", "$4$", "$8$", "$4\\sqrt{2}$", "$3\\sqrt{6}$"],
    correct: 1,
    solution: "წრეწირში ჩახაზული ტრაპეცია ტოლფერდაა. $CD$ ფერდი ცენტრიდან $120^\\circ$-ით მოჩანს, ამიტომ ჩახაზული კუთხე $\\angle CAD = 60^\\circ$.<br><br>ტოლფერდა ტრაპეციაში დიაგონალის გეგმილი დიდ ფუძეზე შუახაზის ტოლია: $12 \\cos 60^\\circ = 6$.<br><br><strong>პასუხი:</strong> ბ) $6$.",
    tags: [],
    area: "geometry",
    topics: ["midline","trapezoid","inscribed-circum"],
    grade: 8,
    difficulty: 1,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // 10
  {
    question: "მახვილკუთხა $ABC$ სამკუთხედზე შემოხაზული წრეწირის ცენტრია $O$. სამკუთხედის $A$ წვეროდან გავლებულია $AH$ სიმაღლე. იპოვეთ $\\angle OAC$ კუთხე, თუ $\\angle BAH = 40^\\circ$.",
    options: ["$20^\\circ$", "$90^\\circ$", "$30^\\circ$", "$60^\\circ$", "$40^\\circ$", "$80^\\circ$"],
    correct: 4,
    solution: "$ABH$ მართკუთხა სამკუთხედში $\\angle B = 90^\\circ - 40^\\circ = 50^\\circ$. ცენტრალური კუთხე $\\angle AOC = 2\\angle B = 100^\\circ$, ხოლო $AOC$ ტოლფერდაა.<br><br>$\\angle OAC = \\dfrac{180^\\circ - 100^\\circ}{2} = 40^\\circ$.<br><br><strong>პასუხი:</strong> ე) $40^\\circ$.",
    tags: [],
    area: "geometry",
    topics: ["inscribed-circum"],
    grade: 8,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // 11
  {
    question: "$a$ პარამეტრის რომელი მნიშვნელობისთვის იქნებიან $x^3 + 4x = 0$ და $|x^5 + 4x| = a$ განტოლებები ტოლფასი?",
    options: ["$a = -1$", "$a = 0$", "$a = 1$", "$a = 2$", "$a = 4$", "$a > 4$"],
    correct: 1,
    solution: "$x(x^2 + 4) = 0$-ის ერთადერთი ფესვია $x = 0$. მაშინ მეორე განტოლებაშიც $a = |0| = 0$ უნდა იყოს.<br><br>$a = 0$-ზე $x(x^4 + 4) = 0$, ერთადერთი ფესვი ისევ $x = 0$ — განტოლებები ტოლფასია.<br><br><strong>პასუხი:</strong> ბ) $a = 0$.",
    tags: [],
    area: "algebra",
    topics: ["abs-eq"],
    grade: 8,
    difficulty: 2,
    type: ["solve"],
    method: ["parameter","absolute"],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // 12
  {
    question: "იპოვეთ $(m - n)^2$, თუ $m$ და $n$ რიცხვები $x^2 - 5x + 3 = 0$ განტოლების ამონახსნებია.",
    options: ["$7$", "$8$", "$13$", "$15$", "$16$", "$18$"],
    correct: 2,
    solution: "ვიეტის თეორემით $m + n = 5$, $mn = 3$.<br><br>$(m - n)^2 = (m + n)^2 - 4mn = 25 - 12 = 13$.<br><br><strong>პასუხი:</strong> გ) $13$.",
    tags: [],
    area: "algebra",
    topics: ["special-products","quadratic-eq"],
    grade: 8,
    difficulty: 2,
    type: ["solve"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // 13
  {
    question: "რომელიღაც მახვილი $\\alpha$ კუთხისათვის $ax^2 + bx + c = 0$ განტოლებას აქვს ორი ამონახსნი $x_1 = \\sin^2\\alpha$ და $x_2 = \\cos^2\\alpha$. ჩამოთვლილთაგან რომელი ტოლობაა აუცილებლად ჭეშმარიტი?",
    options: ["$a = 2b$", "$b = c$", "$a^2 = 2b^2$", "$a = c$", "$a + b = 0$", "$a^2 + b^2 = 0$"],
    correct: 4,
    solution: "$x_1 + x_2 = \\sin^2\\alpha + \\cos^2\\alpha = 1$, ხოლო ვიეტის თეორემით $x_1 + x_2 = -\\dfrac{b}{a}$.<br><br>$-\\dfrac{b}{a} = 1$, ანუ $a + b = 0$.<br><br><strong>პასუხი:</strong> ე) $a + b = 0$.",
    tags: [],
    area: "geometry",
    topics: ["vieta","acute-trig"],
    grade: 8,
    difficulty: 2,
    type: ["solve"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // 14
  {
    question: "$ABC$ სამკუთხედის პერიმეტრი $35$-ის ტოლია, ხოლო $AC = 8$. რა უდიდესი მნიშვნელობა შეიძლება ჰქონდეს $BD$ მედიანის სიგრძეს, თუ ის ნატურალური რიცხვით გამოისახება.",
    options: ["$4$", "$15$", "$9$", "$11$", "$13$", "$14$"],
    correct: 4,
    solution: "$AB + BC = 35 - 8 = 27$. $BD$-ს გაგრძელებით აგებული პარალელოგრამიდან $2BD < AB + BC = 27$, ამიტომ $BD < 13{,}5$ და $BD \\le 13$.<br><br>$BD = 13$ შესაძლებელია: $4BD^2 = 2AB^2 + 2BC^2 - AC^2$-დან $AB^2 + BC^2 = 370$, $AB + BC = 27$ — ამ სისტემას აქვს ამონახსნი ($AB, BC = \\dfrac{27 \\pm \\sqrt{11}}{2}$), რომლებიც $8$-თან ერთად სამკუთხედს ქმნიან.<br><br><strong>პასუხი:</strong> ე) $13$.",
    tags: [],
    area: "geometry",
    topics: ["cevians"],
    grade: 8,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // 15
  {
    question: "ქვემოთ ჩამოთვლილთაგან რისი ტოლი შეიძლება იყოს წრეწირში ჩახაზული იმ ტრაპეციის პერიმეტრი, რომლის ორი გვერდია $6$ და $8$, ხოლო მახვილი კუთხე $60^{\\circ}$-ია.",
    options: ["$34$", "$20$", "$24$", "$30$", "$32$", "$38$"],
    correct: 0,
    solution: "ჩახაზული ტრაპეცია ტოლფერდაა. თუ ფერდი $c$-ა და მახვილი კუთხე $60^\\circ$, ფუძეების სხვაობა $2 \\cdot c\\cos 60^\\circ = c$.<br><br>ფერდი $6$, ერთი ფუძე $8$: მეორე ფუძე $14$ ან $2$, პერიმეტრი $34$ ან $22$. ფერდი $8$, ფუძე $6$: მეორე ფუძე $14$, პერიმეტრი $36$. ფუძეები $6$ და $8$: ფერდი $2$, პერიმეტრი $18$.<br><br>ჩამოთვლილთაგან — $34$.<br><br><strong>პასუხი:</strong> ა) $34$.",
    tags: [],
    area: "geometry",
    topics: ["trapezoid","inscribed-circum"],
    grade: 8,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // 16
  {
    question: "ამოხსენით $\\frac{5|x+3|+2}{2} - |x + 3| < 10$ უტოლობა.",
    options: ["$-3 < x < 3$", "$-9 < x < 3$", "$-1 < x < 5$", "$1< x < 3$", "$0< x < 10$", "$2< x < 6$"],
    correct: 1,
    solution: "აღვნიშნოთ $t = |x + 3|$: $5t + 2 - 2t < 20$, $t < 6$.<br><br>$|x + 3| < 6 \\Leftrightarrow -9 < x < 3$.<br><br><strong>პასუხი:</strong> ბ) $-9 < x < 3$.",
    tags: [],
    area: "algebra",
    topics: ["linear-ineq"],
    grade: 8,
    difficulty: 2,
    type: ["solve"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // 17
  {
    question: "იპოვეთ $\\frac{x^2 + 8}{x}$ გამოსახულების უმცირესი მთელი დადებითი მნიშვნელობა.",
    options: ["$1$", "$2$", "$4$", "$6$", "$8$", "$12$"],
    correct: 3,
    solution: "$\\dfrac{x^2 + 8}{x} = x + \\dfrac{8}{x}$. $x < 0$-ზე ის უარყოფითია, $x > 0$-ზე კოშის უტოლობით $x + \\dfrac{8}{x} \\ge 2\\sqrt{8} = 4\\sqrt{2} \\approx 5{,}66$ და ყველა უფრო დიდ მნიშვნელობას იღებს.<br><br>უმცირესი მთელი დადებითი მნიშვნელობაა $6$.<br><br><strong>პასუხი:</strong> დ) $6$.",
    tags: [],
    area: "algebra",
    topics: ["means"],
    grade: 8,
    difficulty: 2,
    type: ["compute"],
    method: ["estimation"],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // 18
  {
    question: "თუ $\\frac{\\sqrt{ab} + \\sqrt{ac}}{\\sqrt{a^3b} + \\sqrt{a^3c}} + \\frac{1}{a} = 0$, მაშინ ქვემოთ ჩამოთვლილთაგან რომელია აუცილებლად ჭეშმარიტი.",
    options: ["$a = 2b$", "$2a = b$", "$b + c < 0$", "$a + b > 0$", "$a^2b > 0$", "$cb < 0$"],
    correct: 2,
    solution: "$\\sqrt{a^3b} = |a|\\sqrt{ab}$, $\\sqrt{a^3c} = |a|\\sqrt{ac}$, ამიტომ პირველი წილადი $\\dfrac{1}{|a|}$-ია.<br><br>$\\dfrac{1}{|a|} + \\dfrac{1}{a} = 0$ ნიშნავს $a < 0$. მაშინ $ab \\ge 0$, $ac \\ge 0$-დან $b \\le 0$, $c \\le 0$, ხოლო ორივე ნული ვერ იქნება (მნიშვნელი ნული გახდებოდა).<br><br>ამიტომ $b + c < 0$.<br><br><strong>პასუხი:</strong> გ) $b + c < 0$.",
    tags: [],
    area: "algebra",
    topics: ["square-roots"],
    grade: 8,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // 19
  {
    question: "მოცემულია ორი მონაკვეთი, რომელთა სიგრძეებია $a$ და $b$. ცნობილია, რომ არსებობს სამკუთხედი, რომლის გვერდებია $3a + 2b$, $a + 3b$ და $3a + 6b$. ქვემოთ ჩამოთვლილთაგან რომელია აუცილებლად ჭეშმარიტი?",
    options: ["სამკუთხედი ტოლგვერდაა", "სამკუთხედი ტოლფერდაა", "სამკუთხედი მართკუთხაა", "$a = b$", "$a > b$", "$a < b$"],
    correct: 4,
    solution: "სამკუთხედის უტოლობა უდიდესი გვერდისთვის: $3a + 6b < (3a + 2b) + (a + 3b) = 4a + 5b$, საიდანაც $b < a$.<br><br><strong>პასუხი:</strong> ე) $a > b$.",
    tags: [],
    area: "geometry",
    topics: ["triangle-ineq"],
    grade: 8,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // 20
  {
    question: "$ABC$ მართკუთხა სამკუთხედის $BC$ კათეტზე როგორც დიამეტრზე შემოხაზული წრეწირი ჰიპოტენუზას გადაკვეთს $D$ წერტილში ისე, რომ $AD : BD = 1 : 3$. მართი $C$ წვეროდან ჰიპოტენუზაზე დაშვებული სიმაღლის სიგრძეა $3$. იპოვეთ $BC$ კათეტის სიგრძე.",
    options: ["$3\\sqrt{2}$", "$2\\sqrt{3}$", "$4$", "$5$", "$6$", "$9$"],
    correct: 4,
    solution: "$\\angle BDC$ დიამეტრზე დაყრდნობილია, ამიტომ $CD$ ჰიპოტენუზაზე დაშვებული სიმაღლეა, $CD = 3$.<br><br>$AD = x$, $BD = 3x$: $CD^2 = AD \\cdot BD = 3x^2 = 9$, $x = \\sqrt{3}$.<br><br>$BC^2 = BD \\cdot AB = 3\\sqrt{3} \\cdot 4\\sqrt{3} = 36$, $BC = 6$.<br><br><strong>პასუხი:</strong> ე) $6$.",
    tags: [],
    area: "geometry",
    topics: ["right-triangle","inscribed-circum"],
    grade: 8,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // 21
  {
    question: `ჩამოთვლილი ექვსი ტოლობიდან რამდენი სრულდება ნებისმიერი $\\alpha$ მახვილი კუთხისათვის? <br><br>
    \n $1)$$2 + \\operatorname{tg}^2\\alpha = \\frac{\\cos^2\\alpha + 1}{\\cos^2\\alpha}$\n &emsp; $2)$$\\operatorname{tg}\\alpha \\cdot \\operatorname{ctg}\\alpha = 1$\n &emsp; $3)$$1 + \\operatorname{ctg}^2\\alpha = \\frac{1}{\\sin^2\\alpha}$\n <br><br>
    $4)$$\\frac{\\sin\\alpha - 3\\cos\\alpha}{2\\sin\\alpha - 2\\cos\\alpha} = \\frac{1}{2}$\n &emsp; $5)$$\\sin^2\\alpha + \\cos^2\\alpha = 1$\n &emsp; $6)$$(\\sin\\alpha + \\cos\\alpha)^2 = 1 + 2\\sin\\alpha \\cdot \\cos\\alpha$`,
    options: ["ერთი", "ორი", "სამი", "ოთხი", "ხუთი", "ექვსი"],
    correct: 4,
    solution: "$1)$ $\\dfrac{\\cos^2\\alpha + 1}{\\cos^2\\alpha} = 1 + \\dfrac{1}{\\cos^2\\alpha} = 2 + \\operatorname{tg}^2\\alpha$ — სწორია. $2)$, $3)$, $5)$, $6)$ ცნობილი იგივეობებია.<br><br>$4)$ არ სრულდება ყველა კუთხისთვის: მაგალითად, $\\alpha = 60^\\circ$-ზე მარცხენა მხარე უარყოფითია.<br><br>სრულდება ხუთი.<br><br><strong>პასუხი:</strong> ე) ხუთი.",
    tags: [],
    area: "geometry",
    topics: ["acute-trig"],
    grade: 8,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // 22
  {
    question: "იპოვეთ $2x^3 + x^2 - 5x + 2 = 0$ განტოლების უდიდესი და უმცირესი ამონახსნების სხვაობა.",
    options: ["$1$", "$1{,}5$", "$2$", "$2{,}5$", "$3$", "$4$"],
    correct: 4,
    solution: "$x = 1$ ფესვია. $2x^3 + x^2 - 5x + 2 = (x - 1)(2x^2 + 3x - 2) = (x - 1)(2x - 1)(x + 2)$.<br><br>ფესვები: $1$, $\\frac{1}{2}$, $-2$. სხვაობა $1 - (-2) = 3$.<br><br><strong>პასუხი:</strong> ე) $3$.",
    tags: [],
    area: "algebra",
    topics: ["quadratic-eq"],
    grade: 8,
    difficulty: 3,
    type: ["solve"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // 23
  {
    question: "იპოვეთ $a$ პარამეტრის უმცირესი მნიშვნელობა, რომლისათვისაც $\\frac{x^2 - 8x + a}{x^2 - 9} = 0$ განტოლებას ექნება ერთი ამონახსი.",
    options: ["$-64$", "$-33$", "$-12$", "$6$", "$16$", "$24$"],
    correct: 1,
    solution: "ერთი ამონახსნი იქნება, თუ $x^2 - 8x + a = 0$-ს ორმაგი ფესვი აქვს ($a = 16$, $x = 4$), ან ერთ-ერთი ფესვი $\\pm 3$-ია.<br><br>$x = 3$: $a = 15$, მეორე ფესვი $5$. $x = -3$: $9 + 24 + a = 0$, $a = -33$, მეორე ფესვი $11$.<br><br>უმცირესია $a = -33$.<br><br><strong>პასუხი:</strong> ბ) $-33$.",
    tags: [],
    area: "algebra",
    topics: ["quadratic-eq","rational-eq"],
    grade: 8,
    difficulty: 3,
    type: ["solve"],
    method: ["parameter"],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // 24
  {
    question: "$M$ და $N$ წერტილები $ABCD$ ოთხკუთხედის შესაბამისად $BC$ და $AD$ გვერდების შუა წერტილებია. ცნობილია, რომ $AB = 5$, $CD = 9$ და $MN = 7$. იპოვეთ $\\angle ABC$, თუ $\\angle DCB = 60^{\\circ}$.",
    options: ["$90^{\\circ}$", "$60^{\\circ}$", "$120^{\\circ}$", "$80^{\\circ}$", "$150^{\\circ}$", "$30^{\\circ}$"],
    correct: 2,
    solution: "ვთქვათ $K$ არის $AC$-ს შუა წერტილი. $MK$ — $ABC$-ს შუახაზი, $MK = 2{,}5$, $MK \\parallel AB$; $NK$ — $ACD$-ს შუახაზი, $NK = 4{,}5$, $NK \\parallel CD$.<br><br>$MK + KN = 7 = MN$, ამიტომ $K$ მდებარეობს $MN$-ზე და $AB \\parallel MN \\parallel CD$ — $ABCD$ ტრაპეციაა.<br><br>$\\angle ABC = 180^\\circ - \\angle DCB = 120^\\circ$.<br><br><strong>პასუხი:</strong> გ) $120^{\\circ}$.",
    tags: [],
    area: "geometry",
    topics: ["midline","trapezoid"],
    grade: 8,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // 25
  {
    question: "$ABC$ სამკუთხედზე შემოხაზულ წრეწირს $A$ წვეროდან გავლებული მედიანის გაგრძელება $M$ წერტილში გადაკვეთს. იპოვეთ $BC$, თუ $AC = MC = 4$.",
    options: ["$4$", "$6$", "$4\\sqrt{2}$", "$2\\sqrt{2}$", "$3\\sqrt{2}$", "$8$"],
    correct: 2,
    solution: "ვთქვათ $K$ არის $BC$-ს შუა წერტილი. $AC = MC$, ამიტომ $\\angle CAM = \\angle CMA$, ხოლო $\\angle CMA = \\angle CBA$ (ერთსა და იმავე $AC$ რკალზე დაყრდნობილი ჩახაზული კუთხეები).<br><br>მაშინ $CAK$ და $CBA$ სამკუთხედები მსგავსია (საერთო კუთხე $C$): $CA^2 = CK \\cdot CB = \\dfrac{BC^2}{2}$.<br><br>$BC^2 = 32$, $BC = 4\\sqrt{2}$.<br><br><strong>პასუხი:</strong> გ) $4\\sqrt{2}$.",
    tags: [],
    area: "geometry",
    topics: ["inscribed-circum"],
    grade: 8,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  }
];
