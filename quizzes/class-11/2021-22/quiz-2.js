quizData = [
  // 1
  {
    question: "ამოხსენით $\\log_{\\sin 25^\\circ}|2x - 1| > \\log_{\\sin 25^\\circ} 3$ უტოლობა.",
    options: [],
    solution: "$0<\\sin25^\\circ<1$, ამიტომ ლოგარითმი კლებადია და უტოლობა ნიშნავს $0<|2x-1|<3$.<br><br>$-3<2x-1<3$, ანუ $-1<x<2$, და $x\\ne\\dfrac12$.<br><br><strong>პასუხი:</strong> $x\\in\\left(-1;\\dfrac12\\right)\\cup\\left(\\dfrac12;2\\right)$.",
    tags: ["ლოგარითმები", "უთოლობა"],
    area: "algebra",
    topics: ["trig-ineq","log-ineq"],
    grade: 11,
    difficulty: 2,
    type: ["solve"],
    method: ["absolute"],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // 2
  {
    question: "ამოხსენით $(x - 4)\\sqrt{\\log_3 x - 1} \\geq 0$ უტოლობა.",
    options: [],
    solution: "განსაზღვრის არე: $\\log_3x-1\\ge0$, ანუ $x\\ge3$.<br><br>$x=3$-ზე ფესვი $0$-ია — ამონახსნია. $x>3$-ზე ფესვი დადებითია, საჭიროა $x-4\\ge0$: $x\\ge4$.<br><br><strong>პასუხი:</strong> $x\\in\\{3\\}\\cup[4;+\\infty)$.",
    tags: ["ლოგარითმები", "უთოლობა", "რადიკალები"],
    area: "algebra",
    topics: ["square-roots","log-ineq"],
    grade: 11,
    difficulty: 2,
    type: ["solve"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // 3
  {
    question: "ამოხსენით $4^{\\log_2 x} + x^2 < 8$ უტოლობა.",
    options: [],
    solution: "$x>0$, და $4^{\\log_2x}=\\left(2^{\\log_2x}\\right)^2=x^2$.<br><br>$2x^2<8$, $x^2<4$, $0<x<2$.<br><br><strong>პასუხი:</strong> $x\\in(0;2)$.",
    tags: ["ლოგარითმები", "კვანტორები", "უთოლობა"],
    area: "algebra",
    topics: ["log-ineq"],
    grade: 11,
    difficulty: 2,
    type: ["solve"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // 4
  {
    question: "იპოვეთ წესიერ ექვსკუთხა პრიზმაზე შემოხაზული ცილინდრის მოცულობა, თუ პრიზმის ყველა წიბო $a$-ს ტოლია.",
    options: [],
    solution: "ცილინდრის ფუძე ექვსკუთხედზე შემოხაზული წრეა, რადიუსი ექვსკუთხედის გვერდის ტოლია: $R=a$; სიმაღლე $a$.<br><br>$V=\\pi a^2\\cdot a=\\pi a^3$.<br><br><strong>პასუხი:</strong> $\\pi a^3$.",
    tags: ["გეომეტრია", "ცილინდრი", "პრიზმა"],
    area: "solid",
    topics: ["cylinder","prism"],
    grade: 11,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // 5
  {
    question: "სფეროზე მდებარე წერტილიდან გავლებულია ამ სფეროს სამი $4$-ის ტოლი სიგრძის ქორდა. ეს ქორდები ერთმანეთთან წყვილ-წყვილად $60^\\circ$-იან კუთხეებს ქმნიან. იპოვეთ ამ სფეროს მოცულობა.",
    options: [],
    solution: "ქორდების ბოლოები $A,B,C$ და საერთო წერტილი $P$: $PA=PB=PC=4$, ყოველი ორი $60^\\circ$-ს ადგენს, ამიტომ $AB=BC=CA=4$ და $PABC$ წესიერი ტეტრაედრია $4$-ის ტოლი წიბოთი.<br><br>სფერო მასზე შემოხაზულია: $R=\\dfrac{a\\sqrt6}{4}=\\sqrt6$.<br><br>$V=\\dfrac43\\pi(\\sqrt6)^3=8\\sqrt6\\,\\pi$.<br><br><strong>პასუხი:</strong> $8\\sqrt{6}\\,\\pi$.",
    tags: ["სფერული გეომეტრია", "მოცულობა"],
    area: "solid",
    topics: ["volume-surface","sphere"],
    grade: 11,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // 6
  {
    question: "მართკუთხა საკოორდინატო სიბრტყეზე დაშტრიხეთ $\n\\begin{cases}\n\\log_{2 - x}(2 - y) > 0 \\\\\n\\log_{4 - y}(2x - 2) > 0\n\\end{cases}$ უტოლობათა სისტემის ამონახსნთა სიმრავლე.",
    options: [],
    solution: "პირველი: $2-x>0$, $2-x\\ne1$, $2-y>0$ და $\\log>0$ ნიშნავს $(1-x)(1-y)>0$. მეორე: $4-y>0$, $4-y\\ne1$, $2x-2>0$ და $(3-y)(2x-3)>0$.<br><br>$x>1$, ამიტომ პირველიდან $1-y<0$: $1<y<2$; ასევე $x<2$. მაშინ $3-y>0$, ამიტომ $2x-3>0$: $x>1{,}5$.<br><br>ამონახსნთა სიმრავლე ღია მართკუთხედია $1{,}5<x<2$, $1<y<2$ (საზღვრის გარეშე).<br><br><strong>პასუხი:</strong> $\\{(x;y):\\ 1{,}5<x<2,\\ 1<y<2\\}$.",
    tags: ["ლოგარითმული ფუნქცია", "სისტემა", "განტოლება"],
    area: "algebra",
    topics: ["log-ineq","line-circle-eq","linear-systems"],
    grade: 11,
    difficulty: 3,
    type: ["solve"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // 7
  {
    question: "წესიერი სამკუთხა პირამიდის ფუძის გვერდია $6$. ფუძის წიბოსა და მისი არაგადამკვეთი გვერდითი წიბოს შუა წერტილზე გავლებული კვეთის ფართობია $6\\sqrt{6}$. იპოვეთ პირამიდის მოცულობა.",
    options: [],
    solution: "ვთქვათ $SABC$ პირამიდაა, კვეთა გადის $AB$-ზე და $SC$-ს შუაწერტილ $M$-ზე. $MA=MB$, ამიტომ $MK$ ($K$ — $AB$-ს შუაწერტილი) კვეთის სიმაღლეა: $\\dfrac12\\cdot6\\cdot MK=6\\sqrt6$, $MK=2\\sqrt6$.<br><br>ფუძის ცენტრი $O$ სათავეში: $C(2\\sqrt3;0;0)$, $K(-\\sqrt3;0;0)$, $S(0;0;h)$, $M\\left(\\sqrt3;0;\\dfrac h2\\right)$. $MK^2=12+\\dfrac{h^2}{4}=24$, $h=4\\sqrt3$.<br><br>$V=\\dfrac13\\cdot\\dfrac{\\sqrt3}{4}\\cdot36\\cdot4\\sqrt3=36$.<br><br><strong>პასუხი:</strong> $36$.",
    tags: ["პირამიდა", "ფართობი", "მოცულობა"],
    area: "solid",
    topics: ["pyramid","volume-surface"],
    grade: 11,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // 8
  {
    question: "ამოხსენით $[(\\log_2 x)^3] + 2 \\cdot [(\\log_2 x)^2] - [\\log_2 x] = \\{\\log_2 x\\} + 2$ განტოლება ($[x]$ უდიდესი მთელი რიცხვია, რომელიც არ აღემატება $x$-ს, ხოლო $\\{x\\} = x - [x]$).",
    options: [],
    solution: "მარცხენა მხარე მთელია, ამიტომ $\\{\\log_2x\\}$ მთელია, ანუ $0$-ია: $t=\\log_2x$ მთელი რიცხვია.<br><br>$t^3+2t^2-t=2$, $(t+2)(t^2-1)=0$, $t\\in\\{-2;-1;1\\}$.<br><br>$x=\\dfrac14$, $\\dfrac12$, $2$.<br><br><strong>პასუხი:</strong> $x\\in\\left\\{\\dfrac14;\\dfrac12;2\\right\\}$.",
    tags: ["ლოგარითმები", "მთელი ნაწილი", "განტოლება"],
    area: "algebra",
    topics: ["integer-part","log-eq"],
    grade: 11,
    difficulty: 3,
    type: ["solve"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // 9
  {
    question: "$\\omega$ სიბრტყეში მოცემულია სამკუთხედი, რომლის გვერდებია $6$, $8$ და $10$. სამი სფერო წყვილ-წყვილად ეხება ერთმანეთს. აგრეთვე, სამივე სფერო ეხება $\\omega$ სიბრტყეს მოცემული სამკუთხედის წვეროებში. იპოვეთ სფეროს რადიუსები.",
    options: [],
    solution: "$r_1$ და $r_2$ რადიუსიანი სფეროები ეხება ერთმანეთს და სიბრტყეს; შეხების წერტილებს შორის მანძილი $\\sqrt{(r_1+r_2)^2-(r_1-r_2)^2}=2\\sqrt{r_1r_2}$.<br><br>$2\\sqrt{r_1r_2}=6$, $2\\sqrt{r_2r_3}=8$, $2\\sqrt{r_1r_3}=10$: $r_1r_2=9$, $r_2r_3=16$, $r_1r_3=25$. ნამრავლი $(r_1r_2r_3)^2=3600$, $r_1r_2r_3=60$.<br><br>$r_1=\\dfrac{60}{16}=\\dfrac{15}{4}$, $r_2=\\dfrac{60}{25}=\\dfrac{12}{5}$, $r_3=\\dfrac{60}{9}=\\dfrac{20}{3}$ (წვეროებში $6$ და $10$, $6$ და $8$, $8$ და $10$ გვერდებს შორის შესაბამისად).<br><br><strong>პასუხი:</strong> $\\dfrac{15}{4}$, $\\dfrac{12}{5}$ და $\\dfrac{20}{3}$.",
    tags: ["სფერული გეომეტრია", "სამკუთხედი", "რადიუსები"],
    area: "solid",
    topics: ["sphere"],
    grade: 11,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // 10
  {
    question: "იპოვეთ $a$ პარამეტრის ყველა მნიშვნელობა, რომელთათვისაც $1 + \\log_5(x^2 + 1) \\geq \\log_5(ax^2 + 4x + a)$ უტოლობა სამართლიანია ნებისმიერი $x$-სთვის.",
    options: [],
    solution: "$1+\\log_5(x^2+1)=\\log_5(5x^2+5)$. ყველა $x$-ზე საჭიროა: $ax^2+4x+a>0$ და $5x^2+5\\ge ax^2+4x+a$.<br><br>პირველი: $a>0$ და $16-4a^2<0$, ანუ $a>2$.<br><br>მეორე: $(5-a)x^2-4x+(5-a)\\ge0$ ყველა $x$-ზე: $5-a>0$ და $16-4(5-a)^2\\le0$, ანუ $5-a\\ge2$, $a\\le3$.<br><br><strong>პასუხი:</strong> $a\\in(2;3]$.",
    tags: ["ლოგარითმული უთოლობა", "პარამეტრები"],
    area: "algebra",
    topics: ["log-ineq"],
    grade: 11,
    difficulty: 3,
    type: ["solve"],
    method: ["parameter"],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  }
];
