// საწერია
quizData = [
  // 1
  {
    question: "ცნობილია, რომ $3 \\leq m \\leq 7$ და $5 \\leq n \\leq 8$. შეაფასეთ $2m − 3n$ და $\\frac{5m + 7n}{mn}$ გამოსახულებების მნიშვნელობები.",
    options: [],
    tags: [],
    solution: "$6 \\le 2m \\le 14$ და $-24 \\le -3n \\le -15$, ამიტომ $-18 \\le 2m - 3n \\le -1$.<br><br>$\\dfrac{5m + 7n}{mn} = \\dfrac{5}{n} + \\dfrac{7}{m}$; $\\dfrac{5}{8} \\le \\dfrac{5}{n} \\le 1$, $1 \\le \\dfrac{7}{m} \\le \\dfrac{7}{3}$. ჯამი: $\\dfrac{13}{8} \\le \\dfrac{5m + 7n}{mn} \\le \\dfrac{10}{3}$.<br><br><strong>პასუხი:</strong> $-18 \\le 2m - 3n \\le -1$; $\\dfrac{13}{8} \\le \\dfrac{5m + 7n}{mn} \\le \\dfrac{10}{3}$.",
    area: "algebra",
    topics: ["linear-ineq"],
    grade: 8,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  // 2
  {
    question: "ამოხსენით $\\frac{3}{(2x + 1)^2} + \\frac{4}{(2x + 5)^2} = \\frac{7}{(2x + 1)(2x + 5)}$ განტოლება.",
    options: [],
    tags: [],
    solution: "აღვნიშნოთ $a = \\dfrac{1}{2x + 1}$, $b = \\dfrac{1}{2x + 5}$: $3a^2 - 7ab + 4b^2 = 0$, ანუ $(a - b)(3a - 4b) = 0$.<br><br>$a = b$ შეუძლებელია ($2x + 1 \\ne 2x + 5$). $3a = 4b$: $3(2x + 5) = 4(2x + 1)$, $x = 5{,}5$.<br><br>შემოწმება: $\\dfrac{3}{144} + \\dfrac{4}{256} = \\dfrac{7}{192} = \\dfrac{7}{12 \\cdot 16}$.<br><br><strong>პასუხი:</strong> $x = 5{,}5$.",
    area: "algebra",
    topics: ["rational-eq"],
    grade: 8,
    difficulty: 2,
    type: ["solve"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  // 3
  {
    question: "ამოხსენით $\\frac{4x + 1}{3} - \\frac{19 - x}{2} > x$ უტოლობა.",
    options: [],
    tags: [],
    solution: "გავამრავლოთ $6$-ზე: $2(4x + 1) - 3(19 - x) > 6x$, $8x + 2 - 57 + 3x > 6x$, $5x > 55$.<br><br><strong>პასუხი:</strong> $x > 11$, ანუ $x \\in (11; +∞)$.",
    area: "algebra",
    topics: ["linear-ineq"],
    grade: 8,
    difficulty: 2,
    type: ["solve"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  // 4
  {
    question: "ამოხსენით $|5x + 7| = 2x + 9$ განტოლება.",
    options: [],
    tags: [],
    solution: "საჭიროა $2x + 9 \\ge 0$, ანუ $x \\ge -4{,}5$.<br><br>$5x + 7 = 2x + 9$: $x = \\dfrac{2}{3}$. $5x + 7 = -(2x + 9)$: $7x = -16$, $x = -\\dfrac{16}{7}$. ორივე აკმაყოფილებს $x \\ge -4{,}5$-ს.<br><br><strong>პასუხი:</strong> $x = \\dfrac{2}{3}$ ან $x = -\\dfrac{16}{7}$.",
    area: "algebra",
    topics: ["abs-eq"],
    grade: 8,
    difficulty: 2,
    type: ["solve"],
    method: ["absolute"],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  // 5
  {
    question: "მართკუთხა საკოორდინატო სიბრტყეზე დაშტრიხეთ $\\begin{cases} y \\leq 2x - 3 \\\\ x + y \\leq 9 \\\\ 5y - x \\geq 3 \\end{cases}$ უტოლობათა სისტემის ამონახსნთა სიმრავლე.",
    options: [],
    tags: [],
    solution: "საზღვრებია წრფეები $y = 2x - 3$, $y = 9 - x$ და $y = \\dfrac{x + 3}{5}$. ამონახსნები ძევს პირველი ორი წრფის ქვემოთ და მესამის ზემოთ.<br><br>წრფეების გადაკვეთები: $2x - 3 = 9 - x$ ⇒ $(4; 5)$; $2x - 3 = \\dfrac{x + 3}{5}$ ⇒ $(2; 1)$; $9 - x = \\dfrac{x + 3}{5}$ ⇒ $(7; 2)$.<br><br><strong>პასუხი:</strong> სამკუთხედი წვეროებით $(2; 1)$, $(4; 5)$, $(7; 2)$ (საზღვრის ჩათვლით).",
    area: "algebra",
    topics: ["linear-systems","linear-ineq"],
    grade: 8,
    difficulty: 2,
    type: ["solve"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  // 6
  {
    question: "იპოვეთ $a$ პარამეტრის ყველა მნიშვნელობა, რომელთათვისაც $\\begin{cases} x > a \\\\ x > 2 \\\\ x < a + 3 \\end{cases}$ უტოლობათა სისტემის ამონახსნთა სიმრავლე ცარიელი სიმრავლეა.",
    options: [],
    tags: [],
    solution: "ამონახსნები: $\\max(a; 2) < x < a + 3$. სიმრავლე ცარიელია, როცა $\\max(a; 2) \\ge a + 3$. $a \\ge a + 3$ შეუძლებელია, ამიტომ საჭიროა $2 \\ge a + 3$.<br><br><strong>პასუხი:</strong> $a \\le -1$.",
    area: "algebra",
    topics: ["linear-systems","linear-ineq"],
    grade: 8,
    difficulty: 3,
    type: ["solve"],
    method: ["parameter"],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  // 7
  {
    question: "$ABC$ მართკუთხა სამკუთხედის $AB$ ჰიპოტენუზა $30$-ის ტოლია. $AN$ და $BM$ მედიანები $O$ წერტილში იკვეთებიან. $AO$ და $BO$ მონაკვეთების შუაწერტილებია $K$ და $P$. იპოვეთ $KPNM$ ოთხკუთხედის პერიმეტრი.",
    options: [],
    tags: [],
    solution: "$KP$ არის $AOB$-ის შუახაზი: $KP = \\dfrac{AB}{2} = 15$. $MN$ არის $ABC$-ის შუახაზი: $MN = 15$.<br><br>$PN$ და $KM$ შესაბამისად $BOC$ და $AOC$ სამკუთხედების შუახაზებია: $PN = KM = \\dfrac{OC}{2}$. ჰიპოტენუზისადმი მედიანა $15$-ია, $OC = \\dfrac{2}{3} \\cdot 15 = 10$, ამიტომ $PN = KM = 5$.<br><br>$P = 15 + 15 + 5 + 5 = 40$.<br><br><strong>პასუხი:</strong> $40$.",
    area: "geometry",
    topics: ["right-triangle"],
    grade: 8,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  // 8
  {
    question: "$ABC$ სამკუთხედის $AC$ და $BC$ გვერდებზე აღებულია $N$ და $M$ წერტილები ისე, რომ $AN : NC = 4 : 9$ და $BM : MC = 2 : 7$. $AM$ და $BN$ მონაკვეთები იკვეთებიან $O$ წერტილში. იპოვეთ $AO : OM$ და $BO : ON$ შეფარდებები.",
    options: [],
    tags: [],
    solution: "გავავლოთ $MK \\parallel BN$ ($K \\in AC$). თალესის თეორემით $NK : KC = BM : MC = 2 : 7$; თუ $NC = 9u$, მაშინ $NK = 2u$, ხოლო $AN = 4u$. $AMK$-ში $ON \\parallel MK$: $AO : OM = AN : NK = 4 : 2 = 2 : 1$.<br><br>გავავლოთ $NL \\parallel AM$ ($L \\in BC$): $ML : LC = AN : NC = 4 : 9$. თუ $MC = 7v$, $ML = \\dfrac{28v}{13}$, $BM = 2v$. $BNL$-ში $OM \\parallel NL$: $BO : ON = BM : ML = 2 : \\dfrac{28}{13} = 13 : 14$.<br><br><strong>პასუხი:</strong> $AO : OM = 2 : 1$, $BO : ON = 13 : 14$.",
    area: "algebra",
    topics: ["proportion"],
    grade: 8,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  // 9
  {
    question: "წრეწირის გარეთ მდებარე, წრეწირის ცენტრიდან $\\sqrt{7}$-ის ტოლი მანძილით დაშორებული წერტილიდან გავლებულია წრეწირის მკვეთი. ამ მკვეთის შიგა ნაწილის სიგრძე გარე ნაწილის სიგრძის ნახევარია და წრეწირის რადიუსის ტოლია. იპოვეთ წრეწირის რადიუსი.",
    options: [],
    tags: [],
    solution: "გარე ნაწილი $2r$, შიგა $r$, მთელი მკვეთი $3r$. მკვეთის თვისება: $2r \\cdot 3r = d^2 - r^2$, სადაც $d = \\sqrt{7}$.<br><br>$6r^2 = 7 - r^2$, $r^2 = 1$.<br><br><strong>პასუხი:</strong> $r = 1$.",
    area: "algebra",
    topics: ["square-roots"],
    grade: 8,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  // 10
  {
    question: "ტრაპეციის ფუძეების სიგრძეებია $3$ და $12$ და ერთ-ერთი დიაგონალის სიგრძეა $6$. ცნობილია, რომ ამ ტრაპეციაში ჩაიხაზება წრეწირი. იპოვეთ ამ ტრაპეციაში ჩახაზული წრეწირის რადიუსი.",
    options: [],
    tags: [],
    solution: "$A(0; 0)$, $D(12; 0)$, $B(x; h)$, $C(x + 3; h)$. წრეწირი ჩაიხაზება: $AB + CD = 12 + 3 = 15$. ვთქვათ, $AC = 6$: $h^2 = 36 - (x + 3)^2$.<br><br>მაშინ $AB = \\sqrt{x^2 + h^2} = \\sqrt{27 - 6x}$, $CD = \\sqrt{(9 - x)^2 + h^2} = 2\\sqrt{27 - 6x}$. $3\\sqrt{27 - 6x} = 15$, $x = \\dfrac{1}{3}$ ($AB = 5$, $CD = 10$).<br><br>$h^2 = 36 - \\dfrac{100}{9} = \\dfrac{224}{9}$, $h = \\dfrac{4\\sqrt{14}}{3}$, $r = \\dfrac{h}{2} = \\dfrac{2\\sqrt{14}}{3}$. ($BD = 6$ შემთხვევა სიმეტრიულია და იგივეს იძლევა.)<br><br><strong>პასუხი:</strong> $r = \\dfrac{2\\sqrt{14}}{3}$.",
    area: "geometry",
    topics: ["trapezoid","inscribed-circum"],
    grade: 8,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  }
];
