quizData = [
  // 1
  {
    question: "დაწერეთ $y = \\sqrt{x - 2}, \\ x \\geq 4$ ფუნქციის შექცეული ფუნქციის განტოლება.",
    options: [],
    solution: "$x\\ge4$-ზე $y=\\sqrt{x-2}\\ge\\sqrt2$ და ფუნქცია ზრდადია. გამოვსახოთ $x$: $y^2=x-2$, $x=y^2+2$.<br><br>ცვლადების გადარქმევით: $y=x^2+2$, $x\\ge\\sqrt2$.<br><br><strong>პასუხი:</strong> $y=x^2+2$, $x\\ge\\sqrt{2}$.",
    tags: [],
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
    solution: "აღვნიშნოთ $u=x^{1/4}$, $v=y^{1/4}$. $x-y=(u-v)(u+v)(u^2+v^2)$, $x^{3/4}-x^{1/2}y^{1/4}=u^2(u-v)$, ამიტომ პირველი წილადი $\\dfrac{(u+v)(u^2+v^2)}{u^2}$.<br><br>მეორე: $\\dfrac{uv(u+v)}{u^2+v^2}$. მესამე: $\\dfrac{u^2v^{-1}}{(u+v)^2}$.<br><br>ნამრავლი: $\\dfrac{(u+v)(u^2+v^2)}{u^2}\\cdot\\dfrac{uv(u+v)}{u^2+v^2}\\cdot\\dfrac{u^2}{v(u+v)^2}=u=x^{1/4}$.<br><br>$x=16$: $16^{1/4}=2$.<br><br><strong>პასუხი:</strong> $x^{1/4}$; $2$.",
    tags: [],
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
    solution: "გამოსახულებას აზრი აქვს $a>0$-ზე. $\\sqrt[4]{a^5\\cdot a^{4/3}}=a^{\\frac{19}{3}\\cdot\\frac14}=a^{19/12}$, $\\sqrt[4]{a^2\\cdot a^{-1/3}}=a^{\\frac53\\cdot\\frac14}=a^{5/12}$.<br><br>ნამრავლი: $a^{19/12+5/12}=a^2$.<br><br><strong>პასუხი:</strong> $a^2$.",
    tags: [],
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
    solution: "ა) $t=(5x+1)^{1/6}\\ge0$: $t^2+t-6=0$, $t=2$ ($t=-3$ არ გამოდგება). $5x+1=2^6=64$, $x=12{,}6$.<br><br>ბ) $x\\ge1$. $x\\pm2\\sqrt{x-1}=(\\sqrt{x-1}\\pm1)^2$, ამიტომ განტოლება: $\\sqrt{x-1}+1+|\\sqrt{x-1}-1|=2$, ანუ $|\\sqrt{x-1}-1|=1-\\sqrt{x-1}$.<br><br>ეს სრულდება, როცა $\\sqrt{x-1}\\le1$, ანუ $1\\le x\\le2$.<br><br><strong>პასუხი:</strong> ა) $x=12{,}6$; ბ) $x\\in[1;2]$.",
    tags: [],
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
    solution: "ფესვქვეშა გამოსახულება ყველა $x$-ზე უარყოფითი უნდა იყოს: $x^2-2(a-1)x+a-1>0$ ნებისმიერ $x$-ზე.<br><br>$\\dfrac D4=(a-1)^2-(a-1)=(a-1)(a-2)<0$.<br><br>$1<a<2$.<br><br><strong>პასუხი:</strong> $a\\in(1;2)$.",
    tags: [],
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
    solution: "ა) $x\\ge0$. $n^2\\le x<(n+1)^2$-ზე $[\\sqrt x]=n$: გრაფიკი საფეხურებია — $y=0$ $[0;1)$-ზე, $y=1$ $[1;4)$-ზე, $y=2$ $[4;9)$-ზე და ა.შ. (მარცხენა ბოლო შედის, მარჯვენა — არა).<br><br>ბ) $y=\\dfrac{3-|x|}{|x|-1}=-1+\\dfrac{2}{|x|-1}$ — ლუწი ფუნქციაა, $x\\ne\\pm1$. $x\\ge0$-ზე ეს $y=-1+\\dfrac{2}{x-1}$ ჰიპერბოლაა ასიმპტოტებით $x=1$, $y=-1$; $[0;1)$-ზე იღებს მნიშვნელობებს $(-\\infty;-3]$, $(1;+\\infty)$-ზე — $(-1;+\\infty)$. $x<0$-ზე გრაფიკი $Oy$-ის მიმართ სიმეტრიულია.<br><br>ამონახსნების რაოდენობა: $a>-1$ ან $a<-3$ — ორი; $a=-3$ — ერთი ($x=0$); $-3<a\\le-1$ — არცერთი.<br><br><strong>პასუხი:</strong> ბ) $a\\in(-\\infty;-3)\\cup(-1;+\\infty)$ — $2$ ამონახსნი; $a=-3$ — $1$; $a\\in(-3;-1]$ — ამონახსნი არ აქვს.",
    tags: [],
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
    solution: "წესიერი ხუთკუთხედის კუთხე $108^\\circ$-ია. $\\angle MED=60^\\circ$, ამიტომ $\\angle AEM=48^\\circ$; $EA=ED=EM$, ამიტომ $AEM$ ტოლფერდაა და $\\angle EMA=\\dfrac{180^\\circ-48^\\circ}{2}=66^\\circ$.<br><br>ანალოგიურად $\\angle CDM=48^\\circ$, $DC=DM$, $\\angle DMC=66^\\circ$.<br><br>$\\angle AMC=360^\\circ-66^\\circ-60^\\circ-66^\\circ=168^\\circ$.<br><br><strong>პასუხი:</strong> $168^\\circ$.",
    tags: [],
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
    solution: "ეს რადიუსები მრავალკუთხედის მეზობელი გვერდების მართობულია და მათ შორის კუთხე ცენტრალური კუთხეა: $\\dfrac{360^\\circ}{n}$.<br><br>$\\dfrac{360^\\circ}{n}=20^\\circ$, $n=18$.<br><br><strong>პასუხი:</strong> $18$.",
    tags: [],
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
  image: "quizzes/class-9/images/image3.webp",
    question: "$ABCD$ კვადრატის გვერდებზე, როგორც დიამეტრებზე აგებულია ნახევარწრეწირები (იხ. ნახაზი). იპოვეთ გამუქებული ფიგურის ფართობი, თუ კვადრატის გვერდის სიგრძე $a$-ს ტოლია.",
    options: [],
    solution: "ოთხი ნახევარწრე ერთად ფარავს მთელ კვადრატს, ხოლო გამუქებული ფურცლები ორჯერ არის დაფარული. ამიტომ ფურცლების ფართობი $=$ ნახევარწრეების ფართობების ჯამი $-$ კვადრატის ფართობი.<br><br>$4\\cdot\\dfrac12\\pi\\left(\\dfrac a2\\right)^2-a^2=\\dfrac{\\pi a^2}{2}-a^2=\\dfrac{(\\pi-2)a^2}{2}$.<br><br><strong>პასუხი:</strong> $\\dfrac{(\\pi-2)a^2}{2}$.",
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
  // 10
  {
    question: "იპოვეთ წესიერი ექვსკუთხედის ფართობის შეფარდება მასში ჩახაზული წრის ფართობთან.",
    options: [],
    solution: "ვთქვათ გვერდი $a$-ა. ექვსკუთხედის ფართობი $6\\cdot\\dfrac{\\sqrt3}{4}a^2=\\dfrac{3\\sqrt3}{2}a^2$.<br><br>ჩახაზული წრის რადიუსი $r=\\dfrac{\\sqrt3}{2}a$, ფართობი $\\pi r^2=\\dfrac{3\\pi a^2}{4}$.<br><br>შეფარდება: $\\dfrac{3\\sqrt3/2}{3\\pi/4}=\\dfrac{2\\sqrt3}{\\pi}$.<br><br><strong>პასუხი:</strong> $\\dfrac{2\\sqrt{3}}{\\pi}$.",
    tags: [],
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
