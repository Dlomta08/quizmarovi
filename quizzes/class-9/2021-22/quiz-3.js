quizData = [
  // 1
  {
    question: "დაწერეთ $y = \\sqrt{x - 2}, \\ x \\geq 4$ ფუნქციის შექცეული ფუნქციის განტოლება.",
    options: [],
    tags: [],
    solution: "$x \\ge 4$-ზე $y \\ge \\sqrt{2}$. $y^2 = x - 2$, $x = y^2 + 2$. ცვლადები გავცვალოთ.<br><br><strong>პასუხი:</strong> $y = x^2 + 2$, $x \\ge \\sqrt{2}$.",
    area: "algebra",
    topics: ["function-basics"],
    grade: 9,
    difficulty: 2,
    type: ["solve"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // 2
  {
    question: "გაამარტივეთ და იპოვეთ გამოსახულების მნიშვნელობა, თუ $x = 16; \\, y = \\frac{1}{4}$:\n$$\n\\frac{x - y}{x^{3/4} - x^{1/2} \\cdot y^{1/4}} \\cdot\n\\frac{x^{1/2}y^{1/4} + x^{1/4} \\cdot y^{1/2}}{x^{1/2} + y^{1/2}} \\cdot\n\\frac{x^{1/2}y^{-1/4}}{x^{1/2} + 2x^{1/4} \\cdot y^{1/4} + y^{1/2}}\n$$",
    options: [],
    tags: [],
    solution: "$u = x^{1/4}$, $v = y^{1/4}$. პირველი წილადი: $\\dfrac{(u - v)(u + v)(u^2 + v^2)}{u^2(u - v)} = \\dfrac{(u + v)(u^2 + v^2)}{u^2}$; მეორე: $\\dfrac{uv(u + v)}{u^2 + v^2}$; მესამე: $\\dfrac{u^2/v}{(u + v)^2}$.<br><br>ნამრავლი: $u = x^{1/4}$. $x = 16$: $2$.<br><br><strong>პასუხი:</strong> $\\sqrt[4]{x}$; $2$.",
    area: "algebra",
    topics: ["rational-expr"],
    grade: 9,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // 3
  {
    question: "გაამარტივეთ $\\sqrt[4]{a^5\\sqrt[3]{a^4}} \\cdot \\sqrt[4]{a^2\\sqrt[3]{a^{-1}}}$ გამოსახულება.",
    options: [],
    tags: [],
    solution: "$\\sqrt[4]{a^5 \\cdot a^{4/3}} = a^{\\frac{19}{12}}$, $\\sqrt[4]{a^2 \\cdot a^{-1/3}} = a^{\\frac{5}{12}}$.<br><br>ნამრავლი: $a^{\\frac{24}{12}} = a^2$.<br><br><strong>პასუხი:</strong> $a^2$.",
    area: "algebra",
    topics: ["nth-roots"],
    grade: 9,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // 4
  {
    question: "ამოხსენით განტოლება: <br><br> ა) $(5x + 1)^{\\frac{1}{3}} + (5x + 1)^{\\frac{1}{6}} = 6$; $\\hspace{2cm}$ ბ) $\\sqrt{x + 2\\sqrt{x - 1}} + \\sqrt{x - 2\\sqrt{x - 1}} = 2$",
    options: [],
    tags: [],
    solution: "ა) $t = (5x + 1)^{1/6} \\ge 0$: $t^2 + t - 6 = 0$, $t = 2$. $5x + 1 = 64$, $x = 12{,}6$.<br><br>ბ) $s = \\sqrt{x - 1} \\ge 0$: $x \\pm 2s = (s \\pm 1)^2$, განტოლება: $(s + 1) + |s - 1| = 2$, რაც სრულდება $0 \\le s \\le 1$-ზე, ანუ $1 \\le x \\le 2$.<br><br><strong>პასუხი:</strong> ა) $x = 12{,}6$; ბ) $x \\in [1; 2]$.",
    area: "algebra",
    topics: ["square-roots"],
    grade: 9,
    difficulty: 2,
    type: ["solve"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // 5
  {
    question: "იპოვეთ $a$ პარამეტრის ყველა ის მნიშვნელობა, რომელთათვისაც \n$\\sqrt{-x^2 + 2(a - 1)x - a + 1}$ გამოსახულებას აზრი არ აქვს $x$-ის არც ერთი მნიშვნელობისთვის.",
    options: [],
    tags: [],
    solution: "ფესვქვეშა გამოსახულება ყველა $x$-ზე უარყოფითი უნდა იყოს. უფროსი კოეფიციენტი $-1 < 0$, ამიტომ საჭიროა $D < 0$: $4(a - 1)^2 - 4(a - 1) = 4(a - 1)(a - 2) < 0$.<br><br><strong>პასუხი:</strong> $1 < a < 2$.",
    area: "algebra",
    topics: ["square-roots"],
    grade: 9,
    difficulty: 2,
    type: ["compute"],
    method: ["parameter"],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // 6
  {
    question: "ა) ააგეთ $y = [\\sqrt{x}]$ ფუნქციის გრაფიკი; <br><br> ბ) ააგეთ $y = \\frac{3 - |x|}{|x| - 1}$ ფუნქციის გრაფიკი და დაადგინეთ, $a$ პარამეტრის თითოეული მნიშვნელობისთვის, რამდენი ამონახსნი ექნება $\\frac{3 - |x|}{|x| - 1} = a$ განტოლებას.",
    options: [],
    tags: [],
    solution: "ა) $y = [\\sqrt{x}]$ ($x \\ge 0$) საფეხურებიანი ფუნქციაა: $y = k$, როცა $k^2 \\le x < (k + 1)^2$ ($y = 0$ $[0; 1)$-ზე, $1$ — $[1; 4)$-ზე, $2$ — $[4; 9)$-ზე, ...).<br><br>ბ) ფუნქცია ლუწია; $t = |x|$: $g(t) = \\dfrac{3 - t}{t - 1} = -1 + \\dfrac{2}{t - 1}$ (ჰიპერბოლა). $0 \\le t < 1$-ზე $g \\in (-\\infty; -3]$ ($g(0) = -3$), $t > 1$-ზე $g \\in (-1; +\\infty)$.<br><br>ამონახსნები: $a < -3$ — $2$; $a = -3$ — $1$ ($x = 0$); $-3 < a \\le -1$ — არცერთი; $a > -1$ — $2$.<br><br><strong>პასუხი:</strong> $a < -3$ ან $a > -1$: $2$ ამონახსნი; $a = -3$: $1$; $-3 < a \\le -1$: არცერთი.",
    area: "algebra",
    topics: ["abs-eq","interval-method","rational-eq"],
    grade: 9,
    difficulty: 3,
    type: ["graph"],
    method: ["parameter"],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // 7
  {
    question: "$ABCDE$ წესიერ ხუთკუთხედში აღებულია $M$ წერტილი. იპოვეთ $AMC$ კუთხე, თუ ცნობილია, რომ სამკუთხედი $DEM$ ტოლგვერდაა.",
    options: [],
    tags: [],
    solution: "შიგა კუთხე $108°$. $EM = ED = EA$, $∠AEM = 108° - 60° = 48°$, ამიტომ $∠AME = \\dfrac{180° - 48°}{2} = 66°$. ანალოგიურად $∠CMD = 66°$.<br><br>$∠AMC = 360° - 66° - 60° - 66° = 168°$.<br><br><strong>პასუხი:</strong> $168^\\circ$.",
    area: "geometry",
    topics: ["isosceles","regular-polygon"],
    grade: 9,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // 8
  {
    question: "კუთხე წესიერ $n$-კუთხედში ჩახაზულ წრეწირის იმ რადიუსებს შორის, რომლებიც გავლებულია მრავალკუთხედის მეზობელ გვერდებთან შეხების წერტილებში $20^\\circ$-ია. იპოვეთ $n$.",
    options: [],
    tags: [],
    solution: "მეზობელ გვერდებთან შეხების წერტილებში გავლებულ რადიუსებს შორის კუთხე ცენტრალურია და $\\dfrac{360°}{n}$-ის ტოლია.<br><br>$\\dfrac{360°}{n} = 20°$, $n = 18$.<br><br><strong>პასუხი:</strong> $n = 18$.",
    area: "geometry",
    topics: ["polygon-basics","inscribed-circum"],
    grade: 9,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // 9
  {
  image: "quizzes/class-9/images/image3.png",
    question: "$ABCD$ კვადრატის გვერდებზე, როგორც დიამეტრებზე აგებულია ნახევარწრეწირები (იხ. ნახაზი). იპოვეთ გამუქებული ფიგურის ფართობი, თუ კვადრატის გვერდის სიგრძე $a$-ს ტოლია.",
    options: [],
    tags: [],
    solution: "გამუქებულია ოთხი „ფოთოლი“, თითოეული — ორი მეზობელი ნახევარწრის თანაკვეთა (რადიუსი $r = \\dfrac{a}{2}$). ფოთოლი შედგება ორი სეგმენტისგან $90°$-იანი რკალით: $2\\left(\\dfrac{\\pi r^2}{4} - \\dfrac{r^2}{2}\\right) = r^2\\left(\\dfrac{\\pi}{2} - 1\\right)$.<br><br>ოთხი: $4 \\cdot \\dfrac{a^2}{4}\\left(\\dfrac{\\pi}{2} - 1\\right) = \\dfrac{a^2(\\pi - 2)}{2}$.<br><br><strong>პასუხი:</strong> $\\dfrac{a^2(\\pi - 2)}{2}$.",
  area: "geometry",
  topics: ["rhombus-rect-sq"],
  grade: 9,
  difficulty: 3,
  type: ["compute"],
  method: [],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
  },
  // 10
  {
    question: "იპოვეთ წესიერი ექვსკუთხედის ფართობის შეფარდება მასში ჩახაზული წრის ფართობთან.",
    options: [],
    tags: [],
    solution: "გვერდი $a$: ექვსკუთხედი $\\dfrac{3\\sqrt{3}}{2}a^2$; ჩახაზული წრის რადიუსი $\\dfrac{\\sqrt{3}}{2}a$, ფართობი $\\dfrac{3\\pi a^2}{4}$.<br><br>შეფარდება: $\\dfrac{3\\sqrt{3}/2}{3\\pi/4} = \\dfrac{2\\sqrt{3}}{\\pi}$.<br><br><strong>პასუხი:</strong> $\\dfrac{2\\sqrt{3}}{\\pi}$.",
    area: "geometry",
    topics: ["circle-length-area","regular-polygon","inscribed-circum"],
    grade: 9,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  }
];
