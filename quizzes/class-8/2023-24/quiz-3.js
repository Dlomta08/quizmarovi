quizData = [
  // 1
  {
    question: "ჩამოთვლითაგან რისი ტოლია $4x^2 - 16x + 15 = 0$ განტოლების ფესვების სხვაობა.",
    options: [
      "$-2$",
      "$-3$",
      "$0$",
      "$1$",
      "$3$",
      "$5$"
    ],
    correct: 3,
    solution: "$4x^2 - 16x + 15 = (2x - 3)(2x - 5) = 0$, ფესვებია $1{,}5$ და $2{,}5$.<br><br>სხვაობა: $2{,}5 - 1{,}5 = 1$.<br><br><strong>პასუხი:</strong> დ) $1$.",
    tags: [],
    area: "algebra",
    topics: ["quadratic-eq"],
    grade: 8,
    difficulty: 1,
    type: ["solve"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // 2
  {
    question: "იპოვეთ $\\sqrt{x^2 - 4x + 7} = 5$ განტოლების ფესვების ჯამი.",
    options: [
      "$2$",
      "$4$",
      "$16$",
      "$25$",
      "$47$",
      "$0$"
    ],
    correct: 1,
    solution: "$x^2 - 4x + 7 = 25$, ანუ $x^2 - 4x - 18 = 0$ (დისკრიმინანტი დადებითია, ფესვის ქვეშ ყოველთვის $25 > 0$).<br><br>ვიეტის თეორემით ფესვების ჯამია $4$.<br><br><strong>პასუხი:</strong> ბ) $4$.",
    tags: [],
    area: "algebra",
    topics: ["vieta","quadratic-eq"],
    grade: 8,
    difficulty: 1,
    type: ["solve"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // 3
  {
    question: "გამოთვალეთ $\\left( \\frac{\\sqrt{a}}{\\sqrt{b}} + \\frac{\\sqrt{b}}{\\sqrt{a}} - 2 \\right) : \\frac{\\sqrt{a} - \\sqrt{b}}{\\sqrt{ab}(\\sqrt{a} + \\sqrt{b})}$, თუ $a = 9$ და $b = 6$.",
    options: [
      "$3$",
      "$4$",
      "$15$",
      "$7$",
      "$5$",
      "$2$"
    ],
    correct: 0,
    solution: "$\\dfrac{\\sqrt{a}}{\\sqrt{b}} + \\dfrac{\\sqrt{b}}{\\sqrt{a}} - 2 = \\dfrac{a + b - 2\\sqrt{ab}}{\\sqrt{ab}} = \\dfrac{(\\sqrt{a} - \\sqrt{b})^2}{\\sqrt{ab}}$.<br><br>გაყოფის შემდეგ: $\\dfrac{(\\sqrt{a} - \\sqrt{b})^2}{\\sqrt{ab}} \\cdot \\dfrac{\\sqrt{ab}(\\sqrt{a} + \\sqrt{b})}{\\sqrt{a} - \\sqrt{b}} = a - b = 9 - 6 = 3$.<br><br><strong>პასუხი:</strong> ა) $3$.",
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
    question: "იპოვეთ ორი წრეწირის საერთო გარე მხების სიგრძე, თუ წრეწირების რადიუსებია $1$ და $7$, ხოლო ცენტრებს შორის მანძილი $10$.",
    options: [
      "$5$",
      "$6{,}5$",
      "$7$",
      "$8$",
      "$9$",
      "$9{,}5$"
    ],
    correct: 3,
    solution: "საერთო გარე მხების სიგრძე: $\\sqrt{d^2 - (R - r)^2} = \\sqrt{100 - 36} = 8$.<br><br><strong>პასუხი:</strong> დ) $8$.",
    tags: [],
    area: "geometry",
    topics: ["chords-tangents"],
    grade: 8,
    difficulty: 1,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // 5
  {
    question: "იპოვეთ ორი წრეწირის საერთო შიგა მხების სიგრძე, თუ წრეწირების რადიუსებია $3$ და $5$, ხოლო ცენტრებს შორის მანძილი $10$.",
    options: [
      "$3$",
      "$9$",
      "$8$",
      "$5$",
      "$7$",
      "$6$"
    ],
    correct: 5,
    solution: "საერთო შიგა მხების სიგრძე: $\\sqrt{d^2 - (R + r)^2} = \\sqrt{100 - 64} = 6$.<br><br><strong>პასუხი:</strong> ვ) $6$.",
    tags: [],
    area: "geometry",
    topics: ["chords-tangents"],
    grade: 8,
    difficulty: 1,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
// 6
{
  question: "ჩამოთვლითაგან რისი ტოლია $a$, თუ $f(x) = x^2$ და $g(x) = ax - 7$ ფუნქციის გრაფიკები ორ წერტილში იკვეთებიან.",
  options: [
    "$-3$",
    "$-1$",
    "$0$",
    "$4$",
    "$5$",
    "$6$"
  ],
  correct: 5,
  solution: "$x^2 = ax - 7$, ანუ $x^2 - ax + 7 = 0$ უნდა ჰქონდეს ორი ფესვი: $D = a^2 - 28 > 0$, $|a| > 2\\sqrt{7} \\approx 5{,}3$.<br><br>ჩამოთვლილთაგან — $6$.<br><br><strong>პასუხი:</strong> ვ) $6$.",
  tags: [],
  area: "algebra",
  topics: ["quadratic-eq"],
  grade: 8,
  difficulty: 1,
  type: ["compute"],
  method: ["parameter"],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},
// 7
{
  question: "ამოხსენით $\\sqrt{10 - 2x} \\cdot \\sqrt{x - 8} = 0$ განტოლება.",
  options: [
    "$x = 1$",
    "$x = 2$",
    "$x = 3$",
    "$x = 8$",
    "$x = 5$",
    "$x \\in$ ∅"
  ],
  correct: 5,
  solution: "განსაზღვრის არე: $10 - 2x \\ge 0$ და $x - 8 \\ge 0$, ანუ $x \\le 5$ და $x \\ge 8$ — ცარიელია.<br><br><strong>პასუხი:</strong> ვ) $x \\in$ ∅.",
  tags: [],
  area: "algebra",
  topics: ["square-roots"],
  grade: 8,
  difficulty: 1,
  type: ["solve"],
  method: [],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},
// 8
{
  question: "თუ $a = 10101_2$ და $b = 1110_2$ ორობით სისტემაში, მაშინ რისი ტოლია $a + b$ ათობით სისტემაში?",
  options: [
    "$27$",
    "$45$",
    "$11211$",
    "$1000$",
    "$35$",
    "$33$"
  ],
  correct: 4,
  solution: "$10101_2 = 16 + 4 + 1 = 21$, $1110_2 = 8 + 4 + 2 = 14$.<br><br>$21 + 14 = 35$.<br><br><strong>პასუხი:</strong> ე) $35$.",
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
  question: "სამკუთხედის გვერდებია $7$, $9$ და $12$. იპოვეთ უმცირესი სიმაღლის სიგრძე.",
  options: [
    "$3$",
    "$\\frac{7\\sqrt{5}}{3}$",
    "$\\frac{2\\sqrt{7}}{5}$",
    "$\\frac{5\\sqrt{3}}{2}$",
    "$5$",
    "$1$"
  ],
  correct: 1,
  solution: "უმცირესი სიმაღლე უდიდეს გვერდზეა დაშვებული. ჰერონის ფორმულით ($p = 14$): $S = \\sqrt{14 \\cdot 7 \\cdot 5 \\cdot 2} = 14\\sqrt{5}$.<br><br>$h = \\dfrac{2S}{12} = \\dfrac{7\\sqrt{5}}{3}$.<br><br><strong>პასუხი:</strong> ბ) $\\frac{7\\sqrt{5}}{3}$.",
  tags: [],
  area: "geometry",
  topics: ["cevians"],
  grade: 8,
  difficulty: 1,
  type: ["compute"],
  method: [],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},
// 10
{
  question: "$R$ რადიუსიანი ორი ტოლი წრეწირის ცენტრებს შორის მანძილია $R$. ამ წრეწირების გადაკვეთის $C$ წერტილზე გავლებულია ცენტრების შემაერთებელი წრფის პარალელური წრფე, რომელიც წრეწირებს შესაბამისად $A$ და $B$ წერტილებში კვეთს. იპოვეთ $AB$ მონაკვეთის სიგრძე.",
  options: [
    "$R$",
    "$2R$",
    "$\\frac{1}{2}R$",
    "$\\frac{3}{2}R$",
    "$\\frac{3}{4}R$",
    "$3R$"
  ],
  correct: 1,
  solution: "ცენტრებიდან $AB$ წრფეზე დაშვებული მართობები ყოფენ $AC$ და $CB$ ქორდებს შუაზე. ამ მართობების ფუძეებს შორის მანძილი ცენტრებს შორის მანძილის, ანუ $R$-ის ტოლია.<br><br>$AB = AC + CB = 2 \\cdot R = 2R$.<br><br><strong>პასუხი:</strong> ბ) $2R$.",
  tags: [],
  area: "geometry",
  topics: ["parallel-lines"],
  grade: 8,
  difficulty: 2,
  type: ["compute"],
  method: [],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},
// 11
{
  question: "$a = 3 + \\sqrt{2}$, &thinsp; $b = 2 + \\sqrt{5}$ &thinsp;  და &thinsp;  $c = 2\\sqrt{5}$ &thinsp; რიცხვები დაალაგეთ ზრდის მიხედვით.",
  options: [
    "$a, b, c$",
    "$c, b, a$",
    "$c, a, b$",
    "$a, c, b$",
    "$b, c, a$",
    "$b, a, c$"
  ],
  correct: 5,
  solution: "$a \\approx 3 + 1{,}414 = 4{,}414$, $b \\approx 2 + 2{,}236 = 4{,}236$, $c = \\sqrt{20} \\approx 4{,}472$.<br><br>$b < a < c$.<br><br><strong>პასუხი:</strong> ვ) $b, a, c$.",
  tags: [],
  area: "algebra",
  topics: ["numeric-ineq"],
  grade: 8,
  difficulty: 2,
  type: ["compute"],
  method: [],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},
// 12
{
  question: "გამოთვალეთ $(\\sqrt{20} + \\sqrt{28}) \\left( \\frac{1}{\\sqrt{7} - \\sqrt{6}} - \\frac{1}{\\sqrt{6} - \\sqrt{5}} \\right)$.",
  options: [
    "$4$",
    "$1$",
    "$7$",
    "$6$",
    "$3$",
    "$15$"
  ],
  correct: 0,
  solution: "$\\dfrac{1}{\\sqrt{7} - \\sqrt{6}} = \\sqrt{7} + \\sqrt{6}$, $\\dfrac{1}{\\sqrt{6} - \\sqrt{5}} = \\sqrt{6} + \\sqrt{5}$, სხვაობა $\\sqrt{7} - \\sqrt{5}$.<br><br>$2(\\sqrt{5} + \\sqrt{7})(\\sqrt{7} - \\sqrt{5}) = 2(7 - 5) = 4$.<br><br><strong>პასუხი:</strong> ა) $4$.",
  tags: [],
  area: "algebra",
  topics: ["square-roots"],
  grade: 8,
  difficulty: 2,
  type: ["compute"],
  method: [],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},
// 13
{
  question: "გაამარტივეთ $\\frac{x^2 - 9}{\\sqrt{x^2 - 6x + 9}} + (\\sqrt{2 - x})^2$ გამოსახულება.",
  options: [
    "$1$",
    "$1 - x$",
    "$5$",
    "$-1 - 2x$",
    "$0$",
    "$x + 3$"
  ],
  correct: 3,
  solution: "$(\\sqrt{2 - x})^2$-ის გამო $x \\le 2$, ამიტომ $\\sqrt{(x - 3)^2} = |x - 3| = 3 - x$.<br><br>$\\dfrac{(x - 3)(x + 3)}{3 - x} + 2 - x = -(x + 3) + 2 - x = -1 - 2x$.<br><br><strong>პასუხი:</strong> დ) $-1 - 2x$.",
  tags: [],
  area: "algebra",
  topics: ["rational-expr"],
  grade: 8,
  difficulty: 2,
  type: ["compute"],
  method: [],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},
// 14
{
  question: "რომბის პერიმეტრი $68$-ია, ხოლო დიაგონალების ჯამი $46$-ია. იპოვეთ დიაგონალების სხვაობა.",
  options: [
    "$18$",
    "$22$",
    "$14$",
    "$16$",
    "$12$",
    "$20$"
  ],
  correct: 2,
  solution: "გვერდი $17$-ია. დიაგონალების ნახევრები და გვერდი მართკუთხა სამკუთხედს ქმნიან: $d_1^2 + d_2^2 = 4 \\cdot 289 = 1156$.<br><br>$(d_1 + d_2)^2 = 2116$, ამიტომ $2d_1d_2 = 960$ და $(d_1 - d_2)^2 = 1156 - 960 = 196$.<br><br>$|d_1 - d_2| = 14$.<br><br><strong>პასუხი:</strong> გ) $14$.",
  tags: [],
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
  question: "მართკუთხა სამკუთხედის კათეტებია $\\frac{3 - \\sqrt{7}}{\\sqrt{2} + \\sqrt{6}}$ და $\\sqrt{\\frac{3\\sqrt{7} + 8 + 8\\sqrt{3}}{4 + 2\\sqrt{3}}}$. იპოვეთ ჰიპოტენუზისადმი გავლებული მედიანის სიგრძე.",
  options: [
    "$1$",
    "$2\\sqrt{2}$",
    "$3$",
    "$\\sqrt{3}$",
    "$\\sqrt{2}$",
    "$\\sqrt{7}$"
  ],
  correct: 0,
  solution: "პირველი კათეტის კვადრატი: $\\dfrac{(3 - \\sqrt{7})^2}{(\\sqrt{2} + \\sqrt{6})^2} = \\dfrac{16 - 6\\sqrt{7}}{8 + 4\\sqrt{3}} = \\dfrac{8 - 3\\sqrt{7}}{4 + 2\\sqrt{3}}$.<br><br>ჰიპოტენუზის კვადრატი: $\\dfrac{8 - 3\\sqrt{7} + 3\\sqrt{7} + 8 + 8\\sqrt{3}}{4 + 2\\sqrt{3}} = \\dfrac{16 + 8\\sqrt{3}}{4 + 2\\sqrt{3}} = 4$.<br><br>ჰიპოტენუზა $2$-ია, მედიანა მისი ნახევარი — $1$.<br><br><strong>პასუხი:</strong> ა) $1$.",
  tags: [],
  area: "geometry",
  topics: ["right-triangle"],
  grade: 8,
  difficulty: 2,
  type: ["compute"],
  method: [],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},
// 16
{
  question: `შემდეგი სამი უტოლობიდან რომელი სრულდება $x$-ის ყველა დასაშვები მნიშვნელობისათვის? <br><br>
  $(A)$ $\\sqrt{x - 5} + \\frac{1}{\\sqrt{x - 5}} \\geq 7 - x$ &emsp; $(B)$ $\\sqrt{x - 5} + \\sqrt{x + 5} \\leq 2\\sqrt{x}$ &emsp;$(C)$ $\\sqrt{x^2 - 25} \\geq \\frac{2}{\\frac{1}{x - 5} + \\frac{1}{x + 5}}$`,
  options: [
    "მხოლოდ A",
    "მხოლოდ B",
    "მხოლოდ C",
    "მხოლოდ A და C",
    "მხოლოდ A და B",
    "სამივე"
  ],
  correct: 5,
  solution: "(A) $x > 5$: მარცხნივ $t + \\dfrac{1}{t} \\ge 2$, მარჯვნივ $7 - x < 2$ — სრულდება.<br><br>(B) $\\dfrac{u + v}{2} \\le \\sqrt{\\dfrac{u^2 + v^2}{2}}$, სადაც $u = \\sqrt{x - 5}$, $v = \\sqrt{x + 5}$: $\\dfrac{u + v}{2} \\le \\sqrt{x}$ — სრულდება.<br><br>(C) მარჯვნივ $x - 5$ და $x + 5$ რიცხვების ჰარმონიული საშუალოა, მარცხნივ — გეომეტრიული; გეომეტრიული ჰარმონიულზე ნაკლები არ არის — სრულდება.<br><br><strong>პასუხი:</strong> ვ) სამივე.",
  tags: [],
  area: "algebra",
  topics: ["square-roots"],
  grade: 8,
  difficulty: 2,
  type: ["solve"],
  method: [],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},
// 17
{
  question: "მოცემულია $P(x) = ax^3 + bx^2 + cx + d$ ფუნქცია.  ჩამოთვლითაგან $a$, $b$, $c$ და $d$ კოეფიციენტების რომელი ოთხეულისთვის იქნება $P(3) = 47$ ტოლობა შეჭმარიტი? (სავარაუდო პასუხებში $a$, $b$, $c$, $d$ თანმიმდევრობა იგულისხმება)",
  options: [
    "$1, 1, 1, 1$",
    "$2, 0, 0, 1$",
    "$1, 2, 2, 0$",
    "$1, 1, 2, 2$",
    "$1, 2, 0, 2$",
    "$1, 1, 1, 2$"
  ],
  correct: 4,
  solution: "$P(3) = 27a + 9b + 3c + d$. შევამოწმოთ: $(1, 2, 0, 2)$: $27 + 18 + 0 + 2 = 47$.<br><br>(სხვა ოთხეულები იძლევა $40, 55, 51, 44, 41$.)<br><br><strong>პასუხი:</strong> ე) $1, 2, 0, 2$.",
  tags: [],
  area: "algebra",
  topics: ["polynomials"],
  grade: 8,
  difficulty: 2,
  type: ["compute"],
  method: [],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},
// 18
{
  question: "ცნობილია, რომ $f(x) = \\sqrt{7 - x^2 + 6x}$ ფუნქციის უდიდესი მნიშვნელობა $b$-ს ტოლია და მიიღწევა როდესაც $x = a$. იპოვეთ $a + b$.",
  options: [
    "$7$",
    "$6$",
    "$4$",
    "$13$",
    "$16$",
    "$18$"
  ],
  correct: 0,
  solution: "$7 - x^2 + 6x = 16 - (x - 3)^2 \\le 16$, ამიტომ $f(x) \\le 4$, ტოლობა $x = 3$-ზე.<br><br>$a = 3$, $b = 4$, $a + b = 7$.<br><br><strong>პასუხი:</strong> ა) $7$.",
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
  question: "$ABCD$ ოთხკუთხედი, რომლის დიაგონალები ურთიერთმართობულია, ჩახაზულია წრეწირში. დიაგონალების გადაკვეთის $M$ წერტილზე გავლებულია $AB$-ს მართობული წრფე, რომელიც $CD$-ს გადაკვეთს $N$ წერტილში. იპოვეთ $MN$, თუ $MD = 6$ და $MC = 8$.",
  options: [
    "$3{,}6$",
    "$4{,}8$",
    "$5$",
    "$6{,}4$",
    "$10$",
    "$12$"
  ],
  correct: 2,
  solution: "ვთქვათ, მართობი $AB$-ს კვეთს $H$-ში. $\\angle NMD = \\angle BMH = \\angle MAB = \\angle CAB = \\angle CDB$ (ერთსა და იმავე $AD$ რკალზე დაყრდნობილი კუთხეები), ამიტომ $NM = ND$; ანალოგიურად $NM = NC$.<br><br>$N$ არის $CD$-ს შუა წერტილი: $MN = \\dfrac{CD}{2} = \\dfrac{\\sqrt{6^2 + 8^2}}{2} = 5$.<br><br><strong>პასუხი:</strong> გ) $5$.",
  tags: [],
  area: "geometry",
  topics: ["inscribed-circum"],
  grade: 8,
  difficulty: 3,
  type: ["compute"],
  method: [],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},
// 20
{
  question: `რომელი აგებაა შესაძლებელი მხოლოდ ფარგლისა და დანაყოფების არმქონე სახაზავით? <br><br>
  $(A)$ ააგეთ მოცემული წრეწირის მხები, რომელიც გადის წრეწირის გარეთ მდებარე მოცემულ წერტილზე. <br><br>
  $(B)$ ააგეთ მოცემული ორი არატოლი არაგადამკვეთი წრეწირის საერთო გარე მხები. <br><br>
  $(C)$ ააგეთ სამკუთხედი მისი სამი მედიანის მიხედვით.`,
  options: [
    "მხოლოდ A",
    "მხოლოდ B",
    "მხოლოდ C",
    "მხოლოდ A და B",
    "მხოლოდ A და C",
    "სამივე"
  ],
  correct: 5,
  solution: "სამივე კლასიკური აგებაა: (A) მხები გარე წერტილიდან აიგება წრეწირით, რომლის დიამეტრია წერტილის ცენტრთან შემაერთებელი მონაკვეთი; (B) საერთო გარე მხები აიგება $R - r$ რადიუსიანი დამხმარე წრეწირის მხებით; (C) მედიანების $\\dfrac{2}{3}$-ებით აიგება სამკუთხედი, საიდანაც საძიებელი სამკუთხედი აღდგება.<br><br><strong>პასუხი:</strong> ვ) სამივე.",
  tags: [],
  area: "geometry",
  topics: ["constructions"],
  grade: 8,
  difficulty: 3,
  type: ["construction"],
  method: [],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},
// 21
{
  question: "იპოვეთ $(2x^2 - 9x + 9)\\sqrt{x-2} = 0$ განტოლების ამონახსნთა ჯამი.",
  options: [
    "$0$",
    "$4{,}5$",
    "$8$",
    "$9{,}5$",
    "$5$",
    "$2$"
  ],
  correct: 4,
  solution: "განსაზღვრის არე: $x \\ge 2$. $\\sqrt{x - 2} = 0 \\Rightarrow x = 2$; $2x^2 - 9x + 9 = (2x - 3)(x - 3) = 0 \\Rightarrow x = 1{,}5$ (არ გამოდგება) ან $x = 3$.<br><br>ჯამი: $2 + 3 = 5$.<br><br><strong>პასუხი:</strong> ე) $5$.",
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
// 22
{
  question: "იპოვეთ $a$-ს ყველა იმ მნიშვნელობათა ჯამი, რომელთათვისაც $\\frac{x^2 - 6x + a}{x^2 - 4} = 0$ განტოლებას ექნება ერთი ამონახსნი.",
  options: [
    "$-7$",
    "$-6$",
    "$0$",
    "$1$",
    "$6$",
    "$17$"
  ],
  correct: 3,
  solution: "ერთი ამონახსნი მიიღება, როცა: მრიცხველს ორმაგი ფესვი აქვს — $a = 9$, $x = 3$; ან ერთ-ერთი ფესვი $\\pm 2$-ია: $x = 2 \\Rightarrow a = 8$ (მეორე ფესვი $4$); $x = -2 \\Rightarrow a = -16$ (მეორე ფესვი $8$).<br><br>ჯამი: $9 + 8 - 16 = 1$.<br><br><strong>პასუხი:</strong> დ) $1$.",
  tags: [],
  area: "algebra",
  topics: ["quadratic-eq","rational-eq"],
  grade: 8,
  difficulty: 3,
  type: ["solve"],
  method: [],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},
// 23
{
  question: "ათობით ჩანაწერში სამნიშნა რიცხვი წარმოადგენს ნატურალური რიცხვის კვადრატს. ჩამოთვლილთაგან რისი ტოლი შეიძლება იყოს მისი ციფრთა ჯამი, თუ ამ სამნიშნა რიცხვის ორობითი ჩანაწერი ზუსტად ორ ცალ $1$-იანს შეიცავს?",
  options: [
    "$4$",
    "$9$",
    "$5$",
    "$10$",
    "$16$",
    "$7$"
  ],
  correct: 1,
  solution: "რიცხვი $2^m + 2^k$ სახისაა. სამნიშნა კვადრატებიდან ასეთია $144 = 128 + 16$ და $576 = 512 + 64$ (ორივე $9 \\cdot 2^{2j}$ სახისაა).<br><br>ციფრთა ჯამები: $1 + 4 + 4 = 9$, $5 + 7 + 6 = 18$. ჩამოთვლილთაგან — $9$.<br><br><strong>პასუხი:</strong> ბ) $9$.",
  tags: [],
  area: "algebra",
  topics: ["divisibility","number-systems"],
  grade: 8,
  difficulty: 3,
  type: ["compute"],
  method: [],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},
// 24
{

  image: "quizzes/class-8/images/23-24mesame.webp",
  question: "$ABCD$ მართკუთხედში (იხ. ნახაზი) $F$ წერტილი $CD$ გვერდის შუაწერტილია. $BF$ მონაკვეთზე აღებულია $K$ წერტილი ისე, რომ $BK = 8$, $KF = 2$ და $\\angle AKD = 90^\\circ$. იპოვეთ $AB \\cdot BC$ ნამრავლი.",
  options: [
    "$32$",
    "$48$",
    "$60$",
    "$72$",
    "$90$",
    "$42$"
  ],
  correct: 2,
  solution: "ვთქვათ $AB = a$, $BC = b$, $H$ — $K$-ს გეგმილი $AD$-ზე. $BK : BF = 4 : 5$, ამიტომ $KH = a - \\dfrac{4}{5} \\cdot \\dfrac{a}{2} = 0{,}6a$, $AH = 0{,}8b$, $HD = 0{,}2b$.<br><br>$AKD$ მართკუთხა სამკუთხედში $KH^2 = AH \\cdot HD$: $0{,}36a^2 = 0{,}16b^2$, $b = 1{,}5a$.<br><br>$BF^2 = \\dfrac{a^2}{4} + b^2 = 2{,}5a^2 = 100$, $a^2 = 40$. $AB \\cdot BC = 1{,}5a^2 = 60$.<br><br><strong>პასუხი:</strong> გ) $60$.",
  tags: [],
  area: "geometry",
  topics: ["rhombus-rect-sq"],
  grade: 8,
  difficulty: 3,
  type: ["compute"],
  method: [],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},
// 25
{
  question: "$ABC$ მართკუთხა სამკუთხედში, რომლის $\\angle B = 30^\\circ$, ჩახაზულია $10$-ის ტოლი რადიუსის მქონე წრეწირი. მეორე წრეწირი სამკუთხედის გარედან ეხება $AC$ კათეტს და აგრეთვე ეხება $BA$ ჰიპოტენუზისა და $BC$ კათეტის გაგრძელებებს. იპოვეთ მანძილი ამ ორ წრეწირის ცენტრებს შორის.",
  options: [
    "$5$",
    "$10$",
    "$20$",
    "$5\\sqrt{2}$",
    "$10\\sqrt{2}$",
    "$20\\sqrt{2}$"
  ],
  correct: 5,
  solution: "ორივე ცენტრი $B$ კუთხის ბისექტრისაზეა. ჩახაზული წრეწირის $I$ ცენტრი $C$ კუთხის ბისექტრისაზეა, გარე წრეწირის $J$ ცენტრი — $C$-ს გარე კუთხის ბისექტრისაზე, ამიტომ $\\angle ICJ = 90^\\circ$.<br><br>$CI = r\\sqrt{2} = 10\\sqrt{2}$. $\\angle BIC = 180^\\circ - 15^\\circ - 45^\\circ = 120^\\circ$, ამიტომ $\\angle CIJ = 60^\\circ$.<br><br>$IJ = \\dfrac{CI}{\\cos 60^\\circ} = 20\\sqrt{2}$.<br><br><strong>პასუხი:</strong> ვ) $20\\sqrt{2}$.",
  tags: [],
  area: "geometry",
  topics: ["right-triangle"],
  grade: 8,
  difficulty: 3,
  type: ["compute"],
  method: [],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
}
];

