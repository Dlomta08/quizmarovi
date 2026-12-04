// საწერია
quizData = [
  // 1
  {
    question: "იპოვეთ $a + b$, თუ $a = 0{,}(199)$ და $b = 0{,}(800)$.",
    options: [],
    tags: [],
    solution: "$0{,}(199) = \\dfrac{199}{999}$, $0{,}(800) = \\dfrac{800}{999}$.<br><br>$a + b = \\dfrac{999}{999} = 1$.<br><br><strong>პასუხი:</strong> $1$.",
    area: "algebra",
    topics: [],
    grade: 8,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  // 2
  {
    question: "ამოხსენით $\\sqrt{2x + 3} < 4$ განტოლება.",
    options: [],
    tags: [],
    solution: "საჭიროა $2x + 3 \\ge 0$ და (ორივე მხარე არაუარყოფითია) $2x + 3 < 16$.<br><br>$-1{,}5 \\le x < 6{,}5$.<br><br><strong>პასუხი:</strong> $x \\in [-1{,}5; 6{,}5)$.",
    area: "algebra",
    topics: ["square-roots"],
    grade: 8,
    difficulty: 2,
    type: ["solve"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  // 3
  {
    question: "გამოთვალეთ $tg30^\\circ + tg60^\\circ + \\cos45^\\circ$.",
    options: [],
    tags: [],
    solution: "$\\tan 30° = \\dfrac{\\sqrt{3}}{3}$, $\\tan 60° = \\sqrt{3}$, $\\cos 45° = \\dfrac{\\sqrt{2}}{2}$.<br><br>ჯამი: $\\dfrac{\\sqrt{3}}{3} + \\sqrt{3} + \\dfrac{\\sqrt{2}}{2} = \\dfrac{4\\sqrt{3}}{3} + \\dfrac{\\sqrt{2}}{2}$.<br><br><strong>პასუხი:</strong> $\\dfrac{4\\sqrt{3}}{3} + \\dfrac{\\sqrt{2}}{2}$.",
    area: "algebra",
    topics: [],
    grade: 8,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  // 4
  {
    question: "გაამარტივეთ $\\left(\\frac{\\sqrt{x}+1}{\\sqrt{x}-1} - \\frac{4\\sqrt{x}}{x-1}\\right) \\cdot \\frac{x + \\sqrt{x}}{\\sqrt{x}-1}$ და იპოვეთ მისი მნიშვნელობა, როცა $x = 361$.",
    options: [],
    tags: [],
    solution: "$s = \\sqrt{x}$: $\\dfrac{s + 1}{s - 1} - \\dfrac{4s}{(s - 1)(s + 1)} = \\dfrac{(s + 1)^2 - 4s}{(s - 1)(s + 1)} = \\dfrac{s - 1}{s + 1}$.<br><br>$\\dfrac{s - 1}{s + 1} \\cdot \\dfrac{s(s + 1)}{s - 1} = s = \\sqrt{x}$.<br><br>$x = 361$: $\\sqrt{361} = 19$.<br><br><strong>პასუხი:</strong> $\\sqrt{x}$; $19$.",
    area: "algebra",
    topics: ["rational-expr"],
    grade: 8,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  // 5
  {
    question: "$R = 9$ და $r = 4$ რადიუსიანი წრეწირების საერთო გარე მხების სიგრძე $15$-ის ტოლია. იპოვეთ ამ წრეწირების ცენტრებს შორის მანძილი.",
    options: [],
    tags: [],
    solution: "საერთო გარე მხების სიგრძე: $\\sqrt{d^2 - (R - r)^2} = 15$.<br><br>$d^2 = 225 + 25 = 250$, $d = 5\\sqrt{10}$.<br><br><strong>პასუხი:</strong> $5\\sqrt{10}$.",
    area: "geometry",
    topics: ["chords-tangents"],
    grade: 8,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  // 6
  {
    question: "იპოვეთ ორი ირაციონალური რიცხვის ერთი მაინც წყვილი, რომელთა საშუალო არითმეტიკულიცა და საშუალო გეომეტრიულიც რაციონალური რიცხვია.",
    options: [],
    tags: [],
    solution: "მაგალითად, $a = 2 + \\sqrt{3}$ და $b = 2 - \\sqrt{3}$ (ორივე დადებითი და ირაციონალურია).<br><br>$\\dfrac{a + b}{2} = 2$, ხოლო $\\sqrt{ab} = \\sqrt{4 - 3} = 1$ — ორივე რაციონალურია.<br><br><strong>პასუხი:</strong> მაგ. $2 + \\sqrt{3}$ და $2 - \\sqrt{3}$.",
    area: "prob-stats",
    topics: ["statistics","means"],
    grade: 8,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  // 7
  {
    question: "ტრაპეციის ფუძეებია $7$ და $15$, ფუძესთან მდებარე კუთხეები კი $-$ $30^\\circ$-სა და $60^\\circ$-ის ტოლია. იპოვეთ ამ ტრაპეციის დიაგონალები.",
    options: [],
    tags: [],
    solution: "$A$-სთან $30°$, $D$-სთან $60°$, $AD = 15$, $BC = 7$. სიმაღლე $h$: გეგმილები $h\\sqrt{3}$ და $\\dfrac{h}{\\sqrt{3}}$, ჯამი $\\dfrac{4h}{\\sqrt{3}} = 15 - 7 = 8$, $h = 2\\sqrt{3}$; გეგმილები $6$ და $2$.<br><br>$A(0; 0)$, $D(15; 0)$, $B(6; 2\\sqrt{3})$, $C(13; 2\\sqrt{3})$.<br><br>$AC = \\sqrt{13^2 + 12} = \\sqrt{181}$, $BD = \\sqrt{9^2 + 12} = \\sqrt{93}$.<br><br><strong>პასუხი:</strong> $\\sqrt{181}$ და $\\sqrt{93}$.",
    area: "geometry",
    topics: ["trapezoid"],
    grade: 8,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  // 8
  {
    question: "მოსპეთ ირაციონალობა $\\frac{1}{\\sqrt{3} + \\sqrt{2} + 1}$ წილადის მნიშვნელში.",
    options: [],
    tags: [],
    solution: "გავამრავლოთ მრიცხველი და მნიშვნელი $(1 + \\sqrt{2} - \\sqrt{3})$-ზე: $(1 + \\sqrt{2})^2 - 3 = 2\\sqrt{2}$.<br><br>$\\dfrac{1 + \\sqrt{2} - \\sqrt{3}}{2\\sqrt{2}} = \\dfrac{\\sqrt{2} + 2 - \\sqrt{6}}{4}$.<br><br><strong>პასუხი:</strong> $\\dfrac{2 + \\sqrt{2} - \\sqrt{6}}{4}$.",
    area: "algebra",
    topics: ["square-roots"],
    grade: 8,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  // 9
  {
    question: "$ABCD$ ტრაპეციაში ჩახაზული $I$ ცენტრის მქონე წრეწირი $AB$ და $CD$ ფერდებს ეხება $K$ და $P$ წერტილებში, შესაბამისად. ცნობილია, რომ $KA = 3$, $KB = 2$, $PC = 1$ და $PD = 6$. იპოვეთ $IA \\cdot IB \\cdot IC \\cdot ID$ ნამრავლი.",
    options: [],
    tags: [],
    solution: "$AI$ და $BI$ ტრაპეციის ერთ ფერდთან მდებარე კუთხეების ბისექტრისებია, ამიტომ $∠AIB = 90°$; ანალოგიურად $∠CID = 90°$.<br><br>მართკუთხა $AIB$-ში $IK$ ჰიპოტენუზაზე დაშვებული სიმაღლეა: $r^2 = KA \\cdot KB = 6$ (ასევე $PC \\cdot PD = 6$). ფართობიდან: $IA \\cdot IB = AB \\cdot r = 5r$, $IC \\cdot ID = CD \\cdot r = 7r$.<br><br>ნამრავლი: $35r^2 = 35 \\cdot 6 = 210$.<br><br><strong>პასუხი:</strong> $210$.",
    area: "geometry",
    topics: ["trapezoid"],
    grade: 8,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  // 10
  {
    question: "დაამტკიცეთ, რომ $\\sqrt{11 - 6\\sqrt{2}}  + \\sqrt{6 - 4\\sqrt{2}}  + \\sqrt{9 - 4\\sqrt{2}}$ გამოსახულების მნიშვნელობა რაციონალური რიცხვია.",
    options: [],
    tags: [],
    solution: "$11 - 6\\sqrt{2} = (3 - \\sqrt{2})^2$, $6 - 4\\sqrt{2} = (2 - \\sqrt{2})^2$, $9 - 4\\sqrt{2} = (2\\sqrt{2} - 1)^2$.<br><br>ფრჩხილებში ყველა რიცხვი დადებითია, ამიტომ ჯამი $= (3 - \\sqrt{2}) + (2 - \\sqrt{2}) + (2\\sqrt{2} - 1) = 4$ — რაციონალური რიცხვი.<br><br><strong>პასუხი:</strong> $4$ (დამტკიცებულია).",
    area: "algebra",
    topics: ["square-roots"],
    grade: 8,
    difficulty: 3,
    type: ["proof"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  }
];
