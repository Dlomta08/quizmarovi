//1
quizData = [
  //1
  {
    question: "იპოვეთ $𝑦 = \\frac{\\sqrt{𝑥^2−6𝑥+5}}{\\sqrt{25−𝑥^2}}$ ფუნქციის განსაზღვრის არე:",
    options: ["$]−∞; 5]$", "$]−5; 1[$", "$[5; ∞[$", "$]−5; 1]$", "$]−5; 5[$", "∅"],
    correct: 3,
    solution: "$x^2 - 6x + 5 = (x - 1)(x - 5) \\ge 0$: $x \\le 1$ ან $x \\ge 5$. $25 - x^2 > 0$: $-5 < x < 5$.<br><br>თანაკვეთა: $(-5; 1]$.<br><br><strong>პასუხი:</strong> დ) $]−5; 1]$.",
    tags: [],
    area: "algebra",
    topics: ["function-basics"],
    grade: 9,
    difficulty: 1,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

//2
  {
    question: "$𝑦 = 𝑓(𝑥)$ ფუნქციის მნიშვნელობათა სიმრავლეა $[−5; 3]$. იპოვეთ $𝑦 = 3𝑓(𝑥) − 12$ ფუნქციის მნიშვნელობათა სიმრავლე.",
    options: ["$[3; −3]$", "$[−9; 3]$", "$[−27; −3]$", "$[−12; −3]$", "$[−22; 3]$", "$[−12; −9]$"],
    correct: 2,
    solution: "$-5 \\le f \\le 3$ ⇒ $-15 \\le 3f \\le 9$ ⇒ $-27 \\le 3f - 12 \\le -3$.<br><br><strong>პასუხი:</strong> გ) $[−27; −3]$.",
    tags: [],
    area: "algebra",
    topics: ["function-basics"],
    grade: 9,
    difficulty: 1,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

//3
  {
    question: "$𝑦 = 𝑎𝑥^2 + 𝑏𝑥 + 𝑐$ პარაბოლის წვერო მდებარეობს $(1; 8)$ წერტილში და გადის $(2; -12)$ წერტილში. იპოვეთ $𝑎 + 𝑏 + 𝑐$.",
    options: ["$6$", "$7$", "$8$", "$9$", "$10$", "$11$"],
    correct: 2,
    solution: "$y = a(x - 1)^2 + 8$; $(2; -12)$: $a + 8 = -12$, $a = -20$.<br><br>$a + b + c = y(1) = 8$.<br><br><strong>პასუხი:</strong> გ) $8$.",
    tags: [],
    area: "algebra",
    topics: ["quadratic-func"],
    grade: 9,
    difficulty: 1,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

//4
  {
    question: "გამოთვალეთ $𝑓(5)$, თუ ცნობილია, რომ $𝑔(𝑥) = 𝑓(𝑥) + 𝑥^2$ ფუნქცია კენტია და $𝑓(−5) = 1$.",
    options: ["$-51$", "$51$", "$-50$", "$50$", "$-49$", "$49$"],
    correct: 0,
    solution: "$g(5) = -g(-5)$: $f(5) + 25 = -(f(-5) + 25) = -26$, $f(5) = -51$.<br><br><strong>პასუხი:</strong> ა) $-51$.",
    tags: [],
    area: "algebra",
    topics: ["function-props"],
    grade: 9,
    difficulty: 1,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //5
  {
    question: "$y = f(x)$ ფუნქცია ლუწია და $f(3) + f(-5) = 7$. იპოვეთ $7f(3) + 8 f(-5) - 2f(-3) - 3f(5)$.",
    options: ["$30$", "$31$", "$32$", "$33$", "$34$", "$35$"],
    correct: 5,
    solution: "ლუწობით $f(-3) = f(3)$, $f(-5) = f(5)$: $7f(3) + 8f(5) - 2f(3) - 3f(5) = 5(f(3) + f(5)) = 5 \\cdot 7 = 35$.<br><br><strong>პასუხი:</strong> ვ) $35$.",
    tags: [],
    area: "algebra",
    topics: ["function-props"],
    grade: 9,
    difficulty: 1,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //6
  {
  image: "quizzes/class-9/images/image1.png",
    question: "ნახაზზე მოცემული $𝑦 = 𝑎𝑥^2 + 𝑏𝑥 + 𝑐$ ფუნქციისათვის განსაზღვრეთ $𝑎$, $𝑏$ და $𝑐$ კოეფიციენტების ნიშნები:",
    options: ["$𝑎 > 0; 𝑏 > 0; 𝑐 > 0$", "$𝑎 < 0; 𝑏 > 0; 𝑐 > 0$", "$𝑎 < 0; 𝑏 < 0; 𝑐 > 0$", "$𝑎 < 0; 𝑏 < 0; 𝑐 < 0$", "$𝑎 < 0; 𝑏 > 0; 𝑐 < 0$", "$𝑎 > 0; 𝑏 < 0; 𝑐 > 0$"],
    correct: 2,
    solution: "შტოები ქვემოთაა: $a < 0$. წვერო ორდინატთა ღერძის მარცხნივაა: $-\\dfrac{b}{2a} < 0$, ამიტომ $b$ და $a$ ერთი ნიშნისაა, $b < 0$. გრაფიკი ორდინატთა ღერძს დადებით ნაწილში კვეთს: $c > 0$.<br><br><strong>პასუხი:</strong> გ) $𝑎 < 0; 𝑏 < 0; 𝑐 > 0$.",
    tags: [],
  area: "algebra",
  topics: [],
  grade: 9,
  difficulty: 1,
  type: ["compute"],
  method: [],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
  },

//7
  {
    question: "იპოვეთ $𝑎$ პარამეტრის ყველა ის მნიშვნელობა, რომელთათვისაც $𝑦 = 𝑥^2 − 6𝑎𝑥 + 4 + 8𝑎^2$ პარაბოლის წვერო მოთავსებულია მეორე მეოთხედში.",
    options: ["$𝑎 ∈ ]−2; 2[$", "$𝑎 ∈ ]−2; 0[$", "$𝑎 = −1$", "$𝑎 ∈ ]0; 2[$", "$𝑎 ∈ ]−4; 0[$", "$𝑎 < 0$"],
    correct: 1,
    solution: "წვერო: $x_0 = 3a$, $y_0 = 4 + 8a^2 - 9a^2 = 4 - a^2$. მეორე მეოთხედი: $3a < 0$ და $4 - a^2 > 0$.<br><br>$-2 < a < 0$.<br><br><strong>პასუხი:</strong> ბ) $𝑎 ∈ ]−2; 0[$.",
    tags: [],
    area: "algebra",
    topics: ["quadratic-func"],
    grade: 9,
    difficulty: 1,
    type: ["compute"],
    method: ["parameter"],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

//8
  {
    question: "ცნობილია, რომ $𝑓(𝑥) = 𝑥^2 + 𝑏𝑥 + 𝑐$ ფუნქცია ღებულობს მხოლოდ არაუარყოფით მნიშვნელობებს. იპოვეთ $(b+c)$ გამოსახულების უმცირესი მნიშვნელობა.",
    options: ["$-3$", "$-1$", "$3$", "$5$", "$7$", "$8$"],
    correct: 1,
    solution: "$f \\ge 0$ ⇒ $D = b^2 - 4c \\le 0$, $c \\ge \\dfrac{b^2}{4}$.<br><br>$b + c \\ge b + \\dfrac{b^2}{4} = \\dfrac{(b + 2)^2}{4} - 1 \\ge -1$ (ტოლობა $b = -2$, $c = 1$).<br><br><strong>პასუხი:</strong> ბ) $-1$.",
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

//9
  {
    question: "$\\left\\{ \\begin{array}{l} -2x^2 - 5x + 18 \\ge 0 \\\\ x^2 + 4x - 5 \\le 0 \\end{array} \\right.$ უტოლობათა სისტემის მთელ ამონახსნთა რაოდენობაა:",
    options: ["$6$", "$5$", "$4$", "$3$", "$2$", "$1$"],
    correct: 0,
    solution: "$2x^2 + 5x - 18 \\le 0$: $x \\in [-4{,}5; 2]$. $x^2 + 4x - 5 \\le 0$: $x \\in [-5; 1]$.<br><br>თანაკვეთა $[-4{,}5; 1]$, მთელი: $-4, \\ldots, 1$ — $6$.<br><br><strong>პასუხი:</strong> ა) $6$.",
    tags: [],
    area: "algebra",
    topics: ["diophantine","quadratic-ineq","linear-systems"],
    grade: 9,
    difficulty: 1,
    type: ["solve"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

//10
  {
    question: "იპოვეთ $𝑎$ პარამეტრის ყველა ის მნიშვნელობა, რომელთათვისაც $𝑎𝑥^2 + 2(1 + 𝑎)𝑥 + 9𝑎 + 4 < 0$ შესრულდება ცვლადის ნებისმიერი ნამდვილი მნიშვნელობისთვის:",
    options: ["$𝑎 < 0{,}25$", "$]−0{,}25; 0{,}5[$", "$]−1; 5[$", "$𝑎 > −1$", "$𝑎 < −0{,}5$", "$𝑎 > 2$"],
    correct: 4,
    solution: "საჭიროა $a < 0$ და $D < 0$: $(1 + a)^2 - a(9a + 4) < 0$, $8a^2 + 2a - 1 > 0$, $(4a - 1)(2a + 1) > 0$.<br><br>$a < 0$-თან ერთად: $a < -0{,}5$. ($a = 0$-ზე $2x + 4 < 0$ ყველა $x$-ზე არ სრულდება.)<br><br><strong>პასუხი:</strong> ე) $𝑎 < −0{,}5$.",
    tags: [],
    area: "algebra",
    topics: ["quadratic-ineq"],
    grade: 9,
    difficulty: 2,
    type: ["compute"],
    method: ["parameter"],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

//11
  {
    question: "იპოვეთ $𝑐$ პარამეტრის ყველა ის მნიშვნელობა, რომელთათვისაც $𝑦 = 𝑥^2 + 6𝑥 + 𝑐$ პარაბოლას წვერო დაშორებულია კოორდინატთა სათავიდან $5$ ერთეულის ტოლი მანძილით?",
    options: ["$5$ და $13$", "$5$", "$7$", "$3$ და $12$", "$1{,}3$ და $2$", "$13$"],
    correct: 0,
    solution: "წვერო: $(-3; c - 9)$. $9 + (c - 9)^2 = 25$, $c - 9 = \\pm 4$.<br><br>$c = 13$ ან $c = 5$.<br><br><strong>პასუხი:</strong> ა) $5$ და $13$.",
    tags: [],
    area: "algebra",
    topics: ["quadratic-func"],
    grade: 9,
    difficulty: 2,
    type: ["compute"],
    method: ["parameter"],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

//12
  {
    question: "$2x - y = 5$ წრფეზე იპოვეთ ისეთი $M$ წერტილი, რომ მანძილი $M$ წერტილიდან $A(-7; 1)$ წერტილამდე იყოს უმცირესი.",
    options: ["$(0; -5)$", "$(1; -5)$", "$(3; -5)$", "$(-2; -9)$", "$(0; -5)$", "$(1; -3)$"],
    correct: 5,
    solution: "საძიებელი $M$ არის $A$-ს გეგმილი წრფეზე. ნორმალი $(2; -1)$: $2 \\cdot (-7) - 1 - 5 = -20$, $M = A + \\dfrac{20}{5}(2; -1) = (1; -3)$.<br><br>შემოწმება: $2 + 3 = 5$ ✓.<br><br><strong>პასუხი:</strong> ვ) $(1; -3)$.",
    tags: [],
    area: "algebra",
    topics: [],
    grade: 9,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

//13
  {
    question: "იპოვეთ $𝑎$ პარამეტრის ყველა ის მნიშვნელობა, რომელთათვისაც $𝑦 = 𝑥^2 − 2𝑎𝑥 + 5$ ფუნქცია იზრდება $[−3; −2]$ შუალედში?",
    options: ["$𝑎 = −3$", "$𝑎 ≤ −3$", "$𝑎 ∈ ]−3; 0[$", "$𝑎 ≥ −2$", "$𝑎 ≥ −3$", "$𝑎 = −4$"],
    correct: 1,
    solution: "პარაბოლა იზრდება $[a; +\\infty)$-ზე. $[-3; -2] \\subset [a; +\\infty)$, ამიტომ $a \\le -3$.<br><br><strong>პასუხი:</strong> ბ) $𝑎 ≤ −3$.",
    tags: [],
    area: "algebra",
    topics: ["quadratic-func"],
    grade: 9,
    difficulty: 2,
    type: ["compute"],
    method: ["parameter"],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

//14
  {
    question: "$𝑓(𝑥)$ ფუნქცია განსაზღვრულია $ℝ$ სიმრავლეზე. მაშინ $𝑓(𝑥) + 𝑓(−𝑥)$ აუცილებლად:",
    options: ["ზრდადია", "კლებადია", "ლუწია", "კენტია", "აქვს ლუწი რაოდენობის ნული", "არც ერთი პასუხი არ არის სწორი"],
    correct: 2,
    solution: "$g(x) = f(x) + f(-x)$: $g(-x) = f(-x) + f(x) = g(x)$ — ლუწია.<br><br><strong>პასუხი:</strong> გ) ლუწია.",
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

//15
  {
    question: "$𝑦 = 𝑓(𝑥)$ კენტი ფუნქციაა და განსაზღვრულია $ℝ$ სიმრავლეზე. თუ ამ ფუნქციას აქვს მხოლოდ ორი დადებითი ნული, მაშინ მისი ყველა ნულების რაოდენობა იქნება:",
    options: ["$2$", "$3$", "$4$", "$5$", "$6$", "ვერ დავადგენთ"],
    correct: 3,
    solution: "კენტი ფუნქციისთვის $f(0) = 0$, ხოლო თითოეულ დადებით ნულს $x_0$ შეესაბამება $-x_0$. ნულები: $0, \\pm x_1, \\pm x_2$ — $5$.<br><br><strong>პასუხი:</strong> დ) $5$.",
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

//16
  {
    question: "მართკუთხა სამკუთხედში ჩახაზული წრეწირი, შეხების წერტილით ჰიპოტენუზას ყოფს $8$სმ და $12$სმ სიგრძის მონაკვეთებად. იპოვეთ ამ სამკუთხედის ფართობი.",
    options: ["$84$", "$88$", "$90$", "$92$", "$94$", "$96$"],
    correct: 5,
    solution: "კათეტები $r + 8$ და $r + 12$, ჰიპოტენუზა $20$: $(r + 8)^2 + (r + 12)^2 = 400$, $r^2 + 20r - 96 = 0$, $r = 4$.<br><br>კათეტები $12$ და $16$, $S = 96$.<br><br><strong>პასუხი:</strong> ვ) $96$.",
    tags: [],
    area: "geometry",
    topics: ["right-triangle","inscribed-circum"],
    grade: 9,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

//17
  {
    question: "$ABC$ მართკუთხა სამკუთხედში $AB$ ჰიპოტენუზისადმი გავლებულია $CM$ სიმაღლე. $ACM$ სამკუთხედის ფართობია $6$სმ$^2$, ხოლო $BCM$ სამკუთხედის ფართობი — $54$სმ$^2$. იპოვეთ $ABC$ სამკუთხედის კათეტთა ჯამი.",
    options: ["$10\\sqrt{12}$", "$12$", "$6\\sqrt{8}$", "$11$", "$8\\sqrt{10}$", "$9$"],
    correct: 4,
    solution: "$ACM \\sim CBM$, ფართობები $6 : 54 = 1 : 9$, ამიტომ $AC : CB = 1 : 3$. $S_{ABC} = 60 = \\dfrac{AC \\cdot 3AC}{2}$, $AC^2 = 40$.<br><br>$AC = 2\\sqrt{10}$, $CB = 6\\sqrt{10}$, ჯამი $8\\sqrt{10}$.<br><br><strong>პასუხი:</strong> ე) $8\\sqrt{10}$.",
    tags: [],
    area: "geometry",
    topics: ["right-triangle"],
    grade: 9,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

//18
  {
    question: "$ABC$ სამკუთხედში $∠A=30°$. $B$ და $C$ წვეროებიდან მოპირდაპირე გვერდებზე დაშვებული სიმაღლეები $2$სმ და $3$სმ-ის ტოლია. იპოვეთ $ABC$ სამკუთხედის ფართობი.",
    options: ["$7$სმ$^2$", "$6$სმ$^2$", "$7{,}5$სმ$^2$", "$8$სმ$^2$", "$6{,}5$სმ$^2$", "$8{,}5$სმ$^2$"],
    correct: 1,
    solution: "$B$-დან სიმაღლე: $AB\\sin 30° = 2$, $AB = 4$. $C$-დან: $AC\\sin 30° = 3$, $AC = 6$.<br><br>$S = \\dfrac{1}{2} \\cdot 4 \\cdot 6 \\cdot \\dfrac{1}{2} = 6$.<br><br><strong>პასუხი:</strong> ბ) $6$სმ$^2$.",
    tags: [],
    area: "geometry",
    topics: ["cevians"],
    grade: 9,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

//19
  {
    question: "$ABC$ სამკუთხედში გავლებულია $BM$ და $CN$ მედიანები, რომლებიც $K$ წერტილში იკვეთებიან. იპოვეთ $BKC$ სამკუთხედის ფართობი, თუ $ABC$ სამკუთხედის ფართობი $24$სმ$^2$-ია.",
    options: ["$4$", "$6$", "$8$", "$10$", "$11$", "$13$"],
    correct: 2,
    solution: "$K$ მედიანების გადაკვეთაა; $KM = \\dfrac{1}{3}BM$, ამიტომ $S_{BKC} = \\dfrac{2}{3}S_{BMC} = \\dfrac{2}{3} \\cdot 12 = 8$.<br><br><strong>პასუხი:</strong> გ) $8$.",
    tags: [],
    area: "geometry",
    topics: ["cevians"],
    grade: 9,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

//20
  {
    warning: "ყველა პასუხი ჩათვლილია",
    question: "სამკუთხედის გვერდის პარალელურმა წრფემ სამკუთხედის ფართობი გაყო შეფარდებით $16 : 25$. რა შეფარდებით გაყოფს ეს წრფე სამკუთხედის გვერდს, მასთან გადაკვეთის წერტილით.",
    options: ["$4 : 3$", "$3 : 7$", "$4 : 7$", "$2 : 3$", "$4 : 5$", "$2 : 5$"],
    correct: [0,1,2,3,4,5],
    solution: "ჩამოჭრილი სამკუთხედი მსგავსია მოცემულის; თუ ნაწილები $16 : 25$-ია, ფართობების შეფარდება $16 : 41$, მსგავსების კოეფიციენტი $\\dfrac{4}{\\sqrt{41}}$, ხოლო გვერდი იყოფა $4 : (\\sqrt{41} - 4)$ შეფარდებით.<br><br>ეს პასუხებში არ არის (ხოლო $16 : 25$-ის სამკუთხედსა და მთელს შორის შეფარდებად გაგებისას — $4 : 1$, რაც ასევე არ არის), ამიტომ ყველა პასუხი ჩაითვალა.<br><br><strong>პასუხი:</strong> ყველა პასუხი ჩათვლილია.",
    tags: [],
    area: "algebra",
    topics: ["proportion"],
    grade: 9,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

//21
  {
    question: "მართკუთხედის კუთხის ბისექტრისა მისსავე დიაგონალს ყოფს $1 : 4$ შეფარდებით. იპოვეთ მართკუთხედის პერიმეტრი, თუ მისი ფართობი $36$მ$^2$-ია.",
    options: ["$28$", "$30$", "$32$", "$31$", "$29$", "$26$"],
    correct: 1,
    solution: "$A$ კუთხის ბისექტრისა $BD$ დიაგონალს ყოფს $AB : AD$ შეფარდებით (ბისექტრისის თვისება $ABD$-ში): $AD = 4AB$.<br><br>$4AB^2 = 36$, $AB = 3$, $AD = 12$, $P = 30$.<br><br><strong>პასუხი:</strong> ბ) $30$.",
    tags: [],
    area: "geometry",
    topics: ["rhombus-rect-sq"],
    grade: 9,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

//22
  {
    question: "$ABC$ სამკუთხედში $AB=13$სმ, $BC=14$სმ, $AC=15$სმ. სამკუთხედის შიგნით აღებულია $M$ წერტილი, რომელიც $AB$ გვერდიდან დაშორებულია $6$სმ-ით, ხოლო $BC$ გვერდიდან — $3$სმ-ით. იპოვეთ მანძილი $M$ წერტილიდან $AC$ გვერდამდე.",
    options: ["$2{,}8$სმ", "$3{,}2$სმ", "$3{,}4$სმ", "$3{,}1$სმ", "$2{,}9$სმ", "$2{,}6$სმ"],
    correct: 1,
    solution: "$S = 84$ (ჰერონი). $M$-ის შეერთებით წვეროებთან: $\\dfrac{13 \\cdot 6}{2} + \\dfrac{14 \\cdot 3}{2} + \\dfrac{15d}{2} = 84$.<br><br>$39 + 21 + 7{,}5d = 84$, $d = 3{,}2$.<br><br><strong>პასუხი:</strong> ბ) $3{,}2$სმ.",
    tags: [],
    area: "geometry",
    topics: [],
    grade: 9,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

//23
  {
    question: "$KLM$ სამკუთხედის $KL$ და $LM$ გვერდებზე აღებულია $A$ და $B$ წერტილები. $KB$ და $MA$ მონაკვეთები იკვეთებიან $C$ წერტილში. $KAC$, $MBC$ და $KCM$ სამკუთხედების ფართობები შესაბამისად ტოლია $3$-ის, $1$-ის და $3$-ის. იპოვეთ $ALC$ სამკუთხედის ფართობი.",
    options: ["$1$", "$1{,}5$", "$2$", "$2{,}5$", "$3$", "$3{,}5$"],
    correct: 4,
    solution: "$\\dfrac{AC}{CM} = \\dfrac{S_{KAC}}{S_{KCM}} = 1$, $\\dfrac{BC}{CK} = \\dfrac{S_{MBC}}{S_{MCK}} = \\dfrac{1}{3}$. $S_{ALC} = x$, $S_{LBC} = y$.<br><br>$S_{LCM} = S_{LAC}$: $y + 1 = x$. $S_{LCK} = 3S_{LBC}$: $x + 3 = 3y$.<br><br>$y = 2$, $x = 3$.<br><br><strong>პასუხი:</strong> ე) $3$.",
    tags: [],
    area: "geometry",
    topics: ["area-formulas"],
    grade: 9,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

//24
  {
    question: "$MN$ მონაკვეთი წრეწირის დიამეტრია, $K$ წერტილი კი ამ წრეწირის გარეთ მდებარეობს. $MK$ და $NK$ მონაკვეთები წრეწირს შესაბამისად $A$ და $B$ წერტილებში კვეთენ. $S_{AKB} : S_{MNK} = 1 : 4$. იპოვეთ $∠ANK$.",
    options: ["$75°$", "$60°$", "$50°$", "$45°$", "$30°$", "$15°$"],
    correct: 4,
    solution: "$ABNM$ ჩახაზულია, ამიტომ $AKB \\sim NKM$; ფართობები $1 : 4$ ⇒ $\\dfrac{KA}{KN} = \\dfrac{1}{2}$. $MN$ დიამეტრია: $∠MAN = 90°$, $NA ⊥ MK$.<br><br>მართკუთხა $NAK$-ში $\\cos ∠K = \\dfrac{KA}{KN} = \\dfrac{1}{2}$, $∠K = 60°$, $∠ANK = 30°$.<br><br><strong>პასუხი:</strong> ე) $30°$.",
    tags: [],
    area: "algebra",
    topics: ["proportion"],
    grade: 9,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

//25
  {
    question: "$ABCD$ მართკუთხედში $B$ წერტილიდან $AC$ დიაგონალისადმი გავლებული მართობი $AD$ გვერდს $M$ წერტილში კვეთს. $M$ წერტილი თანაბრადაა დაშორებული $B$ და $D$ წვეროებიდან. იპოვეთ $S_{ABCD}$, თუ $BC = 9\\sqrt{3}$.",
    options: ["$54\\sqrt{3}$", "$27\\sqrt{3}$", "$36\\sqrt{6}$", "$45\\sqrt{6}$", "$63\\sqrt{6}$", "$81\\sqrt{3}$"],
    correct: 5,
    solution: "$A(0; 0)$, $B(0; x)$, $C(y; x)$, $D(y; 0)$, $y = 9\\sqrt{3}$. $B$-დან $AC$-ის მართობი $AD$-ს კვეთს $M\\left(\\dfrac{x^2}{y}; 0\\right)$-ში.<br><br>$MB^2 = \\dfrac{x^4}{y^2} + x^2$, $MD^2 = \\left(y - \\dfrac{x^2}{y}\\right)^2$. ტოლობიდან $3x^2 = y^2$, $x = 9$.<br><br>$S = 9 \\cdot 9\\sqrt{3} = 81\\sqrt{3}$.<br><br><strong>პასუხი:</strong> ვ) $81\\sqrt{3}$.",
    tags: [],
    area: "geometry",
    topics: ["rhombus-rect-sq"],
    grade: 9,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  }
];
