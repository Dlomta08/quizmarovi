quizData = [
// 1
{
  question: "იპოვეთ $\\left[2^{\\frac{4}{3}} + 2^{\\frac{1}{3}}\\right]$. (აქ $[\\ldots ]$ მთელი ნაწილია)",
  options: ["$1$", "$2$", "$3$", "$4$", "$5$", "$6$"],
  correct: 2,
  solution: "$2^{\\frac{4}{3}} + 2^{\\frac{1}{3}} = 2^{\\frac{1}{3}}(2 + 1) = 3\\sqrt[3]{2}$. $3\\sqrt[3]{2} = \\sqrt[3]{54}$, ხოლო $27 < 54 < 64$.<br><br>მთელი ნაწილი $3$.<br><br><strong>პასუხი:</strong> გ) $3$.",
  tags: [],
  area: "algebra",
  topics: ["integer-part"],
  grade: 9,
  difficulty: 1,
  type: ["compute"],
  method: [],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},

// 2
{
  question: "იპოვეთ $a_n = n^2 - 8n + 199$ მიმდევრობის უმცირესი წევრი.",
  options: ["$a_1$", "$a_2$", "$a_3$", "$a_4$", "$a_5$", "$a_6$"],
  correct: 3,
  solution: "$a_n = (n - 4)^2 + 183$, უმცირესია $n = 4$-ზე.<br><br><strong>პასუხი:</strong> დ) $a_4$.",
  tags: [],
  area: "algebra",
  topics: ["quadratic-func","max-min"],
  grade: 9,
  difficulty: 1,
  type: ["compute"],
  method: [],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},

// 3
{
  question: "იპოვეთ წესიერ $n$-კუთხედში ჩახაზული და მასზე შემოხაზული წრეწირების რადიუსების შეფარდება.",
  options: ["$\\sin\\frac{360°}{n}$", "$\\cos\\frac{360°}{n}$", "$\\operatorname{tg}\\frac{180°}{n}$", "$\\operatorname{ctg}\\frac{180°}{n}$", "$\\sin\\frac{180°}{n}$", "$\\cos\\frac{180°}{n}$"],
  correct: 5,
  solution: "ცენტრი, გვერდის შუაწერტილი და წვერო მართკუთხა სამკუთხედს ქმნის, ცენტრთან კუთხით $\\dfrac{180^\\circ}{n}$: $r = R\\cos\\dfrac{180^\\circ}{n}$.<br><br><strong>პასუხი:</strong> ვ) $\\cos\\frac{180°}{n}$.",
  tags: [],
  area: "geometry",
  topics: ["inscribed-circum"],
  grade: 9,
  difficulty: 1,
  type: ["compute"],
  method: [],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},

// 4
{
  question: "იპოვეთ სექტორის ფართობი, თუ რადიუსი $1$-ის ტოლია და ცენტრალური კუთხის რადიანული ზომა $0{,}1$.",
  options: ["$0{,}01$", "$0{,}05$", "$0{,}1$", "$0{,}01\\pi$", "$0{,}05\\pi$", "$0{,}1\\pi$"],
  correct: 1,
  solution: "$S = \\dfrac{1}{2}r^2\\alpha = \\dfrac{1}{2} \\cdot 1 \\cdot 0{,}1 = 0{,}05$.<br><br><strong>პასუხი:</strong> ბ) $0{,}05$.",
  tags: [],
  area: "geometry",
  topics: ["circle-angles","circle-segments"],
  grade: 9,
  difficulty: 1,
  type: ["compute"],
  method: [],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},

// 5
{
  question: "წესიერი სამკუთხედის ფართობია $3\\sqrt{3}$. იპოვეთ ამ სამკუთხედზე შემოხაზული წრის ფართობი.",
  options: ["$2\\pi$", "$2\\sqrt{2}\\pi$", "$3\\pi$", "$2\\sqrt{3}\\pi$", "$4\\pi$", "$3\\sqrt{2}\\pi$"],
  correct: 4,
  solution: "$\\dfrac{\\sqrt{3}}{4}a^2 = 3\\sqrt{3}$, $a^2 = 12$. $R = \\dfrac{a}{\\sqrt{3}}$, $R^2 = 4$.<br><br>წრის ფართობი $4\\pi$.<br><br><strong>პასუხი:</strong> ე) $4\\pi$.",
  tags: [],
  area: "geometry",
  topics: ["circle-length-area","regular-polygon","inscribed-circum"],
  grade: 9,
  difficulty: 1,
  type: ["compute"],
  method: [],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},

// 6
{
  question: "იპოვეთ $1$-ზე მეტი უმცირესი ნატურალური $n$ რიცხვი, რომლისთვისაც სრულდება შემდეგი სადარობები: <br><br> $n ≡ 1 (mod 5) \\quad n ≡ 1 (mod 7) \\quad n ≡ 1 (mod 11)$",
  options: ["$386$", "$368$", "$683$", "$638$", "$863$", "$836$"],
  correct: 0,
  solution: "$n - 1$ იყოფა $5$-ზე, $7$-ზე და $11$-ზე, ანუ $385$-ზე. $1$-ზე მეტი უმცირესი: $n = 386$.<br><br><strong>პასუხი:</strong> ა) $386$.",
  tags: [],
  area: "algebra",
  topics: ["divisibility","linear-ineq"],
  grade: 9,
  difficulty: 1,
  type: ["compute"],
  method: [],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},

// 7
{
  question: "ჩამოთვლილთაგან, რომელი გამოსახულება მიიღება $\\frac{\\sqrt[7]{x^2y^5} - \\sqrt[7]{x^3y^3} - \\sqrt[7]{x^4y^2}}{\\sqrt[7]{xy^3} - \\sqrt[7]{x^2y} - \\sqrt[7]{x^3}}$ წილადის შეკვეცით?",
  options: ["$\\sqrt[7]{y^{3}}$", "$\\sqrt[7]{xy^{2}}$", "$xy^{2}$", "$\\sqrt[7]{x^{3}}$", "$\\sqrt[7]{xy^{2}} − \\sqrt[7]{xy}$", "ყველა წინა პასუხი მცდარია"],
  correct: 1,
  solution: "$u = \\sqrt[7]{x}$, $v = \\sqrt[7]{y}$. მრიცხველი $u^2v^2(v^3 - uv - u^2)$, მნიშვნელი $u(v^3 - uv - u^2)$.<br><br>შეკვეცის შემდეგ $uv^2 = \\sqrt[7]{xy^2}$.<br><br><strong>პასუხი:</strong> ბ) $\\sqrt[7]{xy^{2}}$.",
  tags: [],
  area: "algebra",
  topics: ["nth-roots"],
  grade: 9,
  difficulty: 1,
  type: ["compute"],
  method: [],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},

// 8
{
  question: "ჩამოთვლილთაგან, რომელი სისტემის ამოხსნით მიიღება ყველა ისეთი $(a; b; c)$ სამეული, რომელთათვისაც $ax^{2} − bx + c = 0$ განტოლებას ექნება ორი განსხვავებული უარყოფითი $x_{1}$ და $x_{2}$ ამონახსნი? (სავარაუდო პასუხებში $D = b^{2} − 4ac$)",
  options: ["$\\begin{cases} D > 0 \\\\ c > 0 \\\\ b < 0 \\end{cases}$", "$\\begin{cases} aD > 0 \\\\ bD < 0 \\\\ cD > 0 \\end{cases}$", "$\\begin{cases} D > 0 \\\\ ac < 0 \\\\ bc > 0 \\end{cases}$", "$\\begin{cases} D > 0 \\\\ ac > 0 \\\\ ab < 0 \\end{cases}$", "$\\begin{cases} a > 0 \\\\ b > 0 \\\\ c > 0 \\end{cases}$", "$\\begin{cases} ab > 0 \\\\ ac > 0 \\\\ bc > 0 \\end{cases}$"],
  correct: 3,
  solution: "ორი განსხვავებული ფესვი: $D > 0$. ორივე უარყოფითია, როცა ნამრავლი $\\dfrac{c}{a} > 0$ და ჯამი $\\dfrac{b}{a} < 0$, ანუ $ac > 0$, $ab < 0$.<br><br><strong>პასუხი:</strong> დ) $\\begin{cases} D > 0 \\\\ ac > 0 \\\\ ab < 0 \\end{cases}$.",
  tags: [],
  area: "algebra",
  topics: ["quadratic-eq"],
  grade: 9,
  difficulty: 1,
  type: ["solve"],
  method: [],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},

// 9
{
  question: "ორი წრის საერთო ქორდით ამ წრეებში მოჭიმულია $90°$-იანი და $120°$-იანი რკალები. იპოვეთ წრეების ფართობების შეფარდება.",
  options: ["$\\frac{1}{2}$", "$\\frac{1}{\\sqrt{2}}$", "$\\frac{\\sqrt{2}}{\\sqrt{3}}$", "$\\frac{1}{\\sqrt{3}}$", "$\\frac{2}{3}$", "$\\frac{1}{3}$"],
  correct: 4,
  solution: "ქორდა $c$: $r_1 = \\dfrac{c}{2\\sin 45^\\circ}$, $r_2 = \\dfrac{c}{2\\sin 60^\\circ}$, ამიტომ $r_1^2 = \\dfrac{c^2}{2}$, $r_2^2 = \\dfrac{c^2}{3}$.<br><br>ფართობების შეფარდება $\\dfrac{1/3}{1/2} = \\dfrac{2}{3}$.<br><br><strong>პასუხი:</strong> ე) $\\frac{2}{3}$.",
  tags: [],
  area: "geometry",
  topics: ["circle-angles","area-ratios","chords-tangents"],
  grade: 9,
  difficulty: 1,
  type: ["compute"],
  method: [],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},

// 10
{
  question: "გადამკვეთი ორი წრის საერთო ქორდის სიგრძე $6$-ის ტოლია და ამ ქორდით წრეებში მოჭიმულია $90°$-იანი და $120°$-იანი რკალები. იპოვეთ ამ წრეების თანაკვეთის ფართობი, თუ ცენტრების შემაერთებელი მონაკვეთი გადაკვეთს საერთო ქორდას.",
  options: ["$8{,}5\\pi − 9 − 3\\sqrt{3}$", "$8\\pi − 12$", "$8{,}5\\pi − 4\\sqrt{3}$", "$8\\pi − 12 − 4\\sqrt{3}$", "$8{,}5\\pi − 16$", "$8\\pi − 8\\sqrt{3}$"],
  correct: 0,
  solution: "$r_1^2 = \\dfrac{36}{2} = 18$, $r_2^2 = \\dfrac{36}{3} = 12$. ცენტრები ქორდის სხვადასხვა მხარესაა, ამიტომ თანაკვეთა ორი სეგმენტისგან შედგება.<br><br>$90^\\circ$-იანი სეგმენტი: $\\dfrac{18}{2}\\left(\\dfrac{\\pi}{2} - 1\\right) = 4{,}5\\pi - 9$. $120^\\circ$-იანი: $\\dfrac{12}{2}\\left(\\dfrac{2\\pi}{3} - \\dfrac{\\sqrt{3}}{2}\\right) = 4\\pi - 3\\sqrt{3}$.<br><br>ჯამი $8{,}5\\pi - 9 - 3\\sqrt{3}$.<br><br><strong>პასუხი:</strong> ა) $8{,}5\\pi − 9 − 3\\sqrt{3}$.",
  tags: [],
  area: "geometry",
  topics: ["circle-angles","sets","chords-tangents"],
  grade: 9,
  difficulty: 2,
  type: ["compute"],
  method: [],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},
// 11
{
  question: "ცვლადების დასაშვები მნიშვნელობებისათვის ჩამოთვლილთაგან რომლის ტოლია $\\frac{x^{1{,}5} - y^{1{,}5}}{x^{0{,}5} - y^{0{,}5}}$ გამოსახულება?",
  options: ["$x + y$", "$xy$", "$x + x^{0{,}5}y^{0{,}5} + y$", "$x - y$", "$x - x^{0{,}5}y^{0{,}5} + y$", "ყველა წინა პასუხი მცდარია"],
  correct: 2,
  solution: "$a = x^{0{,}5}$, $b = y^{0{,}5}$: $\\dfrac{a^3 - b^3}{a - b} = a^2 + ab + b^2 = x + x^{0{,}5}y^{0{,}5} + y$.<br><br><strong>პასუხი:</strong> გ) $x + x^{0{,}5}y^{0{,}5} + y$.",
  tags: [],
  area: "algebra",
  topics: ["nth-roots","special-products"],
  grade: 9,
  difficulty: 2,
  type: ["compute"],
  method: [],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},

// 12
{
  question: "$a_n = n^2 - 20n + 199; \\quad b_n = \\frac{(-1)^n}{n}; \\quad c_n = \\frac{2n+1}{n+2}$ მიმდევრობებიდან რომელია ზრდადი?",
  options: ["მხოლოდ $a_n$", "მხოლოდ $b_n$", "მხოლოდ $c_n$", "მხოლოდ $a_n$ და $b_n$", "მხოლოდ $a_n$ და $c_n$", "მხოლოდ $b_n$ და $c_n$"],
  correct: 2,
  solution: "$a_n = (n - 10)^2 + 99$ კლებულობს $n = 10$-მდე. $b_n$-ის ნიშანი მონაცვლეობს. $c_n = 2 - \\dfrac{3}{n + 2}$ ზრდადია.<br><br><strong>პასუხი:</strong> გ) მხოლოდ $c_n$.",
  tags: [],
  area: "algebra",
  topics: ["function-props"],
  grade: 9,
  difficulty: 2,
  type: ["compute"],
  method: [],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},

// 13
{
  question: "$a_n = n^2 - 20n + 199; \\quad b_n = \\frac{(-1)^n}{n}; \\quad c_n = \\frac{2n+1}{n+2}$ მიმდევრობებიდან რომელია ზემოდან შემოსაზღვრული?",
  options: ["მხოლოდ $a_n$", "მხოლოდ $b_n$", "მხოლოდ $c_n$", "მხოლოდ $a_n$ და $b_n$", "მხოლოდ $a_n$ და $c_n$", "მხოლოდ $b_n$ და $c_n$"],
  correct: 5,
  solution: "$a_n$ შეუზღუდავად იზრდება. $b_n \\le \\dfrac{1}{2}$, $c_n < 2$.<br><br><strong>პასუხი:</strong> ვ) მხოლოდ $b_n$ და $c_n$.",
  tags: [],
  area: "prob-stats",
  topics: ["statistics","function-props"],
  grade: 9,
  difficulty: 2,
  type: ["compute"],
  method: [],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},

// 14
{
  question: "რომბის ფართობია $\\frac{8}{\\pi}$, ხოლო მასში ჩახაზული წრის ფართობია $1$. იპოვეთ რომბის მახვილი კუთხე.",
  options: ["$30°$", "$15°$", "$22{,}5°$", "$45°$", "$60°$", "$75°$"],
  correct: 0,
  solution: "$\\pi r^2 = 1$. რომბის სიმაღლე $2r$, გვერდი $a = \\dfrac{2r}{\\sin\\alpha}$, ფართობი $a \\cdot 2r = \\dfrac{4r^2}{\\sin\\alpha} = \\dfrac{4}{\\pi\\sin\\alpha}$.<br><br>$\\dfrac{4}{\\pi\\sin\\alpha} = \\dfrac{8}{\\pi}$, $\\sin\\alpha = \\dfrac{1}{2}$, $\\alpha = 30^\\circ$.<br><br><strong>პასუხი:</strong> ა) $30°$.",
  tags: [],
  area: "geometry",
  topics: ["circle-length-area","inscribed-circum","rhombus-rect-sq"],
  grade: 9,
  difficulty: 2,
  type: ["compute"],
  method: [],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},

// 15
{
  question: "მოცემულია ტოლ რადიუსებიანი წრეწირი და წრე. სმ-ებში დათვლილი წრეწირის სიგრძე რიცხობრივად ემთხვევა მ$^2$-ებში დათვლილ წრის ფართობს. რამდენი დმ-ია მათი რადიუსი?",
  options: ["$10$", "$20$", "$1000$", "$2000$", "$100$", "$200$"],
  correct: 3,
  solution: "რადიუსი $R$ მეტრი: წრეწირის სიგრძე $2\\pi \\cdot 100R$ სმ, წრის ფართობი $\\pi R^2$ მ$^2$.<br><br>$200\\pi R = \\pi R^2$, $R = 200$ მ $= 2000$ დმ.<br><br><strong>პასუხი:</strong> დ) $2000$.",
  tags: [],
  area: "geometry",
  topics: ["circle-length-area"],
  grade: 9,
  difficulty: 2,
  type: ["compute"],
  method: [],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},

// 16
{
  question: "$a$ პარამეტრის რამდენი მთელი მნიშვნელობა არსებობს, რომელთათვისაც $x^2 - 6x + a ≤ 0$ უტოლობის ამონახსნები მხოლოდ დადებითი რიცხვებია?",
  options: ["$14$", "$5$", "$16$", "$7$", "$18$", "$9$"],
  correct: 5,
  solution: "ამონახსნები $[x_1; x_2]$ მონაკვეთია, როცა $D = 36 - 4a \\ge 0$, ანუ $a \\le 9$. ორივე ფესვი დადებითია, როცა $x_1x_2 = a > 0$ (ჯამი $6 > 0$).<br><br>$a = 1, 2, \\ldots, 9$.<br><br><strong>პასუხი:</strong> ვ) $9$.",
  tags: [],
  area: "algebra",
  topics: ["quadratic-ineq"],
  grade: 9,
  difficulty: 2,
  type: ["solve"],
  method: ["parameter"],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},

// 17
{
  question: "$m$ და $n$ ნატურალური რიცხვებისთვის $\\sqrt[7]{x^{6} \\cdot \\sqrt[5]{x^{4} \\cdot \\sqrt[3]{x^{2}}}} = x^{\\frac{m}{n}}$ ტოლობა ნებისმიერი დადებითი $x$-სთვის სრულდება. იპოვეთ $n - m$, თუ $\\text{უსგ}(m, n) = 1$.",
  options: ["$5$", "$4$", "$3$", "$2$", "$1$", "$0$"],
  correct: 4,
  solution: "$x^4 \\cdot x^{\\frac{2}{3}} = x^{\\frac{14}{3}}$, ფესვი: $x^{\\frac{14}{15}}$. $x^6 \\cdot x^{\\frac{14}{15}} = x^{\\frac{104}{15}}$, ფესვი: $x^{\\frac{104}{105}}$.<br><br>$n - m = 105 - 104 = 1$.<br><br><strong>პასუხი:</strong> ე) $1$.",
  tags: [],
  area: "algebra",
  topics: ["gcd-lcm","nth-roots"],
  grade: 9,
  difficulty: 2,
  type: ["compute"],
  method: [],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},

// 18
{
  question: "$15$-ზე ნაკლები $x$ და $y$ ნატურალური რიცხვების რამდენი $(x; y)$ წყვილი არსებობს, რომელთათვისაც სრულდება $4x + 5y ≡ 2$ $(mod$ $5)$ და $4x + 5y ≡ 1$ $(mod$ $4)$ სადარობები?",
  options: ["$3$", "$5$", "$8$", "$9$", "$10$", "$12$"],
  correct: 5,
  solution: "$5$-ის მოდულით: $4x \\equiv 2$, ანუ $x \\equiv 3 \\pmod 5$: $x \\in \\{3, 8, 13\\}$.<br><br>$4$-ის მოდულით: $5y \\equiv y \\equiv 1 \\pmod 4$: $y \\in \\{1, 5, 9, 13\\}$.<br><br>$3 \\cdot 4 = 12$ წყვილი.<br><br><strong>პასუხი:</strong> ვ) $12$.",
  tags: [],
  area: "algebra",
  topics: ["divisibility"],
  grade: 9,
  difficulty: 3,
  type: ["compute"],
  method: [],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},

// 19
{
  question: "წესიერი ექვსკუთხედის თითოეულ გვერდზე, როგორც დიამეტრზე, შემოხაზულია წრე. იპოვეთ ექვსკუთხედის იმ ნაწილის ფართობი, რომელიც ექვსივე წრის გარეთაა, თუ ექვსკუთხედის გვერდი $2$-ის ტოლია.",
  options: ["$6\\sqrt{3} − 3\\pi$", "$2\\pi − \\sqrt{3}$", "$3\\sqrt{3} − \\pi$", "$3\\pi − 2\\sqrt{3}$", "$6 − \\pi$", "$4\\pi − 3\\sqrt{3}$"],
  correct: 2,
  solution: "ექვსკუთხედის ფართობი $6\\sqrt{3}$. ყოველი წრის (რადიუსი $1$) ექვსკუთხედში მოხვედრილი ნაწილი ნახევარწრეა: $\\dfrac{\\pi}{2}$.<br><br>მეზობელი წრეები საერთო წვეროზე გადის, ცენტრებს შორის მანძილი $\\sqrt{3}$, საერთო ქორდა $60^\\circ$-იან რკალებს მოჭიმავს: თანაკვეთა $2 \\cdot \\dfrac{1}{2}\\left(\\dfrac{\\pi}{3} - \\dfrac{\\sqrt{3}}{2}\\right) = \\dfrac{\\pi}{3} - \\dfrac{\\sqrt{3}}{2}$. არამეზობელი წრეები არ იკვეთება.<br><br>წრეებით დაფარული ნაწილი $3\\pi - 6\\left(\\dfrac{\\pi}{3} - \\dfrac{\\sqrt{3}}{2}\\right) = \\pi + 3\\sqrt{3}$. დარჩენილი $6\\sqrt{3} - \\pi - 3\\sqrt{3} = 3\\sqrt{3} - \\pi$.<br><br><strong>პასუხი:</strong> გ) $3\\sqrt{3} − \\pi$.",
  tags: [],
  area: "geometry",
  topics: ["regular-polygon","inscribed-circum"],
  grade: 9,
  difficulty: 3,
  type: ["compute"],
  method: [],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},

// 20
{
  question: "$ABC$ სამკუთხედში $AB = BC = CA = \\sqrt{2}$. განხილულია სამი წრე, რომელთა ცენტრები $ABC$ სამკუთხედის წვეროებია და რომელთა რადიუსები $\\sqrt{2}$-ის ტოლია. იპოვეთ სამივე ამ წრის თანაკვეთის ფართობი.",
  options: ["$\\pi$", "$\\pi − 1$", "$\\pi − \\sqrt{2}$", "$\\pi − \\sqrt{3}$", "$\\pi − 2$", "$\\pi − \\sqrt{5}$"],
  correct: 3,
  solution: "თანაკვეთა არის სამკუთხედი და სამი სეგმენტი, თითოეული $60^\\circ$-იანი რკალით და რადიუსით $a = \\sqrt{2}$.<br><br>$\\dfrac{\\sqrt{3}}{4}a^2 + 3 \\cdot \\dfrac{a^2}{2}\\left(\\dfrac{\\pi}{3} - \\dfrac{\\sqrt{3}}{2}\\right) = \\dfrac{\\sqrt{3}}{2} + \\pi - \\dfrac{3\\sqrt{3}}{2} = \\pi - \\sqrt{3}$.<br><br><strong>პასუხი:</strong> დ) $\\pi − \\sqrt{3}$.",
  tags: [],
  area: "algebra",
  topics: ["sets"],
  grade: 9,
  difficulty: 3,
  type: ["compute"],
  method: [],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},

// 21
{
  question: "მოცემულია $a_n$ მიმდევრობის $a_n = n^2 - n$ ზოგადი წევრის ფორმულა. ჩამოთვლილთაგან რომელია ამ მიმდევრობის რეკურენტული ფორმულა?",
  options: ["$a_1 = 0; \\; a_{n+1} = a_n + 1$", "$a_1 = 0; \\; a_{n+1} = a_n + 2$", "$a_1 = 0; \\; a_{n+1} = a_n + 3$", "$a_1 = 0; \\; a_{n+1} = a_n + n$", "$a_1 = 0; \\; a_{n+1} = a_n + 2n$", "$a_1 = 0; \\; a_{n+1} = a_n + 3n$"],
  correct: 4,
  solution: "$a_1 = 0$, $a_{n+1} - a_n = (n + 1)n - n(n - 1) = 2n$.<br><br><strong>პასუხი:</strong> ე) $a_1 = 0; \\; a_{n+1} = a_n + 2n$.",
  tags: [],
  area: "algebra",
  topics: ["induction"],
  grade: 9,
  difficulty: 3,
  type: ["compute"],
  method: [],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},

// 22
{
  question: "ჩამოთვლილთაგან რომელია ჭეშმარიტი ნებისმიერი ნატურალური $n$-თვის? <br><br> I. $2^{2n} \\cdot 3^{n+1} + 4 \\cdot 5^{n}$ ⋮ $7$ <br><br> II. $1 + 2 + 3 + \\ldots + n + (n+1) = \\frac{n^{2}+3n-2}{2}$ <br><br> III. $n(n+1) > 2^{n-1}$",
  options: ["არცერთი", "მხოლოდ I", "მხოლოდ II", "მხოლოდ III", "მხოლოდ I და II", "მხოლოდ I და III"],
  correct: 1,
  solution: "I: $3 \\cdot 12^n + 4 \\cdot 5^n$, ხოლო $12 \\equiv 5 \\pmod 7$: $3 \\cdot 5^n + 4 \\cdot 5^n = 7 \\cdot 5^n \\equiv 0$ — ჭეშმარიტია.<br><br>II: ჯამი $\\dfrac{(n + 1)(n + 2)}{2} = \\dfrac{n^2 + 3n + 2}{2}$ — მცდარია.<br><br>III: $n = 7$-ზე $56 < 64$ — მცდარია.<br><br><strong>პასუხი:</strong> ბ) მხოლოდ I.",
  tags: [],
  area: "algebra",
  topics: ["powers","linear-ineq"],
  grade: 9,
  difficulty: 3,
  type: ["compute"],
  method: [],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},

// 23
{
  question: "იპოვეთ $a$ პარამეტრის ყველა მნიშვნელობათა სიმრავლე, რომელთათვისაც $ax^{2} + (2a − 5)x − 1 = 0$ განტოლების ამონახსნებისთვის სრულდება $[x_{1}] = −1$ და $[x_{2}] = 0$ (აქ $[\\ldots ]$ მთელი ნაწილია).",
  options: ["$\\{\\frac{5}{2}; 4\\}$", "$\\{\\frac{5}{2}; 3; 4\\}$", "$\\{2; 3; 4\\}$", "[$3; 4$] ∪ $\\{\\frac{5}{2}\\}$", "[$\\frac{5}{2}; 4$]", "$(2; 4]$"],
  correct: 5,
  solution: "$f(0) = -1 \\ne 0$, ამიტომ $x_1 \\in [-1; 0)$, $x_2 \\in (0; 1)$. ფესვების ნამრავლი $-\\dfrac{1}{a} < 0$, $a > 0$.<br><br>შტოები ზევითაა და $f(0) < 0$, ამიტომ საჭიროა $f(-1) = 4 - a \\ge 0$ და $f(1) = 3a - 6 > 0$.<br><br>$2 < a \\le 4$.<br><br><strong>პასუხი:</strong> ვ) $(2; 4]$.",
  tags: [],
  area: "algebra",
  topics: ["integer-part","function-basics","quadratic-eq"],
  grade: 9,
  difficulty: 3,
  type: ["solve"],
  method: ["parameter"],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},

// 24
{
  question: "წესიერი $A_{1}A_{2} \\ldots A_{n}$ მრავალკუთხედის $A_{12}A_{n−1}$ დიაგონალსა და $A_{2}A_{15}$ დიაგონალს შორის კუთხე $9°$-ია. ჩამოთვლილთაგან რისი ტოლია შეიძლება იყოს ამ მრავალკუთხედის $n$ წვეროების რაოდენობა?",
  options: ["$140$", "$120$", "$100$", "$80$", "$60$", "$20$"],
  correct: 1,
  solution: "წვეროები წრეწირს $n$ ტოლ რკალად ყოფს, თითო $\\dfrac{360^\\circ}{n}$. ქორდები იკვეთება ($2 < 12 < 15 < n - 1$), კუთხე მათ შორის კუთხეში მოქცეული რკალების ნახევარჯამია.<br><br>$A_{12}A_{15}$ რკალი — $3$ ნაწილი, $A_{n-1}A_2$ — $3$ ნაწილი: კუთხე $\\dfrac{1}{2} \\cdot 6 \\cdot \\dfrac{360^\\circ}{n} = \\dfrac{1080^\\circ}{n} = 9^\\circ$.<br><br>$n = 120$.<br><br><strong>პასუხი:</strong> ბ) $120$.",
  tags: [],
  area: "geometry",
  topics: ["polygon-basics"],
  grade: 9,
  difficulty: 3,
  type: ["compute"],
  method: [],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},

// 25
{
  question: "$2$-ის ტოლი გვერდის მქონე $A_{1}A_{2} \\ldots A_{10}$ წესიერი $10$-კუთხედის $A_{1}A_{4}$ დიაგონალზე $K$ წერტილი ისეა აღებული, რომ $A_{1}K : K A_{4} = 2 : 3$. იპოვეთ $K$ წერტილიდან ათივე გვერდზე დაშვებული სიმაღლეების ჯამი.",
  options: ["$10\\operatorname{ctg}18°$", "$5\\operatorname{tg}36°$", "$20\\sin18°$", "$5\\cos36°$", "$10\\operatorname{tg}36°$", "$20\\cos18°$"],
  correct: 0,
  solution: "$K$ შიგა წერტილია. ათი სამკუთხედის ფართობების ჯამი: $\\dfrac{1}{2} \\cdot 2 \\cdot (d_1 + \\ldots + d_{10}) = S = \\dfrac{1}{2} \\cdot 20 \\cdot r$, ამიტომ ჯამი $10r$.<br><br>აპოთემა $r = 1 \\cdot \\operatorname{ctg} 18^\\circ$. ჯამი $10\\operatorname{ctg} 18^\\circ$.<br><br><strong>პასუხი:</strong> ა) $10\\operatorname{ctg}18°$.",
  tags: [],
  area: "algebra",
  topics: ["proportion"],
  grade: 9,
  difficulty: 3,
  type: ["compute"],
  method: [],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
}
];
