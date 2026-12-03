quizData = [
  //1
  {
    question: "გამოთვალეთ $\\dfrac{1}{3} − 0{,}(11) + \\dfrac{7}{9}$.",
    options: ["$\\dfrac{10}{9}$", "$\\dfrac{1}{9}$", "$\\dfrac{2}{3}$", "$\\dfrac{4}{3}$", "$0$", "$1$"],
    correct: 5,
    solution: "$0{,}(11) = \\dfrac{11}{99} = \\dfrac{1}{9}$.<br><br>$\\dfrac{1}{3} - \\dfrac{1}{9} + \\dfrac{7}{9} = \\dfrac{3 - 1 + 7}{9} = \\dfrac{9}{9} = 1$.<br><br><strong>პასუხი:</strong> ვ) $1$.",
    tags: [],
    area: "algebra",
    topics: ["fractions"],
    grade: 7,
    difficulty: 1,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  //2
  {
    question: "მოცემულია $A = 0{,}3(12)$, $B = \\dfrac{10}{33}$, $C = \\dfrac{3}{11}$, $D = \\dfrac{19}{55}$ რიცხვები. დაალაგეთ ზრდის მიხედვით (პატარიდან დიდისკენ).",
    options: ["$A, C, B, D$", "$B, A, C, D$", "$C, B, A, D$", "$B, C, A, D$", "$D, C, B, A$", "$A, D, B, C$"],
    correct: 2,
    solution: "ჩავწეროთ ათწილადებად: $A = 0{,}31212\\ldots$, $B = \\dfrac{10}{33} = 0{,}3030\\ldots$, $C = \\dfrac{3}{11} = 0{,}2727\\ldots$, $D = \\dfrac{19}{55} = 0{,}34545\\ldots$<br><br>ზრდის მიხედვით: $C < B < A < D$.<br><br><strong>პასუხი:</strong> გ) $C, B, A, D$.",
    tags: [],
    area: "algebra",
    topics: ["fractions"],
    grade: 7,
    difficulty: 1,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  //3
  {
    question: "მოცემულია $a = 81$ და $b = 32$ რიცხვები. $A$ სიმრავლე შედგება $a$ რიცხვის ყველა გამყოფისგან. $B$ სიმრავლე კი $b$ რიცხვის ყველა გამყოფისგან. რამდენი ელემენტია $A \\cup B$ სიმრავლეში?",
    options: ["$7$", "$5$", "$12$", "$10$", "$15$", "$11$"],
    correct: 3,
    solution: "$81 = 3^4$-ის გამყოფებია $1, 3, 9, 27, 81$ ($5$ ცალი), $32 = 2^5$-ის — $1, 2, 4, 8, 16, 32$ ($6$ ცალი).<br><br>საერთო მხოლოდ $1$-ია, ამიტომ $A \\cup B$-ში $5 + 6 - 1 = 10$ ელემენტია.<br><br><strong>პასუხი:</strong> დ) $10$.",
    tags: [],
    area: "algebra",
    topics: ["sets"],
    grade: 7,
    difficulty: 1,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  //4
  {
    question: "რა ციფრით ბოლოვდება შემდეგი უარყოფითი რიცხვის მოდული: $2024^8 − 199^{199}$?",
    options: ["$1$", "$9$", "$2$", "$5$", "$8$", "$3$"],
    correct: 5,
    solution: "რიცხვის მოდულია $199^{199} - 2024^8$.<br><br>$9$-ის კენტი ხარისხი $9$-ით ბოლოვდება, ამიტომ $199^{199}$-ის ბოლო ციფრია $9$. $4$-ის ლუწი ხარისხი $6$-ით ბოლოვდება, ამიტომ $2024^8$-ის ბოლო ციფრია $6$.<br><br>სხვაობის ბოლო ციფრი: $9 - 6 = 3$.<br><br><strong>პასუხი:</strong> ვ) $3$.",
    tags: [],
    area: "algebra",
    topics: ["divisibility","powers"],
    grade: 7,
    difficulty: 1,
    type: ["compute"],
    method: ["absolute"],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  //5
  {
    question: "წრფეზე მონიშნულია $A$, $B$, $C$, $D$ წერტილები ისე, რომ $AB = 10$, $BC = 12$, $AD = 6$. რისი ტოლი ვერ იქნება $CD$ მონაკვეთის სიგრძე?",
    options: ["$18$", "$4$", "$8$", "$28$", "$16$", "შეუძლებელია განსაზღვრა"],
    correct: 0,
    solution: "დავსვათ $A = 0$, $B = 10$. მაშინ $C = 10 \\pm 12$, ანუ $C = 22$ ან $C = -2$, ხოლო $D = \\pm 6$.<br><br>$CD$-ს შესაძლო მნიშვნელობები: $|22 - 6| = 16$, $|22 + 6| = 28$, $|-2 - 6| = 8$, $|-2 + 6| = 4$.<br><br>$18$ მათ შორის არ არის.<br><br><strong>პასუხი:</strong> ა) $18$.",
    tags: [],
    area: "geometry",
    topics: ["lines-angles"],
    grade: 7,
    difficulty: 1,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //6
  {
    question: "რას უდრის $(5 ⊛ 9) ⊛ 7$, თუ $a ⊛ b$ არის $a$ და $b$ რიცხვების ნამრავლის გამყოფთა რაოდენობა?",
    options: ["$3$", "$8$", "$6$", "$10$", "$4$", "$12$"],
    correct: 1,
    solution: "$5 \\cdot 9 = 45 = 3^2 \\cdot 5$-ს აქვს $(2+1)(1+1) = 6$ გამყოფი, ანუ $5 ⊛ 9 = 6$.<br><br>$6 \\cdot 7 = 42 = 2 \\cdot 3 \\cdot 7$-ს აქვს $2 \\cdot 2 \\cdot 2 = 8$ გამყოფი, ანუ $6 ⊛ 7 = 8$.<br><br><strong>პასუხი:</strong> ბ) $8$.",
    tags: [],
    area: "algebra",
    topics: ["prime-factor"],
    grade: 7,
    difficulty: 1,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  //7
  {
    question: "იპოვეთ $A △ B$ სიმრავლეში ელემენტების რაოდენობა, თუ $A = \\{1; 2; 4; 8\\}$ და $B = \\{2; 4; 6; 7; 9; 11\\}$. (სიმეტრიული სხვაობა: $A △ B = (A\\backslash B) \\cup (B\\backslash A)$)",
    options: ["$1$", "$2$", "$3$", "$4$", "$5$", "$6$"],
    correct: 5,
    solution: "$A \\backslash B = \\{1; 8\\}$, $B \\backslash A = \\{6; 7; 9; 11\\}$.<br><br>$A △ B = \\{1; 6; 7; 8; 9; 11\\}$ — $6$ ელემენტი.<br><br><strong>პასუხი:</strong> ვ) $6$.",
    tags: [],
    area: "algebra",
    topics: ["sets"],
    grade: 7,
    difficulty: 1,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  //8
  {
    question: "კლასში ლიკაზე მაღალი თანაკლასელთა $\\dfrac{4}{9}$ ნაწილია, ხოლო მასზე დაბალი $\\dfrac{1}{2}$ ნაწილია, მისი სიმაღლის კი არავინაა. იპოვეთ ამ კლასის მოსწავლეთა რაოდენობის გამომსახველი რიცხვის ციფრთა ჯამი.",
    options: ["$9$", "$7$", "$11$", "$5$", "$8$", "$4$"],
    correct: 0,
    solution: "ვთქვათ, კლასში $N$ მოსწავლეა. ლიკას გარდა ყველა ან მასზე მაღალია, ან დაბალი, ამიტომ<br><br>$\\dfrac{4}{9}N + \\dfrac{1}{2}N + 1 = N \\ \\Rightarrow\\ \\dfrac{17}{18}N + 1 = N \\ \\Rightarrow\\ N = 18$.<br><br>ციფრთა ჯამი: $1 + 8 = 9$.<br><br><strong>პასუხი:</strong> ა) $9$.",
    tags: [],
    area: "algebra",
    topics: ["divisibility"],
    grade: 7,
    difficulty: 1,
    type: ["word"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  //9
  {
    question: "$A$, $B$, $C$, $D$ წერტილები ამ თანმიმდევრობით წრფეზე ისეა აღებული, რომ $AB = 6$, $BC = 7$, $CD = 8$. იპოვეთ $AB$ და $CD$ მონაკვეთების შუა წერტილებს შორის მანძილი.",
    options: ["$11$", "$14$", "$10$", "$15$", "$13$", "$17$"],
    correct: 1,
    solution: "დავსვათ $A = 0$. მაშინ $B = 6$, $C = 13$, $D = 21$.<br><br>$AB$-ს შუა წერტილია $3$, $CD$-სი — $\\dfrac{13 + 21}{2} = 17$. მანძილი: $17 - 3 = 14$.<br><br><strong>პასუხი:</strong> ბ) $14$.",
    tags: [],
    area: "geometry",
    topics: ["lines-angles"],
    grade: 7,
    difficulty: 1,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  //10
  {
    question: "იპოვეთ მოსაზღვრე კუთხეების სხვაობა, თუ ერთი მათგანი მეორის $\\dfrac{2}{3}$-ია.",
    options: ["$18^\\circ$", "$30^\\circ$", "$36^\\circ$", "$45^\\circ$", "$64^\\circ$", "$72^\\circ$"],
    correct: 2,
    solution: "მოსაზღვრე კუთხეების ჯამი $180^\\circ$-ია: $x + \\dfrac{2}{3}x = 180^\\circ$, საიდანაც $x = 108^\\circ$, მეორე კუთხე $72^\\circ$.<br><br>სხვაობა: $108^\\circ - 72^\\circ = 36^\\circ$.<br><br><strong>პასუხი:</strong> გ) $36^\\circ$.",
    tags: [],
    area: "geometry",
    topics: ["angle-pairs"],
    grade: 7,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  //11
  {
    question: "$a$, $b$, $c$, $d$, $e$, $f$ ერთმანეთისგან განსხვავებული ექვსი ისეთი ნატურალური რიცხვია, რომ $a \\cdot b = c$; $d = \\dfrac{a}{3}$; $b = 5 \\cdot e$; $2 \\cdot f = d$. ამ რიცხვებიდან რომელი იყოფა უნაშთოთ დანარჩენ ხუთივე რიცხვზე?",
    options: ["$a$", "$b$", "$c$", "$d$", "$f$", "არცერთი"],
    correct: 2,
    solution: "$c = a \\cdot b$ იყოფა $a$-ზეც და $b$-ზეც. $a = 3d$, ამიტომ $c$ იყოფა $d$-ზე; $d = 2f$, ამიტომ $c$ იყოფა $f$-ზე; $b = 5e$, ამიტომ $c$ იყოფა $e$-ზე.<br><br>ასე რომ, $c$ იყოფა დანარჩენ ხუთივე რიცხვზე.<br><br><strong>პასუხი:</strong> გ) $c$.",
    tags: [],
    area: "algebra",
    topics: ["divisibility"],
    grade: 7,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  //12
  {
    question: "$A$, $B$, $C$ განსხვავებული, არა ცარიელი სიმრავლეებია. ჩამოთვლილთაგან რომელია $A$ სიმრავლის ქვესიმრავლე?",
    options: ["$(A \\cup B) \\backslash (B \\cap C)$", "$(B \\cup A) \\cup (C \\cap A)$", "$A \\backslash (A \\cup B \\cup C)$", "$(A \\cup B) \\backslash C$", "$(A \\cup C) \\backslash (B \\cap C)$", "$(C \\cup A) \\cup (C \\cap B)$"],
    correct: 2,
    solution: "$A \\backslash (A \\cup B \\cup C)$ ცარიელი სიმრავლეა, რადგან $A$-ს ყოველი ელემენტი $A \\cup B \\cup C$-შიც არის. ცარიელი სიმრავლე ნებისმიერი სიმრავლის ქვესიმრავლეა.<br><br>დანარჩენი გამოსახულებები შეიძლება შეიცავდეს $B$-ს ან $C$-ს ისეთ ელემენტებს, რომლებიც $A$-ში არ არის.<br><br><strong>პასუხი:</strong> გ) $A \\backslash (A \\cup B \\cup C)$.",
    tags: [],
    area: "algebra",
    topics: ["sets"],
    grade: 7,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  //13
  {
    question: "რიცხვით ღერძზე $A$, $C$, $D$, $B$ წერტილები ამ თანმიმდევრობით ისეა აღებული, რომ $AC = CD = DB$. იპოვეთ $C$ წერტილის კოორდინატი, თუ $A$ წერტილის კოორდინატია $a$, ხოლო $B$ წერტილის კოორდინატია $b$.",
    options: ["$2a$", "$\\dfrac{a + b}{2}$", "$\\dfrac{2a + b}{3}$", "$\\dfrac{b - a}{2}$", "$\\dfrac{b - a}{3}$", "$\\dfrac{a + b}{4}$"],
    correct: 2,
    solution: "$AB$ სამ ტოლ ნაწილადაა გაყოფილი, თითოეულის სიგრძეა $\\dfrac{b - a}{3}$.<br><br>$C = a + \\dfrac{b - a}{3} = \\dfrac{2a + b}{3}$.<br><br><strong>პასუხი:</strong> გ) $\\dfrac{2a + b}{3}$.",
    tags: [],
    area: "algebra",
    topics: ["negative-abs"],
    grade: 7,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  //14
  {
    question: "სკოლაში მეშვიდე კლასელთა $\\dfrac{1}{3}$ მათემატიკაში შეფასდა $8$ ქულით, $\\dfrac{1}{4}$ შეფასდა $9$ ქულით, ხოლო $\\dfrac{1}{7}$ შეფასდა $10$ ქულით. რამდენი მეშვიდე კლასელია სკოლაში თუ მათი რაოდენობა რიცხობრივად ტოლია $a$ და $b$ წრფეებს შორის კუთხის გრადუსული ზომის?",
    options: ["$35$", "$68$", "$168$", "$120$", "$84$", "$90$"],
    correct: 4,
    solution: "მოსწავლეთა რაოდენობა უნდა იყოფოდეს $3$-ზე, $4$-ზე და $7$-ზე, ანუ იყოს $84$-ის ჯერადი.<br><br>ორ წრფეს შორის კუთხე არ აღემატება $90^\\circ$-ს, ამიტომ ერთადერთი შესაძლებლობაა $84$.<br><br><strong>პასუხი:</strong> ე) $84$.",
    tags: [],
    area: "algebra",
    topics: ["gcd-lcm","word-problems"],
    grade: 7,
    difficulty: 2,
    type: ["word"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  //15
  {
    question: "ორი პარალელური $a$ და $b$ წრფე გადაკვეთილია მესამე წრფით. მიღებული შიგა ცალმხრივი კუთხეების ბისექტრისებიდან ერთი $a$ წრფესთან ქმნის $\\alpha$ მახვილ კუთხეს, მეორე $b$ წრფესთან ქმნის $\\beta$ მახვილ კუთხეს. ამ კუთხეების სხვაობა $20^\\circ$-ია. იპოვეთ მათ შორის უმცირესი.",
    options: ["$10^\\circ$", "$35^\\circ$", "$40^\\circ$", "$45^\\circ$", "$30^\\circ$", "$25^\\circ$"],
    correct: 1,
    solution: "შიგა ცალმხრივი კუთხეებია $x$ და $180^\\circ - x$. მათი ბისექტრისები შესაბამის წრფეებთან ადგენენ კუთხეებს $\\alpha = \\dfrac{x}{2}$ და $\\beta = 90^\\circ - \\dfrac{x}{2}$.<br><br>$\\alpha + \\beta = 90^\\circ$, $|\\alpha - \\beta| = 20^\\circ$, საიდანაც კუთხეებია $55^\\circ$ და $35^\\circ$.<br><br><strong>პასუხი:</strong> ბ) $35^\\circ$.",
    tags: [],
    area: "geometry",
    topics: ["cevians"],
    grade: 7,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  //16
  {
    question: "გამოთვალეთ $1 − (2 − (3 − (4 − (5 − (6 − 7)))))$.",
    options: ["$−1$", "$−2$", "$−6$", "$4$", "$6$", "$11$"],
    correct: 3,
    solution: "ვითვლით შიგნიდან: $6 - 7 = -1$; $5 - (-1) = 6$; $4 - 6 = -2$; $3 - (-2) = 5$; $2 - 5 = -3$; $1 - (-3) = 4$.<br><br><strong>პასუხი:</strong> დ) $4$.",
    tags: [],
    area: "algebra",
    topics: ["negative-abs"],
    grade: 7,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  //17
  {
    question: "სახლში ორი ისრებიანი საათია. ერთი ჩამორჩება დღე-ღამეში $15$ წუთით, მეორე წინ მიდის $10$ წუთით. დღეს დღის $12$ საათზე ორივე საათი სწორ დროს აჩვენებს. ჩამოთვლილთაგან რამდენი დღე-ღამის შემდეგ აჩვენებენ ორივე საათი ერთდროულად კიდევ სწორ დროს?",
    options: ["$24$", "$36$", "$96$", "$144$", "$196$", "$240$"],
    correct: 3,
    solution: "ისრებიანი საათი ისევ სწორ დროს აჩვენებს, როცა მისი ცდომილება $12$ საათის, ანუ $720$ წუთის ჯერადია.<br><br>პირველი საათისთვის ეს ხდება ყოველ $720 : 15 = 48$ დღე-ღამეში, მეორისთვის — ყოველ $720 : 10 = 72$ დღე-ღამეში.<br><br>ერთდროულად: უ.ს.ჯ.$(48; 72) = 144$ დღე-ღამეში.<br><br><strong>პასუხი:</strong> დ) $144$.",
    tags: [],
    area: "algebra",
    topics: ["gcd-lcm","word-problems"],
    grade: 7,
    difficulty: 2,
    type: ["word"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  //18
  {
    question: "მაქსიმუმ რომელ რიცხვზე გაიყოფა $2 \\cdot 3 \\cdot n \\cdot (n + 1) \\cdot (n + 2)$ ნამრავლი ნებისმიერი ნატურალური $n$ რიცხვისთვის?",
    options: ["$3$", "$6$", "$12$", "$36$", "$72$", "$108$"],
    correct: 3,
    solution: "სამი მომდევნო ნატურალური რიცხვიდან ერთი $3$-ზე იყოფა, ერთი მაინც ლუწია, ამიტომ $n(n+1)(n+2)$ იყოფა $6$-ზე, მთელი ნამრავლი კი — $6 \\cdot 6 = 36$-ზე.<br><br>$n = 1$-თვის ნამრავლია $6 \\cdot 6 = 36$, ამიტომ $36$-ზე მეტ რიცხვზე ის ყოველთვის ვერ გაიყოფა.<br><br><strong>პასუხი:</strong> დ) $36$.",
    tags: [],
    area: "algebra",
    topics: ["divisibility"],
    grade: 7,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  //19
  {
    question: "თუ ორი ნებისმიერი წრფე გადაკვეთილია მესამე წრფით, მაშინ მიღებული კუთხეების სიდიდეებისთვის ჩამოთვლითაგან რომელი გამონათქვამია აუცილებლად ჭეშმარიტი? <br><br> $(𝑎)$ რომელიმე ორი კუთხის ჯამი $120^\\circ$-ია $\\quad$ $(𝑏)$ რომელიმე ექვსი კუთხე ტოლია <br><br> $(𝑐)$ რომელიმე სამი კუთხე ტოლია $\\quad$ $(𝑑)$ შიგა ცალმხრივი რომელიმე ორი კუთხის ჯამი $180^\\circ$-ია <br><br> $(𝑒)$ შიგა ჯვარედინი რომელიმე ორი კუთხე ტოლია",
    options: ["მხოლოდ $a$", "მხოლოდ $b$", "მხოლოდ $d$ და $c$", "მხოლოდ $d$ და $e$", "მხოლოდ $e$ და $b$", "არცერთი ჩამოთვლილთაგან"],
    correct: 5,
    solution: "თუ წრფეები პარალელური არ არის, ერთ გადაკვეთაზე მიიღება კუთხეები $x, x, 180^\\circ - x, 180^\\circ - x$, მეორეზე $y, y, 180^\\circ - y, 180^\\circ - y$, სადაც $x$ და $y$ ნებისმიერი (განსხვავებული) შეიძლება იყოს.<br><br>მაგალითად $x = 50^\\circ$, $y = 70^\\circ$-ზე არცერთი ჩამოთვლილი დებულება არ სრულდება: არ არის სამი ტოლი კუთხე, $120^\\circ$ ჯამი, ხოლო (d) და (e) სრულდება მხოლოდ პარალელური წრფეებისთვის.<br><br><strong>პასუხი:</strong> ვ) არცერთი ჩამოთვლილთაგან.",
    tags: [],
    area: "geometry",
    topics: ["parallel-lines"],
    grade: 7,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  //20
  {
    question: "სამი განსხვავებული $a$, $b$ და $c$ წრფე ერთ წერტილში იკვეთება. მიღებული ექვსი კუთხიდან სამი ისე შეეფარდება ერთმანეთს როგორც $2:3:4$. იპოვეთ ამ ექვსი კუთხიდან უდიდესისა და უმცირესის სხვაობა.",
    options: ["$10^\\circ$", "$24^\\circ$", "$30^\\circ$", "$36^\\circ$", "$40^\\circ$", "$80^\\circ$"],
    correct: 4,
    solution: "სამი წრფე ერთ წერტილში ქმნის ექვს კუთხეს: $x, y, z, x, y, z$, სადაც $x + y + z = 180^\\circ$.<br><br>სამი განსხვავებული კუთხე შეეფარდება როგორც $2:3:4$, ამიტომ $x = 40^\\circ$, $y = 60^\\circ$, $z = 80^\\circ$.<br><br>სხვაობა: $80^\\circ - 40^\\circ = 40^\\circ$.<br><br><strong>პასუხი:</strong> ე) $40^\\circ$.",
    tags: [],
    area: "algebra",
    topics: ["proportion"],
    grade: 7,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  //21
  {
    question: "რამდენი ქვესიმრავლე გააჩნია სიმრავლეს, რომელიც შედგება $420$-ის ყველა მარტივი გამყოფისგან?",
    options: ["$12$", "$16$", "$24$", "$8$", "$6$", "$32$"],
    correct: 1,
    solution: "$420 = 2^2 \\cdot 3 \\cdot 5 \\cdot 7$, მარტივი გამყოფებია $\\{2; 3; 5; 7\\}$ — $4$ ელემენტი.<br><br>$4$-ელემენტიან სიმრავლეს აქვს $2^4 = 16$ ქვესიმრავლე.<br><br><strong>პასუხი:</strong> ბ) $16$.",
    tags: [],
    area: "algebra",
    topics: ["prime-factor","sets"],
    grade: 7,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  //22
  {
    question: "რა ნაშთს გვაძლევს $17 \\cdot 48 \\cdot (9n + 4) \\cdot (18m + 7) \\cdot (23k + 2) \\cdot (45p + 18)$ რიცხვი $9$-ზე გაყოფისას? ($n$, $m$, $k$, $p$ - ნებისმიერი ნატურალური რიცხვებია)",
    options: ["$0$", "$1$", "$3$", "$4$", "$5$", "$6$"],
    correct: 0,
    solution: "$45p + 18 = 9(5p + 2)$ იყოფა $9$-ზე, ამიტომ მთელი ნამრავლიც იყოფა $9$-ზე.<br><br><strong>პასუხი:</strong> ა) $0$.",
    tags: [],
    area: "algebra",
    topics: ["divisibility"],
    grade: 7,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  //23
  {
    question: "რიცხვით ღერძზე მოცემულია $A$, $B$, $C$ განსხვავებული წერტილები ამ თანმიმდევრობით (მარცხნიდან მარჯვნივ). $A$ წერტილის კოორდინატია $|a|$, $B$ წერტილის კოორდინატია $|b|$, $C$ წერტილის კოორდინატია $|a − b|$, $D$ წერტილის კოორდინატია $|a + b|$, $M$ წერტილის კოორდინატია $\\dfrac{|a|}{3}$, $N$ წერტილის კოორდინატია $\\dfrac{|b|}{7}$ ($a, b, c$ მთელი რიცხვებია). ჩამოთვლილთაგან რომელი განლაგებაა შეუძლებელი მოცემული თანმიმდევრობით? <br><br> (I) $M,N,A,D,B,C$ $\\quad$ (II) $M,A,N,D,B,C$ $\\quad$ (III) $M,A,N,B,D,C$ $\\quad$ (IV) $D,N,M,A,B,C$",
    options: ["მხოლოდ I", "მხოლოდ II", "მხოლოდ III", "მხოლოდ IV", "მხოლოდ I და II", "მხოლოდ III და IV"],
    correct: 2,
    solution: "ვთქვათ $p = |a|$, $q = |b|$. რადგან $|a| < |b| < |a - b|$, $a$ და $b$ სხვადასხვა ნიშნისაა, ამიტომ $C = |a - b| = p + q$, $D = |a + b| = q - p$, $M = \\dfrac{p}{3}$, $N = \\dfrac{q}{7}$, $p < q$.<br><br>(III)-ში $B$ დგას $D$-ზე წინ, ანუ $q < q - p$, რაც შეუძლებელია.<br><br>დანარჩენი შესაძლებელია: (I) $p = 1, q = 5$; (II) $p = 1, q = 10$; (IV) $p = 7, q = 8$.<br><br><strong>პასუხი:</strong> გ) მხოლოდ III.",
    tags: [],
    area: "algebra",
    topics: ["negative-abs"],
    grade: 7,
    difficulty: 3,
    type: ["compute"],
    method: ["absolute"],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  //24
  {
    question: "სიბრტყეზე მოცემულია ორი პარალელური წრფე. სულ მათზე მონიშნულია $8$ წერტილი. ჩამოთვლილთაგან მაქსიმუმ რამდენი სამკუთხედი მიიღება წვეროებით მონიშნულ წერტილებში?",
    options: ["$32$", "$36$", "$42$", "$45$", "$48$", "$54$"],
    correct: 4,
    solution: "ვთქვათ, ერთ წრფეზე $k$ წერტილია, მეორეზე $8 - k$. სამკუთხედი მიიღება, როცა ორი წვერო ერთ წრფეზეა, ერთი — მეორეზე:<br><br>$\\dfrac{k(k-1)}{2}(8 - k) + \\dfrac{(8-k)(7-k)}{2}k = \\dfrac{k(8-k)\\cdot 6}{2} = 3k(8 - k)$.<br><br>ეს უდიდესია $k = 4$-ზე: $3 \\cdot 4 \\cdot 4 = 48$.<br><br><strong>პასუხი:</strong> ე) $48$.",
    tags: [],
    area: "geometry",
    topics: ["parallel-lines"],
    grade: 7,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  //25
  {
    question: "$\\angle ABC$ კუთხის ბისექტრისის მიერ $BC$ გვერდის პარალელურ წრფესთან შექმნილი კუთხის ბისექტრისა და $BC$ წრფესთან ადგენს $20^\\circ$-იან კუთხეს. ჩამოთვლილთაგან რისი ტოლი შეიძლება იყოს $\\angle ABC$ კუთხის სიდიდე?",
    options: ["$80^\\circ$", "$40^\\circ$", "$120^\\circ$", "$30^\\circ$", "$140^\\circ$", "$60^\\circ$"],
    correct: 0,
    solution: "ვთქვათ $\\angle ABC = \\theta$. ბისექტრისა $BC$-სთან ადგენს $\\dfrac{\\theta}{2}$ კუთხეს, ამიტომ $BC$-ს პარალელურ წრფესთანაც — $\\dfrac{\\theta}{2}$ კუთხეს (და მის მოსაზღვრე $180^\\circ - \\dfrac{\\theta}{2}$ კუთხეს).<br><br>ამ კუთხის ბისექტრისა პარალელურ წრფესთან და $BC$-სთანაც ადგენს კუთხის ნახევარს: $\\dfrac{\\theta}{4} = 20^\\circ$, ანუ $\\theta = 80^\\circ$ (მეორე შემთხვევაში $\\theta > 180^\\circ$).<br><br><strong>პასუხი:</strong> ა) $80^\\circ$.",
    tags: [],
    area: "geometry",
    topics: ["parallel-lines"],
    grade: 7,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  }
];
