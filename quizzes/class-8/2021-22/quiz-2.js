// საწერია
quizData = [
  // 1
  {
    question: "ცნობილია, რომ $3 \\leq m \\leq 7$ და $5 \\leq n \\leq 8$. შეაფასეთ $2m − 3n$ და $\\frac{5m + 7n}{mn}$ გამოსახულებების მნიშვნელობები.",
    options: [],
    solution: "$6\\le2m\\le14$ და $-24\\le-3n\\le-15$. შევკრიბოთ: $-18\\le2m-3n\\le-1$.<br><br>$\\dfrac{5m+7n}{mn}=\\dfrac{5}{n}+\\dfrac{7}{m}$. $\\dfrac{5}{8}\\le\\dfrac{5}{n}\\le1$ და $1\\le\\dfrac{7}{m}\\le\\dfrac{7}{3}$, ამიტომ $\\dfrac{13}{8}\\le\\dfrac{5}{n}+\\dfrac{7}{m}\\le\\dfrac{10}{3}$.<br><br><strong>პასუხი:</strong> $-18\\le2m-3n\\le-1$; $\\dfrac{13}{8}\\le\\dfrac{5m+7n}{mn}\\le\\dfrac{10}{3}$.",
    tags: [],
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
    solution: "აღვნიშნოთ $u=\\dfrac{1}{2x+1}$, $v=\\dfrac{1}{2x+5}$: $3u^2-7uv+4v^2=0$, ანუ $(u-v)(3u-4v)=0$.<br><br>$u=v$ ნიშნავს $2x+1=2x+5$ — შეუძლებელია. $3u=4v$: $3(2x+5)=4(2x+1)$, $6x+15=8x+4$, $x=5{,}5$.<br><br>$x=5{,}5$-ზე მნიშვნელები $0$ არ არის.<br><br><strong>პასუხი:</strong> $x=5{,}5$.",
    tags: [],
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
    solution: "გავამრავლოთ $6$-ზე: $2(4x+1)-3(19-x)>6x$.<br><br>$8x+2-57+3x>6x$, $5x>55$, $x>11$.<br><br><strong>პასუხი:</strong> $x\\in(11;+\\infty)$.",
    tags: [],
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
    solution: "მარჯვენა მხარე არაუარყოფითი უნდა იყოს: $2x+9\\ge0$, $x\\ge-4{,}5$.<br><br>$5x+7=2x+9$: $x=\\dfrac{2}{3}$; $5x+7=-(2x+9)$: $7x=-16$, $x=-\\dfrac{16}{7}$.<br><br>ორივე აკმაყოფილებს $x\\ge-4{,}5$ პირობას.<br><br><strong>პასუხი:</strong> $x=\\dfrac{2}{3}$ ან $x=-\\dfrac{16}{7}$.",
    tags: [],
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
    solution: "სასაზღვრო წრფეები: $y=2x-3$, $x+y=9$, $y=\\dfrac{x+3}{5}$. მათი გადაკვეთის წერტილები: $(2;1)$, $(4;5)$, $(7;2)$.<br><br>შიგა წერტილი, მაგალითად $(4;3)$, აკმაყოფილებს სამივე უტოლობას ($3\\le5$, $7\\le9$, $11\\ge3$), ამიტომ ამონახსნთა სიმრავლე ამ სამკუთხედია.<br><br><strong>პასუხი:</strong> სამკუთხედი წვეროებით $(2;1)$, $(4;5)$, $(7;2)$, საზღვრის ჩათვლით.",
    tags: [],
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
    solution: "პირველი ორი უტოლობიდან $x>\\max(a;2)$, მესამიდან $x<a+3$.<br><br>სიმრავლე ცარიელია, როცა $\\max(a;2)\\ge a+3$. $a\\ge a+3$ შეუძლებელია, ამიტომ საჭიროა $2\\ge a+3$, ანუ $a\\le-1$.<br><br><strong>პასუხი:</strong> $a\\le-1$.",
    tags: [],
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
    solution: "$MN$ არის $ABC$-ს შუახაზი: $MN=\\dfrac{AB}{2}=15$. $KP$ არის $AOB$-ს შუახაზი: $KP=\\dfrac{AB}{2}=15$.<br><br>$KM$ არის $AOC$-ს შუახაზი: $KM=\\dfrac{OC}{2}$, ანალოგიურად $PN=\\dfrac{OC}{2}$.<br><br>$C$-დან გავლებული მედიანა ჰიპოტენუზის ნახევარია, $15$, ხოლო $OC$ მისი $\\dfrac{2}{3}$: $OC=10$, $KM=PN=5$.<br><br>პერიმეტრი: $15+15+5+5=40$.<br><br><strong>პასუხი:</strong> $40$.",
    tags: [],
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
    solution: "ვთქვათ $AN=4t$, $NC=9t$, $BM=2s$, $MC=7s$.<br><br>$M$-ზე გავავლოთ $MK\\parallel BN$ ($K\\in AC$). $NK:KC=BM:MC=2:7$, ამიტომ $NK=2t$. $AMK$ სამკუთხედში $ON\\parallel MK$: $AO:OM=AN:NK=4:2=2:1$.<br><br>$N$-ზე გავავლოთ $NL\\parallel AM$ ($L\\in BC$). $ML:LC=AN:NC=4:9$, ამიტომ $ML=\\dfrac{4}{13}\\cdot7s=\\dfrac{28s}{13}$. $BNL$ სამკუთხედში $OM\\parallel NL$: $BO:ON=BM:ML=2s:\\dfrac{28s}{13}=13:14$.<br><br><strong>პასუხი:</strong> $AO:OM=2:1$, $BO:ON=13:14$.",
    tags: [],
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
    solution: "შიგა ნაწილი $R$-ია, გარე $2R$, მთელი მკვეთი $3R$.<br><br>წერტილის ხარისხი წრეწირის მიმართ: $2R\\cdot3R=d^2-R^2$, ანუ $6R^2=7-R^2$.<br><br>$7R^2=7$, $R=1$.<br><br><strong>პასუხი:</strong> $1$.",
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

  // 10
  {
    question: "ტრაპეციის ფუძეების სიგრძეებია $3$ და $12$ და ერთ-ერთი დიაგონალის სიგრძეა $6$. ცნობილია, რომ ამ ტრაპეციაში ჩაიხაზება წრეწირი. იპოვეთ ამ ტრაპეციაში ჩახაზული წრეწირის რადიუსი.",
    options: [],
    solution: "წრეწირი ჩაიხაზება, ამიტომ ფერდების ჯამი $3+12=15$. ვთქვათ $AD=12$, $BC=3$, $AB=a$, $AB$-ს გეგმილი $AD$-ზე $x$, მაშინ $CD$-ს გეგმილი $9-x$; $AC=6$.<br><br>$AC^2=(x+3)^2+h^2$ და $h^2=a^2-x^2$, ამიტომ $36=6x+9+a^2$, $a^2=27-6x$.<br><br>$CD^2-AB^2=(9-x)^2-x^2$: $(15-a)^2-a^2=81-18x$, $225-30a=81-18x$, $a=\\dfrac{24+3x}{5}$.<br><br>$(24+3x)^2=25(27-6x)$, $9x^2+294x-99=0$, $3x^2+98x-33=0$, $x=\\dfrac{1}{3}$. მაშინ $a=5$, $CD=10$, $h^2=25-\\dfrac{1}{9}=\\dfrac{224}{9}$, $h=\\dfrac{4\\sqrt{14}}{3}$.<br><br>ჩახაზული წრეწირის დიამეტრი სიმაღლის ტოლია: $r=\\dfrac{h}{2}=\\dfrac{2\\sqrt{14}}{3}$.<br><br><strong>პასუხი:</strong> $\\dfrac{2\\sqrt{14}}{3}$.",
    tags: [],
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
