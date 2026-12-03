quizData = [
  // 1
  {
    question: "ამოხსენით $4 \\sin x = 5 \\cos x$ განტოლება.",
    options: [],
    solution: "$\\cos x=0$ ფესვი არ არის (მაშინ $\\sin x=\\pm1$ და $4\\sin x\\ne0$). გავყოთ $\\cos x$-ზე: $\\operatorname{tg}x=\\dfrac54$.<br><br>$x=\\operatorname{arctg}\\dfrac54+\\pi n$, $n\\in\\mathbb Z$.<br><br><strong>პასუხი:</strong> $x=\\operatorname{arctg}\\dfrac{5}{4}+\\pi n,\\ n\\in\\mathbb{Z}$.",
    tags: [],
    area: "algebra",
    topics: ["trig-eq"],
    grade: 10,
    difficulty: 2,
    type: ["solve"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // 2
  {
    question: "გამოთვალეთ $\\cos (\\arcsin \\frac{1}{3}) - \\operatorname{arctg}(-\\sqrt{3}) + \\operatorname{arcctg} \\sqrt{3}$.",
    options: [],
    solution: "$\\cos\\left(\\arcsin\\dfrac13\\right)=\\sqrt{1-\\dfrac19}=\\dfrac{2\\sqrt2}{3}$ (არქსინუსი $\\left[-\\dfrac{\\pi}{2};\\dfrac{\\pi}{2}\\right]$-შია, კოსინუსი დადებითია).<br><br>$\\operatorname{arctg}(-\\sqrt3)=-\\dfrac{\\pi}{3}$, $\\operatorname{arcctg}\\sqrt3=\\dfrac{\\pi}{6}$.<br><br>$\\dfrac{2\\sqrt2}{3}+\\dfrac{\\pi}{3}+\\dfrac{\\pi}{6}=\\dfrac{2\\sqrt2}{3}+\\dfrac{\\pi}{2}$.<br><br><strong>პასუხი:</strong> $\\dfrac{2\\sqrt{2}}{3}+\\dfrac{\\pi}{2}$.",
    tags: [],
    area: "algebra",
    topics: ["inverse-trig"],
    grade: 10,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // 3
  {
    question: "ამოხსენით $\\begin{cases} \\sin x + \\cos y = \\frac{1}{3} \\\\ \\sin x - \\cos y = \\frac{1}{2} \\end{cases}$ განტოლებათა სისტემა.",
    options: [],
    solution: "შევკრიბოთ და გამოვაკლოთ: $\\sin x=\\dfrac{5}{12}$, $\\cos y=-\\dfrac{1}{12}$.<br><br>$x=(-1)^n\\arcsin\\dfrac{5}{12}+\\pi n$, $y=\\pm\\arccos\\left(-\\dfrac{1}{12}\\right)+2\\pi k$, $n,k\\in\\mathbb Z$.<br><br><strong>პასუხი:</strong> $x=(-1)^n\\arcsin\\dfrac{5}{12}+\\pi n$, $y=\\pm\\left(\\pi-\\arccos\\dfrac{1}{12}\\right)+2\\pi k$, $n,k\\in\\mathbb{Z}$.",
    tags: [],
    area: "algebra",
    topics: ["trig-eq","linear-systems"],
    grade: 10,
    difficulty: 2,
    type: ["solve"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // 4
  {
    question: "იპოვეთ $a$ პარამეტრის ყველა მნიშვნელობა, თუ ცნობილია, რომ $\\sin 2x + a \\cdot \\cos 2x$ გამოსახულების უდიდესი მნიშვნელობა $2$-ის ტოლია.",
    options: [],
    solution: "$\\sin2x+a\\cos2x=\\sqrt{1+a^2}\\sin(2x+\\varphi)$, სადაც $\\varphi$ დამხმარე კუთხეა. უდიდესი მნიშვნელობა $\\sqrt{1+a^2}$-ია.<br><br>$\\sqrt{1+a^2}=2$, $a^2=3$, $a=\\pm\\sqrt3$.<br><br><strong>პასუხი:</strong> $a=\\pm\\sqrt{3}$.",
    tags: [],
    area: "algebra",
    topics: ["max-min","sum-formulas"],
    grade: 10,
    difficulty: 2,
    type: ["compute"],
    method: ["parameter"],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // 5
  {
    question: "ამოხსენით $\\cos(\\pi x) \\cdot \\sqrt{-x^2 - x + 6} = 0$ განტოლება.",
    options: [],
    solution: "განსაზღვრის არე: $-x^2-x+6\\ge0$, ანუ $x^2+x-6\\le0$, $-3\\le x\\le2$.<br><br>ფესვი ნულდება $x=-3$ და $x=2$-ზე. $\\cos\\pi x=0$: $x=\\dfrac12+n$, ამ შუალედში $-2{,}5;\\ -1{,}5;\\ -0{,}5;\\ 0{,}5;\\ 1{,}5$.<br><br><strong>პასუხი:</strong> $x\\in\\{-3;\\,-2{,}5;\\,-1{,}5;\\,-0{,}5;\\,0{,}5;\\,1{,}5;\\,2\\}$.",
    tags: [],
    area: "algebra",
    topics: ["trig-eq"],
    grade: 10,
    difficulty: 2,
    type: ["solve"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // 6
  {
    question: "იპოვეთ $x$, $y$, $z$ ცვლადების ყველა სამეული, რომლებიც აკმაყოფილებენ $x^2 + (y - 1)^2 + \\sin z + 1 = 0$ და $2x + y + 2z = 1 + 11\\pi$ ტოლობებს.",
    options: [],
    solution: "$x^2+(y-1)^2=-(1+\\sin z)$. მარცხენა მხარე $\\ge0$, მარჯვენა $\\le0$, ამიტომ ორივე $0$-ია: $x=0$, $y=1$, $\\sin z=-1$.<br><br>მეორე ტოლობიდან $1+2z=1+11\\pi$, $z=\\dfrac{11\\pi}{2}$. შემოწმება: $\\sin\\dfrac{11\\pi}{2}=\\sin\\dfrac{3\\pi}{2}=-1$.<br><br><strong>პასუხი:</strong> $\\left(0;\\,1;\\,\\dfrac{11\\pi}{2}\\right)$.",
    tags: [],
    area: "algebra",
    topics: ["trig-eq"],
    grade: 10,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // 7
  {
    question: "მართკუთხა პარალელეპიპედის დიაგონალი მისი ფუძის სიბრტყესთან ქმნის $45°$-იან კუთხეს. ფუძის გვერდებია $12$ და $16$. იპოვეთ პარალელეპიპედის გვერდითი ზედაპირის ფართობი.",
    options: [],
    solution: "ფუძის დიაგონალი $\\sqrt{144+256}=20$. დიაგონალი ფუძესთან $45^\\circ$-ს ადგენს, ამიტომ სიმაღლე ფუძის დიაგონალის ტოლია: $h=20$.<br><br>$S_{\\text{გვ}}=P\\cdot h=2(12+16)\\cdot20=1120$.<br><br><strong>პასუხი:</strong> $1120$.",
    tags: [],
    area: "solid",
    topics: ["prism"],
    grade: 10,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // 8
  {
    question: "მართკუთხა პარალელეპიპედის დიაგონალი $7$ სმ-ია, ხოლო გვერდითი წახნაგების დიაგონალებია $2\\sqrt{6}$ სმ და $\\sqrt{33}$ სმ. იპოვეთ პარალელეპიპედის ზედაპირის ფართობი.",
    options: [],
    solution: "ვთქვათ წიბოებია $a$, $b$ (ფუძე) და $c$ (სიმაღლე): $a^2+b^2+c^2=49$, $a^2+c^2=24$, $b^2+c^2=33$.<br><br>ბოლო ორის ჯამი: $49+c^2=57$, $c^2=8$, ამიტომ $a^2=16$, $b^2=25$: $a=4$, $b=5$, $c=2\\sqrt2$.<br><br>$S=2(ab+ac+bc)=2(20+8\\sqrt2+10\\sqrt2)=40+36\\sqrt2$ სმ$^2$.<br><br><strong>პასუხი:</strong> $40+36\\sqrt{2}$ სმ$^2$.",
    tags: [],
    area: "solid",
    topics: ["prism"],
    grade: 10,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // 9
  {
    question: "პარალელეპიპედის წახნაგები ტოლი რომბებია $2\\sqrt{2}$-ის ტოლი გვერდითა და $60°$-იანი კუთხით. იპოვეთ პარალელეპიპედის სიმაღლე.",
    options: [],
    solution: "ერთ-ერთ წვეროსთან სამი წიბო წყვილ-წყვილად $60^\\circ$-ს ადგენს (სხვა განლაგებისას პარალელეპიპედი გადაგვარდება). ვექტორები $\\vec u,\\vec v,\\vec w$, $|\\cdot|=a=2\\sqrt2$, ყოველი ორის სკალარული ნამრავლი $\\dfrac{a^2}{2}$.<br><br>მოცულობა: $V=a^3\\sqrt{1-3\\cdot\\dfrac14+2\\cdot\\dfrac18}=\\dfrac{a^3}{\\sqrt2}$. ფუძის ფართობი $a^2\\sin60^\\circ=\\dfrac{\\sqrt3}{2}a^2$.<br><br>$h=\\dfrac{V}{S}=\\dfrac{2a}{\\sqrt6}=\\dfrac{4\\sqrt2}{\\sqrt6}=\\dfrac{4\\sqrt3}{3}$.<br><br><strong>პასუხი:</strong> $\\dfrac{4\\sqrt{3}}{3}$.",
    tags: [],
    area: "solid",
    topics: ["prism","rhombus-rect-sq"],
    grade: 10,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // 10
  {
    question: "$ABCA_1B_1C_1$ წესიერ სამკუთხა პრიზმის ფუძეში ძევს $ABC$ ტოლგვერდა სამკუთხედი $8$-ის ტოლი გვერდით. იპოვეთ პრიზმის გვერდითი ზედაპირის ფართობი, თუ $AB_1$ და $CA_1$ წრფეები მართობულია.",
    options: [],
    solution: "$A(0;0;0)$, $B(8;0;0)$, $C(4;4\\sqrt3;0)$, $A_1(0;0;h)$, $B_1(8;0;h)$.<br><br>$\\vec{AB_1}=(8;0;h)$, $\\vec{CA_1}=(-4;-4\\sqrt3;h)$. მართობულობა: $-32+h^2=0$, $h=4\\sqrt2$.<br><br>$S_{\\text{გვ}}=3\\cdot8\\cdot4\\sqrt2=96\\sqrt2$.<br><br><strong>პასუხი:</strong> $96\\sqrt{2}$.",
    tags: [],
    area: "prob-stats",
    topics: ["combinatorics","prism","isosceles"],
    grade: 10,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  }
];
