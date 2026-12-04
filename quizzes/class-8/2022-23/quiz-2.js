quizData = [
  {
    // 1
    question: "მოცემულია შემდეგი სიმრავლეები: $A = [-5; 7)$, $B = \\left(-\\frac{19}{4}; 0\\right)$ და $C = \\left[-1; \\frac{4}{3}\\right)$. რამდენი მთელი რიცხვია $(A \\cap B) \\setminus C$ სიმრავლეში?",
    options: ["არცერთი", "1", "2", "3", "4", "5"],
    correct: 3,
    solution: "$A \\cap B = \\left(-\\frac{19}{4}; 0\\right) = (-4{,}75; 0)$, მისი მთელი რიცხვებია $-4, -3, -2, -1$.<br><br>$C = [-1; \\frac{4}{3})$ შეიცავს $-1$-ს, ამიტომ $(A \\cap B) \\setminus C$-ში რჩება $-4, -3, -2$.<br><br><strong>პასუხი:</strong> დ) 3.",
    tag: "",
    area: "algebra",
    topics: ["sets"],
    grade: 8,
    difficulty: 1,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  {
    // 2
    question: "რამდენი მთელი რიცხვია $-\\sqrt{199}$ და $\\sqrt{600}$ რიცხვებს შორის?",
    options: ["$40$", "$39$", "$38$", "$37$", "$36$", "$35$"],
    correct: 1,
    solution: "$14^2 = 196 < 199 < 225$, ამიტომ $-15 < -\\sqrt{199} < -14$. $24^2 = 576 < 600 < 625$, ამიტომ $24 < \\sqrt{600} < 25$.<br><br>მთელი რიცხვები: $-14, -13, \\ldots, 24$ — სულ $39$.<br><br><strong>პასუხი:</strong> ბ) $39$.",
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
  {
    // 3
    question: `ჩამოთვლილი უტოლობებიდან, რომლებია ერთმანეთის ტოლფასი?<br><br>
    I. \\( |x| \\ge x \\); &emsp;
    II. \\( |x| < x \\); &emsp;
    III. \\( |x| \\le -x \\); &emsp;
    IV. \\( |x + 199| \\le 199 \\);`,
    options: ["I და III", "I და IV", "II და III", "II და IV", "III და IV", "არცერთი"],
    correct: 5,
    solution: "I: სრულდება ყველა $x$-ისთვის. II: არცერთი $x$-ისთვის. III: $|x| \\le -x \\iff x \\le 0$. IV: $-199 \\le x + 199 \\le 199 \\iff -398 \\le x \\le 0$.<br><br>ოთხივე ამონახსნთა სიმრავლე განსხვავებულია, ამიტომ ტოლფასი წყვილი არ არის.<br><br><strong>პასუხი:</strong> ვ) არცერთი.",
    tag: "",
    area: "algebra",
    topics: ["linear-ineq"],
    grade: 8,
    difficulty: 1,
    type: ["solve"],
    method: ["absolute"],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  {
    // 4
    image:  "quizzes/class-8/images/22-23me2qvizi.png",
    question: "$20$ მ სიმაღლის შენობიდან რა მანძილზე უნდა დადგეს $2$ მ სიმაღლის ადამიანი, რომ შენობის მეორე მხრიდან ამოსული მზე ადამიანისგან $5$ მეტრის მოშორებით დაეცეს დედამიწას ? ",
    options: ["$5$მ", "$10$მ", "$15$მ", "$25$მ", "$35$მ", "$45$მ"],
    correct: 5,
    solution: "ადამიანი და შენობა ქმნის მსგავს მართკუთხა სამკუთხედებს საერთო წვეროთი იქ, სადაც სხივი მიწას ეცემა. თუ შენობამდე მანძილი $d$-ა: $\\dfrac{2}{5} = \\dfrac{20}{5 + d}$.<br><br>$5 + d = 50$, $d = 45$ მ.<br><br><strong>პასუხი:</strong> ვ) $45$მ.",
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
  {
    // 5
    question: "ტოლფერდა სამკუთხხედში ჩახაზული წრეწირის ფერდებთან შეხების წერტილებს შორის მანძილი $6$-ის, ხოლო სამკუთხედის ფუძე $10$-ის ტოლია. იპოვეთ სამკუთხედის პერიმეტრი.",
    options: ["$40$", "$39$", "$38$", "$37$", "$36$", "$35$"],
    correct: 5,
    solution: "ჩახაზული წრეწირი ფუძეს შუაში ეხება, ამიტომ ფუძის წვეროებიდან მხებების სიგრძე $5$-ია. წვეროდან მხებების სიგრძე იყოს $t$, ფერდი $t + 5$.<br><br>ფერდებთან შეხების წერტილების შემაერთებელი მონაკვეთი ფუძის პარალელურია და მსგავს სამკუთხედს ჩამოჭრის: $\\dfrac{6}{10} = \\dfrac{t}{t + 5}$, $t = 7{,}5$.<br><br>ფერდი $12{,}5$, პერიმეტრი $2 \\cdot 12{,}5 + 10 = 35$.<br><br><strong>პასუხი:</strong> ვ) $35$.",
    tag: "",
    area: "geometry",
    topics: ["isosceles","inscribed-circum"],
    grade: 8,
    difficulty: 1,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  {
    // 6
    question: "დაადგინეთ, $m$ რიცხვის რომელი მნიშვნელობებისთვის აქვს აზრი $\\sqrt{-\\frac{2023}{m + 199}}$ გამოსახულებას?",
    options: ["$(1; 199)$", "$(−199; 0]$", "$(−199; +∞)$", "$\\left(−\\frac{199}{2023}; 0\\right)$", "$(−∞; −199)$", "$[199; +∞)$"],
    correct: 4,
    solution: "საჭიროა $-\\dfrac{2023}{m + 199} \\ge 0$; მრიცხველი დადებითია, ამიტომ $m + 199 < 0$, $m < -199$.<br><br><strong>პასუხი:</strong> ე) $(−∞; −199)$.",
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
  {
    // 7
    question: `შემდეგი გამოსახულებებიდან რამდენი მათგანის მნიშვნელობაა რაციონალური რიცხვი?<br><br>
    I. \\( 3\\sqrt{7} \\cdot 2\\sqrt{14} \\); &emsp;
    II. \\( \\frac{3}{4}\\sqrt{24} \\cdot \\frac{2}{3}\\sqrt{6} \\); &emsp;
    III. \\( \\sqrt{9} \\cdot \\sqrt{0{,}9} \\cdot \\sqrt{0{,}09} \\cdot \\sqrt{0{,}009} \\);<br><br>
    IV. \\( (\\sqrt{10} + \\sqrt{5})^2 \\); &emsp;
    V. \\( 2\\sqrt{18} + 3\\sqrt{8} + 3\\sqrt{32} - \\sqrt{50} \\); &emsp;
    VI. \\( \\sqrt{10} \\cdot \\sqrt{20} \\cdot \\sqrt{40} \\cdot \\sqrt{80} \\)`,
    options: ["$1$", "$2$", "$3$", "$4$", "$5$", "$6$"],
    correct: 2,
    solution: "I: $6\\sqrt{98} = 42\\sqrt{2}$ — ირაციონალურია.<br>II: $\\dfrac{1}{2}\\sqrt{144} = 6$ — რაციონალურია.<br>III: $\\sqrt{9 \\cdot 0{,}9 \\cdot 0{,}09 \\cdot 0{,}009} = \\sqrt{0{,}006561} = 0{,}081$ — რაციონალურია.<br>IV: $15 + 2\\sqrt{50} = 15 + 10\\sqrt{2}$ — ირაციონალურია.<br>V: $6\\sqrt{2} + 6\\sqrt{2} + 12\\sqrt{2} - 5\\sqrt{2} = 19\\sqrt{2}$ — ირაციონალურია.<br>VI: $\\sqrt{640000} = 800$ — რაციონალურია.<br><br><strong>პასუხი:</strong> გ) $3$.",
    tag: "",
    area: "algebra",
    topics: ["linear-ineq"],
    grade: 8,
    difficulty: 1,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  {
    // 8
    question: "რა ფიგურას მივიღებთ \n$\\begin{cases} y - 3x < 7 \\\\ 2x + y \\le 7 \\\\ y \\ge -19 \\end{cases}$ უტოლობათა სისტემის ამონახსნის საკოორდინატო სიბრტყეზე დაშტრიხვით?",
    options: ["პარალელოგრამს", "რომბს", "მართკუთხედს", "კვადრატს", "სამკუთხედს", "კუთხეს"],
    correct: 4,
    solution: "$y < 3x + 7$, $y \\le -2x + 7$, $y \\ge -19$. პირველი ორი წრფე იკვეთება $(0; 7)$-ში; არე ორივე წრფის ქვემოთ და $y = -19$-ის ზემოთაა.<br><br>ეს სამი წრფით შემოსაზღვრული სამკუთხედია.<br><br><strong>პასუხი:</strong> ე) სამკუთხედს.",
    tag: "",
    area: "algebra",
    topics: ["linear-systems","parallelogram","linear-ineq"],
    grade: 8,
    difficulty: 1,
    type: ["solve"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  {
    // 9
    question: "$ABC$ სამკუთხედის $AB$ გვერდზე აღებული $D$ წერტილი $AB$ მონაკვეთს ყოფს შეფარდებით $3:5$, $A$ წვეროს მხრიდან. $BC$ გვერდის პარალელური $DE$ მონაკვეთის $E$ წერტილი კი $AC$ გვერდზე მდებარეობს. იპოვეთ $DE$, თუ ის $20$-ით ნაკლებია $BC$-ზე.",
    options: ["$12$", "$18$", "$24$", "$30$", "$60$", "$80$"],
    correct: 0,
    solution: "$DE \\parallel BC$, ამიტომ $ADE \\sim ABC$ და $\\dfrac{DE}{BC} = \\dfrac{AD}{AB} = \\dfrac{3}{8}$.<br><br>$BC - DE = \\dfrac{5}{8}BC = 20$, $BC = 32$, $DE = 12$.<br><br><strong>პასუხი:</strong> ა) $12$.",
    tag: "",
    area: "algebra",
    topics: ["proportion"],
    grade: 8,
    difficulty: 1,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  {
    // 10
    question: "$ABCD$ ტრაპეციის $AB$ ფერდი $M$ და $K$ წერტილებით $3$ ტოლ მონაკვეთადაა გაყოფილი: $AK=KM=MB$. $M$ და $K$ წერტილებიდან გავლებულია ფუძეების პარალელური $MN$ და $KL$ წრფეები, ისე, რომ $N$ და $L$ წერტილები $CD$ ფერდზე მდებარეობენ. იპოვეთ $MN+KL$, თუ ტრაპეციის ფუძეები $6$სმ და $12$სმ-ის ტოლია.",
    options: ["$10$", "$18$", "$12$", "$20$", "$14$", "$16$"],
    correct: 1,
    solution: "ფუძეების პარალელური მონაკვეთები, რომლებიც ფერდს ტოლ ნაწილებად ყოფს, თანაბრად იზრდება $6$-დან $12$-მდე (ბიჯით $\\dfrac{12 - 6}{3} = 2$): $8$ და $10$.<br><br>$MN + KL = 18$ სმ.<br><br><strong>პასუხი:</strong> ბ) $18$.",
    tag: "",
    area: "geometry",
    topics: ["trapezoid"],
    grade: 8,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  {
    // 11
    question: "ჩამოთვლილთაგან, რომელი $x$ წარმოადგენს \n$\\begin{cases} 1 < 0{,}5x + 1 \\le 1{,}041 \\\\ 0{,}083 \\le x < 0{,}3 \\end{cases}$ უტოლობათა სისტემის ამონახსნს?",
    options: ["$\\frac{1}{6}$", "$\\frac{1}{9}$", "$\\frac{1}{12}$", "$\\frac{1}{15}$", "$0$", "არცერთი"],
    correct: 5,
    solution: "პირველი: $0 < 0{,}5x \\le 0{,}041$, ანუ $0 < x \\le 0{,}082$. მეორე: $0{,}083 \\le x < 0{,}3$.<br><br>ეს შუალედები არ იკვეთება, ამიტომ სისტემას ამონახსნი არ აქვს.<br><br><strong>პასუხი:</strong> ვ) არცერთი.",
    tag: "",
    area: "algebra",
    topics: ["linear-systems","linear-ineq"],
    grade: 8,
    difficulty: 2,
    type: ["solve"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  {
    // 12
    question: "იპოვეთ ისეთი უარყოფითი მთელი $a$ რიცხვების რაოდენობა, რომლისთვისაც $x − 6a > 199$ უტოლობის ამონახსნები $2x − 3a ≥ 0$ უტოლობის ამონახსნებიცაა.",
    options: ["$45$", "$44$", "$42$", "$41$", "$39$", "$38$"],
    correct: 1,
    solution: "პირველი: $x > 199 + 6a$; მეორე: $x \\ge 1{,}5a$. პირველის ყველა ამონახსნი მეორეს ამონახსნია, თუ $199 + 6a \\ge 1{,}5a$, ანუ $a \\ge -\\dfrac{199}{4{,}5} \\approx -44{,}2$.<br><br>უარყოფითი მთელი $a$: $-44, \\ldots, -1$ — $44$ ცალი.<br><br><strong>პასუხი:</strong> ბ) $44$.",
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
  {
    // 13
    question: "დაალაგეთ ზრდადობის მიხედვით შემდეგი რიცხვები: $a = \\frac{1}{4 + \\sqrt{3}},\\ b = \\sqrt{7 - 4\\sqrt{3}},\\ c = \\sqrt{\\frac{\\sqrt{3} - 1}{\\sqrt{3} + 1}}$",
    options: ["$a, b, c$", "$a, c, b$", "$b, a, c$", "$b, c, a$", "$c, a, b$", "$c, b, a$"],
    correct: 0,
    solution: "$a = \\dfrac{4 - \\sqrt{3}}{13} \\approx 0{,}17$; $b = \\sqrt{(2 - \\sqrt{3})^2} = 2 - \\sqrt{3} \\approx 0{,}27$; $c = \\sqrt{\\dfrac{(\\sqrt{3} - 1)^2}{2}} = \\dfrac{\\sqrt{3} - 1}{\\sqrt{2}} \\approx 0{,}52$.<br><br>$a < b < c$.<br><br><strong>პასუხი:</strong> ა) $a, b, c$.",
    tag: "",
    area: "algebra",
    topics: ["numeric-ineq"],
    grade: 8,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  {
    // 14
    question: "$ABCD$ პარალელოგრამის $AB$ და $AD$ გვერდებზე აღებულია $K$ და $M$ წერტილები ისე, რომ $AK:KB=2:3$ და $AM:MD=4:1.$ იპოვეთ, რა შეფარდებით ყოფს $KM$ წრფე $AC$ დიაგონალს.",
    options: ["$1:2$", "$2:5$", "$3:4$", "$4:11$", "$5:7$", "$6:13$"],
    correct: 3,
    solution: "ვთქვათ, $AD = 5$, მაშინ $AM = 4$. $KM$ გავაგრძელოთ $CB$ წრფესთან გადაკვეთამდე $X$ წერტილში. $AKM \\sim BKX$ ($AM \\parallel BX$): $BX = \\dfrac{3}{2}AM = 6$, ამიტომ $CX = 5 + 6 = 11$.<br><br>$KM$ და $AC$ იკვეთება $P$-ში; $APM \\sim CPX$: $\\dfrac{AP}{PC} = \\dfrac{AM}{CX} = \\dfrac{4}{11}$.<br><br><strong>პასუხი:</strong> დ) $4:11$.",
    tag: "",
    area: "geometry",
    topics: ["parallelogram"],
    grade: 8,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  {
    // 15
    question: "წრეწირის გარეთ მდებარე $A$ წერტილიდან გავლებულია $AD$ მხები და წრეწირის ცენტრზე გამავალი $AC$ მკვეთი. $AC$ მკვეთის წრეწირის გარეთ მდებარე ნაწილის სიგრძე $2$-ჯერ ნაკლებია $AD$ მხების მონაკვეთის სიგრძეზე. როგორ შეეფარდება $C$ წერტილიდან $AD$ მხებამდე მანძილი წრეწირის რადიუსის სიგრძეს?",
    options: ["$8:5$", "$7:3$", "$6:5$", "$5:2$", "$4:3$", "$3:2$"],
    correct: 0,
    solution: "ვთქვათ, $AB = x$ (გარე ნაწილი), $AD = 2x$. მხების კვადრატი: $AD^2 = AB \\cdot AC$, $4x^2 = x \\cdot AC$, $AC = 4x$. დიამეტრი $3x$, $r = 1{,}5x$, $AO = 2{,}5x$.<br><br>$O$-დან $AD$-მდე მანძილი $r$-ია; $C$ ძევს იმავე სხივზე, ამიტომ მისი მანძილი $r \\cdot \\dfrac{AC}{AO} = 1{,}5x \\cdot \\dfrac{4}{2{,}5} = 2{,}4x$.<br><br>$2{,}4x : 1{,}5x = 8 : 5$.<br><br><strong>პასუხი:</strong> ა) $8:5$.",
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
  {
    // 16
    question: "იპოვეთ განტოლების ფესვების ჯამი: $|x - 2|(x - 5) = x - 2$",
    options: ["$2$", "$4$", "$6$", "$8$", "$10$", "$12$"],
    correct: 3,
    solution: "$x = 2$ ფესვია. $x > 2$: $x - 5 = 1$, $x = 6$. $x < 2$: $-(x - 5) = 1$, $x = 4$ — არ აკმაყოფილებს $x < 2$-ს.<br><br>ჯამი: $2 + 6 = 8$.<br><br><strong>პასუხი:</strong> დ) $8$.",
    tag: "",
    area: "algebra",
    topics: ["vieta","abs-eq"],
    grade: 8,
    difficulty: 2,
    type: ["solve"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  {
    // 17
    question: `იპოვეთ შემდეგი სამი განტოლების ფესვების ჯამი:<br><br>
    I. \\( \\sqrt{x^2 - 1} = \\sqrt{3} \\); &emsp;
    II. \\( \\sqrt{x - 1} \\cdot \\sqrt{x + 2} = 0 \\); &emsp;
    III. \\( (x + 6)\\sqrt{x - 9} = 0 \\);`,
    options: ["$12$", "$10$", "$8$", "$6$", "$4$", "$2$"],
    correct: 1,
    solution: "I: $x^2 = 4$, $x = \\pm 2$ (ჯამი $0$). II: განსაზღვრის არე $x \\ge 1$, ფესვი $x = 1$. III: განსაზღვრის არე $x \\ge 9$, ფესვი $x = 9$ ($x = -6$ არ გამოდგება).<br><br>ჯამი: $0 + 1 + 9 = 10$.<br><br><strong>პასუხი:</strong> ბ) $10$.",
    tag: "",
    area: "algebra",
    topics: ["vieta","quadratic-eq"],
    grade: 8,
    difficulty: 2,
    type: ["solve"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  {
    // 18
    question: "$k$ პარამეტრის რამდენი მთელი მნიშვნელობისთვისაა სამართლიანი $8 \\le |2k + 2| \\le 26$ ორმაგი უტოლობა?",
    options: ["$4$", "$6$", "$8$", "$10$", "$20$", "$24$"],
    correct: 4,
    solution: "$4 \\le |k + 1| \\le 13$: $k + 1 \\in [4; 13]$ ან $k + 1 \\in [-13; -4]$.<br><br>თითოეულში $10$ მთელი რიცხვია, სულ $20$.<br><br><strong>პასუხი:</strong> ე) $20$.",
    tag: "",
    area: "algebra",
    topics: ["linear-ineq"],
    grade: 8,
    difficulty: 3,
    type: ["solve"],
    method: ["parameter"],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  {
    // 19
    question: "წრეწირის გარეთ მდებარე $A$ წერტილიდან გავლებული $AB$ და $AC$ მკვეთები წრეწირს კვეთენ შესაბამისად $D$ და $E$ წერტილებში $(D ∈ AB, E ∈ AC).$ $AD=2$, $BC=AC=6.$ $BDEC$ ოთხკუთხედის პერიმეტრი $11$-ით მეტია $ADE$ სამკუთხედის პერიმეტრზე. იპოვეთ $BD$.",
    options: ["$3$", "$4$", "$5$", "$6$", "$7$", "$8$"],
    correct: 4,
    solution: "$BD = y$, $AB = 2 + y$. მკვეთების თვისება: $AD \\cdot AB = AE \\cdot AC$, $AE = \\dfrac{2(2 + y)}{6} = \\dfrac{2 + y}{3}$.<br><br>პერიმეტრების სხვაობა ($DE$ იკვეცება): $BD + EC + CB - AD - AE = y + (6 - AE) + 6 - 2 - AE = 11$, ანუ $y - 2 \\cdot \\dfrac{2 + y}{3} = 1$.<br><br>$3y - 4 - 2y = 3$, $y = 7$.<br><br><strong>პასუხი:</strong> ე) $7$.",
    tag: "",
    area: "geometry",
    topics: [],
    grade: 8,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  {
    // 20
    question: "\\( 60^\\circ \\)-იანი მახვილი კუთხის მქონე მართკუთხა ტრაპეციაში ჩახაზული წრეწირი ტრაპეციის დიდ ფერდს შეხების წერტილით $a$ და $b$ ნაწილებად ყოფს $(a < b)$. იპოვეთ წრეწირის ცენტრიდან დიდი ფერდის ბოლოებამდე მანძილების ჯამი, თუ წრეწირის რადიუსი $r$-ის ტოლია.",
    options: ["$2a + 2b$", "$a + 2r$", "$2r + 2a$", "$b + 2r$", "$2b + r$", "$a + b + r$"],
    correct: 2,
    solution: "ცენტრი $O$ ძევს დიდი ფერდის ბოლოებთან კუთხეების ბისექტრისებზე: $60°$-იან კუთხესთან ნახევარი $30°$-ია, $120°$-იანთან — $60°$.<br><br>$60°$-იანი ნახევრის მხარეს: მხების სიგრძე $a = \\dfrac{r}{\\sqrt{3}}$, ხოლო ცენტრამდე მანძილი $\\dfrac{2r}{\\sqrt{3}} = 2a$. $30°$-იანი ნახევრის მხარეს ცენტრამდე მანძილი ჰიპოტენუზაა, რომლის წინ $30°$-ზე $r$ დევს: $2r$.<br><br>ჯამი: $2a + 2r$.<br><br><strong>პასუხი:</strong> გ) $2r + 2a$.",
    tag: "",
    area: "geometry",
    topics: ["trapezoid","inscribed-circum","linear-ineq"],
    grade: 8,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  {
    // 21
    question: "ცვლადის რამდენი მთელი მნიშვნელობისთვისაა $\\sqrt{x - 6} < {7{,}2} \\cdot 0{,}41(6)$ უტოლობა სამართლიანი?",
    options: ["$2$", "$4$", "$6$", "$9$", "$10$", "$12$"],
    correct: 3,
    solution: "$0{,}41(6) = \\dfrac{5}{12}$, $7{,}2 \\cdot \\dfrac{5}{12} = 3$. $\\sqrt{x - 6} < 3 \\iff 6 \\le x < 15$.<br><br>მთელი: $6, 7, \\ldots, 14$ — $9$ ცალი.<br><br><strong>პასუხი:</strong> დ) $9$.",
    tag: "",
    area: "algebra",
    topics: ["square-roots"],
    grade: 8,
    difficulty: 3,
    type: ["solve"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  {
    // 22
    question: "საკოორდინატო სიბრტყეზე იპოვეთ ყველა ისეთი მთელკოორდინატებიანი წერტილების რაოდენობა, რომელთა $(x;y)$ კოორდინატები აკმაყოფილებენ სამივე შემდეგ &nbsp; $y > −1$; &nbsp; $3x − 2y > −6$; &nbsp; $x + y < 3$; &nbsp; უტოლობას.",
    options: ["$10$", "$9$", "$8$", "$7$", "$6$", "$5$"],
    correct: 2,
    solution: "მთელი $y > -1$ ნიშნავს $y \\ge 0$.<br>$y = 0$: $x > -2$, $x < 3$ — $x \\in \\{-1, 0, 1, 2\\}$ ($4$);<br>$y = 1$: $3x > -4$, $x < 2$ — $\\{-1, 0, 1\\}$ ($3$);<br>$y = 2$: $3x > -2$, $x < 1$ — $\\{0\\}$ ($1$);<br>$y = 3$: $x > 0$ და $x < 0$ — არცერთი.<br><br>სულ $8$.<br><br><strong>პასუხი:</strong> გ) $8$.",
    tag: "",
    area: "algebra",
    topics: ["linear-ineq"],
    grade: 8,
    difficulty: 3,
    type: ["solve"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  {
    // 23
    question: "$ABCD$ ტრაპეციის $AB$ ფერდი $B$ წერტილში ეხება $B$, $C$ და $D$ წვეროებზე შემოხაზულ წრეწირს. ტრაპეციის $AD$ ფუძე $198$-ის ტოლია და მასზე მდებარეობს ამ წრეწირის ცენტრი. იპოვეთ წრეწირის ცენტრიდან $BD$ დიაგონალამდე მანძილი, თუ $\\angle A = 30^\\circ.$",
    options: ["$33$", "$17$", "$39$", "$25$", "$49$", "$21$"],
    correct: 0,
    solution: "$OB ⊥ AB$ (რადიუსი მხებზე). მართკუთხა $ABO$-ში $∠A = 30°$, ამიტომ $AO = 2OB = 2r$. $AD = AO + OD = 3r = 198$, $r = 66$.<br><br>$∠BOD = 180° - ∠AOB = 180° - 60° = 120°$. ტოლფერდა $OBD$-ში $O$-დან $BD$-ზე დაშვებული მართობი ყოფს კუთხეს $60°$-იან ნაწილებად, ამიტომ მანძილი $r \\cdot \\cos 60° = 33$.<br><br><strong>პასუხი:</strong> ა) $33$.",
    tag: "",
    area: "geometry",
    topics: ["trapezoid","inscribed-circum"],
    grade: 8,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  {
    // 24
    question: "$ABC$ მართკუთხა სამკუთხედის $AC$ ჰიპოტენუზა $15$ სმ-ის ტოლია. $AN$ და $CM$ მედიანებზე აღებულია შესაბამისად $F$ და $Q$ წერტილები ისე, რომ $FMNQ$ პარალელოგრამა. იპოვეთ $FMNQ$ პარალელოგრამის პერიმეტრი.",
    options: ["$5$სმ", "$10$სმ", "$15$სმ", "$20$სმ", "$25$სმ", "$30$სმ"],
    correct: 3,
    solution: "$AN$ და $CM$ მედიანები იკვეთება $G$-ში. პარალელოგრამის $FN$ და $MQ$ დიაგონალები შუაზე იყოფა მათ გადაკვეთის წერტილში, ე.ი. $G$-ში: $GF = GN = \\dfrac{AN}{3}$, ამიტომ $F$ არის $AG$-ს შუაწერტილი; ანალოგიურად $Q$ — $CG$-სი.<br><br>$FQ = \\dfrac{AC}{2} = 7{,}5$ (შუახაზი). $FM = \\dfrac{BG}{2}$; $BG = \\dfrac{2}{3}$ ჰიპოტენუზისადმი მედიანის $= \\dfrac{2}{3} \\cdot 7{,}5 = 5$, ამიტომ $FM = 2{,}5$.<br><br>$P = 2(7{,}5 + 2{,}5) = 20$ სმ.<br><br><strong>პასუხი:</strong> დ) $20$სმ.",
    tag: "",
    area: "geometry",
    topics: ["parallelogram","right-triangle"],
    grade: 8,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  {
    // 25
    question: "ტრაპეციის დიდ ფუძესთან მდებარე კუთხეების ჯამი $90^\\circ$-ია. იპოვეთ იმ ოთხკუთხედის დიაგონალების სიგრძეთა შეფარდება, რომლის ორი წვერო მოცემული ტრაპეციის ფუძეების შუაწერტილებს წარმოადგენს, დანარჩენი ორი კი - ტრაპეციის დიაგონალების შუაწერტილებს.",
    options: ["$1:1$", "$1:2$", "$1:3$", "$2:3$", "$3:5$", "შეუძლებელია დადგენა"],
    correct: 0,
    solution: "ფუძის შუაწერტილისა და დიაგონალის შუაწერტილის შემაერთებელი მონაკვეთები სამკუთხედების შუახაზებია: ისინი ფერდების ნახევრებია და ფერდების პარალელურია. ამიტომ ოთხკუთხედი პარალელოგრამია, რომლის გვერდები ფერდების პარალელურია.<br><br>ფუძესთან კუთხეების ჯამი $90°$-ია, ამიტომ ფერდების გაგრძელებები მართი კუთხით იკვეთება — პარალელოგრამი მართკუთხედია და მისი დიაგონალები ტოლია.<br><br><strong>პასუხი:</strong> ა) $1:1$.",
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
