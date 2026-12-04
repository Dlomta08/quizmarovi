quizData = [
  // 1
  {
    question: "გამოთვალეთ: $\\frac{(-12)^{-6} \\cdot 16^3}{81^{-2}}$.",
    options: ["$4$", "$-\\frac{3}{8}$", "$\\frac{16}{27}$", "$9$", "$-\\frac{1}{8}$", "$6$"],
    correct: 3,
    solution: "$(-12)^{-6} = 12^{-6} = 2^{-12} \\cdot 3^{-6}$, $16^3 = 2^{12}$, $81^{-2} = 3^{-8}$.<br><br>$\\dfrac{2^{-12} \\cdot 3^{-6} \\cdot 2^{12}}{3^{-8}} = 3^2 = 9$.<br><br><strong>პასუხი:</strong> დ) $9$.",
    tag: "",
    area: "algebra",
    topics: ["powers"],
    grade: 8,
    difficulty: 1,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // 2
  {
    question: "იპოვეთ $\\left\\{ \\begin{array}{l} 1 - x \\leq \\sqrt{199} \\\\ 2x \\leq \\sqrt{80} \\end{array} \\right.$ უტოლობათა სისტემის მთელი ამონახსნების რაოდენობა.",
    options: ["$23$", "$15$", "$18$", "$20$", "$22$", "$17$"],
    correct: 2,
    solution: "$x \\ge 1 - \\sqrt{199}$; $14 < \\sqrt{199} < 15$, ამიტომ $-14 < 1 - \\sqrt{199} < -13$, ე.ი. მთელი $x \\ge -13$.<br><br>$x \\le \\dfrac{\\sqrt{80}}{2} = \\sqrt{20}$, $4 < \\sqrt{20} < 5$, ე.ი. მთელი $x \\le 4$.<br><br>$-13, \\ldots, 4$ — $18$ რიცხვი.<br><br><strong>პასუხი:</strong> გ) $18$.",
    tag: "",
    area: "algebra",
    topics: ["linear-systems","linear-ineq"],
    grade: 8,
    difficulty: 1,
    type: ["solve"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // 3
  {
    question: "ჩამოთვლილთაგან რომელი მიიღება $(a - \\frac{1}{b} - \\frac{1}{ab} + 1) : (1 - \\frac{1}{ab})$ გამოსახულების გამარტივებით?",
    options: ["$a + b$", "$b - 1$", "$a - b$", "$a + 1$", "$ab$", "$a$"],
    correct: 3,
    solution: "$a + 1 - \\dfrac{1}{b} - \\dfrac{1}{ab} = (a + 1) - \\dfrac{a + 1}{ab} = (a + 1)\\left(1 - \\dfrac{1}{ab}\\right)$.<br><br>გავყოთ $1 - \\dfrac{1}{ab}$-ზე: $a + 1$.<br><br><strong>პასუხი:</strong> დ) $a + 1$.",
    tag: "",
    area: "algebra",
    topics: [],
    grade: 8,
    difficulty: 1,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // 4
  {
    question: "$5$ სმ და $3$ სმ რადიუსიანი წრეწირების ცენტრებზე გამავალ წრფესა და საერთო გარე მხებს შორის კუთხის სინუსი $\\frac{1}{3}$-ის ტოლია. იპოვეთ საერთო გარე მხების წრეწირებთან შეხების წერტილებს შორის მანძილი.",
    options: ["$4\\sqrt{2}$", "$4$", "$2\\sqrt{6}$", "$6$", "$2\\sqrt{15}$", "$8$"],
    correct: 0,
    solution: "ცენტრებს შორის მანძილი $d$; რადიუსების სხვაობა $2$ და მხებთან კუთხე: $\\sin φ = \\dfrac{5 - 3}{d} = \\dfrac{1}{3}$, $d = 6$.<br><br>შეხების წერტილებს შორის: $\\sqrt{d^2 - (5 - 3)^2} = \\sqrt{36 - 4} = 4\\sqrt{2}$.<br><br><strong>პასუხი:</strong> ა) $4\\sqrt{2}$.",
    tag: "",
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
    question: "$ABC$ სამკუთხედში $AM$ და $CN$ მედიანების სიგრძე შესაბამისად $9$-ისა და $12$-ის ტოლია. იპოვეთ $BK$ მედიანის სიგრძე, თუ $AC$ გვერდის სიგრძე $10$-ის ტოლია.",
    options: ["$18$", "$7{,}5$", "$24$", "$12$", "$10{,}8$", "$15$"],
    correct: 5,
    solution: "მედიანის ფორმულა: $m_a^2 = \\dfrac{2b^2 + 2c^2 - a^2}{4}$. $BC = a$, $AB = c$, $AC = 10$: $2c^2 - a^2 = 124$ და $2a^2 - c^2 = 376$.<br><br>$c^2 = 208$, $a^2 = 292$. $BK^2 = \\dfrac{2 \\cdot 292 + 2 \\cdot 208 - 100}{4} = 225$, $BK = 15$.<br><br><strong>პასუხი:</strong> ვ) $15$.",
    tag: "",
    area: "geometry",
    topics: ["cevians"],
    grade: 8,
    difficulty: 1,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // 6
  {
    question: "იპოვეთ $\\left(\\frac{1}{(x - 1)^{-2}}\\right)^2$ გამოსახულების მნიშვნელობა, თუ $x$ არის $\\frac{1}{2x - 2} = \\frac{2x - 0{,}5}{x^3 - 1}$ განტოლების ამონახსნი.",
    options: ["$16$", "$\\frac{1}{256}$", "$81$", "$\\frac{81}{16}$", "$1$", "$\\frac{1}{16}$"],
    correct: 4,
    solution: "$x \\ne 1$: $\\dfrac{1}{2(x - 1)} = \\dfrac{2x - 0{,}5}{(x - 1)(x^2 + x + 1)}$, ამიტომ $x^2 + x + 1 = 4x - 1$, $x^2 - 3x + 2 = 0$, $x = 2$ ($x = 1$ დაუშვებელია).<br><br>$\\left(\\dfrac{1}{(x - 1)^{-2}}\\right)^2 = (x - 1)^4 = 1$.<br><br><strong>პასუხი:</strong> ე) $1$.",
    tag: "",
    area: "algebra",
    topics: ["rational-eq"],
    grade: 8,
    difficulty: 1,
    type: ["solve"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // 7
  {
    question: "თუ $x > 0$, მაშინ $\\left(\\frac{|x| + 1}{|x^2| + x}\\right)^{-1} + |{-x}|$ ტოლია:",
    options: ["$0$", "$2x$", "$-2x$", "$x$", "$-x$", "$1$"],
    correct: 1,
    solution: "$x > 0$: $\\dfrac{x + 1}{x^2 + x} = \\dfrac{1}{x}$, მისი შებრუნებული $x$. $|-x| = x$.<br><br>ჯამი: $2x$.<br><br><strong>პასუხი:</strong> ბ) $2x$.",
    tag: "",
    area: "algebra",
    topics: [],
    grade: 8,
    difficulty: 1,
    type: ["compute"],
    method: ["absolute"],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // 8
  {
    question: "რისი ტოლია $\\left\\{ \\begin{array}{l} x^2 + y^2 = 6 \\frac{1}{4} \\\\ xy = -3 \\end{array} \\right.$ განტოლებათა სისტემის $(x; y)$ ამონახსენთა რაოდენობა?",
    options: ["$1$", "$2$", "$3$", "$4$", "$5$", "$6$"],
    correct: 3,
    solution: "$(x + y)^2 = 6{,}25 - 6 = 0{,}25$, $(x - y)^2 = 6{,}25 + 6 = 12{,}25$.<br><br>$x + y = \\pm 0{,}5$, $x - y = \\pm 3{,}5$ — ნიშნების $4$ კომბინაცია, $4$ ამონახსნი.<br><br><strong>პასუხი:</strong> დ) $4$.",
    tag: "",
    area: "algebra",
    topics: ["nonlinear-systems","linear-systems","quadratic-eq"],
    grade: 8,
    difficulty: 1,
    type: ["solve"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // 9
  {
    question: "მართკუთხედში წვეროდან დიაგონალზე დაშვებული სიმაღლე დიაგონალს ყოფს $1:3$ შეფარდებით. იპოვეთ მართკუთხედზე შემოხაზული წრეწირის დიამეტრის სიგრძე, თუ მისი მცირე გვერდის სიგრძეა $8$.",
    options: ["$20$", "$18$", "$12$", "$16$", "$10$", "$24$"],
    correct: 3,
    solution: "მართკუთხედი $ABCD$, $AH ⊥ BD$, $BH : HD = 1 : 3$, $AB = 8$ (მცირე გვერდი მცირე გეგმილის მხარესაა). კათეტი საშუალო პროპორციულია: $AB^2 = BH \\cdot BD = \\dfrac{BD^2}{4}$.<br><br>$BD = 16$ — ეს დიაგონალი შემოხაზული წრეწირის დიამეტრია.<br><br><strong>პასუხი:</strong> დ) $16$.",
    tag: "",
    area: "geometry",
    topics: ["inscribed-circum","rhombus-rect-sq"],
    grade: 8,
    difficulty: 1,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // 10
  {
    question: "$AB$ მონაკვეთის ბოლოები $a$ წრფის მიმართ სხვადასხვა ნახევარსიბრტყეშია. რისი ტოლია $AB$ მონაკვეთის სიგრძე, თუ $A$ და $B$ წერტილებიდან $a$ წრფისადმი დაშვებული მართობთა სიგრძეები შესაბამისად $9$-ისა და $6$-ის ტოლია, ხოლო დაშვებული მართობთა ფუძეებს შორის მანძილი $8$-ის ტოლია.",
    options: ["$17$", "$16$", "$6\\sqrt{5}$", "$20$", "$15$", "$8\\sqrt{3}$"],
    correct: 0,
    solution: "წერტილები სხვადასხვა მხარესაა: $AB = \\sqrt{8^2 + (9 + 6)^2} = \\sqrt{64 + 225} = 17$.<br><br><strong>პასუხი:</strong> ა) $17$.",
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
  // 11
  {
    question: "რისი ტოლია $a$ პარამეტრის მნიშვნელობა, თუ $x^2 + ax - 12 = 0$ განტოლების ფესვები აკმაყოფილებს $\\frac{1}{x_1} + \\frac{1}{x_2} = -\\frac{2}{3}$ პირობას?",
    options: ["$6$", "$-4$", "$12$", "$-8$", "$10$", "$-6$"],
    correct: 3,
    solution: "$\\dfrac{1}{x_1} + \\dfrac{1}{x_2} = \\dfrac{x_1 + x_2}{x_1x_2} = \\dfrac{-a}{-12} = \\dfrac{a}{12} = -\\dfrac{2}{3}$.<br><br>$a = -8$.<br><br><strong>პასუხი:</strong> დ) $-8$.",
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
  // 12
  {
    question: "რისი ტოლია $\\sqrt{(\\sqrt{3} + 2)^2} - \\sqrt{(\\sqrt{3} - 2)^2}$ გამოსახულების მნიშვნელობა?",
    options: ["$4$", "$3\\sqrt{3} - 4$", "$5$", "$2\\sqrt{3}$", "$\\sqrt{5}$", "$2\\sqrt{3} - 6$"],
    correct: 3,
    solution: "$\\sqrt{t^2} = |t|$: $|\\sqrt{3} + 2| - |\\sqrt{3} - 2| = (\\sqrt{3} + 2) - (2 - \\sqrt{3}) = 2\\sqrt{3}$.<br><br><strong>პასუხი:</strong> დ) $2\\sqrt{3}$.",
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
  // 13
  {
    question: "წილადის მრიცხველი ერთით ნაკლებია მნიშვნელზე. მოცემული და მისი შებრუნებული წილადების ჯამი $2{,}05$-ის ტოლია. რისი ტოლია ამ წილადის და მისი შებრუნებული წილადის სხვაობის მოდული.",
    options: ["$0{,}8$", "$0{,}45$", "$0{,}9$", "$0{,}6$", "$0{,}65$", "$0{,}5$"],
    correct: 1,
    solution: "$x + \\dfrac{1}{x} = 2{,}05$, $x^2 - 2{,}05x + 1 = 0$: $x = 0{,}8$ ან $x = 1{,}25$. მრიცხველი ნაკლებია, ამიტომ $x = 0{,}8 = \\dfrac{4}{5}$.<br><br>$|0{,}8 - 1{,}25| = 0{,}45$.<br><br><strong>პასუხი:</strong> ბ) $0{,}45$.",
    tag: "",
    area: "algebra",
    topics: [],
    grade: 8,
    difficulty: 2,
    type: ["compute"],
    method: ["absolute"],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // 14
  {
    question: "ტოლფერდა ტრაპეციაში ჩაიხაზება წრეწირი. იპოვეთ ამ წრეწირის რადიუსის სიგრძე, თუ ერთ-ერთი ფუძის სიგრძე $2$-ის ტოლია, ხოლო დიაგონალების შუაწერტილების შემაერთებელი მონაკვეთის სიგრძე $3$-ის ტოლია.",
    options: ["$3$", "$1$", "$\\sqrt{5}$", "$2{,}5$", "$2$", "$\\sqrt{3}$"],
    correct: 4,
    solution: "დიაგონალების შუაწერტილებს შორის მანძილი $\\dfrac{a - b}{2} = 3$; მცირე ფუძე $2$-ია, ამიტომ დიდი $8$.<br><br>წრეწირი ჩაიხაზება, ამიტომ ფერდების ჯამი ფუძეების ჯამია: ფერდი $5$. სიმაღლე: $\\sqrt{25 - 3^2} = 4$, ხოლო $r = \\dfrac{h}{2} = 2$.<br><br><strong>პასუხი:</strong> ე) $2$.",
    tag: "",
    area: "geometry",
    topics: ["trapezoid","isosceles"],
    grade: 8,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // 15
  {
    question: "წრეწირი გადის $ABCD$ კვადრატის $A$ და $B$ წვეროებზე და $CD$ გვერდს ეხება $K$ წერტილში, ხოლო $AD$ და $BC$ გვერდებს კვეთს შესაბამისად $M$ და $N$ წერტილებში. რისი ტოლია ამ წრეწირის რადიუსი, თუ $DM = 2$.",
    options: ["$4$", "$2\\sqrt{7}$", "$3$", "$2\\sqrt{5}$", "$5$", "$4\\sqrt{2}$"],
    correct: 4,
    solution: "კვადრატის გვერდი $s$, $D(0; 0)$, $A(0; s)$. სიმეტრიის გამო $K$ არის $CD$-ს შუაწერტილი, ცენტრი $\\left(\\dfrac{s}{2}; R\\right)$. $A$-ზე გავლით: $\\dfrac{s^2}{4} + (s - R)^2 = R^2$, $R = \\dfrac{5s}{8}$.<br><br>$AD$-ზე ($x = 0$): $y^2 - 2Ry + \\dfrac{s^2}{4} = 0$, ფესვების ნამრავლი $\\dfrac{s^2}{4}$; ერთი ფესვია $s$ ($A$), მეორე $\\dfrac{s}{4} = DM = 2$.<br><br>$s = 8$, $R = 5$.<br><br><strong>პასუხი:</strong> ე) $5$.",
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
  // 16
  {
    question: "იპოვეთ საკორდინატო სიბრტყეზე $|x| + |y| \\leq 2$ უტოლობით შემოსაზღვრული ფიგურის პერიმეტრი.",
    options: ["$8\\sqrt{2}$", "$8$", "$4\\sqrt{2}$", "$4$", "$6\\sqrt{2}$", "$16$"],
    correct: 0,
    solution: "ფიგურა კვადრატია წვეროებით $(\\pm 2; 0)$, $(0; \\pm 2)$. გვერდი: $\\sqrt{4 + 4} = 2\\sqrt{2}$.<br><br>პერიმეტრი: $8\\sqrt{2}$.<br><br><strong>პასუხი:</strong> ა) $8\\sqrt{2}$.",
    tag: "",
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
    question: "იპოვეთ $xy + 2y = 15 + 2x$ განტოლების მთელ ამონახსნთა $(x; y)$ წყვილების რაოდენობა.",
    options: ["$1$", "$2$", "$3$", "$4$", "$5$", "$6$"],
    correct: 3,
    solution: "$xy + 2y - 2x - 4 = 11$, ანუ $(x + 2)(y - 2) = 11$.<br><br>$11$-ის მთელი გამყოფები: $\\pm 1, \\pm 11$ — $4$ წყვილი.<br><br><strong>პასუხი:</strong> დ) $4$.",
    tag: "",
    area: "algebra",
    topics: ["diophantine"],
    grade: 8,
    difficulty: 2,
    type: ["solve"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // 18
  {
    question: "შეაფასეთ $\\frac{2}{b} - \\frac{1}{a}$ გამოსახულება, თუ $a \\in [3; 5]$ და $b \\in [1; 2]$.",
    options: [
      "$[1\\frac{1}{5};\\ 2\\frac{1}{3}]$",
      "$[\\frac{4}{5};\\ 1\\frac{1}{3}]$",
      "$[\\frac{2}{3};\\ 1\\frac{4}{5}]$",
      "$[\\frac{1}{5};\\ \\frac{2}{3}]$",
      "$[\\frac{5}{6};\\ 1\\frac{7}{10}]$",
      "$[2\\frac{1}{5};\\ 3\\frac{1}{3}]$"
    ],
    correct: 2,
    solution: "$\\dfrac{2}{b} \\in [1; 2]$, $\\dfrac{1}{a} \\in \\left[\\dfrac{1}{5}; \\dfrac{1}{3}\\right]$.<br><br>უმცირესი: $1 - \\dfrac{1}{3} = \\dfrac{2}{3}$; უდიდესი: $2 - \\dfrac{1}{5} = 1\\dfrac{4}{5}$.<br><br><strong>პასუხი:</strong> გ) $[\\frac{2}{3};\\ 1\\frac{4}{5}]$.",
    tag: "",
    area: "algebra",
    topics: [],
    grade: 8,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // 19
  {
    question: "$ABC$ სამკუთხედში $E$ და $F$ შესაბამისად $AB$ და $BC$ გვერდებზე მდებარეობენ. $EF$ სხივი $AC$ სხივს კვეთს $K$ წერტილში. იპოვეთ $EF$ და $FK$ მონაკვეთების სიგრძეთა შეფარდება, თუ $BF : FC = 5:3$ და $AC : CK = 4:3$.",
    options: ["$7:9$", "$13:10$", "$5:8$", "$5:9$", "$14:11$", "$6:13$"],
    correct: 3,
    solution: "$C$-ზე გავავლოთ $AB$-ს პარალელური წრფე, რომელიც $EK$-ს კვეთს $P$-ში. $KCP \\sim KAE$: $\\dfrac{KP}{KE} = \\dfrac{KC}{KA} = \\dfrac{3}{7}$. $EK = 7u$: $KP = 3u$, $PE = 4u$.<br><br>$FCP \\sim FBE$: $\\dfrac{FP}{FE} = \\dfrac{FC}{FB} = \\dfrac{3}{5}$, ამიტომ $FE = \\dfrac{5}{8} \\cdot 4u = 2{,}5u$, $FP = 1{,}5u$.<br><br>$FK = 3u + 1{,}5u = 4{,}5u$; $EF : FK = 2{,}5 : 4{,}5 = 5 : 9$.<br><br><strong>პასუხი:</strong> დ) $5:9$.",
    tag: "",
    area: "algebra",
    topics: ["proportion"],
    grade: 8,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // 20
  {
    question: `რომელიმე მონაცემებია საკმარისი პარალელოგრამის ასაგებად? <br><br>
    I. ორი მეზობელი გვერდი და ერთ-ერთი დიაგონალი.<br><br>
    II. დიაგონალები და მათ შორის მახვილი კუთხე.<br><br> 
    III. დიაგონალები და ერთ-ერთი გვერდი.`,
    options: [
      "მხოლოდ I",
      "მხოლოდ II",
      "მხოლოდ I და II",
      "მხოლოდ I და III",
      "მხოლოდ II და III",
      "სამივე"
    ],
    correct: 5,
    solution: "I: ორი გვერდი და დიაგონალი — სამკუთხედი აიგება, მისგან კი პარალელოგრამი.<br>II: ნახევარდიაგონალები და მათ შორის კუთხე — დიაგონალები აიგება გადაკვეთის წერტილიდან.<br>III: ნახევარდიაგონალები და გვერდი ქმნის სამკუთხედს, რომლისგანაც პარალელოგრამი სრულდება.<br><br>სამივე შემთხვევაში აგება შესაძლებელია.<br><br><strong>პასუხი:</strong> ვ) სამივე.",
    tag: "",
    area: "geometry",
    topics: ["parallelogram","statistics","linear-ineq"],
    grade: 8,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // 21
  {
    question: "იპოვეთ $x^4 - 2x^2 - 8 = 0$ განტოლების ამონახსნთა რაოდენობა.",
    options: ["$1$", "$2$", "$3$", "$4$", "$5$", "$6$"],
    correct: 1,
    solution: "$t = x^2 \\ge 0$: $t^2 - 2t - 8 = 0$, $t = 4$ ან $t = -2$ (არ გამოდგება).<br><br>$x = \\pm 2$ — $2$ ამონახსნი.<br><br><strong>პასუხი:</strong> ბ) $2$.",
    tag: "",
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
    question: "იპოვეთ $\\frac{x^2 + 7}{x}$ გამოსახულების უმცირესი დადებითი მნიშვნელობა.",
    options: ["$2$", "$3 - \\sqrt{7}$", "$2\\sqrt{7}$", "$1 + 2\\sqrt{2}$", "$7$", "$1 + \\sqrt{7}$"],
    correct: 2,
    solution: "დადებითია, როცა $x > 0$: $x + \\dfrac{7}{x} \\ge 2\\sqrt{7}$ (საშუალოების უტოლობა), ტოლობა $x = \\sqrt{7}$-ზე.<br><br><strong>პასუხი:</strong> გ) $2\\sqrt{7}$.",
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
    question: "იპოვეთ $a$ პარამეტრის ყველა იმ მნიშვნელობათა სიმრავლე, რომელთათვისაც $\\left\\{ \\begin{array}{l} {a^{-1}}x \\leq 1 \\\\ \\sqrt{(x - 3)^2} > \\sqrt{(2 - x)^2} \\end{array} \\right.$ უტოლობათა სისტემის ამონახსნთა სიმრავლეში ზუსტად $8$ მთელი რიცხვი ჩავარდება.",
    options: ["$(-7; -5]$", "$[-6; -4)$", "$(-5; -3)$", "$(2; 8]$", "$(-6; -5]$", "∅"],
    correct: 4,
    solution: "მეორე: $|x - 3| > |x - 2|$, ანუ $x$ უფრო ახლოსაა $2$-თან, ვიდრე $3$-თან: $x < 2{,}5$.<br><br>თუ $a > 0$: $x \\le a$ — უსასრულოდ ბევრი მთელი. თუ $a < 0$: $\\dfrac{x}{a} \\le 1 \\iff x \\ge a$. მაშინ $a \\le x < 2{,}5$, მთელი რიცხვები $\\lceil a \\rceil, \\ldots, 2$.<br><br>ზუსტად $8$ ($-5, \\ldots, 2$), როცა $-6 < a \\le -5$.<br><br><strong>პასუხი:</strong> ე) $(-6; -5]$.",
    tag: "",
    area: "algebra",
    topics: ["linear-systems","function-basics"],
    grade: 8,
    difficulty: 3,
    type: ["solve"],
    method: ["parameter"],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // 24
  {
    question: `თუ ტრაპეციაში ფერდების შაწერტილების შემაერთებელი მონაკვეთი ტოლია ფუძეების შუაწერტილების შემაერთებელი მონაკვეთის, მაშინ აუცილებლად სრულდება: <br><br>
    I. ტრაპეციაში ჩაიხაზება წრეწირი.<br><br>
    II. ტრაპეცია ტოლფერდაა.<br><br>
    III. დიაგონალები ურთიერთმართობულია.`,
    options: [
      "მხოლოდ I",
      "მხოლოდ II",
      "მხოლოდ III",
      "მხოლოდ I და II",
      "მხოლოდ I და III",
      "სამივე"
    ],
    correct: 2,
    solution: "ოთხი გვერდის შუაწერტილები ქმნის პარალელოგრამს, რომლის გვერდები ტრაპეციის დიაგონალების პარალელურია; მოცემული ორი მონაკვეთი ამ პარალელოგრამის დიაგონალებია.<br><br>პარალელოგრამი ტოლი დიაგონალებით მართკუთხედია, ამიტომ ტრაპეციის დიაგონალები მართობულია. I და II აუცილებლად არ სრულდება.<br><br><strong>პასუხი:</strong> გ) მხოლოდ III.",
    tag: "",
    area: "geometry",
    topics: ["trapezoid","isosceles","linear-ineq"],
    grade: 8,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // 25
  {
    question: "$ABC$ ტოლფერდა სამკუთხედში $B$ კუთხე $120^\\circ$-ის ტოლია. $O$ წერტილი ბისექტრისების გადაკვეთის წერტილია. იპოვეთ ამ სამკუთხედში ჩახაზული წრეწირის რადიუსის სიგრძე, თუ $AOC$ სამკუთხედზე შემოხაზული წრეწირის რადიუსი $4\\sqrt{3}$-ის ტოლია.",
    options: ["$2$", "$4 - \\sqrt{3}$", "$\\sqrt{3}$", "$4\\sqrt{3} - 6$", "$1$", "$2\\sqrt{3} - 2$"],
    correct: 3,
    solution: "$∠A = ∠C = 30°$, $∠AOC = 90° + \\dfrac{120°}{2} = 150°$. $AOC$-ის შემოხაზული წრეწირი: $AC = 2 \\cdot 4\\sqrt{3} \\cdot \\sin 150° = 4\\sqrt{3}$.<br><br>სიმაღლე $BD = 2\\sqrt{3} \\cdot \\tan 30° = 2$, ფერდი $AB = 4$, ფართობი $4\\sqrt{3}$, ნახევარპერიმეტრი $4 + 2\\sqrt{3}$.<br><br>$r = \\dfrac{4\\sqrt{3}}{4 + 2\\sqrt{3}} = \\dfrac{2\\sqrt{3}}{2 + \\sqrt{3}} = 2\\sqrt{3}(2 - \\sqrt{3}) = 4\\sqrt{3} - 6$.<br><br><strong>პასუხი:</strong> დ) $4\\sqrt{3} - 6$.",
    tag: "",
    area: "geometry",
    topics: ["isosceles","notable-points","inscribed-circum"],
    grade: 8,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  }
];
