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
    topics: ["fractions"],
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
    solution: "$\\sqrt{-x}$ განსაზღვრულია $x \\le 0$-ზე, ამიტომ $x = -|x| = -\\sqrt{x^2}$.<br><br>$x\\sqrt{-x} = -\\sqrt{x^2} \\cdot \\sqrt{-x} = -\\sqrt{-x^3}$.<br><br><strong>პასუხი:</strong> დ) $-\\sqrt{-x^3}$.",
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
    solution: "$5x - 1 = 49$, $x = 10$. $10$-ის გამყოფებია $1, 2, 5, 10$.<br><br><strong>პასუხი:</strong> ბ) $4$.",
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
    solution: "$ADKB$ ოთხკუთხედი წრეწირშია ჩახაზული ($AB$ დიამეტრზე დაყრდნობილი მართი კუთხეები $K$-სა და $D$-ში), ამიტომ $CKD$ სამკუთხედი მსგავსია $CAB$-ისა: $\\dfrac{KD}{AB} = \\dfrac{CK}{CA}$.<br><br>$KD = \\dfrac{mc}{b}$.<br><br><strong>პასუხი:</strong> გ) $\\frac{mc}{b}$.",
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
    solution: "ნახევარპერიმეტრია $24$. წვეროდან ფერდებზე შეხების წერტილებამდე მანძილია $24 - 12 = 12$.<br><br>შეხების წერტილების შემაერთებელი მონაკვეთი ფუძის პარალელურია და წვეროსთან მდებარე სამკუთხედი თავდაპირველის მსგავსია კოეფიციენტით $\\dfrac{12}{18} = \\dfrac{2}{3}$.<br><br>მანძილი: $12 \\cdot \\dfrac{2}{3} = 8$.<br><br><strong>პასუხი:</strong> ა) $8$.",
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
    solution: "ჭეშმარიტია: $\\dfrac{a}{\\sqrt{3}} = \\dfrac{a\\sqrt{3}}{3}$; $\\dfrac{1}{\\sqrt{3} + 2} = \\dfrac{2 - \\sqrt{3}}{4 - 3} = 2 - \\sqrt{3}$; $\\dfrac{a}{\\sqrt{3} - \\sqrt{2}} = a(\\sqrt{3} + \\sqrt{2})$; $\\sqrt{a^4} = a^2$; $\\dfrac{2a}{\\sqrt{a}} = 2\\sqrt{a}$ ($a > 0$).<br><br>მცდარია: $(\\sqrt{7} + 2)^2 = 11 + 4\\sqrt{7}$.<br><br>ჭეშმარიტია $5$.<br><br><strong>პასუხი:</strong> ე) $5$.",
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
    solution: "$b = \\dfrac{1}{7 - 4\\sqrt{3}} = 7 + 4\\sqrt{3}$, $d = \\dfrac{1}{5 - 2\\sqrt{6}} = 5 + 2\\sqrt{6}$.<br><br>მიახლოებით: $d \\approx 9{,}9$, $c \\approx 11{,}47$, $a \\approx 12{,}2$, $b \\approx 13{,}93$.<br><br><strong>პასუხი:</strong> ე) $d, c, a, b$.",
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
    solution: "ვთქვათ, ფუძეებია $a < b$. შუახაზის ნაწილები: ფერდიდან დიაგონალამდე $\\dfrac{a}{2}$ (სამკუთხედის შუახაზი), დიაგონალებს შორის $\\dfrac{b - a}{2}$.<br><br>$\\dfrac{a}{2} = \\dfrac{b - a}{2}$, ამიტომ $b = 2a$.<br><br><strong>პასუხი:</strong> ბ) $1:2$.",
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
    solution: "პირველი უტოლობა სრულდება ყველგან, სადაც ფესვი განსაზღვრულია: $x \\ge \\dfrac{1}{4}$.<br><br>მეორე: $0 \\le 3x - 1 < 25$, ანუ $\\dfrac{1}{3} \\le x < \\dfrac{26}{3}$.<br><br>მთელი რიცხვები: $1, 2, \\ldots, 8$ — სულ $8$.<br><br><strong>პასუხი:</strong> გ) $8$.",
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
    solution: "განსაზღვრის არე: $2x + 1 \\ge 0$ და $4x^2 - 1 \\ne 0$, ანუ $x > \\dfrac{1}{2}$.<br><br>მრიცხველის ნულები: $\\dfrac{5}{2}$, $3$, $-\\dfrac{1}{2}$; არეს ეკუთვნის $\\dfrac{5}{2}$ და $3$.<br><br>ჯამი: $5{,}5$.<br><br><strong>პასუხი:</strong> ა) $5{,}5$.",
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
    solution: "<strong>ამ ამოცანაში ყველა პასუხი ჩაითვალა სწორად.</strong><br><br>$M$-ის გეგმილი $P$ წრფეზე $DK$-ს შუა წერტილია, ამიტომ $MD = MK$; ხოლო $MP$ — $ADKC$ ტრაპეციის შუახაზი — უდრის $\\dfrac{8 + 16}{2} = 12$.<br><br>მაგრამ მაშინ $MD \\ge MP = 12$ და $MD = 10$ შეუძლებელია — პირობა წინააღმდეგობრივია.",
    tags: [],
    area: "geometry",
    topics: ["trapezoid","midline"],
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
    solution: "$\\angle C = 180^\\circ - 80^\\circ - 50^\\circ = 50^\\circ = \\angle B$, ამიტომ $AC = AB = 14$ და $AM = 14 \\cdot \\dfrac{3}{7} = 6$.<br><br>$CMNB$ ჩახაზულია, ამიტომ $AN \\cdot AB = AM \\cdot AC$: $AN \\cdot 14 = 6 \\cdot 14$, $AN = 6$.<br><br><strong>პასუხი:</strong> ბ) $6$.",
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
    solution: "$|t|^2 = t^2$. გავხსნათ: $2(a^2 + b^2 + c^2) + 2(ab + bc + ac) = a^2 + b^2 + c^2 + 2(ab + bc + ac)$, ანუ $a^2 + b^2 + c^2 = 0$.<br><br>$a = b = c = 0$, ამიტომ სრულდება $a + b = 2(b + c)$ ($0 = 0$); დანარჩენი ტოლობები $0$-ზე არ სრულდება.<br><br><strong>პასუხი:</strong> ე) $a + b = 2(b + c)$.",
    tags: [],
    area: "algebra",
    topics: ["special-products"],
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
    solution: "$(a - 2)x \\ge (a - 2)(a + 2)$. თუ $a \\ne 2$, $x$-ის დიდ ან მცირე მნიშვნელობებზე უტოლობა დაირღვევა.<br><br>$a = 2$-ზე მიიღება $0 \\ge 0$ — სრულდება ყველა $x$-ზე.<br><br><strong>პასუხი:</strong> ე) $2$.",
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
    solution: "პირველი: $2x \\le 11$, $x \\le 5{,}5$. მეორე: $3x + 17 < 7x + a$, $x > \\dfrac{17 - a}{4}$.<br><br>სისტემა ამოუხსნელია, თუ $\\dfrac{17 - a}{4} \\ge 5{,}5$, ანუ $a \\le -5$. ჩამოთვლილთაგან — $-5$.<br><br><strong>პასუხი:</strong> ვ) $-5$.",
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
    solution: "კათეტებია $6$ და $8$. ვთქვათ $\\angle C = 90^\\circ$, $CA = 8$, $CB = 6$. წრეწირი გადის $B$-ზე, ცენტრი $O \\in AB$, $OB = r$, $OA = 10 - r$.<br><br>$O$-დან $CA$-მდე მანძილი: $OA \\cdot \\sin A = (10 - r) \\cdot \\dfrac{6}{10} = r$, საიდანაც $6 = 1{,}6r$, $r = \\dfrac{15}{4}$.<br><br><strong>პასუხი:</strong> ბ) $\\frac{15}{4}$.",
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
    solution: "$\\angle DKE = 40^\\circ$, $\\angle E = 180^\\circ - 70^\\circ - 40^\\circ = 70^\\circ = \\angle KDE$, ამიტომ $KD = KE = KF$.<br><br>მედიანა გვერდის ნახევარია, ამიტომ $\\angle EDF = 90^\\circ$ და $\\angle DFE = 90^\\circ - 70^\\circ = 20^\\circ$.<br><br><strong>პასუხი:</strong> ა) $20^\\circ$.",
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
    solution: "$a^4 = b^4 \\Rightarrow |a| = |b|$; $a \\ne b$, ამიტომ $a = -b$. $-b = b + 1$, $b = -\\dfrac{1}{2}$, $a = \\dfrac{1}{2}$.<br><br>$\\dfrac{a}{b} + \\dfrac{b}{a} = -1 - 1 = -2$.<br><br><strong>პასუხი:</strong> დ) $-2$.",
    tags: [],
    area: "algebra",
    topics: ["factoring"],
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
    solution: "არე სამკუთხედია. წვეროები: $-x + 6 = x + 2 \\Rightarrow (2; 4)$; $-x + 6 = -2x + 14 \\Rightarrow (8; -2)$; $x + 2 = -2x + 14 \\Rightarrow (4; 6)$.<br><br>$x$ იცვლება $2$-დან $8$-მდე, ამიტომ $|x_2 - x_1| \\le 6$.<br><br><strong>პასუხი:</strong> დ) $6$.",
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
    solution: "გავაგრძელოთ $DM$ $AB$ წრფესთან გადაკვეთამდე $P$-ში. $PBM$ და $DCM$ ტოლია, ამიტომ $BP = CD = AB$.<br><br>$ANP$ მართკუთხაა და $NB$ მისი მედიანაა: $BN = BA = BP = BC$. ე.ი. $A, N, C, P$ წრეწირზეა, რომლის ცენტრია $B$.<br><br>$\\angle CNM = \\angle CNP = \\dfrac{1}{2}\\angle CBP = \\dfrac{1}{2}(180^\\circ - 40^\\circ) = 70^\\circ$.<br><br><strong>პასუხი:</strong> დ) $70^\\circ$.",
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
    solution: "$\\angle B = \\angle C = 80^\\circ$. $D$ მცირე $AB$ რკალზეა, ამიტომ $ADBC$ ჩახაზულ ოთხკუთხედში $\\angle ADB = 180^\\circ - \\angle C = 100^\\circ$, ხოლო $\\angle EDB = 180^\\circ - 100^\\circ = 80^\\circ$.<br><br>$B, D, E, F$ ერთ წრეწირზეა და $\\angle EFB$ და $\\angle EDB$ ერთსა და იმავე $EB$ რკალს ეყრდნობა: $\\angle EFB = 80^\\circ$.<br><br><strong>პასუხი:</strong> ვ) $80^\\circ$.",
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
