// საწერია
quizData = [
  // 1
  {
    question: "იპოვეთ $a + b$, თუ $a = 0{,}(199)$ და $b = 0{,}(800)$.",
    options: [],
    solution: "$a=\\dfrac{199}{999}$, $b=\\dfrac{800}{999}$.<br><br>$a+b=\\dfrac{999}{999}=1$.<br><br><strong>პასუხი:</strong> $1$.",
    tags: [],
    area: "algebra",
    topics: ["fractions"],
    grade: 8,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  // 2
  {
    question: "ამოხსენით $\\sqrt{2x + 3} < 4$ უტოლობა.",
    options: [],
    solution: "ფესვი განსაზღვრულია, როცა $2x+3\\ge0$, ანუ $x\\ge-1{,}5$.<br><br>ორივე მხარე არაუარყოფითია, ავიყვანოთ კვადრატში: $2x+3<16$, $x<6{,}5$.<br><br><strong>პასუხი:</strong> $x\\in[-1{,}5;\\,6{,}5)$.",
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

  // 3
  {
    question: "გამოთვალეთ $\\operatorname{tg}30^\\circ + \\operatorname{tg}60^\\circ + \\cos45^\\circ$.",
    options: [],
    solution: "$\\operatorname{tg}30^\\circ=\\dfrac{\\sqrt3}{3}$, $\\operatorname{tg}60^\\circ=\\sqrt3$, $\\cos45^\\circ=\\dfrac{\\sqrt2}{2}$.<br><br>ჯამი: $\\dfrac{\\sqrt3}{3}+\\sqrt3+\\dfrac{\\sqrt2}{2}=\\dfrac{4\\sqrt3}{3}+\\dfrac{\\sqrt2}{2}$.<br><br><strong>პასუხი:</strong> $\\dfrac{4\\sqrt3}{3}+\\dfrac{\\sqrt2}{2}$.",
    tags: [],
    area: "geometry",
    topics: ["acute-trig"],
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
    solution: "$\\dfrac{\\sqrt x+1}{\\sqrt x-1}-\\dfrac{4\\sqrt x}{x-1}=\\dfrac{(\\sqrt x+1)^2-4\\sqrt x}{x-1}=\\dfrac{(\\sqrt x-1)^2}{(\\sqrt x-1)(\\sqrt x+1)}=\\dfrac{\\sqrt x-1}{\\sqrt x+1}$.<br><br>$\\dfrac{x+\\sqrt x}{\\sqrt x-1}=\\dfrac{\\sqrt x(\\sqrt x+1)}{\\sqrt x-1}$, ამიტომ ნამრავლი $\\sqrt x$-ია.<br><br>$x=361$: $\\sqrt{361}=19$.<br><br><strong>პასუხი:</strong> $\\sqrt x$; $19$.",
    tags: [],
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
    solution: "საერთო გარე მხების სიგრძე: $L^2=d^2-(R-r)^2$.<br><br>$225=d^2-25$, $d^2=250$, $d=5\\sqrt{10}$.<br><br><strong>პასუხი:</strong> $5\\sqrt{10}$.",
    tags: [],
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
    solution: "ავიღოთ $2+\\sqrt3$ და $2-\\sqrt3$ — ორივე ირაციონალური და დადებითია.<br><br>საშუალო არითმეტიკული: $\\dfrac{(2+\\sqrt3)+(2-\\sqrt3)}{2}=2$. ნამრავლი: $4-3=1$, საშუალო გეომეტრიული $\\sqrt1=1$.<br><br><strong>პასუხი:</strong> მაგალითად, $2+\\sqrt3$ და $2-\\sqrt3$.",
    tags: [],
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
    solution: "ფერდების გეგმილების ჯამი დიდ ფუძეზე $15-7=8$. სიმაღლით $h$: $h\\sqrt3+\\dfrac{h}{\\sqrt3}=8$, $\\dfrac{4h}{\\sqrt3}=8$, $h=2\\sqrt3$; გეგმილებია $6$ ($30^\\circ$-იან კუთხესთან) და $2$ ($60^\\circ$-იანთან).<br><br>$A(0;0)$, $D(15;0)$, $B(6;2\\sqrt3)$, $C(13;2\\sqrt3)$.<br><br>$AC=\\sqrt{13^2+12}=\\sqrt{181}$, $BD=\\sqrt{9^2+12}=\\sqrt{93}$.<br><br><strong>პასუხი:</strong> $\\sqrt{181}$ და $\\sqrt{93}$.",
    tags: [],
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
    solution: "გავამრავლოთ მრიცხველიც და მნიშვნელიც $(1+\\sqrt2)-\\sqrt3$-ზე: მნიშვნელი $(1+\\sqrt2)^2-3=2\\sqrt2$.<br><br>$\\dfrac{1+\\sqrt2-\\sqrt3}{2\\sqrt2}=\\dfrac{\\sqrt2+2-\\sqrt6}{4}$.<br><br><strong>პასუხი:</strong> $\\dfrac{2+\\sqrt2-\\sqrt6}{4}$.",
    tags: [],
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
    solution: "ტრაპეციაში ფერდთან მდებარე კუთხეების ჯამი $180^\\circ$-ია, ხოლო $AI$ და $BI$ ბისექტრისებია, ამიტომ $\\angle AIB=90^\\circ$. ანალოგიურად $\\angle CID=90^\\circ$.<br><br>$IK$ არის $AIB$ მართკუთხა სამკუთხედის სიმაღლე: $r^2=IK^2=AK\\cdot KB=6$ (ასევე $PC\\cdot PD=6$).<br><br>ფართობის ორი ჩაწერიდან: $IA\\cdot IB=AB\\cdot IK=5\\sqrt6$, $IC\\cdot ID=CD\\cdot IP=7\\sqrt6$.<br><br>ნამრავლი: $5\\sqrt6\\cdot7\\sqrt6=210$.<br><br><strong>პასუხი:</strong> $210$.",
    tags: [],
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
    solution: "$11-6\\sqrt2=(3-\\sqrt2)^2$, $6-4\\sqrt2=(2-\\sqrt2)^2$, $9-4\\sqrt2=(2\\sqrt2-1)^2$.<br><br>$3-\\sqrt2$, $2-\\sqrt2$ და $2\\sqrt2-1$ დადებითია, ამიტომ ფესვები მათი ტოლია.<br><br>ჯამი: $(3-\\sqrt2)+(2-\\sqrt2)+(2\\sqrt2-1)=4$ — რაციონალური რიცხვი.<br><br><strong>პასუხი:</strong> გამოსახულება $4$-ის ტოლია.",
    tags: [],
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
