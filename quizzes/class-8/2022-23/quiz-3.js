quizData = [
  // 1
  {
    question: "ჩამოთვლილთაგან რომელია $x^2 + 2x - 8 = 0$ კვადრატული განტოლების ამონახსნთა შეფარდების მოდული?",
    options: ["$\\sqrt{3}$", "$\\frac{3}{2}$", "$3$", "$2$", "$\\sqrt{2}$", "$4$"],
    correct: 3,
    solution: "$x^2 + 2x - 8 = (x + 4)(x - 2) = 0$: $x = -4$ ან $x = 2$.<br><br>შეფარდების მოდული: $\\left|\\dfrac{-4}{2}\\right| = 2$ (ან $\\dfrac{1}{2}$, რომელიც პასუხებში არ არის).<br><br><strong>პასუხი:</strong> დ) $2$.",
    tag: "",
    area: "algebra",
    topics: ["quadratic-eq"],
    grade: 8,
    difficulty: 1,
    type: ["solve"],
    method: ["absolute"],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // 2
  {
    question: "ტრაპეციაში ფუძეები $3$-ისა და $9$-ის  ტოლია. იპოვეთ ტრაპეციის დიაგონალების გადაკვეთის წერტილზე გამავალი ფუძეების პარალელური წრფის იმ ნაწილის სიგრძე, რომელიც ფერდებს შორისაა მოქცეული.",
    options: ["$5$", "$2\\sqrt{5}$", "$3{,}25\\sqrt{2}$", "$4$", "$2\\sqrt{5}$", "$4{,}5$"],
    correct: 5,
    solution: "ვთქვათ, დიაგონალები იკვეთება $O$-ში. $O$ ყოფს დიაგონალებს ფუძეების შეფარდებით $3 : 9 = 1 : 3$. მსგავსებით, ფუძის პარალელური მონაკვეთის თითოეული ნახევარი (ფერდიდან $O$-მდე) $\\dfrac{3}{4} \\cdot 3 = \\dfrac{1}{4} \\cdot 9 = 2{,}25$-ია.<br><br>მთელი მონაკვეთი: $2 \\cdot 2{,}25 = 4{,}5$ (ზოგადად $\\dfrac{2ab}{a + b}$).<br><br><strong>პასუხი:</strong> ვ) $4{,}5$.",
    tag: "",
    area: "geometry",
    topics: ["trapezoid","parallel-lines"],
    grade: 8,
    difficulty: 1,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // 3
  {
    question: "რისი ტოლია $(x^2 + 13x)(199 - x^2) \\cdot \\sqrt{14 - x} = 0$ განტოლების ფესვთა რაოდენობა?",
    options: ["$1$", "$2$", "$3$", "$4$", "$5$", "$0$"],
    correct: 3,
    solution: "განსაზღვრის არე: $x \\le 14$.<br><br>ფესვები: $x = 0$, $x = -13$ (პირველი მამრავლი), $x = -\\sqrt{199}$ (მეორე; $\\sqrt{199} > 14$ არ გამოდგება), $x = 14$ (ფესვი ნულია).<br><br>სულ $4$ ფესვი.<br><br><strong>პასუხი:</strong> დ) $4$.",
    tag: "",
    area: "algebra",
    topics: ["quadratic-eq"],
    grade: 8,
    difficulty: 1,
    type: ["solve"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // 4
  {
    question: "პარალელოგრამის დიაგონალები $8$-ისა და $10$-ის ტოლია. რისი ტოლია პარალელოგრამის უდიდესი გვერდის სიგრძე, თუ ერთ-ერთი დიაგონალი პარალელოგრამის გვერდის მართობულია.",
    options: ["$2\\sqrt{37}$", "$7$", "$16$", "$3\\sqrt{15}$", "$12$", "$\\sqrt{73}$"],
    correct: 5,
    solution: "ვთქვათ, $BD ⊥ AD$, $O$ დიაგონალების გადაკვეთაა. მართკუთხა $ADO$-ში $AO$ ჰიპოტენუზაა, ამიტომ $AO > OD$: $AO = 5$, $OD = 4$ ($BD = 8$). მაშინ $AD = \\sqrt{25 - 16} = 3$.<br><br>მართკუთხა $ABD$-ში: $AB = \\sqrt{AD^2 + BD^2} = \\sqrt{9 + 64} = \\sqrt{73}$.<br><br><strong>პასუხი:</strong> ვ) $\\sqrt{73}$.",
    tag: "",
    area: "geometry",
    topics: ["parallelogram"],
    grade: 8,
    difficulty: 1,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // 5
  {
    question: "$ABCD$ მართკუთხედში გვერდი $AB = 4$. რისი ტოლია ამ მართკუთხედის პერიმეტრი, თუ მანძილი $A$ წერტილიდან $BD$ დიაგონალამდე $2{,}4$-ის ტოლია?",
    options: ["$16$", "$4\\sqrt{6} + 8$", "$18$", "$15$", "$8 + 4\\sqrt{3}$", "$14$"],
    correct: 5,
    solution: "$AD = x$. მართკუთხა $ABD$-ში სიმაღლე: $\\dfrac{AB \\cdot AD}{BD} = \\dfrac{4x}{\\sqrt{16 + x^2}} = 2{,}4$.<br><br>$16x^2 = 5{,}76(16 + x^2)$, $10{,}24x^2 = 92{,}16$, $x^2 = 9$, $x = 3$.<br><br>$P = 2(4 + 3) = 14$.<br><br><strong>პასუხი:</strong> ვ) $14$.",
    tag: "",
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
    question: "$y = x^2$ და $y = x + 3$ ფუნქციების გრაფიკებს რამდენი საერთო წერტილი აქვთ?",
    options: ["არცერთი", "$1$", "$2$", "$3$", "$4$", "უამრავი"],
    correct: 2,
    solution: "$x^2 = x + 3$, $x^2 - x - 3 = 0$. დისკრიმინანტი $1 + 12 = 13 > 0$ — ორი ფესვი, ანუ ორი საერთო წერტილი.<br><br><strong>პასუხი:</strong> გ) $2$.",
    tag: "",
    area: "algebra",
    topics: ["linear-func"],
    grade: 8,
    difficulty: 1,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // 7
  {
    question: "გამოითვალეთ: $\\frac{2}{\\sqrt{18} + 4} + \\frac{2}{4 - 3\\sqrt{2}}$.",
    options: ["$8 - 3\\sqrt{2}$", "$-3\\sqrt{2}$", "$-\\sqrt{18}$", "$16$", "$3\\sqrt{2} - 8$", "$-8$"],
    correct: 5,
    solution: "$\\sqrt{18} = 3\\sqrt{2}$. საერთო მნიშვნელი: $(4 + 3\\sqrt{2})(4 - 3\\sqrt{2}) = 16 - 18 = -2$.<br><br>$\\dfrac{2(4 - 3\\sqrt{2}) + 2(4 + 3\\sqrt{2})}{-2} = \\dfrac{16}{-2} = -8$.<br><br><strong>პასუხი:</strong> ვ) $-8$.",
    tag: "",
    area: "algebra",
    topics: ["square-roots"],
    grade: 8,
    difficulty: 1,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // 8
  {
    question: "$a = 2 + \\sqrt{3};\\quad b = 2\\sqrt{2};\\quad c = 4$; &emsp; სიდიდეები დაალაგეთ ზრდის მიხედვით.",
    options: ["$c; b; a$", "$b; a; c$", "$a; b; c$", "$a; c; b$", "$c; a; b$", "$b; c; a$"],
    correct: 1,
    solution: "$b = 2\\sqrt{2} = \\sqrt{8} < 3$; $a = 2 + \\sqrt{3}$, $3 < a < 4$, რადგან $1 < \\sqrt{3} < 2$; $c = 4$.<br><br>$b < a < c$.<br><br><strong>პასუხი:</strong> ბ) $b; a; c$.",
    tag: "",
    area: "algebra",
    topics: ["numeric-ineq"],
    grade: 8,
    difficulty: 1,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // 9
  {
    question: "იპოვეთ მართკუთხა სამკუთხედში კათეტების შეფარდება, თუ ერთ-ერთი კათეტის გეგმილის სიგრძე ჰიპოტენუზის მესამედია.",
    options: ["$1:2$", "$\\sqrt{2} : \\sqrt{3}$", "$1:3$", "$1: \\sqrt{2}$", "$2:3$", "$1: \\sqrt{3}$"],
    correct: 3,
    solution: "კათეტი საშუალო პროპორციულია ჰიპოტენუზასა და მის გეგმილს შორის: $a^2 = c \\cdot \\dfrac{c}{3}$, $b^2 = c \\cdot \\dfrac{2c}{3}$.<br><br>$\\dfrac{a^2}{b^2} = \\dfrac{1}{2}$, ანუ $a : b = 1 : \\sqrt{2}$.<br><br><strong>პასუხი:</strong> დ) $1: \\sqrt{2}$.",
    tag: "",
    area: "geometry",
    topics: ["right-triangle"],
    grade: 8,
    difficulty: 1,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // 10
  {
    //ყველა პასუხია ჩათვლილი
    warning: "ყველა პასუხი ჩათვლილია",
    question: "მათემატიკის მასწავლებელმა მე-$8$ კლასის მოსწავლეებს დაავალა დაფაზე ცენტრის გარეშე დახაზული წრეწირის ცენტრის ზუსტად დაფიქსირება. ამისათვის მათ დაფის ფარგალი და ერთი მხრიდან სწორი დანაყოფების გარშე სახაზავი მისცა. მარიამმა ეს პრობლემა მარტივად გადაწყვიტა. ამისათვის მას მინიმუმ რამდენი წრეწირის (ან წრეწირის ნაწილის) დახაზვა მოუწევდა?",
    options: ["არცერთის", "$1$", "$2$", "$3$", "$4$", "$5$"],
    correct: [0,1,2,3,4,5],
    solution: "ცენტრი ძევს ნებისმიერი ქორდის შუამართობზე. ავიღოთ წრეწირზე სამი წერტილი $A$, $B$, $C$ და ავაგოთ ერთი და იმავე რადიუსის რკალები ცენტრებით $A$, $B$ და $C$-ში (სამი წრეწირი/რკალი): $A$ და $B$ რკალების გადაკვეთები იძლევა $AB$-ს შუამართობს, $B$ და $C$-სი — $BC$-ს შუამართობს. ორი შუამართობის გადაკვეთა ცენტრია.<br><br>„მინიმუმის“ განსაზღვრა სადავო აღმოჩნდა, ამიტომ ყველა პასუხი ჩაითვალა.<br><br><strong>პასუხი:</strong> ყველა პასუხი ჩათვლილია.",
    tag: "",
    area: "geometry",
    topics: ["constructions"],
    grade: 8,
    difficulty: 2,
    type: ["construction","word"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // 11
  {
    question: "გამოთვალეთ: $(\\sqrt{3} - 1) \\left( \\frac{1}{\\sqrt{2} - 1} + \\frac{1}{\\sqrt{2} + \\sqrt{3}} \\right)$.",
    options: ["$1$", "$2$", "$3$", "$4$", "$5$", "$6$"],
    correct: 1,
    solution: "$\\dfrac{1}{\\sqrt{2} - 1} = \\sqrt{2} + 1$, $\\dfrac{1}{\\sqrt{2} + \\sqrt{3}} = \\sqrt{3} - \\sqrt{2}$. ჯამი: $\\sqrt{3} + 1$.<br><br>$(\\sqrt{3} - 1)(\\sqrt{3} + 1) = 3 - 1 = 2$.<br><br><strong>პასუხი:</strong> ბ) $2$.",
    tag: "",
    area: "algebra",
    topics: ["square-roots"],
    grade: 8,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // 12
  {
    question: "გაამარტივეთ $\\frac{a\\sqrt{a} + 27}{\\sqrt{a} - \\sqrt{b}} \\cdot \\left( \\frac{\\sqrt{a} - 3}{a - 3\\sqrt{a} + 9} - \\frac{\\sqrt{ab} - 9}{a\\sqrt{a} + 27} \\right)$ გამოსახულება და იპოვეთ მის მნიშვნელობა, თუ $a = 8$ და $b = 199$.",
    options: ["$2\\sqrt{2} + \\sqrt{199}$", "$3\\sqrt{3}$", "$8$", "$\\sqrt{199}$", "$191$", "$2\\sqrt{2}$"],
    correct: 5,
    solution: "$s = \\sqrt{a}$: $a\\sqrt{a} + 27 = s^3 + 27 = (s + 3)(s^2 - 3s + 9)$. ფრჩხილებში: $\\dfrac{(s - 3)(s + 3) - (\\sqrt{ab} - 9)}{s^3 + 27} = \\dfrac{a - \\sqrt{ab}}{s^3 + 27} = \\dfrac{\\sqrt{a}(\\sqrt{a} - \\sqrt{b})}{s^3 + 27}$.<br><br>გამრავლების შემდეგ რჩება $\\sqrt{a} = \\sqrt{8} = 2\\sqrt{2}$.<br><br><strong>პასუხი:</strong> ვ) $2\\sqrt{2}$.",
    tag: "",
    area: "algebra",
    topics: ["rational-expr"],
    grade: 8,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // 13
  {
    //ყველა პასუხი ჩათვლილია
    warning: "ყველა პასუხი ჩათვლილია",
    question: "იპოვეთ $x$-ის ყველა იმ მნიშვნელობათა ჯამი, რომელთათვისაც $\\frac{\\sqrt{x^2 - 2x}}{5} + \\frac{3}{\\sqrt{x^2 - 2x}}$ გამოსახულება მინიმალურ მნიშვნელობას იღებს.",
    options: ["$5$", "$-2$", "$8$", "$15$", "$2$", "$4$"],
    correct: [0,1,2,3,4,5],
    solution: "$t = \\sqrt{x^2 - 2x} > 0$. $\\dfrac{t}{5} + \\dfrac{3}{t} \\ge 2\\sqrt{\\dfrac{3}{5}}$ (საშუალოების უტოლობა), ტოლობა როცა $\\dfrac{t}{5} = \\dfrac{3}{t}$, ანუ $t^2 = 15$.<br><br>$x^2 - 2x - 15 = 0$: $x = 5$ ან $x = -3$, ჯამი $2$.<br><br>(ოლიმპიადაზე ამ ამოცანაში ყველა პასუხი ჩაითვალა.)<br><br><strong>პასუხი:</strong> ე) $2$.",
    tag: "",
    area: "algebra",
    topics: ["square-roots"],
    grade: 8,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // 14
  {
    question: "რომბის სიმაღლე $8$-ის ტოლია. რისი ტოლია რომბის გვერდის სიგრძე, თუ უმცირესი დიაგონალის სიგრძე $4\\sqrt{5}$-ის ტოლია",
    options: ["$3\\sqrt{5}$", "$12$", "$2\\sqrt{10}$", "$10$", "$5\\sqrt{2}$", "$8$"],
    correct: 3,
    solution: "გვერდი $a$, დიაგონალები $4\\sqrt{5}$ და $d$. ფართობი: $8a = \\dfrac{4\\sqrt{5} \\cdot d}{2}$, ამიტომ $d = \\dfrac{4a}{\\sqrt{5}}$.<br><br>პითაგორა ნახევარდიაგონალებისთვის: $a^2 = 20 + \\dfrac{d^2}{4} = 20 + \\dfrac{4a^2}{5}$, $\\dfrac{a^2}{5} = 20$, $a = 10$.<br><br><strong>პასუხი:</strong> დ) $10$.",
    tag: "",
    area: "geometry",
    topics: ["rhombus-rect-sq"],
    grade: 8,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // 15
  {
    question: "ორი წრეწირი გარედან ეხება ერთმანეთს. ამ წრეწირების რადიუსების ნამრავლი $8$-ის ტოლია. იპოვეთ მათი საერთო გარე მხების სიგრძე.",
    options: ["$2\\sqrt{3}$", "$4$", "$4\\sqrt{2}$", "$4\\sqrt{3}$", "$2 + \\sqrt{2}$", "$3 + \\sqrt{3}$"],
    correct: 2,
    solution: "ცენტრებს შორის $R + r$, მხების სიგრძე $\\sqrt{(R + r)^2 - (R - r)^2} = \\sqrt{4Rr} = 2\\sqrt{8} = 4\\sqrt{2}$.<br><br><strong>პასუხი:</strong> გ) $4\\sqrt{2}$.",
    tag: "",
    area: "geometry",
    topics: ["chords-tangents"],
    grade: 8,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // 16
  {
    question: "იპოვეთ $a$ პარამეტრის ყველა მნიშვნელობა, რომლისთვისაც $\\frac{x - a}{\\sqrt{x - 1}} = 0$ განტოლებას ერთი ამონახსნი გააჩნია.",
    options: ["$a \\ge 0$", "$a > -1$", "$a = 1$", "$a \\in$ ∅", "$a > 1$", "$a \\in \\mathbb{R}$"],
    correct: 4,
    solution: "განსაზღვრის არე: $x > 1$. ერთადერთი შესაძლო ამონახსნია $x = a$, რომელიც გამოდგება მხოლოდ $a > 1$-ზე.<br><br><strong>პასუხი:</strong> ე) $a > 1$.",
    tag: "",
    area: "algebra",
    topics: ["rational-eq"],
    grade: 8,
    difficulty: 2,
    type: ["solve"],
    method: ["parameter"],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // 17
  {
    question: "იპოვეთ $a$ პარამეტრის ყველა მნიშვნელობა, რომლისთვისაც $\\frac{2x^2 - 5x + 2}{\\sqrt{x - a}} = 0$ განტოლებას ამონახსნი არ გააჩნია.",
    options: ["$a \\ge 0$", "$a \\le 0$", "$a = 2$", "$a \\in \\emptyset$", "$a \\le \\frac{1}{2}$", "$a \\ge 2$"],
    correct: 5,
    solution: "მრიცხველის ფესვები: $2x^2 - 5x + 2 = 0$, $x = 2$ ან $x = \\dfrac{1}{2}$. განსაზღვრის არე: $x > a$.<br><br>ამონახსნი არ იქნება, თუ ორივე ფესვი $\\le a$, ანუ $a \\ge 2$.<br><br><strong>პასუხი:</strong> ვ) $a \\ge 2$.",
    tag: "",
    area: "algebra",
    topics: ["quadratic-eq","rational-eq"],
    grade: 8,
    difficulty: 2,
    type: ["solve"],
    method: ["parameter"],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // 18
  {
    question: "იპოვეთ $\\sqrt{2a - 1} + \\sqrt{2b - 1}$ გამოსახულების უდიდესი მნიშვნელობა, თუ $a + b = 5$ და $a > \\frac{1}{2}$; &nbsp; $b > \\frac{1}{2}$.",
    options: ["$2\\sqrt{5}$", "$4$", "$\\sqrt{10}$", "$5$", "$5\\sqrt{2}$", "$2\\sqrt{2}$"],
    correct: 1,
    solution: "$u = 2a - 1$, $v = 2b - 1$, $u + v = 8$. $(\\sqrt{u} + \\sqrt{v})^2 = u + v + 2\\sqrt{uv} \\le 2(u + v) = 16$.<br><br>უდიდესი მნიშვნელობა $4$, როცა $u = v = 4$ ($a = b = 2{,}5$).<br><br><strong>პასუხი:</strong> ბ) $4$.",
    tag: "",
    area: "algebra",
    topics: ["linear-ineq"],
    grade: 8,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // 19
  {
    question: `რომელ აგებას აქვს $1$-ზე მეტი ამონახსნი (ამ მონაცემით აიგება $1$-ზე მეტი არატოლი ფიგურა): <br><br>
    I. ააგეთ რომბი გვერდითა და მახვილი კუთხით; <br><br>
    II. ააგეთ მართკუთხა სამკუთხედი ჰიპოტენუზით და მასზე დაშვებული სიმაღლის მიხედვით; <br><br>
    III. ააგეთ ტოლფერდა სამკუთხედი ფუძით და შემოხაზული წრეწირის რადიუსით.`,
    options: ["მხოლოდ I", "მხოლოდ II", "მხოლოდ III", "I და II", "II და III", "I და III"],
    correct: 2,
    solution: "I: გვერდი და კუთხე რომბს ცალსახად განსაზღვრავს. II: მართი კუთხის წვერო ძევს ჰიპოტენუზაზე აგებულ წრეწირზე, ჰიპოტენუზიდან მოცემულ მანძილზე — მიღებული სამკუთხედები ტოლია (სიმეტრიულია).<br><br>III: ფუძის ბოლოები შემოხაზულ წრეწირზეა, ხოლო წვერო — ფუძის შუამართობის და წრეწირის ორ გადაკვეთის წერტილში. ორი სხვადასხვა სამკუთხედი მიიღება (მახვილი და ბლაგვი წვეროთი).<br><br><strong>პასუხი:</strong> გ) მხოლოდ III.",
    tag: "",
    area: "prob-stats",
    topics: ["statistics","isosceles","right-triangle"],
    grade: 8,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // 20
  {
    question: "$AB$ მონაკვეთის ბოლოები $a$ წრფის მიმართ სხვადასხვა ნახევარსიბრტყეშია. რისი ტოლია $AB$ მონაკვეთის სიგრძე, თუ $A$ და $B$ წერტილებიდან $a$ წრფისადმი დაშვებული მართობთა სიგრძეები შესაბამისად $3$-ისა და $5$-ის ტოლია, ხოლო დაშვებულ მართობთა ფუძეებს შორის მანძილი $6$-ის ტოლია.",
    options: ["$10$", "$9$", "$4\\sqrt{5}$", "$5$", "$15$", "$5\\sqrt{3}$"],
    correct: 0,
    solution: "წერტილები სხვადასხვა მხარესაა, ამიტომ ფუძეებს შორის $6$-ის გასწვრივ და მართობულად $3 + 5 = 8$ მანძილია.<br><br>$AB = \\sqrt{6^2 + 8^2} = 10$.<br><br><strong>პასუხი:</strong> ა) $10$.",
    tag: "",
    area: "algebra",
    topics: ["square-roots"],
    grade: 8,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // 21
  {
    question: "იპოვეთ $\\frac{4x + 9}{\\sqrt{x}}$ გამოსახულების უმცირესი მნიშვნელობა.",
    options: ["$6$", "$10$", "$12$", "$14$", "$7{,}5$", "$9$"],
    correct: 2,
    solution: "$\\dfrac{4x + 9}{\\sqrt{x}} = 4\\sqrt{x} + \\dfrac{9}{\\sqrt{x}} \\ge 2\\sqrt{36} = 12$, ტოლობა $4x = 9$-ზე.<br><br><strong>პასუხი:</strong> გ) $12$.",
    tag: "",
    area: "algebra",
    topics: ["square-roots"],
    grade: 8,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // 22
  {
    question: "რისი ტოლია $\\frac{\\sqrt{x - 2\\sqrt{x - 1}} + \\sqrt{x + 2\\sqrt{x - 1}}}{\\sqrt{x^2 - 4x + 4}}$ გამოსახულების <b>მნიშვნელობა</b>, თუ $x = \\sqrt{2}$.",
    options: ["$2 + \\sqrt{2}$", "$\\frac{1}{\\sqrt{2}}$", "$2 - \\sqrt{2}$", "$\\frac{2}{\\sqrt{2} - 2}$", "$2\\sqrt{2}$", "$1$"],
    correct: 0,
    solution: "$x \\pm 2\\sqrt{x - 1} = (\\sqrt{x - 1} \\pm 1)^2$. $x = \\sqrt{2}$-ზე $\\sqrt{x - 1} < 1$, ამიტომ მრიცხველი $= (1 - \\sqrt{x - 1}) + (\\sqrt{x - 1} + 1) = 2$.<br><br>მნიშვნელი: $|x - 2| = 2 - \\sqrt{2}$. $\\dfrac{2}{2 - \\sqrt{2}} = \\dfrac{2(2 + \\sqrt{2})}{2} = 2 + \\sqrt{2}$.<br><br><strong>პასუხი:</strong> ა) $2 + \\sqrt{2}$.",
    tag: "",
    area: "algebra",
    topics: ["square-roots"],
    grade: 8,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // 23
  {
    question: "გამოითვალეთ: $\\frac{1}{5\\sqrt{4} + 4\\sqrt{5}} + \\frac{1}{6\\sqrt{5} + 5\\sqrt{6}} + \\frac{1}{7\\sqrt{6} + 6\\sqrt{7}} + \\frac{1}{8\\sqrt{7} + 7\\sqrt{8}} + \\frac{1}{9\\sqrt{8} + 8\\sqrt{9}}$.",
    options: ["$\\frac{1}{6}$", "$\\frac{\\sqrt{10} - \\sqrt{2}}{5\\sqrt{2}}$", "$\\frac{2}{3}$", "$\\frac{\\sqrt{10} - \\sqrt{2}}{2}$", "$\\frac{1}{2}$", "$\\frac{3 - \\sqrt{5}}{6}$"],
    correct: 0,
    solution: "$\\dfrac{1}{(n + 1)\\sqrt{n} + n\\sqrt{n + 1}} = \\dfrac{1}{\\sqrt{n}\\sqrt{n + 1}(\\sqrt{n + 1} + \\sqrt{n})} = \\dfrac{\\sqrt{n + 1} - \\sqrt{n}}{\\sqrt{n}\\sqrt{n + 1}} = \\dfrac{1}{\\sqrt{n}} - \\dfrac{1}{\\sqrt{n + 1}}$.<br><br>$n = 4, \\ldots, 8$: ჯამი $\\dfrac{1}{\\sqrt{4}} - \\dfrac{1}{\\sqrt{9}} = \\dfrac{1}{2} - \\dfrac{1}{3} = \\dfrac{1}{6}$.<br><br><strong>პასუხი:</strong> ა) $\\frac{1}{6}$.",
    tag: "",
    area: "algebra",
    topics: ["square-roots"],
    grade: 8,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // 24
  {
    question: "ორი წრეწირის ცენტრების შემაერთებელი მონაკვეთი საერთო შიგა მხებით $4:11$ შეფარდებით იყოფა. რისი ტოლია ცენტრებს შორის მანძილი, თუ შიდა და გარე მხებების სიგრძეები შესაბამისად $20$-ისა და $24$-ის ტოლია.",
    options: ["$30$", "$11\\sqrt{8}$", "$33$", "$26$", "$5\\sqrt{11}$", "$25$"],
    correct: 5,
    solution: "შიგა მხები ცენტრების მონაკვეთს რადიუსების შეფარდებით ყოფს: $r_1 = 4k$, $r_2 = 11k$. მხებების სიგრძეები: $d^2 - (15k)^2 = 400$, $d^2 - (7k)^2 = 576$.<br><br>გამოკლება: $176k^2 = 176$, $k = 1$. $d^2 = 400 + 225 = 625$, $d = 25$.<br><br><strong>პასუხი:</strong> ვ) $25$.",
    tag: "",
    area: "algebra",
    topics: ["divisibility","chords-tangents"],
    grade: 8,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // 25
  {
    question: "მართკუთხა ტრაპეციაში დიაგონალები ურთიერთმართობულია. რისი ტოლია დიდი ფერდის სიგრძე, თუ ფუძეთა სიგრძეები $1$-ისა და $4$-ის ტოლია.",
    options: ["$3\\sqrt{2}$", "$\\sqrt{15}$", "$3$", "$\\sqrt{13}$", "$4$", "$2\\sqrt{3}$"],
    correct: 3,
    solution: "$ABCD$: $AB$ ფუძეების მართობულია, $BC = 1$, $AD = 4$. $AC ⊥ BD$, ამიტომ $∠BAC = ∠ADB$ (ორივე $90°$-ს აკლდება $∠ABD$-ის ტოლი კუთხე), და $ABC \\sim DAB$: $\\dfrac{BC}{AB} = \\dfrac{AB}{AD}$, $AB^2 = 4$, $AB = 2$.<br><br>დიდი ფერდი: $CD = \\sqrt{AB^2 + (AD - BC)^2} = \\sqrt{4 + 9} = \\sqrt{13}$.<br><br><strong>პასუხი:</strong> დ) $\\sqrt{13}$.",
    tag: "",
    area: "geometry",
    topics: ["trapezoid"],
    grade: 8,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  }
];
