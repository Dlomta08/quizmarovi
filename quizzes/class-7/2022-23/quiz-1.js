quizData = [
  //1
  {
    question: "გამოთვალეთ $\\frac{1}{9} - 0{,}(7) + \\frac{1}{3}$.",
    options: ["$\\frac{11}{9}$", "$-\\frac{2}{9}$", "$\\frac{37}{99}$", "$-\\frac{1}{3}$", "$0$", "$1$"],
    correct: 3,
    solution: "$0{,}(7) = \\dfrac{7}{9}$.<br><br>$\\dfrac{1}{9} - \\dfrac{7}{9} + \\dfrac{3}{9} = -\\dfrac{3}{9} = -\\dfrac{1}{3}$.<br><br><strong>პასუხი:</strong> დ) $-\\frac{1}{3}$.",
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
    question: "რა ციფრით ბოლოვდება რიცხვი $2027^{2027} - 2023^{2022}$.",
    options: ["$1$", "$3$", "$4$", "$6$", "$7$", "$9$"],
    correct: 2,
    solution: "$7$-ის ხარისხების ბოლო ციფრები მეორდება ოთხ-ოთხად ($7, 9, 3, 1$); $2027 = 4 \\cdot 506 + 3$, ამიტომ $2027^{2027}$ ბოლოვდება $3$-ით.<br><br>$3$-ის ხარისხები: $3, 9, 7, 1$; $2022 = 4 \\cdot 505 + 2$, ამიტომ $2023^{2022}$ ბოლოვდება $9$-ით.<br><br>პირველი რიცხვი მეტია, სხვაობა ბოლოვდება $13 - 9 = 4$-ით.<br><br><strong>პასუხი:</strong> გ) $4$.",
    tags: [],
    area: "algebra",
    topics: ["divisibility","powers"],
    grade: 7,
    difficulty: 1,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  //3
  {
    question: "რამდენი მარტივი გამყოფი აქვს $630$ რიცხვს?",
    options: ["$2$", "$3$", "$4$", "$5$", "$12$", "$20$"],
    correct: 2,
    solution: "$630 = 2 \\cdot 3^2 \\cdot 5 \\cdot 7$.<br><br>მარტივი გამყოფებია $2, 3, 5, 7$ — ოთხი.<br><br><strong>პასუხი:</strong> გ) $4$.",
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

  //4
  {
    question: "წრფეზე აღებულია სამი $A, B, C$ წერტილი. $AB = 7$ სმ, $BC = 9$ სმ. ჩამოთვლილთაგან რისი ტოლი შეიძლება იყოს $AB$ და $BC$ მონაკვეთების შუა წერტილებს შორის მანძილი?",
    options: ["$1$", "$2$", "$3{,}5$", "$6$", "$7{,}5$", "$8{,}5$"],
    correct: 0,
    solution: "თუ $B$ არის $A$-სა და $C$-ს შორის, შუა წერტილებს შორის მანძილი $\\dfrac{7 + 9}{2} = 8$; თუ არა — $\\dfrac{9 - 7}{2} = 1$.<br><br>ჩამოთვლილთაგან შესაძლებელია $1$.<br><br><strong>პასუხი:</strong> ა) $1$.",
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

  //5
  {
    question: "სიბრტყეზე გავლებულია $a, b, c$ სამი განსხვავებული წრფე. ერთ წრფეზე მონიშნულია $3$ წერტილი, მეორეზე $4$, მესამეზე $5$. სულ მცირე რამდენი წერტილია მონიშნული სიბრტყეზე?",
    options: ["$14$", "$8$", "$12$", "$6$", "$11$", "$9$"],
    correct: 5,
    solution: "წერტილების რაოდენობა მცირდება, როცა ერთი წერტილი რამდენიმე წრფეს ეკუთვნის. თუ წრფეები წყვილ-წყვილად სამ სხვადასხვა წერტილში იკვეთება და სამივე ეს წერტილი მონიშნულია, თითოეულ წრფეზე ორი მათგანია.<br><br>დამატებით საჭიროა $1 + 2 + 3 = 6$ წერტილი, სულ $3 + 6 = 9$. (თუ სამი წრფე ერთ წერტილზე გადის, საჭიროა $1 + 2 + 3 + 4 = 10$.)<br><br><strong>პასუხი:</strong> ვ) $9$.",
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
    question: "რას უდრის $(5 ⋈ 2) ⋈ 3$, თუ $a ⋈ b = 3a + b^2$.",
    options: ["$30$", "$66$", "$28$", "$72$", "$48$", "$84$"],
    correct: 1,
    solution: "$5 ⋈ 2 = 15 + 4 = 19$.<br><br>$19 ⋈ 3 = 57 + 9 = 66$.<br><br><strong>პასუხი:</strong> ბ) $66$.",
    tags: [],
    area: "algebra",
    topics: ["new-operations"],
    grade: 7,
    difficulty: 1,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  //7
  {
    question: "თუ $a = 24 \\cdot 7^2 \\cdot 11^2 \\cdot 13$, რამდენი გამყოფი აქვს $a$ რიცხვს?",
    options: ["$72$", "$4$", "$36$", "$144$", "$98$", "$8$"],
    correct: 3,
    solution: "$a = 2^3 \\cdot 3 \\cdot 7^2 \\cdot 11^2 \\cdot 13$.<br><br>გამყოფების რაოდენობა $(3 + 1)(1 + 1)(2 + 1)(2 + 1)(1 + 1) = 144$.<br><br><strong>პასუხი:</strong> დ) $144$.",
    tags: [],
    area: "algebra",
    topics: ["powers"],
    grade: 7,
    difficulty: 1,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  //8
  {
    question: "რა უმცირეს მნიშვნელობას ღებულობს ხუთი მომდევნო ნატურალური ლუწი რიცხვის ნამრავლი?",
    options: ["$-120$", "$3840$", "$2480$", "$4830$", "$8400$", "$7050$"],
    correct: 1,
    solution: "ნამრავლი უმცირესია, როცა რიცხვები უმცირესია: $2 \\cdot 4 \\cdot 6 \\cdot 8 \\cdot 10 = 3840$.<br><br><strong>პასუხი:</strong> ბ) $3840$.",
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

  //9
  {
    question: "მოსაზღვრე კუთხეებიდან ერთის $\\frac{2}{7}$ ნაწილი უდრის მეორის $\\frac{2}{5}$ ნაწილს. იპოვეთ ამ კუთხეების სხვაობის მოდული.",
    options: ["$20°$", "$30°$", "$35°$", "$42°$", "$45°$", "$60°$"],
    correct: 1,
    solution: "$x + y = 180^\\circ$, $\\dfrac{2}{7}x = \\dfrac{2}{5}y$, ანუ $\\dfrac{x}{7} = \\dfrac{y}{5}$.<br><br>$x = 105^\\circ$, $y = 75^\\circ$, სხვაობა $30^\\circ$.<br><br><strong>პასუხი:</strong> ბ) $30°$.",
    tags: [],
    area: "geometry",
    topics: ["angle-pairs"],
    grade: 7,
    difficulty: 1,
    type: ["compute"],
    method: ["absolute"],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  //10
  {
    question: "ორი პარალელური წრფის მესამეთი გადაკვეთისას მიიღება $8$ ცალი კუთხე. შიგა ჯვარედინად მდებარე კუთხეების ერთ-ერთი წყვილისა და კიდევ ერთი სხვა შიგა კუთხის ჯამი $220°$-ია. იპოვეთ ამ $8$ კუთხიდან უდიდესი.",
    options: ["$40°$", "$60°$", "$80°$", "$120°$", "$140°$", "$170°$"],
    correct: 4,
    solution: "შიგა ჯვარედინა კუთხეები ტოლია ($x$ და $x$), ხოლო სხვა შიგა კუთხე მათი მოსაზღვრეა: $180^\\circ - x$.<br><br>$2x + 180^\\circ - x = 220^\\circ$, $x = 40^\\circ$. კუთხეებია $40^\\circ$ და $140^\\circ$.<br><br><strong>პასუხი:</strong> ე) $140°$.",
    tags: [],
    area: "geometry",
    topics: ["parallel-lines"],
    grade: 7,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  //11
  {
    question: "მოცემულია $A = \\{1; 3; 5; 6; 7\\}$; $B = \\{3; 5; 7; 8; 9\\}$; $C = \\{1; 2; 3; 5; 9; 11\\}$. იპოვეთ $A ∪ (B ∩ C)$ სიმრავლის ელემენტების რაოდენობა.",
    options: ["$4$", "$6$", "$7$", "$5$", "$3$", "$8$"],
    correct: 1,
    solution: "$B \\cap C = \\{3; 5; 9\\}$.<br><br>$A \\cup (B \\cap C) = \\{1; 3; 5; 6; 7; 9\\}$ — $6$ ელემენტი.<br><br><strong>პასუხი:</strong> ბ) $6$.",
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

  //12
  {
    question: "$A$ სიმრავლე შედგება $22$-ის ჯერადი ყველა ორნიშნა რიცხვისგან. რამდენი ქვესიმრავლე გააჩნია $A$ სიმრავლეს?",
    options: ["$9$", "$28$", "$146$", "$324$", "$512$", "$16$"],
    correct: 5,
    solution: "$A = \\{22; 44; 66; 88\\}$ — $4$ ელემენტი.<br><br>ქვესიმრავლეების რაოდენობა $2^4 = 16$.<br><br><strong>პასუხი:</strong> ვ) $16$.",
    tags: [],
    area: "algebra",
    topics: ["divisibility","sets"],
    grade: 7,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  //13
  {
    question: "$a$ და $b$ ნატურალური რიცხვები აკმაყოფილებენ ტოლობას $\\frac{1}{a} + \\frac{2}{b} = 1$, ჩამოთვლილთაგან რისი ტოლი შეიძლება იყოს $a + b$?",
    options: ["$2$ ან $4$", "$3$ ან $12$", "$4$ ან $6$", "მხოლოდ $5$", "მხოლოდ $6$", "მხოლოდ $12$"],
    correct: 4,
    solution: "$b = \\dfrac{2a}{a - 1} = 2 + \\dfrac{2}{a - 1}$, ამიტომ $a - 1$ არის $2$-ის გამყოფი: $a = 2$ ($b = 4$) ან $a = 3$ ($b = 3$).<br><br>ორივე შემთხვევაში $a + b = 6$.<br><br><strong>პასუხი:</strong> ე) მხოლოდ $6$.",
    tags: [],
    area: "algebra",
    topics: ["diophantine"],
    grade: 7,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  //14
  {
    question: "ჩამოთვლილთაგან რას უდრის კუთხე საათის მაჩვენებელ და წუთების მაჩვენებელ ისრებს შორის $13$ საათსა და $42$ წუთზე?",
    options: ["$99°$", "$159°$", "$199°$", "$49°$", "$107°$", "$144°$"],
    correct: 1,
    solution: "$13{:}42$-ზე საათის ისარი $1$-იანიდან $42 \\cdot 0{,}5^\\circ = 21^\\circ$-ითაა გადახრილი: $30^\\circ + 21^\\circ = 51^\\circ$ ($12$-იანიდან). წუთების ისარი: $42 \\cdot 6^\\circ = 252^\\circ$.<br><br>სხვაობა $201^\\circ$, ანუ კუთხე $360^\\circ - 201^\\circ = 159^\\circ$.<br><br><strong>პასუხი:</strong> ბ) $159°$.",
    tags: [],
    area: "geometry",
    topics: ["lines-angles"],
    grade: 7,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  //15
  {
    question: "$AB$ მონაკვეთზე აღებულია $K$ წერტილი ისე, რომ $AK = 10$ და $KB = 20$. $KB$ მონაკვეთზე აღებულია $N$ წერტილი ისე, რომ $5NA = 4(NK + NB)$. ჩამოთვლილთაგან რისი ტოლია $NK$ მონაკვეთის სიგრძე?",
    options: ["$2$", "$3$", "$4$", "$6$", "$9$", "$11$"],
    correct: 3,
    solution: "$A = 0$, $K = 10$, $B = 30$, $N = x$ ($10 \\le x \\le 30$). $NK + NB = (x - 10) + (30 - x) = 20$.<br><br>$5x = 80$, $x = 16$, $NK = 6$.<br><br><strong>პასუხი:</strong> დ) $6$.",
    tags: [],
    area: "geometry",
    topics: ["lines-angles","linear-eq"],
    grade: 7,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  //16
  {
    question: "რა ნაშთს გვაძლევს $17 \\cdot 18 \\cdot 19 \\cdot 23 \\cdot 37$ რიცხვი $7$-ზე გაყოფისას?",
    options: ["$1$", "$2$", "$3$", "$4$", "$5$", "$6$"],
    correct: 1,
    solution: "$7$-ზე გაყოფის ნაშთები: $17 \\to 3$, $18 \\to 4$, $19 \\to 5$, $23 \\to 2$, $37 \\to 2$.<br><br>$3 \\cdot 4 \\cdot 5 \\cdot 2 \\cdot 2 = 240 = 7 \\cdot 34 + 2$.<br><br><strong>პასუხი:</strong> ბ) $2$.",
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

  //17
  {
    question: "ჩამოთვლილი $5$ წინადადებიდან რამდენია ჭეშმარიტი? $(1)$ დადებითი წილადი შეიძლება გაიზრდოს, თუ მრიცხველი გაიზრდება $2$-ით, ხოლო მნიშვნელი შემცირდება $4$-ით. $(2)$ დადებითი წილადი შეიძლება გაიზარდოს, თუ მრიცხველი გაიზრდება $1$-ით, ხოლო მნიშვნელი გაიზრდება $12$-ით. $(3)$ სამი მომდევნო მარტივი რიცხვის ნამრავლი შეიძლება იყოს ლუწი. $(4)$ სამი მომდევნო ნატურალური რიცხვის ნამრავლი ლუწია. $(5)$ ოთხი მომდევნო ნატურალური რიცხვის ნამრავლი $6$-ის ჯერადია.",
    options: ["არცერთი", "$1$", "$2$", "$3$", "$4$", "$5$"],
    correct: 5,
    solution: "$(1)$ $\\frac{1}{5} \\to \\frac{3}{1}$ — ჭეშმარიტია. $(2)$ $\\frac{1}{13} \\to \\frac{2}{25}$, $\\frac{2}{25} > \\frac{1}{13}$ — ჭეშმარიტია. $(3)$ $2 \\cdot 3 \\cdot 5 = 30$ — ჭეშმარიტია.<br><br>$(4)$ სამ მომდევნოში ლუწი ყოველთვის არის. $(5)$ ოთხ მომდევნოში ლუწიც არის და $3$-ის ჯერადიც.<br><br>ხუთივე ჭეშმარიტია.<br><br><strong>პასუხი:</strong> ვ) $5$.",
    tags: [],
    area: "algebra",
    topics: ["divisibility","prime-factor"],
    grade: 7,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  //18
  {
    question: "$A$ სიმრავლის ელემენტებია $64$-ის ყველა გამყოფი. $B$ სიმრავლის ელემენტებია $560$-ის ყველა გამყოფი. რამდენი ელემენტია $(A ∩ B) ∖ B$ სიმრავლეში?",
    options: ["$0$", "$4$", "$6$", "$7$", "$12$", "$16$"],
    correct: 0,
    solution: "$(A \\cap B) \\setminus B$ — $B$-ს ელემენტებიდან $B$-ს ელემენტების მოკლება — ცარიელი სიმრავლეა.<br><br><strong>პასუხი:</strong> ა) $0$.",
    tags: [],
    area: "algebra",
    topics: ["sets","prime-factor"],
    grade: 7,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  //19
  {
    question: "მაქსიმუმ რამდენ ნაწილად დაიყოფა სიბრტყე $5$ წრფით?",
    options: ["$6$", "$10$", "$12$", "$13$", "$16$", "$20$"],
    correct: 4,
    solution: "$k$-ური წრფე წინა $k - 1$ წრფეს სხვადასხვა წერტილებში კვეთს და $k$ ახალ ნაწილს ქმნის.<br><br>$1 + 1 + 2 + 3 + 4 + 5 = 16$.<br><br><strong>პასუხი:</strong> ე) $16$.",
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

  //20
  {
    question: "ორი წრფის გადაკვეთისას მიღებული ოთხი კუთხიდან, რომელიმე ორი კუთხის ბისექტრისებს შორის კუთხე აუცილებლად არის...",
    options: ["$90°$", "$180°$", "$90°$ ან $180°$", "$90°$ ან $60°$", "$60°$ ან $120°$", "$180°$ ან $120°$"],
    correct: 2,
    solution: "მოსაზღვრე კუთხეების ბისექტრისები მართობულია ($90^\\circ$), ვერტიკალური კუთხეების ბისექტრისები ერთ წრფეზეა ($180^\\circ$).<br><br><strong>პასუხი:</strong> გ) $90°$ ან $180°$.",
    tags: [],
    area: "geometry",
    topics: ["cevians"],
    grade: 7,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  //21
  {
    question: "$n$-ით ავღნიშნოთ იმ კლასში მოსწავლეთა რაოდენობა, სადაც $\\frac{1}{3}$ ბიჭია, ხოლო ბიჭების $\\frac{1}{5}$ და გოგონათა $\\frac{1}{6}$ სპორტზე დადის. ამ კლასში სულ $8$ მოსწავლე დადის სპორტზე. იპოვეთ $n$ რიცხვის ციფრთა ჯამი.",
    options: ["$11$", "$4$", "$9$", "$5$", "$8$", "$7$"],
    correct: 2,
    solution: "ბიჭები $\\dfrac{n}{3}$, გოგონები $\\dfrac{2n}{3}$. სპორტზე: $\\dfrac{n}{15} + \\dfrac{2n}{18} = \\dfrac{8n}{45} = 8$.<br><br>$n = 45$, ციფრთა ჯამი $9$.<br><br><strong>პასუხი:</strong> გ) $9$.",
    tags: [],
    area: "algebra",
    topics: ["divisibility"],
    grade: 7,
    difficulty: 3,
    type: ["word"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  //22
  {
    question: "სავარაუდო პასუხებში ჩამოთვლილი $x$-ის მნიშვნელობებიდან, რომლისთვის მიიღებს $|x + 10| + |x + 8| + |x + 7| + |x - 4| + |x - 5| + |x - 10|$ გამოსახულება უდიდეს მნიშვნელობას? (იგულისხმება დანარჩენ ხუთ სავარაუდო პასუხთან შედარებით უფრო მეტ მნიშვნელობას)",
    options: ["$-7$", "$-4$", "$-1$", "$2$", "$4$", "$6$"],
    correct: 5,
    solution: "გამოსახულება არის მანძილების ჯამი $x$-დან $-10, -8, -7, 4, 5, 10$ წერტილებამდე. $[-7; 4]$-ზე ის მუდმივია ($44$), ამ შუალედის გარეთ კი იზრდება.<br><br>$x = 6$-ზე: $16 + 14 + 13 + 2 + 1 + 4 = 50 > 44$.<br><br><strong>პასუხი:</strong> ვ) $6$.",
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

  //23
  {
    question: "ჩამოთვლილთაგან რომელ ნატურალურ რიცხვზე შეიძლება შეიკვეცოს წილადი $\\frac{3n+1}{19n+14}$.",
    options: ["$2$", "$11$", "$23$", "$3$", "$7$", "$29$"],
    correct: 2,
    solution: "საერთო გამყოფი ყოფს $19n + 14 - 6(3n + 1) = n + 8$-ს და მაშინ $3(n + 8) - (3n + 1) = 23$-საც.<br><br>ერთადერთი შესაძლო (1-ზე მეტი) საერთო გამყოფია $23$ (მაგალითად, $n = 15$: $\\frac{46}{299}$).<br><br><strong>პასუხი:</strong> გ) $23$.",
    tags: [],
    area: "algebra",
    topics: ["gcd-lcm","divisibility"],
    grade: 7,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  //24
  {
    question: "ერთ წრფეზე მდებარე ოთხი განსხვავებული $A, B, C$ და $D$ წერტილისათვის ცნობილია, რომ $AD = 24$, $BC = 12$. ჩამოთვლილთაგან რისი ტოლი უნდა იყოს $CD$ მონაკვეთი, რომ შეგვეძლოს იმის განსაზღვრა, თუ რომელი ორი წერტილი მდებარეობს დანარჩენ ორს შორის?",
    options: ["$2$", "$4$", "$6$", "$8$", "$12$", "$36$"],
    correct: 4,
    solution: "$A = 0$, $D = 24$. $CD = 12$-ზე: $C = 12$ ან $C = 36$. $C = 12$-ზე $B = 0$ ან $24$ — ემთხვევა $A$-ს ან $D$-ს. ამიტომ $C = 36$, $B = 48$ ($B = 24$ ემთხვევა $D$-ს): რიგი $A, D, C, B$ — ერთადერთია.<br><br>სხვა მნიშვნელობებზე რამდენიმე განლაგებაა (მაგალითად, $CD = 2$: $C = 22$, $B = 10$ ან $34$).<br><br><strong>პასუხი:</strong> ე) $12$.",
    tags: [],
    area: "geometry",
    topics: ["lines-angles"],
    grade: 7,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  //25
  {
    image: "quizzes/class-7/images/image.16.webp",
    question: "$AB$ და $DM$ პარალელური წრფეებია. $CM$ არის $∠BCD$ კუთხის ბისექტრისა. $CB$ წრფე პარალელურია $MN$ წრფის. $∠ABC = 32°$, $∠CDM = 108°$. იპოვეთ $∠CMN$ კუთხე.",
    options: ["$40°$", "$76°$", "$140°$", "$128°$", "$70°$", "$88°$"],
    correct: 3,
    solution: "$C$-ზე გავავლოთ $AB$-ს პარალელური წრფე: $\\angle BCD = \\angle ABC + (180^\\circ - \\angle CDM) = 32^\\circ + 72^\\circ = 104^\\circ$.<br><br>$CM$ ბისექტრისაა: $CM$ და $CB$ შორის $52^\\circ$, ამიტომ $CM$ ქვედა წრფესთან ქმნის $52^\\circ - 32^\\circ = 20^\\circ$-იან კუთხეს: $\\angle CMD = 20^\\circ$.<br><br>$MN \\parallel CB$, ამიტომ $MN$ ქვედა წრფესთან ქმნის $32^\\circ$-ს: $\\angle CMN = 180^\\circ - 20^\\circ - 32^\\circ = 128^\\circ$.<br><br><strong>პასუხი:</strong> დ) $128°$.",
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
