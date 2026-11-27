quizData = [
// 1
{
  question: "$𝛼$-სა და $𝛽$-ს დასაშვები ყველა მნიშვნელობისათვის ჩამოთვლილთაგან რომლის ტოლია $\\frac{\\sin\\alpha + \\sin\\beta}{\\cos\\alpha + \\cos\\beta}$ გამოსახულების მნიშვნელობა?",
  options: ["$\\tan(\\alpha + \\beta)$", "$\\tan\\left(\\frac{\\alpha + \\beta}{2}\\right)$", "$\\tan\\alpha + \\tan\\beta$", "$\\tan\\left(\\frac{\\alpha + \\beta}{2}\\right) \\cdot \\cot\\left(\\frac{\\alpha - \\beta}{2}\\right)$", "$\\tan\\alpha \\cdot \\tan\\beta$", "ყველა წინა პასუხი მცდარია"],
  correct: 1,
  solution: "ჯამის ნამრავლად გარდაქმნით: $\\dfrac{2\\sin\\frac{\\alpha + \\beta}{2}\\cos\\frac{\\alpha - \\beta}{2}}{2\\cos\\frac{\\alpha + \\beta}{2}\\cos\\frac{\\alpha - \\beta}{2}} = \\text{tg}\\,\\dfrac{\\alpha + \\beta}{2}$.<br><br><strong>პასუხი:</strong> ბ) $\\tan\\left(\\frac{\\alpha + \\beta}{2}\\right)$.",
  tags: [],
  area: "algebra",
  topics: ["product-sum"],
  grade: 10,
  difficulty: 1,
  type: ["compute"],
  method: [],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},

// 2
{
  question: "$𝛼$-ს დასაშვები ყველა მნიშვნელობისათვის ჩამოთვლილთაგან რომლის ტოლია $\\frac{\\sin\\alpha + \\sin3\\alpha + \\sin5\\alpha}{\\cos\\alpha + \\cos3\\alpha + \\cos5\\alpha}$ გამოსახულების მნიშვნელობა?",
  options: ["$\\tan4\\alpha$", "$\\tan6\\alpha$", "$\\tan8\\alpha$", "$\\tan\\alpha$", "$\\tan3\\alpha$", "$\\tan5\\alpha$"],
  correct: 4,
  solution: "$\\sin\\alpha + \\sin 5\\alpha = 2\\sin 3\\alpha\\cos 2\\alpha$, $\\cos\\alpha + \\cos 5\\alpha = 2\\cos 3\\alpha\\cos 2\\alpha$.<br><br>$\\dfrac{\\sin 3\\alpha(2\\cos 2\\alpha + 1)}{\\cos 3\\alpha(2\\cos 2\\alpha + 1)} = \\text{tg}\\,3\\alpha$.<br><br><strong>პასუხი:</strong> ე) $\\tan3\\alpha$.",
  tags: [],
  area: "algebra",
  topics: ["product-sum"],
  grade: 10,
  difficulty: 1,
  type: ["compute"],
  method: [],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},

// 3
{
  question: "$a(x) = 3\\tan4x + 1$, $b(x) = 5|\\cot8x| + 1$, $c(x) = \\cos4x + 2$, $d(x) = 2|\\sin4x| + 1$ ოთხი ფუნქციიდან რომელ ორს აქვს ერთნაირი უმცირესი დადებითი პერიოდი?",
  options: ["$a(x)$ და $b(x)$", "$a(x)$ და $c(x)$", "$a(x)$ და $d(x)$", "$b(x)$ და $c(x)$", "$b(x)$ და $d(x)$", "$c(x)$ და $d(x)$"],
  correct: 2,
  solution: "$a(x)$: $\\text{tg}\\,4x$-ის პერიოდი $\\dfrac{\\pi}{4}$. $b(x)$: $|\\text{ctg}\\,8x|$ — $\\dfrac{\\pi}{8}$. $c(x)$: $\\cos 4x$ — $\\dfrac{\\pi}{2}$. $d(x)$: $|\\sin 4x|$ — $\\dfrac{\\pi}{4}$ (მოდული $\\sin$-ის პერიოდს ანახევრებს).<br><br>ერთნაირია $a$ და $d$.<br><br><strong>პასუხი:</strong> გ) $a(x)$ და $d(x)$.",
  tags: [],
  area: "algebra",
  topics: ["function-props"],
  grade: 10,
  difficulty: 1,
  type: ["compute"],
  method: ["absolute"],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},

// 4
{
  question: "წესიერი ექვსკუთხა პრიზმის $18$-ვე წიბო $1$-ის ტოლია. იპოვეთ მისი სრული ზედაპირის ფართობი.",
  options: ["$6 + 3\\sqrt{3}$", "$9\\sqrt{3}$", "$12$", "$15$", "$6 + 6\\sqrt{3}$", "$8$"],
  correct: 0,
  solution: "გვერდითი ზედაპირი: $6$ კვადრატი, ფართობი $6$. ფუძეები: ორი წესიერი ექვსკუთხედი, თითო $\\dfrac{3\\sqrt{3}}{2}$.<br><br>$6 + 3\\sqrt{3}$.<br><br><strong>პასუხი:</strong> ა) $6 + 3\\sqrt{3}$.",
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

// 5
{
  question: "მართკუთხა პარალელეპიპედის თითოეული წიბოს სიგრძის $10\\%$-ით შემცირებისას, მისი სრული ზედაპირის ფართობი შემცირდება ...",
  options: ["$9\\%$-ით", "$10\\%$-ით", "$11\\%$-ით", "$19\\%$-ით", "$21\\%$-ით", "არ შემცირდება"],
  correct: 3,
  solution: "წიბოები $0{,}9$-ჯერ მცირდება, ფართობები — $0{,}9^2 = 0{,}81$-ჯერ.<br><br>შემცირება: $19\\%$.<br><br><strong>პასუხი:</strong> დ) $19\\%$-ით.",
  tags: [],
  area: "solid",
  topics: ["prism","percent"],
  grade: 10,
  difficulty: 1,
  type: ["compute"],
  method: [],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},

// 6
{
  question: "$a(x) = 3\\tan4x + 1$, $b(x) = 5|\\cot8x| + 1$, $c(x) = \\cos4x + 2$, $d(x) = 2|\\sin4x| + 1$ ოთხი ფუნქციიდან რომელ ორს აქვს ერთნაირი მნიშვნელობათა სიმრავლე?",
  options: ["$a(x)$ და $b(x)$", "$a(x)$ და $c(x)$", "$a(x)$ და $d(x)$", "$b(x)$ და $c(x)$", "$b(x)$ და $d(x)$", "$c(x)$ და $d(x)$"],
  correct: 5,
  solution: "$a$: $\\mathbb{R}$. $b$: $[1; +\\infty)$. $c$: $\\cos 4x \\in [-1; 1]$, ამიტომ $[1; 3]$. $d$: $|\\sin 4x| \\in [0; 1]$, ამიტომ $[1; 3]$.<br><br><strong>პასუხი:</strong> ვ) $c(x)$ და $d(x)$.",
  tags: [],
  area: "algebra",
  topics: ["function-basics"],
  grade: 10,
  difficulty: 1,
  type: ["compute"],
  method: ["absolute"],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},

// 7
{
  question: "სავარაუდო პასუხებში ჩამოთვლილი ტოლობებიდან რომელია მცდარი?",
  options: [
    "$2\\sin\\alpha\\sin\\beta = \\cos(\\alpha - \\beta) - \\cos(\\alpha + \\beta)$",
    "$2\\cos\\alpha\\cos\\beta = \\cos(\\alpha - \\beta) + \\cos(\\alpha + \\beta)$",
    "$2\\sin\\alpha\\cos\\beta = \\sin(\\alpha + \\beta) + \\sin(\\alpha - \\beta)$",
    "$\\sin\\alpha + \\sin\\beta = 2\\sin\\left(\\frac{\\alpha + \\beta}{2}\\right) \\cos\\left(\\frac{\\alpha - \\beta}{2}\\right)$",
    "$\\cos\\alpha + \\cos\\beta = 2\\cos\\left(\\frac{\\alpha + \\beta}{2}\\right) \\cos\\left(\\frac{\\alpha - \\beta}{2}\\right)$",
    "$\\cos\\alpha - \\cos\\beta = 2\\sin\\left(\\frac{\\alpha + \\beta}{2}\\right) \\sin\\left(\\frac{\\alpha - \\beta}{2}\\right)$"
  ],
  correct: 5,
  solution: "სწორი ფორმულაა $\\cos\\alpha - \\cos\\beta = -2\\sin\\dfrac{\\alpha + \\beta}{2}\\sin\\dfrac{\\alpha - \\beta}{2}$ — ვარიანტ ვ-ში მინუს ნიშანი აკლია.<br><br>(მაგ. $\\alpha = 0$, $\\beta = \\pi$: მარცხნივ $2$, ვ-ს მარჯვენა მხარე $2\\sin\\frac{\\pi}{2}\\sin\\left(-\\frac{\\pi}{2}\\right) = -2$.)<br><br><strong>პასუხი:</strong> ვ) $\\cos\\alpha - \\cos\\beta = 2\\sin\\left(\\frac{\\alpha + \\beta}{2}\\right) \\sin\\left(\\frac{\\alpha - \\beta}{2}\\right)$.",
  tags: [],
  area: "algebra",
  topics: ["sum-formulas"],
  grade: 10,
  difficulty: 1,
  type: ["compute"],
  method: [],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},

// 8
{
  question: "გამოთვალეთ $\\frac{44(\\cos\\alpha - \\cos3\\alpha)}{\\sin2\\alpha \\cdot \\sin3\\alpha}$ გამოსახულების მნიშვნელობა, თუ $\\cos^2\\alpha = 0{,}8$.",
  options: ["$22$", "$33$", "$35$", "$36$", "$40$", "$55$"],
  correct: 4,
  solution: "$\\cos\\alpha - \\cos 3\\alpha = 2\\sin 2\\alpha\\sin\\alpha$, ამიტომ გამოსახულება $= \\dfrac{88\\sin\\alpha}{\\sin 3\\alpha} = \\dfrac{88}{3 - 4\\sin^2\\alpha}$.<br><br>$\\sin^2\\alpha = 0{,}2$: $\\dfrac{88}{3 - 0{,}8} = \\dfrac{88}{2{,}2} = 40$.<br><br><strong>პასუხი:</strong> ე) $40$.",
  tags: [],
  area: "algebra",
  topics: ["trig-eq","sum-formulas","product-sum"],
  grade: 10,
  difficulty: 1,
  type: ["compute"],
  method: [],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},

// 9
{
  question: "$ABC$ სამკუთხედის $A, B$ და $C$ წვეროებიდან სამკუთხედის არაგადამკვეთ $\\omega$ სიბრტყემდე მანძილები შესაბამისად $5$-ის, $12$-ისა და $7$-ის ტოლია. იპოვეთ მანძილი $\\omega$ სიბრტყემდე სამკუთხედის $BM$ მედიანის შუაწერტილიდან.",
  options: ["$7$", "$8$", "$9$", "$10$", "$11$", "$12$"],
  correct: 2,
  solution: "$M$ ($AC$-ს შუაწერტილი) სიბრტყიდან $\\dfrac{5 + 7}{2} = 6$-ითაა დაშორებული.<br><br>$BM$-ის შუაწერტილი: $\\dfrac{12 + 6}{2} = 9$.<br><br><strong>პასუხი:</strong> გ) $9$.",
  tags: [],
  area: "geometry",
  topics: ["cevians"],
  grade: 10,
  difficulty: 1,
  type: ["compute"],
  method: [],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},

// 10
{
  question: "მართი პრიზმის სიმაღლე $2\\sqrt{5}$-ის ტოლია. ზედა ფუძის შიგნით მდებარე რაღაც წერტილი ქვედა ფუძის ყველა გვერდიდან თანაბრადაა დაშორებული. ზედა ფუძის შიგნით მდებარე სხვა რაღაც წერტილი კი ქვედა ფუძის ყველა წვეროდანაა თანაბრად დაშორებული. იპოვეთ პრიზმის დიაგონალი, თუ მისი ფუძე $6$-ისა და $10$-ის ტოლი ფუძეების მქონე ტრაპეციაა.",
  options: ["$9$", "$10$", "$11$", "$12$", "$13$", "$14$"],
  correct: 3,
  solution: "პირველი წერტილის გეგმილი ფუძის ყველა გვერდიდან თანაბრადაა დაშორებული — ტრაპეციაში წრეწირი ჩაიხაზება: ფერდების ჯამი $6 + 10 = 16$. მეორე წერტილის გამო მის გარშემო წრეწირი შემოიხაზება — ტრაპეცია ტოლფერდაა, ფერდები $8$.<br><br>ტრაპეციის სიმაღლე $\\sqrt{64 - 4} = \\sqrt{60}$, დიაგონალის კვადრატი $8^2 + 60 = 124$.<br><br>პრიზმის დიაგონალი: $\\sqrt{124 + 20} = 12$.<br><br><strong>პასუხი:</strong> დ) $12$.",
  tags: [],
  area: "geometry",
  topics: ["trapezoid","prism"],
  grade: 10,
  difficulty: 2,
  type: ["compute"],
  method: [],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},

// 11
{
  question: "ჩამოთვლილთაგან რომლის ტოლია $\\sqrt{1 + \\sin\\alpha} + \\sqrt{1 - \\sin\\alpha}$ გამოსახულების მნიშვნელობა ნებისმიერი $\\alpha \\in (90^{\\circ}; 180^{\\circ})$-თვის.",
  options: [
    "$2\\cos\\frac{\\alpha}{2}$",
    "$2\\sin\\frac{\\alpha}{2}$",
    "$-2\\cos\\frac{\\alpha}{2}$",
    "$-2\\sin\\frac{\\alpha}{2}$",
    "$2$",
    "$\\sqrt{2}$"
  ],
  correct: 1,
  solution: "$1 \\pm \\sin\\alpha = \\left(\\sin\\dfrac{\\alpha}{2} \\pm \\cos\\dfrac{\\alpha}{2}\\right)^2$. $\\dfrac{\\alpha}{2} \\in (45^\\circ; 90^\\circ)$, ამიტომ $\\sin\\dfrac{\\alpha}{2} > \\cos\\dfrac{\\alpha}{2} > 0$.<br><br>$\\left(\\sin\\dfrac{\\alpha}{2} + \\cos\\dfrac{\\alpha}{2}\\right) + \\left(\\sin\\dfrac{\\alpha}{2} - \\cos\\dfrac{\\alpha}{2}\\right) = 2\\sin\\dfrac{\\alpha}{2}$.<br><br><strong>პასუხი:</strong> ბ) $2\\sin\\frac{\\alpha}{2}$.",
  tags: [],
  area: "algebra",
  topics: ["product-sum"],
  grade: 10,
  difficulty: 2,
  type: ["compute"],
  method: [],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},

// 12
{
  question: "$𝛼$-ს ყველა დასაშვები მნიშვნელობისათვის $\\tan2\\alpha \\cdot \\tan\\alpha$ ნამრავლი ${\\frac{\\tan2\\alpha}{\\tan\\alpha}}$ შეფარდებაზე ...",
  options: [
    "$2$-ით ნაკლებია",
    "$1$-ით მეტია",
    "$3$-ჯერ ნაკლებია",
    "$4$-ჯერ მეტია",
    "$\\tan\\alpha$-თი ნაკლებია",
    "$\\tan\\alpha$-ჯერ მეტია"
  ],
  correct: 0,
  solution: "$t = \\text{tg}\\,\\alpha$: $\\text{tg}\\,2\\alpha \\cdot t - \\dfrac{\\text{tg}\\,2\\alpha}{t} = \\text{tg}\\,2\\alpha \\cdot \\dfrac{t^2 - 1}{t} = \\dfrac{2t}{1 - t^2} \\cdot \\dfrac{t^2 - 1}{t} = -2$.<br><br>ნამრავლი შეფარდებაზე $2$-ით ნაკლებია.<br><br><strong>პასუხი:</strong> ა) $2$-ით ნაკლებია.",
  tags: [],
  area: "algebra",
  topics: ["trig-identities"],
  grade: 10,
  difficulty: 2,
  type: ["compute"],
  method: [],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},

// 13
{
  question: "იპოვეთ $6\\sin x \\cdot \\cos x + 9\\cos^2 x + \\sin^2 x$ გამოსახულების მაქსიმალური მნიშვნელობა.",
  options: ["$4\\sqrt{5}$", "$9$", "$10$", "$12$", "$15$", "$16$"],
  correct: 2,
  solution: "$6\\sin x\\cos x = 3\\sin 2x$, $9\\cos^2 x + \\sin^2 x = 5 + 4\\cos 2x$.<br><br>$3\\sin 2x + 4\\cos 2x + 5 \\leq \\sqrt{9 + 16} + 5 = 10$.<br><br><strong>პასუხი:</strong> გ) $10$.",
  tags: [],
  area: "algebra",
  topics: ["max-min"],
  grade: 10,
  difficulty: 2,
  type: ["compute"],
  method: [],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},

// 14
{
  question: "მართი სამკუთხა პრიზმის ფუძის ორი გვერდის შუაწერტილებზე გავლებულია ორი სიბრტყე. ერთი მათგანი ფუძისადმი დახრილია $\\alpha$ კუთხით და გადაკვეთს ორ გვერდით წიბოს, მეორე კი ფუძისადმი დახრილია $\\beta$ კუთხით და გადაკვეთს ერთ გვერდით წიბოს. ამ სიბრტყეებით პრიზმის ზედაპირთან კვეთაში მიღებული ოთხკუთხედი და სამკუთხედი ტოლდიდია. ჩამოთვლილთაგან რომელი ტოლობაა ჭეშმარიტი?",
  options: [
    "$\\cos\\alpha = 2\\cos\\beta$",
    "$\\cos\\alpha = \\cos2\\beta$",
    "$\\cos\\alpha = 3\\cos\\beta$",
    "$\\cos\\alpha = \\cos3\\beta$",
    "$\\cos\\alpha = 4\\cos\\beta$",
    "$\\cos\\alpha = \\cos4\\beta$"
  ],
  correct: 2,
  solution: "ორივე სიბრტყე გადის ფუძის შუახაზზე, რომელიც ფუძეს ყოფს $\\dfrac{S}{4}$ ფართობის სამკუთხედად და $\\dfrac{3S}{4}$ ფართობის ტრაპეციად.<br><br>ერთ წიბოს გადამკვეთი სიბრტყის კვეთა (სამკუთხედი) გეგმილდება პატარა სამკუთხედზე: მისი ფართობი $\\dfrac{S/4}{\\cos\\beta}$. ორი წიბოს გადამკვეთისა (ოთხკუთხედი) — ტრაპეციაზე: $\\dfrac{3S/4}{\\cos\\alpha}$.<br><br>ტოლობიდან: $\\cos\\alpha = 3\\cos\\beta$.<br><br><strong>პასუხი:</strong> გ) $\\cos\\alpha = 3\\cos\\beta$.",
  tags: [],
  area: "solid",
  topics: ["prism"],
  grade: 10,
  difficulty: 2,
  type: ["compute"],
  method: [],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},

// 15
{
  question: "წესიერი $8$-კუთხა პრიზმის უმცირესი სიგრძის დიაგონალსა და მისი ფუძის უდიდესი სიგრძის დიაგონალს ტოლი სიგრძეები აქვთ. იპოვეთ პრიზმის გვერდითი წიბოსა და ფუძის წიბოს სიგრძეთა კვადრატების შეფარდება.",
  options: ["$1$", "$\\sqrt{2}$", "$\\sqrt{3}$", "$3$", "$2 + \\sqrt{2}$", "$3 + \\sqrt{3}$"],
  correct: 4,
  solution: "ფუძის უდიდესი დიაგონალი $2R$-ია, უმცირესი (ერთის გამოტოვებით) — $2R\\sin 45^\\circ = R\\sqrt{2}$. პრიზმის უმცირესი დიაგონალი: $h^2 + 2R^2 = 4R^2$, $h^2 = 2R^2$.<br><br>ფუძის წიბო: $a^2 = 4R^2\\sin^2 22{,}5^\\circ = 2R^2(1 - \\cos 45^\\circ) = R^2(2 - \\sqrt{2})$.<br><br>$\\dfrac{h^2}{a^2} = \\dfrac{2}{2 - \\sqrt{2}} = 2 + \\sqrt{2}$.<br><br><strong>პასუხი:</strong> ე) $2 + \\sqrt{2}$.",
  tags: [],
  area: "solid",
  topics: ["prism"],
  grade: 10,
  difficulty: 2,
  type: ["compute"],
  method: [],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},

// 16
{
  question: "ცნობილია $\\alpha$ ისეთი რიცხვია, რომ $\\sin2\\alpha$, $\\sin7\\alpha$ და $\\sin12\\alpha$ არანულოვანი რაციონალური რიცხვებია. შემდეგი სამი დებულებიდან რომელია ჭეშმარიტი?\n$(A)$ ყველა ასეთი $\\alpha$-სთვის $\\cos5\\alpha$ აუცილებლად რაციონალური რიცხვია.\n$(B)$ ყველა ასეთი $\\alpha$-სთვის $\\cos5\\alpha$ აუცილებლად ირაციონალური რიცხვია.\n$(C)$ ზოგიერთი ასეთი $\\alpha$-სთვის $\\cos5\\alpha$ რაციონალური რიცხვია, ზოგიერთისთის კი — ირაციონალური.",
  options: ["არცერთი", "მხოლოდ $A$", "მხოლოდ $B$", "მხოლოდ $C$", "მხოლოდ $A$ და $C$", "მხოლოდ $B$ და $C$"],
  correct: 1,
  solution: "$\\sin 2\\alpha + \\sin 12\\alpha = 2\\sin 7\\alpha\\cos 5\\alpha$, ამიტომ $\\cos 5\\alpha = \\dfrac{\\sin 2\\alpha + \\sin 12\\alpha}{2\\sin 7\\alpha}$ — რაციონალური რიცხვების შეფარდება.<br><br>$\\cos 5\\alpha$ ყოველთვის რაციონალურია: ჭეშმარიტია მხოლოდ $A$.<br><br><strong>პასუხი:</strong> ბ) მხოლოდ $A$.",
  tags: [],
  area: "algebra",
  topics: ["sum-formulas"],
  grade: 10,
  difficulty: 2,
  type: ["compute"],
  method: [],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},

// 17
{
  question: "ჩამოთვლილთაგან რომლის ტოლია $\\sin10^{\\circ} + \\sin20^{\\circ} + \\sin30^{\\circ} + \\sin40^{\\circ} + \\sin50^{\\circ}$ ჯამი?",
  options: [
    "$\\frac{\\sin25^{\\circ}}{2\\sin5^{\\circ}}$",
    "$\\frac{5\\cos25^{\\circ}}{2}$",
    "$5\\sin25^{\\circ}$",
    "$\\frac{\\cos25^{\\circ}}{\\cos5^{\\circ}}$",
    "$\\frac{1}{2} + \\frac{\\cos25^{\\circ}}{\\cos5^{\\circ}}$",
    "$\\frac{1}{2} + \\frac{\\sqrt{2}}{2} + \\frac{\\sqrt{3}}{2}$"
  ],
  correct: 0,
  solution: "გავამრავლოთ ჯამი $2\\sin 5^\\circ$-ზე: $2\\sin 5^\\circ\\sin(10k)^\\circ = \\cos(10k - 5)^\\circ - \\cos(10k + 5)^\\circ$. ჯამი ტელესკოპურად იკვეცება: $\\cos 5^\\circ - \\cos 55^\\circ = 2\\sin 30^\\circ\\sin 25^\\circ = \\sin 25^\\circ$.<br><br>ჯამი $= \\dfrac{\\sin 25^\\circ}{2\\sin 5^\\circ}$.<br><br><strong>პასუხი:</strong> ა) $\\frac{\\sin25^{\\circ}}{2\\sin5^{\\circ}}$.",
  tags: [],
  area: "algebra",
  topics: ["product-sum"],
  grade: 10,
  difficulty: 2,
  type: ["compute"],
  method: [],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},

// 18
{
  question: "ჩამოთვლილთაგან რომელი $f(x)$ ფუნქციისთვის არ სრულდება $f(x + y) \\cdot f(x - y) = f^2(x) - f^2(y)$ ტოლობა $x$ და $y$ ცვლადების ყველა დასაშვები მნიშვნელობისთვის? $f(x)=$...",
  options: ["$x$", "$2x$", "$-x$", "$\\cos x$", "$\\sin x$", "$-3\\sin x$"],
  correct: 3,
  solution: "$\\sin(x + y)\\sin(x - y) = \\sin^2 x - \\sin^2 y$ — იგივეობაა (ასევე $k\\sin x$-ისთვის). $kx$-ისთვის: $k^2(x^2 - y^2)$ — სრულდება.<br><br>$\\cos(x + y)\\cos(x - y) = \\cos^2 x - \\sin^2 y$, რაც $\\cos^2 x - \\cos^2 y$-ს არ უდრის (მაგ. $x = y = 0$: $1 \\neq 0$).<br><br><strong>პასუხი:</strong> დ) $\\cos x$.",
  tags: [],
  area: "algebra",
  topics: ["trig-identities"],
  grade: 10,
  difficulty: 3,
  type: ["compute"],
  method: [],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},

// 19
{
  question: "პარალელეპიპედის $6$-ვე წახნაგი წარმოადგენს $2$-ის ტოლი გვერდისა და $60^{\\circ}$-ის ტოლი კუთხის მქონე რომბს. თითოეულ გვერდით წიბოზე თითო $M$, $N$, $K$ და $T$ წერტილი ისეა აღებული, რომ ისინი გვერდითი წიბოების მართობულ ერთ სიბრტყეში მდებარეობენ. იპოვეთ $MNKT$ ოთხკუთხედის ფართობი.",
  options: ["$2$", "$2\\sqrt{2}$", "$2\\sqrt{3}$", "$3$", "$3\\sqrt{2}$", "$3\\sqrt{3}$"],
  correct: 1,
  solution: "პარალელეპიპედის ყველა წიბო $2$-ია და წახნაგების ყველა კუთხე $60^\\circ$ — მისი მოცულობა $V = a^3\\sqrt{1 - 3\\cos^2 60^\\circ + 2\\cos^3 60^\\circ} = 8\\sqrt{\\dfrac{1}{2}} = 4\\sqrt{2}$.<br><br>გვერდითი წიბოს მართობული კვეთა $MNKT$ და გვერდითი წიბო: $V = S_{MNKT} \\cdot 2$.<br><br>$S_{MNKT} = 2\\sqrt{2}$.<br><br><strong>პასუხი:</strong> ბ) $2\\sqrt{2}$.",
  tags: [],
  area: "solid",
  topics: ["prism","rhombus-rect-sq"],
  grade: 10,
  difficulty: 3,
  type: ["compute"],
  method: [],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},

// 20
{
  question: "პარალელეპიპედის ზედა ფუძის ერთ-ერთი წვერო ქვედა ფუძის ოთხივე გვერდიდან $5$-ის ტოლი მანძილითაა დაშორებული. იპოვეთ პარალელეპიპედის სრული ზედაპირის ფართობი, თუ ფუძის დიაგონალების სიგრძეები $6$-ისა და $8$-ის ტოლია.",
  options: ["$132$", "$136$", "$140$", "$144$", "$148$", "$152$"],
  correct: 4,
  solution: "წვეროს გეგმილი ფუძის ოთხივე გვერდიდან თანაბრადაა დაშორებული, ამიტომ ფუძე — პარალელოგრამი, რომელშიც წრეწირი ჩაიხაზება — რომბია: გვერდი $\\sqrt{9 + 16} = 5$, ფართობი $\\dfrac{6 \\cdot 8}{2} = 24$.<br><br>ეს წვერო ორ გვერდით წახნაგს ეკუთვნის, მათი სიმაღლეები (მანძილი წვეროდან ქვედა წიბომდე) $5$-ია: თითოეულის ფართობი $5 \\cdot 5 = 25$. მოპირდაპირე წახნაგები ტოლია.<br><br>$4 \\cdot 25 + 2 \\cdot 24 = 148$.<br><br><strong>პასუხი:</strong> ე) $148$.",
  tags: [],
  area: "solid",
  topics: ["prism"],
  grade: 10,
  difficulty: 3,
  type: ["compute"],
  method: [],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},

// 21
{
  question: "ჩამოთვლილთაგან რომელი განტოლებით მოცემული წრფე კვეთს $y = \\sin x$, $y = \\frac{\\sin x + |\\sin x|}{2}$, $y = \\sqrt{\\sin^2 x}$ და $y = \\sqrt{\sinx}^2$ ოთხი ფუნქციის გრაფიკიდან ზუსტად სამს?",
  options: ["$y = 0{,}5$", "$y = 2$", "$y = -0{,}5$", "$x = 0{,}5\\pi$", "$x = 0{,}7\\pi$", "$x = 1{,}2\\pi$"],
  correct: 5,
  solution: "$y = (\\sqrt{\\sin x})^2$ განსაზღვრულია მხოლოდ იქ, სადაც $\\sin x \\geq 0$. დანარჩენი სამი ყველგან განსაზღვრულია.<br><br>$x = 1{,}2\\pi$-ზე $\\sin x < 0$: ვერტიკალური წრფე კვეთს სამ გრაფიკს და არა მეოთხეს.<br><br>($y = 0{,}5$, $x = 0{,}5\\pi$, $x = 0{,}7\\pi$ ოთხივეს კვეთს; $y = -0{,}5$ — მხოლოდ ერთს; $y = 2$ — არცერთს.)<br><br><strong>პასუხი:</strong> ვ) $x = 1{,}2\\pi$.",
  tags: [],
  area: "algebra",
  topics: ["trig-eq","cross-sections"],
  grade: 10,
  difficulty: 3,
  type: ["graph"],
  method: ["absolute"],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},

// 22
{
  question: "იპოვეთ $y = \\sin(|x| - \\frac{\\pi}{5})$ ფუნქციის გრაფიკის $Ox$ ღერძთან გადაკვეთის წერტილებიდან ორ უახლოესს შორის მანძილი.",
  options: ["$\\frac{2\\pi}{5}$", "$\\frac{\\pi}{10}$", "$\\frac{\\pi}{5}$", "$\\frac{\\pi}{2}$", "$\\frac{2\\pi}{3}$", "$\\pi$"],
  correct: 0,
  solution: "ნულები: $|x| - \\dfrac{\\pi}{5} = k\\pi$, ანუ $|x| = \\dfrac{\\pi}{5} + k\\pi$, $k \\geq 0$: $\\pm\\dfrac{\\pi}{5}, \\pm\\dfrac{6\\pi}{5}, \\ldots$<br><br>უახლოესია $-\\dfrac{\\pi}{5}$ და $\\dfrac{\\pi}{5}$: მანძილი $\\dfrac{2\\pi}{5}$ (დანარჩენ მეზობლებს შორის $\\pi$).<br><br><strong>პასუხი:</strong> ა) $\\frac{2\\pi}{5}$.",
  tags: [],
  area: "algebra",
  topics: ["trig-identities"],
  grade: 10,
  difficulty: 3,
  type: ["graph"],
  method: [],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},

// 23
{
  question: "რამდენ ცალ არედ გაიყოფა მართკუთხა საკოორდინატო სიბრტყის $\\frac{\\pi}{6} \\leq x \\leq \\frac{\\pi}{3}$ პირობით განსაზღვრული ზოლი $y = \\sin x$, $y = \\tan x$ და $y = 1$ ფუნქციების გრაფიკებით?",
  options: ["$8$", "$7$", "$6$", "$5$", "$4$", "$3$"],
  correct: 3,
  solution: "ზოლში $\\sin x < \\text{tg}\\,x$ და $\\sin x < 1$ — $\\sin$-ის გრაფიკი სხვებს არ კვეთს. $\\text{tg}\\,x$ და $y = 1$ ერთხელ იკვეთება, $x = \\dfrac{\\pi}{4}$-ზე.<br><br>ზოლი იყოფა $1 + 3 + 1 = 5$ ნაწილად (ერთი + ყოველი წირი + ყოველი გადაკვეთა).<br><br><strong>პასუხი:</strong> დ) $5$.",
  tags: [],
  area: "algebra",
  topics: ["trig-ineq","divisibility","line-circle-eq"],
  grade: 10,
  difficulty: 3,
  type: ["compute"],
  method: [],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},

// 24
{
  question: "რომელი პარალელეპიპედებისთვისაა შემდეგი დებულება სამართლიანი: „პარალელეპიპედის $4$-ვე დიაგონალის სიგრძეების კვადრატების ჯამი $12$-ვე წიბოს სიგრძეების კვადრატების ჯამის ტოლია“?",
  options: [
    "მხოლოდ კუბისთვის",
    "მხოლოდ თუ პარალელეპიპედის გვერდითი წახნაგები კვადრატებია",
    "მხოლოდ მართკუთხა პარალელეპიპედისთვის",
    "მხოლოდ მართი პარალელეპიპედისთვის",
    "მხოლოდ თუ პარალელეპიპედის ფუძეები რომბებია",
    "ნებისმიერი პარალელეპიპედისთვის"
  ],
  correct: 5,
  solution: "ვექტორებით: დიაგონალებია $\\vec{a} + \\vec{b} + \\vec{c}$, $\\vec{a} + \\vec{b} - \\vec{c}$, $\\vec{a} - \\vec{b} + \\vec{c}$, $-\\vec{a} + \\vec{b} + \\vec{c}$. კვადრატების ჯამში შერეული წევრები ბათილდება და რჩება $4(a^2 + b^2 + c^2)$ — ზუსტად $12$ წიბოს კვადრატების ჯამი.<br><br>ეს ნებისმიერი პარალელეპიპედისთვის სრულდება.<br><br><strong>პასუხი:</strong> ვ) ნებისმიერი პარალელეპიპედისთვის.",
  tags: [],
  area: "solid",
  topics: ["prism"],
  grade: 10,
  difficulty: 3,
  type: ["compute"],
  method: [],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},

// 25
{
  question: "$ABCDA_1B_1C_1D_1$ მართი პარალელეპიპედის ფუძის გვერდების სიგრძეებია $AB = 3$ და $AD = 5$, სიმაღლე $AA_1 = 4$. ჩამოთვლილთაგან რომლის ტოლი შეიძლება იყოს პარალელეპიპედის $A_1C$ და $B_1D$ დიაგონალებს შორის მახვილი კუთხის კოსინუსი?",
  options: ["$0{,}4$", "$0{,}5$", "$0{,}6$", "$0{,}7$", "$0{,}8$", "$0{,}9$"],
  correct: 3,
  solution: "$\\vec{u} = \\vec{AB}$, $\\vec{v} = \\vec{AD}$, $\\vec{w} = \\vec{AA_1}$ ($\\vec{w} \\perp \\vec{u}, \\vec{v}$), $p = \\vec{u} \\cdot \\vec{v} \\in (-15; 15)$. $\\vec{A_1C} = \\vec{u} + \\vec{v} - \\vec{w}$, $\\vec{B_1D} = \\vec{v} - \\vec{u} - \\vec{w}$.<br><br>$\\vec{A_1C} \\cdot \\vec{B_1D} = 25 + 16 - 9 = 32$, $|A_1C|^2 = 50 + 2p$, $|B_1D|^2 = 50 - 2p$.<br><br>$\\cos\\varphi = \\dfrac{32}{\\sqrt{2500 - 4p^2}} \\in [0{,}64; 0{,}8)$. ჩამოთვლილთაგან შესაძლებელია $0{,}7$.<br><br><strong>პასუხი:</strong> დ) $0{,}7$.",
  tags: [],
  area: "prob-stats",
  topics: ["combinatorics","prism","acute-trig"],
  grade: 10,
  difficulty: 3,
  type: ["compute"],
  method: [],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
}
];
