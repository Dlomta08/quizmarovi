// saweria
quizData = [
  // 1
  {
    question: "ამოხსენით $\\begin{cases} 3(x − y) − 2(x − y)^2 = −2 \\\\ 2x + 7y = −5 \\end{cases}$ განტოლებათა სისტემა.",
    options: [],
    solution: "$t=x-y$: $3t-2t^2=-2$, $2t^2-3t-2=0$, $t=2$ ან $t=-\\dfrac12$.<br><br>$t=2$: $x=y+2$, $2y+4+7y=-5$, $y=-1$, $x=1$.<br><br>$t=-\\dfrac12$: $x=y-\\dfrac12$, $9y-1=-5$, $y=-\\dfrac49$, $x=-\\dfrac{17}{18}$.<br><br><strong>პასუხი:</strong> $(1;-1)$ და $\\left(-\\dfrac{17}{18};-\\dfrac{4}{9}\\right)$.",
    tags: [],
    area: "algebra",
    topics: ["special-products","linear-systems"],
    grade: 8,
    difficulty: 2,
    type: ["solve"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  // 2
  {
    question: "იპოვეთ $x^3 + 5x^2 − 2x − 24 = 0$ განტოლების ფესვები.",
    options: [],
    solution: "$x=2$ ფესვია: $8+20-4-24=0$. გავყოთ $x-2$-ზე: $x^3+5x^2-2x-24=(x-2)(x^2+7x+12)$.<br><br>$x^2+7x+12=(x+3)(x+4)$.<br><br><strong>პასუხი:</strong> $2$, $-3$, $-4$.",
    tags: [],
    area: "algebra",
    topics: ["quadratic-eq"],
    grade: 8,
    difficulty: 2,
    type: ["solve"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  // 3
  {
    question: "$k$-ს რა მნიშვნელობებისთვის აქვს $\\begin{cases} 25x + y = −3 \\\\ y − kx^2 = −5x + 1 \\end{cases}$ განტოლებათა სისტემას ერთი ამონახსნი?",
    options: [],
    solution: "პირველიდან $y=-3-25x$; ჩავსვათ: $-3-25x-kx^2=-5x+1$, ანუ $kx^2+20x+4=0$.<br><br>$k=0$: $x=-\\dfrac15$ — ერთი ამონახსნი. $k\\ne0$: ერთი ამონახსნი, როცა $\\dfrac D4=100-4k=0$, $k=25$.<br><br><strong>პასუხი:</strong> $k=0$ ან $k=25$.",
    tags: [],
    area: "algebra",
    topics: ["nonlinear-systems","linear-systems"],
    grade: 8,
    difficulty: 2,
    type: ["solve"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  // 4
  {
    question: "იპოვეთ $P(x) = 8x^3 + 2x^2 + 3x − 1$ მრავალწევრის $T(x) = 2x + 1$ ორწევრზე გაყოფით მიღებული ნაშთი.",
    options: [],
    solution: "ბეზუს თეორემით ნაშთი $P\\left(-\\dfrac12\\right)$-ია (გამყოფის ფესვი $-\\dfrac12$).<br><br>$8\\cdot\\left(-\\dfrac18\\right)+2\\cdot\\dfrac14+3\\cdot\\left(-\\dfrac12\\right)-1=-1+0{,}5-1{,}5-1=-3$.<br><br><strong>პასუხი:</strong> $-3$.",
    tags: [],
    area: "algebra",
    topics: ["divisibility","polynomials"],
    grade: 8,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  // 5
  {
    question: "ამოხსენით $|x^2 + 2x − 4| = −2x − 6$ განტოლება.",
    options: [],
    solution: "საჭიროა $-2x-6\\ge0$, ანუ $x\\le-3$.<br><br>$x^2+2x-4=-2x-6$: $x^2+4x+2=0$, $x=-2\\pm\\sqrt2$; პირობას აკმაყოფილებს $-2-\\sqrt2\\approx-3{,}41$.<br><br>$x^2+2x-4=2x+6$: $x^2=10$, $x=\\pm\\sqrt{10}$; პირობას აკმაყოფილებს $-\\sqrt{10}\\approx-3{,}16$.<br><br><strong>პასუხი:</strong> $x=-2-\\sqrt{2}$ და $x=-\\sqrt{10}$.",
    tags: [],
    area: "algebra",
    topics: ["abs-eq","quadratic-eq"],
    grade: 8,
    difficulty: 2,
    type: ["solve"],
    method: ["absolute"],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  // 6
  {
    question: "ორ ქალაქს შორის $480$კმ-ს სამგზავრო მატარებელი $4$ საათით სწრაფად გადის, ვიდრე საბარგო. თუ სამგზავრო მატარებლის სიჩქარეს $8$კმ/სთ-ით, ხოლო საბარგო მატარებლის სიჩქარეს $2$კმ/სთ-ით გავადიდებთ, მაშინ სამგზავრო მატარებელი მთელ მანძილს $5$ საათით ჩქარა გაივლის. იპოვეთ თითოეული მატარებლის სიჩქარე.",
    options: [],
    solution: "საბარგოს სიჩქარე $u$, სამგზავროსი $v$: $\\dfrac{480}{u}-\\dfrac{480}{v}=4$ და $\\dfrac{480}{u+2}-\\dfrac{480}{v+8}=5$.<br><br>პირველიდან $v=\\dfrac{120u}{120-u}$. ჩასმის შემდეგ მეორე მიიყვანება $u^2+110u-4200=0$-მდე, $u=30$ (მეორე ფესვი უარყოფითია), $v=40$.<br><br>შემოწმება: $16-12=4$, $15-10=5$.<br><br><strong>პასუხი:</strong> სამგზავრო $40$ კმ/სთ, საბარგო $30$ კმ/სთ.",
    tags: [],
    area: "algebra",
    topics: ["word-problems"],
    grade: 8,
    difficulty: 3,
    type: ["word"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  // 7
  {
    question: "ტოლფერდა ტრაპეციის დიაგონალი ფერდის მართობულია და ფუძესთან $30^\\circ$-იან კუთხეს ადგენს. იპოვეთ ტრაპეციის სიმაღლე, თუ ტრაპეციაზე შემოხაზული წრეწირის რადიუსი $10$ სმ-ია.",
    options: [],
    solution: "$\\angle ACD=90^\\circ$, ამიტომ $A$, $C$, $D$ წერტილებზე გამავალი (ტრაპეციაზე შემოხაზული) წრეწირის დიამეტრია $AD=20$.<br><br>$AC=AD\\cos30^\\circ=10\\sqrt3$, სიმაღლე $AC\\sin30^\\circ=5\\sqrt3$.<br><br><strong>პასუხი:</strong> $5\\sqrt{3}$ სმ.",
    tags: [],
    area: "geometry",
    topics: ["trapezoid","isosceles","inscribed-circum"],
    grade: 8,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  // 8
  {
    question: "$ABCD$ ($AD \\parallel BC$) ტრაპეციაში $AB = 5\\text{სმ}$, $BC = 9\\text{სმ}$, $AD = 16\\text{სმ}$, $\\cos\\angle A = \\frac{1}{7}$. იპოვეთ $CD$ გვერდის სიგრძე.",
    options: [],
    solution: "$\\sin A=\\sqrt{1-\\dfrac1{49}}=\\dfrac{4\\sqrt3}{7}$. სიმაღლე $h=5\\cdot\\dfrac{4\\sqrt3}{7}=\\dfrac{20\\sqrt3}{7}$, $B$-ს გეგმილი $A$-დან $\\dfrac57$-ზეა.<br><br>$C$-ს გეგმილი $D$-დან დაშორებულია $16-9-\\dfrac57=\\dfrac{44}{7}$-ით.<br><br>$CD^2=\\dfrac{44^2+1200}{49}=\\dfrac{3136}{49}=64$, $CD=8$.<br><br><strong>პასუხი:</strong> $8$ სმ.",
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

  // 9
  {
    question: "$ABC$ სამკუთხედში $AB = 4$, $AC = 2$ და $BC = 3$. $B$ წერტილზე გავლებულია წრფე, რომელიც პარალელურია $AC$ გვერდის და $AK$ ბისექტრისის გაგრძელებას კვეთს $M$ წერტილში. იპოვეთ $KM$ მონაკვეთის სიგრძე.",
    options: [],
    solution: "ბისექტრისის თვისება: $\\dfrac{BK}{KC}=\\dfrac{AB}{AC}=2$, $BK=2$, $KC=1$. $AK^2=AB\\cdot AC-BK\\cdot KC=8-2=6$.<br><br>$BM\\parallel AC$, ამიტომ $KBM\\sim KCA$: $\\dfrac{KM}{KA}=\\dfrac{BK}{KC}=2$.<br><br>$KM=2\\sqrt6$.<br><br><strong>პასუხი:</strong> $2\\sqrt{6}$.",
    tags: [],
    area: "geometry",
    topics: ["cevians"],
    grade: 8,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  // 10
  {
    question: "$ABC$ სამკუთხედში $\\angle A = \\alpha$, $\\angle B = \\beta$. $AB$ გვერდზე აღებულია $D$ წერტილი ისე, რომ $CD$ არის $ABC$ სამკუთხედის ბისექტრისა, $D$ წერტილიდან გავლებულია $BC$-ს პარალელური $DM$ მონაკვეთი, $M \\in AC$. იპოვეთ $CM$-ის სიგრძე, თუ ცნობილია, რომ $AM = 2$.",
    options: [],
    solution: "$DM\\parallel BC$, ამიტომ $\\angle MDC=\\angle DCB=\\angle DCM$ — $MDC$ ტოლფერდაა: $CM=DM$.<br><br>$ADM\\sim ABC$: $\\dfrac{DM}{AM}=\\dfrac{BC}{AC}=\\dfrac{\\sin\\alpha}{\\sin\\beta}$ (სინუსების თეორემა).<br><br>$CM=DM=\\dfrac{2\\sin\\alpha}{\\sin\\beta}$.<br><br><strong>პასუხი:</strong> $CM=\\dfrac{2\\sin\\alpha}{\\sin\\beta}$.",
    tags: [],
    area: "geometry",
    topics: ["cevians"],
    grade: 8,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  }
];
