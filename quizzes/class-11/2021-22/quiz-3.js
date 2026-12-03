quizData = [
  // 1
  {
    question: "იპოვეთ $\\lim\\limits_{n\\to\\infty}\\frac{(2n + 3)!}{n^2 \\cdot (2n + 1)!}$ მიმდევრობის ზღვარი.",
    options: [],
    solution: "$\\dfrac{(2n+3)!}{(2n+1)!}=(2n+3)(2n+2)$.<br><br>$\\dfrac{(2n+3)(2n+2)}{n^2}=\\left(2+\\dfrac3n\\right)\\left(2+\\dfrac2n\\right)\\to4$.<br><br><strong>პასუხი:</strong> $4$.",
    tags: [],
    area: "calculus",
    topics: ["func-limit"],
    grade: 11,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  // 2
  {
    question: "იპოვეთ $\\lim\\limits_{x \\to 0}\\frac{\\sin x \\cdot e^x - 7x}{4x^2 + 8x}$ ფუნქციის ზღვარი.",
    options: [],
    solution: "გავყოთ მრიცხველიც და მნიშვნელიც $x$-ზე: $\\dfrac{\\frac{\\sin x}{x}\\cdot e^x-7}{4x+8}$.<br><br>$x\\to0$-ზე $\\dfrac{\\sin x}{x}\\to1$, $e^x\\to1$: ზღვარი $\\dfrac{1-7}{8}=-\\dfrac34$.<br><br><strong>პასუხი:</strong> $-\\dfrac{3}{4}$.",
    tags: [],
    area: "calculus",
    topics: ["func-limit"],
    grade: 11,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  // 3
  {
    question: "იპოვეთ $f'(x)$, თუ $f(x) = \\cos{5x} + (2x - 3)^6 - 199$.",
    options: [],
    solution: "$(\\cos5x)'=-5\\sin5x$, $\\big((2x-3)^6\\big)'=6(2x-3)^5\\cdot2=12(2x-3)^5$, მუდმივას წარმოებული $0$-ია.<br><br><strong>პასუხი:</strong> $f'(x)=-5\\sin5x+12(2x-3)^5$.",
    tags: [],
    area: "calculus",
    topics: ["derivative"],
    grade: 11,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  // 4
  {
    question: "იპოვეთ $a$ პარამეტრის ყველა მნიშვნელობა, თუ $f(x) = 2x^3 + 3x^2 - ax + 6$ ფუნქციის კლებადობის შუალედია $[-5; 4]$ ინტერვალი.",
    options: [],
    solution: "$f'(x)=6x^2+6x-a$. ფუნქცია კლებადია იქ, სადაც $f'(x)\\le0$, ანუ ფესვებს შორის. საჭიროა, რომ ფესვები იყოს $-5$ და $4$.<br><br>ვიეტით: ჯამი $-1=-5+4$ ✓, ნამრავლი $-\\dfrac a6=-20$, $a=120$.<br><br><strong>პასუხი:</strong> $a=120$.",
    tags: [],
    area: "calculus",
    topics: ["monotonic-extrema","function-props"],
    grade: 11,
    difficulty: 2,
    type: ["compute"],
    method: ["parameter"],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  // 5
  {
    question: "იპოვეთ $\\alpha$ პარამეტრის ყველა მნიშვნელობა, თუ $f(x) = \\begin{cases} \\frac{x^3 - x^2}{x - 1}, & x \\ne 1 \\\\ \\cos \\alpha, & x = 1 \\end{cases}$ ფუნქცია უწყვეტია მთელ რიცხვთა ღერძზე.",
    options: [],
    solution: "$x\\ne1$-ზე $f(x)=\\dfrac{x^2(x-1)}{x-1}=x^2$ — უწყვეტია. $x=1$-ში უწყვეტობისთვის საჭიროა $\\cos\\alpha=\\lim\\limits_{x\\to1}x^2=1$.<br><br>$\\alpha=2\\pi k$, $k\\in\\mathbb Z$.<br><br><strong>პასუხი:</strong> $\\alpha=2\\pi k,\\ k\\in\\mathbb{Z}$.",
    tags: [],
    area: "calculus",
    topics: ["continuity","nonlinear-systems","linear-systems"],
    grade: 11,
    difficulty: 2,
    type: ["compute"],
    method: ["parameter"],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  // 6
  {
    question: "ცნობილია, რომ $a_1 = x$ და ნებისმიერი ნატურალური $n$-სათვის $a_{n+1} = x^{a_n}$. იპოვეთ $x$, თუ $\\lim\\limits_{n \\to \\infty} a_n = 199$.",
    options: [],
    solution: "თუ ზღვარი $199$-ია, მაშინ $a_{n+1}=x^{a_n}$-ში ზღვარზე გადასვლით $x^{199}=199$, $x=199^{1/199}>1$. ვაჩვენოთ, რომ ამ $x$-ზე ზღვარი $199$ არ არის.<br><br>$x>1$-ზე $a_n<3$ ყველა $n$-ზე: $a_1=x<3$, ხოლო თუ $a_n<3$, მაშინ $a_{n+1}=x^{a_n}<x^3=199^{3/199}<3$ (რადგან $199<3^{199/3}$). ამიტომ ზღვარი $3$-ს არ აღემატება.<br><br>მაშასადამე ასეთი $x$ არ არსებობს (მიმდევრობა ზრდადი და შემოსაზღვრულია, და მიისწრაფის $x^L=L$ განტოლების უმცირესი ფესვისკენ, რომელიც $3$-ზე ნაკლებია).<br><br><strong>პასუხი:</strong> ასეთი $x$ არ არსებობს.",
    tags: [],
    area: "calculus",
    topics: ["seq-limit","combinatorics"],
    grade: 11,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  // 7
  {
    question: "მართკუთხა საკოორდინატო სიბრტყეზე მოცემულია $A(1; 3)$, $B(-3; 5)$ და $C(-5; 2)$ წერტილები. იპოვეთ $ABC$ სამკუთხედის ფართობი.",
    options: [],
    solution: "$\\vec{AB}=(-4;2)$, $\\vec{AC}=(-6;-1)$.<br><br>$S=\\dfrac12\\left|(-4)(-1)-2\\cdot(-6)\\right|=\\dfrac12\\cdot16=8$.<br><br><strong>პასუხი:</strong> $8$.",
    tags: [],
    area: "geometry",
    topics: ["line-circle-eq"],
    grade: 11,
    difficulty: 3,
    type: ["compute"],
    method: ["coordinates"],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  // 8
  {
    question: "ცილინდრის გვერდითი ზედაპირის ფართობი ორჯერ მეტია ერთი ფუძის ფართობზე, ხოლო ღერძული კვეთის ფართობია $8$. იპოვეთ ცილინდრის ზედაპირის ფართობი.",
    options: [],
    solution: "$2\\pi Rh=2\\pi R^2$, ამიტომ $h=R$. ღერძული კვეთა: $2R\\cdot h=2R^2=8$, $R=h=2$.<br><br>$S=2\\pi Rh+2\\pi R^2=8\\pi+8\\pi=16\\pi$.<br><br><strong>პასუხი:</strong> $16\\pi$.",
    tags: [],
    area: "solid",
    topics: ["cylinder","cross-sections","volume-surface"],
    grade: 11,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  // 9
  {
    question: "სამკუთხედი, რომლის გვერდებია $3$, $4$ და $5$, ბრუნავს დიდი გვერდის შემცველი წრფის გარშემო. იპოვეთ მიღებულ სივრცულ სხეულში ჩახაზული სფეროს რადიუსი.",
    options: [],
    solution: "ბრუნვით მიიღება ორი კონუსი საერთო ფუძით. ღერძულ კვეთაში ეს დელტოიდია, რომლის გვერდებია კათეტები $3$, $4$ და მათი სიმეტრიულები. სფეროს ცენტრი ღერძზეა (ჰიპოტენუზაზე) და თანაბრად არის დაშორებული კათეტებიდან, ანუ მართი კუთხის ბისექტრისის ფუძეა.<br><br>ამ წერტილიდან კათეტებამდე მანძილი: $r=\\dfrac{ab}{a+b}=\\dfrac{12}{7}$ (ბისექტრისა მართკუთხა სამკუთხედიდან ჭრის $r$ გვერდიან კვადრატს: $\\dfrac{r}{3}+\\dfrac{r}{4}=1$).<br><br><strong>პასუხი:</strong> $\\dfrac{12}{7}$.",
    tags: [],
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
    question: "ოთხი სფეროდან, რომელთაგან თითოეულის ზედაპირის ფართობი $16\\pi$-ს ტოლია, თითოეული ეხება დანარჩენ სამს. იპოვეთ იმ ცილინდრის სიმაღლე, რომელშიც ეს სფეროები ისეა მოთავსებული, რომ სამი მათგანი ეხება ცილინდრის ერთ-ერთ ფუძეს და გვერდით ზედაპირს, ხოლო მეოთხე მათგანი − ცილინდრის მეორე ფუძეს.",
    options: [],
    solution: "$4\\pi r^2=16\\pi$, $r=2$. ცენტრები წესიერი ტეტრაედრის წვეროებია $4$-ის ტოლი წიბოთი.<br><br>ქვედა სამი ცენტრი ფუძიდან $2$-ის სიმაღლეზეა, მეოთხე — მათზე ტეტრაედრის სიმაღლით მაღლა: $4\\sqrt{\\dfrac23}=\\dfrac{4\\sqrt6}{3}$. მეოთხე სფერო ზედა ფუძეს ეხება, ამიტომ მას $2$ ემატება.<br><br>$H=2+\\dfrac{4\\sqrt6}{3}+2=4+\\dfrac{4\\sqrt6}{3}$.<br><br><strong>პასუხი:</strong> $4+\\dfrac{4\\sqrt{6}}{3}$.",
    tags: [],
    area: "solid",
    topics: ["cylinder","sphere","volume-surface"],
    grade: 11,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  }
];