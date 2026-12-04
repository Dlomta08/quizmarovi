quizData = [
  // Question 1
  {
    question: "$C_{10}^{2} + C_{10}^{3} = $",
    options: ["$60$", "$90$", "$100$", "$120$", "$165$", "$180$"],
    correct: 4,
    solution: "$C_{10}^2 = 45$, $C_{10}^3 = 120$. ჯამი $165$ ($= C_{11}^3$).<br><br><strong>პასუხი:</strong> ე) $165$.",
    tags: ["ბინომი", "კომბინატორიკა"],
    area: "prob-stats",
    topics: ["combinatorics"],
    grade: 10,
    difficulty: 1,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // Question 2
  {
    question: "თუ $\\vec{m}(2; -1; 3)$ $\\ \\vec{n}(1; 3; k)$ და $\\vec{m} \\perp \\vec{n}$ მაშინ $k$ $=$",
    options: ["$\\frac{1}{2}$", "$3$", "$\\frac{1}{3}$", "$5$", "$\\frac{7}{8}$", "$2$"],
    correct: 2,
    solution: "$\\vec{m} \\cdot \\vec{n} = 2 - 3 + 3k = 0$, $k = \\dfrac{1}{3}$.<br><br><strong>პასუხი:</strong> გ) $\\frac{1}{3}$.",
    tags: ["ვექტორები"],
    area: "geometry",
    topics: ["vectors"],
    grade: 10,
    difficulty: 1,
    type: ["compute"],
    method: ["vectors","coordinates"],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // Question 3
  {
    question: "რამდენი განსხვავებული ხერხით შეიძლება $15$ ადამიანის თანაბრად გადანაწილება სამ $A$, $B$ და $C$ ჯგუფში?",
    options: ["$A_{15}^5 \\cdot A_{10}^5$", "$C_{15}^5 \\cdot A_{10}^5$", "$C_{15}^5 \\cdot C_{10}^5$", "$A_{15}^{10}$", "$C_{15}^5$", "$A_{15}^5$"],
    correct: 2,
    solution: "$A$ ჯგუფისთვის $5$ კაცის არჩევა $C_{15}^5$ გზით, დარჩენილიდან $B$-სთვის — $C_{10}^5$, დანარჩენი $C$-შია.<br><br><strong>პასუხი:</strong> გ) $C_{15}^5 \\cdot C_{10}^5$.",
    tags: ["კომბინატორიკა"],
    area: "prob-stats",
    topics: ["combinatorics"],
    grade: 10,
    difficulty: 1,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // Question 4
  {
    question: "$ABC$ სამკუთხედში გავლებულია $AD$ ბისექტრისა. გამოსახეთ $\\vec{AD}$ ვექტორი $\\vec{AB}$ და $\\vec{AC}$ ვექტორების საშუალებით, თუ $AB = 4$ და $AC = 6$.",
    options: [
      "$3\\vec{AB} + 2\\vec{AC}$",
      "$3\\vec{AB} − 2\\vec{AC}$",
      "$\\frac{3}{10}\\vec{AB} + \\frac{2}{5}\\vec{AC}$",
      "$\\frac{3}{5}\\vec{AB} + \\frac{2}{5}\\vec{AC}$",
      "$\\frac{3}{10}\\vec{AB} − \\frac{2}{5}\\vec{AC}$",
      "$\\frac{3}{5}\\vec{AB} − \\frac{2}{5}\\vec{AC}$"
    ],
    correct: 3,
    solution: "ბისექტრისა: $BD : DC = 4 : 6$, $\\vec{AD} = \\vec{AB} + \\dfrac{2}{5}(\\vec{AC} - \\vec{AB}) = \\dfrac{3}{5}\\vec{AB} + \\dfrac{2}{5}\\vec{AC}$.<br><br><strong>პასუხი:</strong> დ) $\\frac{3}{5}\\vec{AB} + \\frac{2}{5}\\vec{AC}$.",
    tags: ["ვექტორები"],
    area: "geometry",
    topics: ["vectors"],
    grade: 10,
    difficulty: 1,
    type: ["compute"],
    method: ["vectors"],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // Question 5
  {
    question: "რისი ტოლია $\\vec{AB}$ ვექტორის სიგრძე თუ მოცემულია $\\vec{AC}(2, 6)$ და $\\vec{BC}(-1, 2)$ ვექტორები?",
    options: ["$2$", "$3$", "$4$", "$5$", "$6$", "$7$"],
    correct: 3,
    solution: "$\\vec{AB} = \\vec{AC} - \\vec{BC} = (3; 4)$, სიგრძე $5$.<br><br><strong>პასუხი:</strong> დ) $5$.",
    tags: ["ვექტორები", "კუთხეს გამოთვლა"],
    area: "geometry",
    topics: ["vectors"],
    grade: 10,
    difficulty: 1,
    type: ["compute"],
    method: ["vectors"],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // Question 6
  {
    question: "ერთ წრფეზე $10$ წერტილია მონიშნული, მის პარალელურ წრფეზე კი $9$ წერტილი. რამდენი განსხვავებული ოთხკუთხედი არსებობს რომლის წვეროები მოცემულ წერტილებშია?",
    options: [
      "$A_{10}^2 \\cdot A_9^2$",
      "$C_{10}^2 \\cdot C_9^2$",
      "$10 \\cdot 9$",
      "$C_9^1 \\cdot C_{10}^3$",
      "$A_9^2 \\cdot 10$",
      "$A_{10}^2 \\cdot 9$"
    ],
    correct: 1,
    solution: "ოთხკუთხედს ორ-ორი წვერო უნდა ჰქონდეს თითოეულ წრფეზე (სამი ერთ წრფეზე ოთხკუთხედს არ იძლევა): $C_{10}^2 \\cdot C_9^2$.<br><br><strong>პასუხი:</strong> ბ) $C_{10}^2 \\cdot C_9^2$.",
    tags: ["კომბინატორიკა"],
    area: "prob-stats",
    topics: ["combinatorics"],
    grade: 10,
    difficulty: 1,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // Question 7
  {
    question: "რამდენი ექვსნიშნა რიცხვის დაწერაა შესაძლებელი $1, 2, 3, 4, 5, 6$ ციფრების გამოყენებით, თუ ყოველი ციფრი გვხვდება მხოლოდ ერთხელ და არცერთი ორი ლუწი ციფრი ერთმანეთის გვერდით არ დგას.",
    options: ["$36$", "$48$", "$72$", "$90$", "$144$", "$150$"],
    correct: 4,
    solution: "კენტი ციფრები ($1, 3, 5$) დავალაგოთ $3! = 6$ გზით; მათ შორის და კიდეებზე $4$ ადგილიდან ლუწებისთვის ავირჩიოთ $3$ და დავალაგოთ: $A_4^3 = 24$.<br><br>$6 \\cdot 24 = 144$.<br><br><strong>პასუხი:</strong> ე) $144$.",
    tags: ["კომბინატორიკა", "არითმეტიკა"],
    area: "prob-stats",
    topics: ["combinatorics","function-props"],
    grade: 10,
    difficulty: 1,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // Question 8
  {
    question: "იპოვეთ მანძილი საკოორდინატო სივრცეში მოცემული $A(1; 2; 3)$ წერტილიდან $OX$ ღერძამდე.",
    options: ["$\\sqrt{13}$", "$\\sqrt{32}$", "$\\sqrt{26}$", "$\\sqrt{34}$", "$\\sqrt{26}$", "$\\sqrt{29}$"],
    correct: 0,
    solution: "მანძილი $OX$ ღერძამდე: $\\sqrt{y^2 + z^2} = \\sqrt{4 + 9} = \\sqrt{13}$.<br><br><strong>პასუხი:</strong> ა) $\\sqrt{13}$.",
    tags: ["გეომეტრია", "მანძილი წრფიდან"],
    area: "solid",
    topics: ["stereo-axioms"],
    grade: 10,
    difficulty: 1,
    type: ["compute"],
    method: ["coordinates"],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // Question 9
  {
    question: "ამოხსენით განტოლება: $11C_{2x}^{x} = 6C_{2x+1}^{x+1}$",
    options: ["$2$", "$3$", "$4$", "$5$", "$6$", "$7$"],
    correct: 3,
    solution: "$C_{2x+1}^{x+1} = \\dfrac{(2x + 1)!}{(x + 1)!\\,x!} = C_{2x}^x \\cdot \\dfrac{2x + 1}{x + 1}$. $11 = \\dfrac{6(2x + 1)}{x + 1}$, $11x + 11 = 12x + 6$, $x = 5$.<br><br><strong>პასუხი:</strong> დ) $5$.",
    tags: ["კომბინატორიკა", "განტოლება"],
    area: "prob-stats",
    topics: ["combinatorics"],
    grade: 10,
    difficulty: 1,
    type: ["solve"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // Question 10
  {
    question: "$N$ წერტილის კოორდინატებია $(-1;1;-2)$ ხოლო K წერტილის $(1;-2;4)$. იპოვეთ კუთხის კოსინუსი $\\vec{NK}$ ვექტორსა და $OZ$ ღერძს შორის.",
    options: ["$\\frac{3}{4}$", "$\\frac{4}{5}$", "$\\frac{5}{6}$", "$\\frac{6}{7}$", "$\\frac{7}{8}$", "$\\frac{8}{9}$"],
    correct: 3,
    solution: "$\\vec{NK} = (2; -3; 6)$, $|\\vec{NK}| = 7$. $\\cos γ = \\dfrac{6}{7}$.<br><br><strong>პასუხი:</strong> დ) $\\frac{6}{7}$.",
    tags: ["კოსინუსი", "ვექტორები"],
    area: "geometry",
    topics: ["vectors"],
    grade: 10,
    difficulty: 2,
    type: ["compute"],
    method: ["vectors","coordinates"],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // Question 11
  {
    question: "რამდენი განსხვავებული ამონახსნი გააჩნია $x - \\sqrt{-x} + 2 = 0$ განტოლებას?",
    options: ["არცერთი", "$1$", "$2$", "$3$", "$4$", "უამრავი"],
    correct: 1,
    solution: "$x \\le 0$, $t = \\sqrt{-x} \\ge 0$: $-t^2 - t + 2 = 0$, $t = 1$ ($t = -2$ არ გამოდგება), $x = -1$.<br><br><strong>პასუხი:</strong> ბ) $1$.",
    tags: ["რადიკალები", "განტოლება"],
    area: "algebra",
    topics: ["square-roots"],
    grade: 10,
    difficulty: 2,
    type: ["solve"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // Question 12
  {
    question: "რამდენი განსხვავებული მთელი ამონახსნი გააჩნია $x < \\sqrt{x - 2}$ უტოლობას?",
    options: ["არცერთი", "$1$", "$2$", "$3$", "$4$", "უამრავი"],
    correct: 0,
    solution: "$x \\ge 2 > 0$, კვადრატში: $x^2 < x - 2$, $x^2 - x + 2 < 0$ — შეუძლებელია ($D < 0$).<br><br><strong>პასუხი:</strong> ა) არცერთი.",
    tags: ["უთანასწორობა", "რადიკალები"],
    area: "algebra",
    topics: ["square-roots"],
    grade: 10,
    difficulty: 2,
    type: ["solve"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // Question 13
  {
    question: "რამდენი განსხვავებული მთელი ამონახსნი გააჩნია $x \\leq \\sqrt{x + 2}$ უტოლობას?",
    options: ["$2$", "$3$", "$4$", "$5$", "$6$", "უამრავი"],
    correct: 3,
    solution: "$x \\ge -2$. $x < 0$-ზე სრულდება: $-2, -1$. $x \\ge 0$-ზე: $x^2 \\le x + 2$, $0 \\le x \\le 2$: $0, 1, 2$.<br><br>სულ $5$.<br><br><strong>პასუხი:</strong> დ) $5$.",
    tags: ["უთანასწორობა", "რადიკალები"],
    area: "algebra",
    topics: ["square-roots"],
    grade: 10,
    difficulty: 2,
    type: ["solve"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // Question 14
  {
    question: "რამდენი განსხვავებული გზით შეუძლია იას $5$ სხვადასხვა რვეულის ორ კარადაში განაწილება (შესაძლებელია ყველა რვეული ერთ კარადაში ჩადოს)?",
    options: ["$5$", "$10$", "$16$", "$18$", "$32$", "$36$"],
    correct: 4,
    solution: "თითოეული რვეულისთვის $2$ არჩევანი: $2^5 = 32$.<br><br><strong>პასუხი:</strong> ე) $32$.",
    tags: ["კომბინატორიკა"],
    area: "prob-stats",
    topics: ["combinatorics"],
    grade: 10,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // Question 15
  {
    question: "ნიკას მიუტანეს რამდენიმე სათამაშო. მან უნდა აირჩიოს $2$. მას არჩევა შეუძლია $78$ განსხვავებული გზით. სულ რამდენი სათამაშო მიუტანეს ნიკას?",
    options: ["$12$", "$13$", "$14$", "$15$", "$16$", "$17$"],
    correct: 1,
    solution: "$C_n^2 = 78$, $n(n - 1) = 156$, $n = 13$.<br><br><strong>პასუხი:</strong> ბ) $13$.",
    tags: ["საშუალო", "არითმეტიკა"],
    area: "algebra",
    topics: [],
    grade: 10,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // Question 16
  {
    question: "სულ რამდენი განსხვავებული განლაგება მიიღება ფერების მიხედვით, თუ ერთ რიგში დავაწყობთ $3$ შავ, $2$ თეთრ და $2$ წითელ ბურთს?",
    options: ["$120$", "$210$", "$90$", "$140$", "$70$", "$240$"],
    correct: 1,
    solution: "$\\dfrac{7!}{3! \\cdot 2! \\cdot 2!} = \\dfrac{5040}{24} = 210$.<br><br><strong>პასუხი:</strong> ბ) $210$.",
    tags: ["კომბინატორიკა"],
    area: "prob-stats",
    topics: ["combinatorics"],
    grade: 10,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // Question 17
  {
    question: "$\\vec{a}$ და $\\vec{b}$ ვექტორებს შორის კუთხე $60^\\circ$-ია, ხოლო $\\vec{c}$ ვექტორი ორივეს პერპენდიკულარია. ამავე დროს $|\\vec{a}| = 3$, $|\\vec{b}| = 2$, $|c| = 1$. იპოვეთ $\\vec{a} - \\vec{b} + \\vec{c}$ ვექტორის სიგრძე.",
    options: ["$2\\sqrt{3}$", "$3\\sqrt{2}$", "$2\\sqrt{2}$", "$3\\sqrt{3}$", "$\\sqrt{6}$", "$4$"],
    correct: 2,
    solution: "$\\vec{a} \\cdot \\vec{b} = 3$, $\\vec{c}$ ორივეს მართობულია. $|\\vec{a} - \\vec{b} + \\vec{c}|^2 = 9 + 4 + 1 - 2 \\cdot 3 = 8$.<br><br><strong>პასუხი:</strong> გ) $2\\sqrt{2}$.",
    tags: ["ვექტორები", "გეომეტრია"],
    area: "geometry",
    topics: ["vectors"],
    grade: 10,
    difficulty: 2,
    type: ["compute"],
    method: ["vectors"],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // Question 18
  {
    question: "თუ წესიერ ექვსკუთხა პირამიდაში წვეროსთან მდებარე ბრტყელი კუთხე $\\alpha$-ს ტოლია, ხოლო ფუძესთან მდებარე ორწახნაგა კუთხის სიდიდე $\\beta$-ს, მაშინ:",
    options: [
      "$\\cos \\beta = \\sqrt{3} \\tan\\frac{\\alpha}{2}$",
      "$\\cos \\beta = \\sqrt{2} \\tan\\frac{\\alpha}{2}$",
      "$\\cos \\beta = \\tan\\frac{\\alpha}{2}$",
      "$\\sin \\beta = \\sqrt{3} \\tan\\frac{\\alpha}{2}$",
      "$\\sin \\beta = \\sqrt{2} \\tan\\frac{\\alpha}{2}$",
      "$\\sin \\beta = \\tan\\frac{\\alpha}{2}$"
    ],
    correct: 0,
    solution: "ფუძის გვერდი $a$. გვერდითი წახნაგის აპოთემა $l = \\dfrac{a/2}{\\tan(α/2)}$, ფუძის აპოთემა $r = \\dfrac{\\sqrt{3}}{2}a$.<br><br>$\\cos β = \\dfrac{r}{l} = \\sqrt{3}\\tan\\dfrac{α}{2}$.<br><br><strong>პასუხი:</strong> ა) $\\cos \\beta = \\sqrt{3} \\tan\\frac{\\alpha}{2}$.",
    tags: ["ტრიგონომეტრია"],
    area: "solid",
    topics: ["pyramid","angles-space"],
    grade: 10,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // Question 19
  {
    question: "მართკუთხა პარალელეპიპედის წახნაგების ფართობებია $4$, $9$ და $16$. იპოვეთ ამ პარალელეპიპედის უდიდესი წიბოს სიგრძე.",
    options: ["$2$", "$3$", "$4$", "$5$", "$6$", "$8$"],
    correct: 4,
    solution: "$ab = 4$, $bc = 9$, $ac = 16$: $(abc)^2 = 576$, $abc = 24$. წიბოები: $\\dfrac{24}{9} = \\dfrac{8}{3}$, $\\dfrac{24}{16} = \\dfrac{3}{2}$, $\\dfrac{24}{4} = 6$.<br><br><strong>პასუხი:</strong> ე) $6$.",
    tags: ["რიცხვები", "მთელი რიცხვები"],
    area: "solid",
    topics: ["prism"],
    grade: 10,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // Question 20
  {
    question: "$\\sqrt[4]{x + 10} > \\sqrt{2 - x}$ უტოლობის ამონახსენია?",
    options: [
      "$(-10; 2]$",
      "$(-1; 5)$",
      "$(-10; -1)$",
      "$(-1; 2]$",
      "∅",
      "$\\mathbb{R}$"
    ],
    correct: 3,
    solution: "განსაზღვრის არე $[-10; 2]$. მეოთხე ხარისხში: $x + 10 > (2 - x)^2$, $x^2 - 5x - 6 < 0$, $-1 < x < 6$.<br><br>არესთან ერთად: $(-1; 2]$.<br><br><strong>პასუხი:</strong> დ) $(-1; 2]$.",
    tags: ["უთანასწორობა", "რადიკალები"],
    area: "algebra",
    topics: ["square-roots","nth-roots"],
    grade: 10,
    difficulty: 3,
    type: ["solve"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // Question 21
  {
    image: "quizzes/class-10/images/image1.png",
    question: "ნახაზზე კუთხის წვეროზე და გვერდებზე მონიშნულია $6$ წერტილი. რამდენი განსხვავებული სამკუთხედი არსებობს, რომელთა წვეროები მონიშნული წერტილებია?",
    options: ["$9$", "$18$", "$15$", "$6$", "$20$", "$10$"],
    correct: 2,
    solution: "$6$ წერტილიდან სამეულები: $C_6^3 = 20$. გამოვრიცხოთ ერთ წრფეზე მდებარე სამეულები: ზედა გვერდზე წვეროსთან ერთად $3$ წერტილია ($1$ სამეული), ქვედაზე $4$ ($C_4^3 = 4$).<br><br>$20 - 1 - 4 = 15$.<br><br><strong>პასუხი:</strong> გ) $15$.",
    tags: ["კომბინატორიკა", "პერმუტაციები"],
    area: "prob-stats",
    topics: ["combinatorics"],
    grade: 10,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // Question 22
  {
    question: "$\\cos(\\arctan x) = $",
    options: [
      "$1 + x^2$",
      "$1 - x^2$",
      "$\\sqrt{1 + x^2}$",
      "$\\sqrt{1 - x^2}$",
      "$\\frac{1}{\\sqrt{1 + x^2}}$",
      "$\\frac{x}{\\sqrt{1 + x^2}}$"
    ],
    correct: 4,
    solution: "$α = \\arctan x \\in \\left(-\\frac{\\pi}{2}; \\frac{\\pi}{2}\\right)$, $\\cos α > 0$: $\\cos α = \\dfrac{1}{\\sqrt{1 + \\tan^2 α}} = \\dfrac{1}{\\sqrt{1 + x^2}}$.<br><br><strong>პასუხი:</strong> ე) $\\frac{1}{\\sqrt{1 + x^2}}$.",
    tags: ["ტრიგონომეტრია", "ინვერსული"],
    area: "algebra",
    topics: ["inverse-trig"],
    grade: 10,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // Question 23
  {
    question: "$ABCD$ კვადრატის $BC$ გვერდზე აღებულია $M$ წერტილი ისე, რომ $BM:MC = 3:1$. $N$ წერტილი $CD$ გვერდის შუაწერტილია. იპოვეთ კუთხის კოსინუსი $AM$ და $BN$ წრფეებს შორის.",
    options: [
      "$\\frac{\\sqrt{3}}{5}$",
      "$\\frac{\\sqrt{2}}{8}$",
      "$\\frac{3}{\\sqrt{70}}$",
      "$\\frac{2\\sqrt{5}}{25}$",
      "$\\frac{\\sqrt{7}}{12}$",
      "$\\frac{\\sqrt{2}}{10}$"
    ],
    correct: 3,
    solution: "$A(0;0)$, $B(4;0)$, $C(4;4)$, $D(0;4)$; $M(4; 3)$, $N(2; 4)$. $\\vec{AM} = (4; 3)$, $\\vec{BN} = (-2; 4)$.<br><br>$\\cos φ = \\dfrac{-8 + 12}{5 \\cdot 2\\sqrt{5}} = \\dfrac{2}{5\\sqrt{5}} = \\dfrac{2\\sqrt{5}}{25}$.<br><br><strong>პასუხი:</strong> დ) $\\frac{2\\sqrt{5}}{25}$.",
    tags: ["გეომეტრია"],
    area: "geometry",
    topics: ["rhombus-rect-sq"],
    grade: 10,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // Question 24
  {
    question: "$x, y, z$ არაუარყოფითი რიცხვებისათვის სრულდება $x + y + z = 14$ ტოლობა. იპოვეთ $\\sqrt{x} + 2\\sqrt{y} + 3\\sqrt{z}$ გამოსახულების უდიდესი მნიშვნელობა:",
    options: ["$12$", "$13$", "$14$", "$15$", "$16$", "$17$"],
    correct: 2,
    solution: "კოში-ბუნიაკოვსკის უტოლობა: $(1 \\cdot \\sqrt{x} + 2\\sqrt{y} + 3\\sqrt{z})^2 \\le (1 + 4 + 9)(x + y + z) = 196$. ტოლობა $x : y : z = 1 : 4 : 9$-ზე ($x = 1$, $y = 4$, $z = 9$).<br><br><strong>პასუხი:</strong> გ) $14$.",
    tags: ["მინიმუმი", "ალგებრა"],
    area: "algebra",
    topics: ["max-min"],
    grade: 10,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // Question 25
  {
    question: "რამდენი განსხვავებული გზით შეგვიძლია რიცხვი $25$ წარმოვადგინოთ $6$ ნატურალური რიხცხვის ჯამის სახით (ჯამის წარმოდგენა განსხვავებულად ითვლება მაშინაც თუ მასში რომელიმე არატოლი შესაკრებები გადანაცვლებულია)?",
    options: ["$A_{25}^6$", "$C_{25}^6$", "$C_{24}^5$", "$C_{25}^5$", "$A_9^2 \\cdot 10$", "$A_{10}^2 \\cdot 9$"],
    correct: 2,
    solution: "$25$ ერთიანის მწკრივში $24$ შუალედიდან $5$ გამყოფის ჩასმა: $C_{24}^5$.<br><br><strong>პასუხი:</strong> გ) $C_{24}^5$.",
    tags: ["კომბინატორიკა", "პერმუტაციები"],
    area: "prob-stats",
    topics: ["combinatorics"],
    grade: 10,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  }
];
