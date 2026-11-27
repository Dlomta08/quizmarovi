quizData = [
  // 1
  {
    question: "გამოთვალეთ $0{,}(27) + 0{,}5(45)$.",
    options: [
      "$\\frac{3}{7}$",
      "$\\frac{9}{11}$",
      "$\\frac{2}{13}$",
      "$0{,}82$",
      "$1$",
      "$1{,}2$"
    ],
    correct: 1,
    solution: "$0{,}(27) = \\dfrac{27}{99} = \\dfrac{3}{11}$, $0{,}5(45) = \\dfrac{545 - 5}{990} = \\dfrac{540}{990} = \\dfrac{6}{11}$.<br><br>ჯამი: $\\dfrac{9}{11}$.<br><br><strong>პასუხი:</strong> ბ) $\\frac{9}{11}$.",
    tags: [],
    area: "algebra",
    topics: [],
    grade: 8,
    difficulty: 1,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  // 2
  {
    question: "გამოსახულებაში $x\\sqrt{-x}$ შეიტანეთ მამრავლი ფესვის ნიშნის ქვეშ.",
    options: [
      "$-\\sqrt{-2x}$",
      "$-\\sqrt{-x^2}$",
      "$-\\sqrt{x^2}$",
      "$-\\sqrt{-x^3}$",
      "$\\sqrt{-x^3}$",
      "$-\\sqrt{x^3}$"
    ],
    correct: 3,
    solution: "ფესვი განსაზღვრულია, როცა $-x \\geq 0$, ანუ $x \\leq 0$. უარყოფითი მამრავლი ფესვის ქვეშ შეგვაქვს ნიშნის გარეთ დატოვებით:<br><br>$x\\sqrt{-x} = -|x|\\sqrt{-x} = -\\sqrt{x^2 \\cdot (-x)} = -\\sqrt{-x^3}$.<br><br><strong>პასუხი:</strong> დ) $-\\sqrt{-x^3}$.",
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
    question: "რამდენი გამყოფი აქვს $\\sqrt{5x - 1} = 7$ განტოლების ფესვს?",
    options: [
      "$1$",
      "$4$",
      "$6$",
      "$3$",
      "$2$",
      "$5$"
    ],
    correct: 1,
    solution: "$5x - 1 = 49$, $x = 10$.<br><br>$10$-ის გამყოფებია $1, 2, 5, 10$ — $4$ ცალი.<br><br><strong>პასუხი:</strong> ბ) $4$.",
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

  // 4
  {
    question: "$ABC$ მახვილკუთხა სამკუთხედში გავლებულია $AK$ და $BD$ სიმაღლეები. $AC = b$, $BC = a$, $AB = c$. იპოვეთ $KD$, თუ $KC = m$.",
    options: [
      "$\\frac{ab}{c}$",
      "$\\frac{ac}{m}$",
      "$\\frac{mc}{b}$",
      "$\\frac{ma}{c}$",
      "$\\frac{a + b + c}{m}$",
      "$\\frac{abc}{m}$"
    ],
    correct: 2,
    solution: "$ACK$ მართკუთხა სამკუთხედიდან $KC = AC \\cos C$, ანუ $\\cos C = \\dfrac{m}{b}$. ანალოგიურად $DC = a\\cos C$.<br><br>$CKD$ და $CAB$ სამკუთხედებს საერთო $C$ კუთხე აქვთ და $\\dfrac{CK}{CA} = \\dfrac{CD}{CB} = \\cos C$, ამიტომ ისინი მსგავსია.<br><br>$KD = AB \\cos C = \\dfrac{mc}{b}$.<br><br><strong>პასუხი:</strong> გ) $\\frac{mc}{b}$.",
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

  // 5
  {
    question: "ტოლფერდა სამკუთხედში, რომლის გვერდებია $18$, $18$ და $12$, ჩახაზულია წრეწირი. იპოვეთ წრეწირის ფერდებთან შეხების წერტილებს შორის მანძილი.",
    options: [
      "$8$",
      "$10$",
      "$12$",
      "$16$",
      "$6$",
      "$4$"
    ],
    correct: 0,
    solution: "ნახევარპერიმეტრია $24$. წვეროდან ფერდებზე შეხების წერტილებამდე მხების მონაკვეთი $24 - 12 = 12$-ია.<br><br>შეხების წერტილების შემაერთებელი მონაკვეთი ფუძის პარალელურია და მას $\\dfrac{12}{18} = \\dfrac{2}{3}$-ჯერ ამცირებს: $12 \\cdot \\dfrac{2}{3} = 8$.<br><br><strong>პასუხი:</strong> ა) $8$.",
    tags: [],
    area: "geometry",
    topics: ["isosceles","inscribed-circum"],
    grade: 8,
    difficulty: 1,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  // 6
  {
    question: "შემდეგი ექვსი ტოლობიდან <br><br> $\\frac{a}{\\sqrt{3}} = \\frac{a\\sqrt{3}}{3}$; &emsp; $\\frac{1}{\\sqrt{3} + 2} = 2 - \\sqrt{3}$; &emsp; $(\\sqrt{7} + 2)^2 = 9 + 4\\sqrt{7}$; <br><br> $\\frac{a}{\\sqrt{3} - \\sqrt{2}} = a\\sqrt{2} + a\\sqrt{3}$; &emsp; $\\sqrt{a^4} = a^2$; &emsp; $2\\sqrt{a} = \\frac{2a}{\\sqrt{a}}$ <br><br> რამდენია ჭეშმარიტი $a$ ცვლადის ყველა დასაშვები მნიშვნელობისთვის?",
    options: [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$",
      "$6$"
    ],
    correct: 4,
    solution: "სწორია: $\\dfrac{a}{\\sqrt{3}} = \\dfrac{a\\sqrt{3}}{3}$; $\\dfrac{1}{\\sqrt{3} + 2} = \\dfrac{2 - \\sqrt{3}}{4 - 3} = 2 - \\sqrt{3}$; $\\dfrac{a}{\\sqrt{3} - \\sqrt{2}} = a(\\sqrt{3} + \\sqrt{2})$; $\\sqrt{a^4} = a^2$ (რადგან $a^2 \\geq 0$); $\\dfrac{2a}{\\sqrt{a}} = 2\\sqrt{a}$ ($a > 0$).<br><br>არასწორია: $(\\sqrt{7} + 2)^2 = 7 + 4\\sqrt{7} + 4 = 11 + 4\\sqrt{7}$.<br><br>ჭეშმარიტია $5$.<br><br><strong>პასუხი:</strong> ე) $5$.",
    tags: [],
    area: "algebra",
    topics: ["linear-ineq"],
    grade: 8,
    difficulty: 1,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  // 7
  {
    question: "გამოთვალეთ $\\sqrt{x^2 - 2x + 1} + \\sqrt{x^2 - 12x + 36}$, თუ $x = 1{,}99$.",
    options: [
      "$0$",
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    correct: 5,
    solution: "$\\sqrt{(x - 1)^2} + \\sqrt{(x - 6)^2} = |x - 1| + |x - 6|$.<br><br>$x = 1{,}99$-ზე: $0{,}99 + 4{,}01 = 5$.<br><br><strong>პასუხი:</strong> ვ) $5$.",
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

  // 8
  {
    question: "$a = 7 + 3\\sqrt{3}$; $b = \\frac{1}{7 - 4\\sqrt{3}}$; $c = 7 + 2\\sqrt{5}$ და $d = \\frac{1}{5 - 2\\sqrt{6}}$ რიცხვები დაალაგეთ ზრდის მიხედვით. (უმცირესიდან უდიდედისკენ)",
    options: [
      "$b, d, c, d$",
      "$d, b, a, b$",
      "$c, d, b, a$",
      "$b, c, d, a$",
      "$d, c, a, b$",
      "$d, b, c, a$"
    ],
    correct: 4,
    solution: "$b = \\dfrac{7 + 4\\sqrt{3}}{49 - 48} = 7 + 4\\sqrt{3}$, $d = \\dfrac{5 + 2\\sqrt{6}}{25 - 24} = 5 + 2\\sqrt{6}$.<br><br>$d = 5 + \\sqrt{24} < 10$, ხოლო $a, b, c > 10$. $c = 7 + \\sqrt{20}$, $a = 7 + \\sqrt{27}$, $b = 7 + \\sqrt{48}$.<br><br>რიგი: $d, c, a, b$.<br><br><strong>პასუხი:</strong> ე) $d, c, a, b$.",
    tags: [],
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
    question: "წრეწირის $AB$ და $CD$ ქორდები $O$ წერტილში იკვეთებიან. $AO = 4$, $BO = 7$, $CO = 2$. იპოვეთ $CD$.",
    options: [
      "$13$",
      "$12$",
      "$16$",
      "$28$",
      "$20$",
      "$18$"
    ],
    correct: 2,
    solution: "გადამკვეთი ქორდების თვისებით $AO \\cdot OB = CO \\cdot OD$: $28 = 2 \\cdot OD$, $OD = 14$.<br><br>$CD = 2 + 14 = 16$.<br><br><strong>პასუხი:</strong> გ) $16$.",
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

  // 10
  {
    question: "იპოვეთ ტრაპეციის ფუძეების შეფარდება, თუ შუახაზი დიაგონალებით სამ ტოლ ნაწილად იყოფა.",
    options: [
      "$1:1$",
      "$1:2$",
      "$1:3$",
      "$1:1{,}5$",
      "$1:4$",
      "$1:3{,}5$"
    ],
    correct: 1,
    solution: "ვთქვათ, ფუძეებია $a < b$. დიაგონალები შუახაზს ყოფენ ნაწილებად $\\dfrac{a}{2}$, $\\dfrac{b - a}{2}$, $\\dfrac{a}{2}$ (განაპირა ნაწილები სამკუთხედების შუახაზებია).<br><br>$\\dfrac{a}{2} = \\dfrac{b - a}{2}$, ანუ $b = 2a$.<br><br><strong>პასუხი:</strong> ბ) $1:2$.",
    tags: [],
    area: "geometry",
    topics: ["midline","trapezoid","divisibility"],
    grade: 8,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
    // 11
  {
    question: "რამდენი მთელი რიცხვი აკმაყოფილებს ერთდროულად ორივე $\\sqrt{4x - 1} > -3$ და $\\sqrt{3x - 1} < 5$ უტოლობას?",
    options: [
      "$3$",
      "$9$",
      "$8$",
      "$7$",
      "$6$",
      "$4$"
    ],
    correct: 2,
    solution: "პირველი უტოლობა სრულდება ყველა $x \\geq \\dfrac{1}{4}$-ისთვის (ფესვი უარყოფითი არ არის).<br><br>მეორე: $0 \\leq 3x - 1 < 25$, ანუ $\\dfrac{1}{3} \\leq x < \\dfrac{26}{3}$.<br><br>მთელი რიცხვებია $1, 2, \\ldots, 8$ — $8$ ცალი.<br><br><strong>პასუხი:</strong> გ) $8$.",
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

  // 12
  {
    question: "გამოთვალეთ $(\\sqrt{63} - \\sqrt{21} + \\sqrt{35}) \\cdot (\\sqrt{12} - \\sqrt{27} - \\sqrt{48} + \\sqrt{75})$.",
    options: [
      "$0$",
      "$1$",
      "$2$",
      "$\\sqrt{2}$",
      "$3\\sqrt{7}$",
      "$\\sqrt{5}$"
    ],
    correct: 0,
    solution: "მეორე მამრავლი: $2\\sqrt{3} - 3\\sqrt{3} - 4\\sqrt{3} + 5\\sqrt{3} = 0$.<br><br>ნამრავლი $0$-ია.<br><br><strong>პასუხი:</strong> ა) $0$.",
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
    question: "იპოვეთ $\\frac{(2x - 5)(x - 3)\\sqrt{2x + 1}}{4x^2 - 1} = 0$ განტოლების ფესვთა ჯამი.",
    options: [
      "$5{,}5$",
      "$5$",
      "$4$",
      "$4{,}5$",
      "$6$",
      "$6{,}5$"
    ],
    correct: 0,
    solution: "განსაზღვრის არე: $2x + 1 \\geq 0$ და $4x^2 - 1 \\neq 0$, ანუ $x > \\dfrac{1}{2}$.<br><br>მრიცხველი ნულდება $x = 2{,}5$, $x = 3$ და $x = -\\dfrac{1}{2}$-ზე; ბოლო არეს გარეთაა.<br><br>ჯამი: $2{,}5 + 3 = 5{,}5$.<br><br><strong>პასუხი:</strong> ა) $5{,}5$.",
    tags: [],
    area: "algebra",
    topics: ["quadratic-eq"],
    grade: 8,
    difficulty: 2,
    type: ["solve"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  // 14
  {
    warning: "ყველა პასუხი ჩათვლილია",
    question: "$ABC$ სამკუთხედის $B$ წვეროზე გავლებულია წრფე, რომელიც სამკუთხედის $AC$ გვერდს არ კვეთს. ამ წრფეზე დაშვებულია $AD = 8$ და $CK = 16$ მართობები. მანძილი $D$ წერტილიდან $AC$ გვერდის $M$ შუა წერტილამდე $10$-ია. იპოვეთ მანძილი $K$ წერტილიდან $M$ წერტილამდე.",
    options: [
      "$4$",
      "$12{,}8$",
      "$8$",
      "$10$",
      "$12$",
      "$16$"
    ],
    correct: [0,1,2,3,4,5],
    solution: "$M$-ის გეგმილი $P$ წრფეზე $DK$-ს შუაწერტილია ($AD \\parallel MP \\parallel CK$ და $M$ — $AC$-ს შუაწერტილი). მაშასადამე $M$ დევს $DK$-ს შუამართობზე და $MK = MD = 10$.<br><br>შენიშვნა: $MP$ ტრაპეციის შუახაზია, $MP = \\dfrac{8 + 16}{2} = 12$, ამიტომ $MD \\geq 12$ უნდა იყოს. პირობა ($MD = 10$) წინააღმდეგობრივია — ალბათ ამიტომ ჩაითვალა ყველა პასუხი.<br><br><strong>პასუხი:</strong> დ) $10$.",
    tags: [],
    area: "geometry",
    topics: [],
    grade: 8,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  // 15
  {
    question: "$ABC$ სამკუთხედში $\\angle B = 50^\\circ$, $\\angle A = 80^\\circ$ და $AB = 14$ სმ. $AC$ გვერდზე აღებულია $M$ წერტილი ისე, რომ $AM : MC = 3 : 4$, ხოლო $AB$ გვერდზე $N$ წერტილი ისე, რომ $CMNB$ ოთკუთხედზე შემოიხაზება წრეწირი. იპოვეთ $AN$.",
    options: [
      "$2$",
      "$6$",
      "$5$",
      "$8$",
      "$3$",
      "$4$"
    ],
    correct: 1,
    solution: "$\\angle C = 180^\\circ - 80^\\circ - 50^\\circ = 50^\\circ = \\angle B$, ამიტომ $AC = AB = 14$, $AM = 6$.<br><br>$CMNB$ ჩახაზულია, ამიტომ $A$ წერტილისთვის $AN \\cdot AB = AM \\cdot AC$.<br><br>$AN \\cdot 14 = 6 \\cdot 14$, $AN = 6$.<br><br><strong>პასუხი:</strong> ბ) $6$.",
    tags: [],
    area: "algebra",
    topics: ["proportion"],
    grade: 8,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  // 16
  {
    question: "ჩამოთვლილთაგან რომელი ტოლობაა ჭეშმარიტი, თუ $|a + b|^2 + |b + c|^2 + |a + c|^2 = |a + b + c|^2$?",
    options: [
      "$a + c = b + 1$",
      "$a^2 + b^2 = c^2 + 2$",
      "$a + b + c = 1$",
      "$b + c = a + 1$",
      "$a + b = 2(b + c)$",
      "$ab = bc + 1$"
    ],
    correct: 4,
    solution: "გავხსნათ: $2(a^2 + b^2 + c^2) + 2(ab + bc + ca) = a^2 + b^2 + c^2 + 2(ab + bc + ca)$, ანუ $a^2 + b^2 + c^2 = 0$.<br><br>მაშასადამე $a = b = c = 0$. ჩამოთვლილთაგან ჭეშმარიტია მხოლოდ $a + b = 2(b + c)$ ($0 = 0$).<br><br><strong>პასუხი:</strong> ე) $a + b = 2(b + c)$.",
    tags: [],
    area: "algebra",
    topics: [],
    grade: 8,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  // 17
  {
    question: "$a$-ს რომელი მნიშვნელობისთვის იქნება უტოლობა $ax \\geq a^2 - 4 + 2x$ სამართლიანი ნებისმიერი $x$-თვის?",
    options: [
      "$0$",
      "$1$",
      "$\\pm2$",
      "$\\pm1$",
      "$2$",
      "$4$"
    ],
    correct: 4,
    solution: "$(a - 2)x \\geq a^2 - 4 = (a - 2)(a + 2)$.<br><br>თუ $a \\neq 2$, უტოლობა ყველა $x$-ისთვის ვერ შესრულდება ($x$-ის მარცხენა მხარე ნებისმიერად დიდ უარყოფით მნიშვნელობას იღებს). $a = 2$-ზე ვიღებთ $0 \\geq 0$-ს — ჭეშმარიტია.<br><br><strong>პასუხი:</strong> ე) $2$.",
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

  // 18
  {
    question: "ჩამოთვლილთაგან რისი ტოლია $a$, თუ $\\begin{cases} 3x - 7 \\leq x + 4 \\\\ 5(x + 3) - 2(x - 1) < 7x + a \\end{cases}$ სისტემის ამონახსნთა სიმრავლე ცარიელი სიმრავლეა.",
    options: [
      "$2$",
      "$7$",
      "$9$",
      "$-3$",
      "$-4$",
      "$-5$"
    ],
    correct: 5,
    solution: "პირველი: $2x \\leq 11$, $x \\leq 5{,}5$. მეორე: $3x + 17 < 7x + a$, ანუ $x > \\dfrac{17 - a}{4}$.<br><br>ამონახსნი არ არის, როცა $\\dfrac{17 - a}{4} \\geq 5{,}5$, ანუ $a \\leq -5$. ჩამოთვლილთაგან — $-5$.<br><br><strong>პასუხი:</strong> ვ) $-5$.",
    tags: [],
    area: "algebra",
    topics: ["linear-systems","linear-ineq"],
    grade: 8,
    difficulty: 3,
    type: ["solve"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  // 19
  {
    question: "წრეწირი ეხება მართკუთხა სამკუთხედის უდიდეს კათეტს, გადის მოპირდაპირე მახვილი კუთხის წვეროზე, ხოლო ცენტრი მდებარეობს ჰიპოტენუზაზე. იპოვეთ წრეწირის რადიუსი, თუ მცირე კათეტის სიგრძეა $6$ და ჰიპოტენუზის კი $10$.",
    options: [
      "$\\frac{12}{5}$",
      "$\\frac{15}{4}$",
      "$\\frac{16}{5}$",
      "$2$",
      "$3$",
      "$4$"
    ],
    correct: 1,
    solution: "კათეტებია $6$ და $8$. ცენტრი $O$ ჰიპოტენუზაზეა, წრეწირი გადის $8$-ის მოპირდაპირე $A$ წვეროზე: $AO = r$, $OB = 10 - r$, სადაც $B$ მეორე მახვილი კუთხის წვეროა.<br><br>$O$-დან დიდ კათეტამდე მანძილი $r$-ია და ტოლია $OB \\sin B = (10 - r) \\cdot \\dfrac{6}{10}$.<br><br>$r = 0{,}6(10 - r)$, $1{,}6r = 6$, $r = \\dfrac{15}{4}$.<br><br><strong>პასუხი:</strong> ბ) $\\frac{15}{4}$.",
    tags: [],
    area: "geometry",
    topics: ["right-triangle"],
    grade: 8,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  // 20
  {
    question: "$DEF$ სამკუთხედში გავლებულია $DK$ მედიანა. იპოვეთ $\\angle DFE$, თუ $\\angle KDE = 70^\\circ$, $\\angle DKF = 140^\\circ$.",
    options: [
      "$20^\\circ$",
      "$30^\\circ$",
      "$45^\\circ$",
      "$60^\\circ$",
      "$70^\\circ$",
      "$80^\\circ$"
    ],
    correct: 0,
    solution: "$\\angle DKE = 180^\\circ - 140^\\circ = 40^\\circ$, ამიტომ $DKE$-ში $\\angle E = 180^\\circ - 70^\\circ - 40^\\circ = 70^\\circ = \\angle KDE$, ანუ $KD = KE = KF$.<br><br>მაშინ $\\angle D = 90^\\circ$ და $\\angle DFE = 180^\\circ - 90^\\circ - 70^\\circ = 20^\\circ$.<br><br><strong>პასუხი:</strong> ა) $20^\\circ$.",
    tags: [],
    area: "geometry",
    topics: ["cevians"],
    grade: 8,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  // 21
  {
    question: "იპოვეთ $\\frac{a}{b} + \\frac{b}{a}$, თუ $a = b + 1$ და $a^4 = b^4$.",
    options: [
      "$4$",
      "$6$",
      "$8$",
      "$-2$",
      "$-1$",
      "$0$"
    ],
    correct: 3,
    solution: "$a^4 = b^4$, ამიტომ $a = b$ ან $a = -b$. $a = b + 1 \\neq b$, ამიტომ $a = -b$: $-b = b + 1$, $b = -\\dfrac{1}{2}$, $a = \\dfrac{1}{2}$.<br><br>$\\dfrac{a}{b} + \\dfrac{b}{a} = -1 + (-1) = -2$.<br><br><strong>პასუხი:</strong> დ) $-2$.",
    tags: [],
    area: "algebra",
    topics: [],
    grade: 8,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  // 22
  {
    question: "ჩამოთვლილთაგან რისი ტოლია $a$, თუ $|x + 2023| < |x - a|$ უტოლობის ამონახსნია $(-\\infty; 1)$?",
    options: [
      "$-1$",
      "$1$",
      "$0$",
      "$2024$",
      "$2025$",
      "$199$"
    ],
    correct: 4,
    solution: "უტოლობა ნიშნავს, რომ $x$ უფრო ახლოსაა $-2023$-თან, ვიდრე $a$-სთან. თუ $a > -2023$, ამონახსნია $x < \\dfrac{a - 2023}{2}$.<br><br>$\\dfrac{a - 2023}{2} = 1$, $a = 2025$.<br><br><strong>პასუხი:</strong> ე) $2025$.",
    tags: [],
    area: "algebra",
    topics: ["linear-ineq"],
    grade: 8,
    difficulty: 3,
    type: ["solve"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  // 23
  {
    question: "$A(x_1; y_1)$ და $B(x_2; y_2)$ წერტილების კოორდინატები აკმაყოფილებენ $y \\geq -x + 6$; $y \\leq -2x + 14$ და $y \\leq x + 2$ უტოლობებს. ჩამოთვლილთაგან რომელი არის $|x_2 - x_1|$ გამოსახულების უდიდესი მნიშვნელობა?",
    options: [
      "$3$",
      "$4$",
      "$5$",
      "$6$",
      "$8$",
      "$10$"
    ],
    correct: 3,
    solution: "უტოლობები სამკუთხედს განსაზღვრავს. წვეროები: $-x + 6 = x + 2$ ⇒ $(2; 4)$; $-x + 6 = -2x + 14$ ⇒ $(8; -2)$; $x + 2 = -2x + 14$ ⇒ $(4; 6)$.<br><br>სამკუთხედის წერტილების აბსცისები $[2; 8]$ შუალედშია, ამიტომ $|x_2 - x_1|$-ის უდიდესი მნიშვნელობაა $8 - 2 = 6$.<br><br><strong>პასუხი:</strong> დ) $6$.",
    tags: [],
    area: "algebra",
    topics: ["linear-ineq"],
    grade: 8,
    difficulty: 3,
    type: ["solve"],
    method: ["absolute"],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  // 24
  {
    question: "$ABCD$ რომბში $\\angle B = 40^\\circ$. $M$ წერტილი $BC$ გვერდის შუა წერტილია. $N$ წერტილი $A$ წვეროდან $DM$ მონაკვეთზე დაშვებული მართობის ფუძეა. იპოვეთ $\\angle CNM$.",
    options: [
      "$45^\\circ$",
      "$30^\\circ$",
      "$60^\\circ$",
      "$70^\\circ$",
      "$80^\\circ$",
      "$40^\\circ$"
    ],
    correct: 3,
    solution: "გავაგრძელოთ $DM$ $AB$ წრფესთან $P$ წერტილში გადაკვეთამდე. $MBP$ და $MCD$ ტოლია ($MB = MC$, $BP \\parallel CD$), ამიტომ $BP = CD = AB$.<br><br>$ANP$ მართკუთხა სამკუთხედში $NB$ ჰიპოტენუზის მედიანაა: $NB = AB = BC$. მაშასადამე $A$, $N$, $C$ დევს $B$ ცენტრიან წრეწირზე და $\\angle ANC = \\dfrac{\\angle ABC}{2} = 20^\\circ$.<br><br>$\\angle CNM = 90^\\circ - 20^\\circ = 70^\\circ$.<br><br><strong>პასუხი:</strong> დ) $70^\\circ$.",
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
    question: "მოცემულია წრეწირში ჩახაზული $ABC$ ($AB = AC$) ტოლფერდა სამკუთხედი, რომელშიც $\\angle A = 20^\\circ$. უმცირეს $AB$ რკალზე აღებულია $D$ წერტილი. $AD$ სხივზე აღებულია $E$ წერტილი ($D$ წერტილი $A$ და $E$ წერტილებს შორისაა) ისე, რომ $A$ და $E$ წერტილები $BC$ წრფის მიმართ ერთ ნახევარსიბრტყეშია. $BDE$ სამკუთხედზე შემოხაზული წრეწირი $AB$ გვერდს გადაკვეთს $F$ წერტილში. იპოვეთ კუთხე $\\angle EFB$.",
    options: [
      "$20^\\circ$",
      "$30^\\circ$",
      "$45^\\circ$",
      "$60^\\circ$",
      "$90^\\circ$",
      "$80^\\circ$"
    ],
    correct: 5,
    solution: "$ADBC$ ჩახაზულია, ამიტომ $\\angle ADB = 180^\\circ - \\angle C = 100^\\circ$.<br><br>$A$ წერტილიდან $BDE$ წრეწირისადმი ორი მკვეთია: $AD \\cdot AE = AF \\cdot AB$, ანუ $\\dfrac{AD}{AF} = \\dfrac{AB}{AE}$. $ADB$ და $AFE$ სამკუთხედები მსგავსია (საერთო $A$ კუთხე), ამიტომ $\\angle AFE = \\angle ADB = 100^\\circ$.<br><br>$\\angle EFB = 180^\\circ - 100^\\circ = 80^\\circ$.<br><br><strong>პასუხი:</strong> ვ) $80^\\circ$.",
    tags: [],
    area: "geometry",
    topics: ["isosceles","circle-angles","inscribed-circum"],
    grade: 8,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  }
];
