// saweria
quizData = [
  // 1
  {
    question: "დათვალეთ $x_1^3 + x_2^3$, სადაც $x_1$ და $x_2$ წარმოადგენს $\\sqrt{3}x^2 − (1 − \\sqrt{2})x − 7 = 0$ განტოლების ამონახსნებს.",
    options: [],
    tags: [],
    solution: "ვიეტი: $S = x_1 + x_2 = \\dfrac{1 - \\sqrt{2}}{\\sqrt{3}}$, $P = x_1x_2 = -\\dfrac{7}{\\sqrt{3}}$ (დისკრიმინანტი დადებითია, რადგან $P < 0$).<br><br>$x_1^3 + x_2^3 = S^3 - 3PS$. $(1 - \\sqrt{2})^3 = 7 - 5\\sqrt{2}$, ამიტომ $S^3 = \\dfrac{7 - 5\\sqrt{2}}{3\\sqrt{3}} = \\dfrac{7\\sqrt{3} - 5\\sqrt{6}}{9}$; $-3PS = \\dfrac{21}{\\sqrt{3}} \\cdot \\dfrac{1 - \\sqrt{2}}{\\sqrt{3}} = 7 - 7\\sqrt{2}$.<br><br><strong>პასუხი:</strong> $7 - 7\\sqrt{2} + \\dfrac{7\\sqrt{3} - 5\\sqrt{6}}{9}$.",
    area: "algebra",
    topics: ["vieta","quadratic-eq"],
    grade: 8,
    difficulty: 2,
    type: ["solve"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  // 2
  {
    question: "სამკუთხედის ორი გვერდის სიგრძეა $2$ და $3$. მათ შორის კუთხეა $\\alpha$. იპოვეთ მესამე გვერდის ყველა შესაძლო მნიშვნელობა, თუ $\\sin\\alpha = 0{,}8$.",
    options: [],
    tags: [],
    solution: "$\\cos α = \\pm\\sqrt{1 - 0{,}64} = \\pm 0{,}6$ ($α$ შეიძლება იყოს მახვილი ან ბლაგვი).<br><br>$c^2 = 4 + 9 - 12\\cos α$: $c^2 = 13 - 7{,}2 = 5{,}8$ ან $c^2 = 13 + 7{,}2 = 20{,}2$.<br><br><strong>პასუხი:</strong> $\\sqrt{5{,}8}$ ან $\\sqrt{20{,}2}$.",
    area: "geometry",
    topics: [],
    grade: 8,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  // 3
  {
    question: "ტოლფერდა სამკუთხედის ფუძეა $8$, ხოლო ფერდია $5$. იპოვეთ ამ სამკუთხედში ჩახაზული და მასზე შემოხაზული წრეწირების ცენტრებს შორის მანძილი.",
    options: [],
    tags: [],
    solution: "ფუძეზე სიმაღლე $\\sqrt{25 - 16} = 3$, ფართობი $12$, ნახევარპერიმეტრი $9$: $r = \\dfrac{4}{3}$. $R = \\dfrac{5 \\cdot 5 \\cdot 8}{4 \\cdot 12} = \\dfrac{25}{6}$.<br><br>ორივე ცენტრი სიმაღლეზეა. ჩახაზულისა ფუძიდან $\\dfrac{4}{3}$-ზე (შიგნით), შემოხაზულისა წვეროდან $\\dfrac{25}{6} > 3$-ზე, ე.ი. ფუძის მეორე მხარეს, $\\dfrac{25}{6} - 3 = \\dfrac{7}{6}$-ზე.<br><br>მანძილი: $\\dfrac{4}{3} + \\dfrac{7}{6} = \\dfrac{5}{2}$.<br><br><strong>პასუხი:</strong> $\\dfrac{5}{2}$.",
    area: "geometry",
    topics: ["isosceles","inscribed-circum"],
    grade: 8,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  // 4
  {
    question: "სამკუთხედის გვერდებია $4$, $5$ და $6$. იპოვეთ $h:l:m$, სადაც $h$, $l$ და $m$ უდიდეს გვერდზე დაშვებული სიმაღლე, ბისექტრისა და მედიანაა.",
    options: [],
    tags: [],
    solution: "უდიდესი გვერდი $6$. ჰერონი: $s = 7{,}5$, $S = \\sqrt{7{,}5 \\cdot 3{,}5 \\cdot 2{,}5 \\cdot 1{,}5} = \\dfrac{15\\sqrt{7}}{4}$; $h = \\dfrac{2S}{6} = \\dfrac{5\\sqrt{7}}{4}$.<br><br>მედიანა: $m^2 = \\dfrac{2 \\cdot 16 + 2 \\cdot 25 - 36}{4} = \\dfrac{46}{4}$, $m = \\dfrac{\\sqrt{46}}{2}$. ბისექტრისა: $l^2 = 4 \\cdot 5\\left(1 - \\dfrac{36}{81}\\right) = \\dfrac{100}{9}$, $l = \\dfrac{10}{3}$.<br><br>$h : l : m = \\dfrac{5\\sqrt{7}}{4} : \\dfrac{10}{3} : \\dfrac{\\sqrt{46}}{2} = 15\\sqrt{7} : 40 : 6\\sqrt{46}$.<br><br><strong>პასუხი:</strong> $15\\sqrt{7} : 40 : 6\\sqrt{46}$.",
    area: "geometry",
    topics: ["cevians"],
    grade: 8,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  // 5
  {
    question: "ამოხსენით განტოლებათა სისტემა: $\\begin{cases} x + y + \\frac{x}{y} = 7 \\\\ \\frac{x(x + y)}{y} = 12 \\end{cases}$",
    options: [],
    tags: [],
    solution: "$u = x + y$, $v = \\dfrac{x}{y}$: $u + v = 7$, $uv = 12$ — $(u; v) = (3; 4)$ ან $(4; 3)$.<br><br>$u = 3$, $v = 4$: $x = 4y$, $5y = 3$, $y = \\dfrac{3}{5}$, $x = \\dfrac{12}{5}$. $u = 4$, $v = 3$: $x = 3y$, $4y = 4$, $y = 1$, $x = 3$.<br><br><strong>პასუხი:</strong> $\\left(\\dfrac{12}{5}; \\dfrac{3}{5}\\right)$ და $(3; 1)$.",
    area: "algebra",
    topics: ["linear-systems"],
    grade: 8,
    difficulty: 2,
    type: ["solve"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  // 6
  {
    question: "ამოხსენით განტოლება: $x^3 − x^2 + 3x − 10 = 0$.",
    options: [],
    tags: [],
    solution: "$x = 2$: $8 - 4 + 6 - 10 = 0$. $x^3 - x^2 + 3x - 10 = (x - 2)(x^2 + x + 5)$, ხოლო $x^2 + x + 5$-ის დისკრიმინანტი $1 - 20 < 0$.<br><br><strong>პასუხი:</strong> $x = 2$.",
    area: "algebra",
    topics: ["quadratic-eq"],
    grade: 8,
    difficulty: 3,
    type: ["solve"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  // 7
  {
    question: "ამოხსენით განტოლება: $(x^2 + 3x + 2)^2 − |(x + 2)(x + 1)| = 6$.",
    options: [],
    tags: [],
    solution: "$(x + 2)(x + 1) = x^2 + 3x + 2$. $t = |x^2 + 3x + 2| \\ge 0$: $t^2 - t - 6 = 0$, $t = 3$ ($t = -2$ არ გამოდგება).<br><br>$x^2 + 3x + 2 = 3$: $x^2 + 3x - 1 = 0$, $x = \\dfrac{-3 \\pm \\sqrt{13}}{2}$. $x^2 + 3x + 2 = -3$: დისკრიმინანტი უარყოფითია.<br><br><strong>პასუხი:</strong> $x = \\dfrac{-3 \\pm \\sqrt{13}}{2}$.",
    area: "algebra",
    topics: ["abs-eq","quadratic-eq"],
    grade: 8,
    difficulty: 3,
    type: ["solve"],
    method: ["absolute"],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  // 8
  {
    question: "$x^2 + 3x − 5 = 0$ განტოლების ამონახსნებია $x_1$ და $x_2$. შეადგინეთ კვადრატული განტოლება, რომლის ფესვები იქნება $x_1^2$ და $x_2^2$.",
    options: [],
    tags: [],
    solution: "$x_1 + x_2 = -3$, $x_1x_2 = -5$. $x_1^2 + x_2^2 = 9 + 10 = 19$, $x_1^2x_2^2 = 25$.<br><br>ვიეტის თეორემით: $y^2 - 19y + 25 = 0$.<br><br><strong>პასუხი:</strong> $x^2 - 19x + 25 = 0$.",
    area: "algebra",
    topics: ["quadratic-eq"],
    grade: 8,
    difficulty: 3,
    type: ["solve"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  // 9
  {
    question: "$a$ პარამეტრის რა მნიშვნელობისთვის ექნება $(a − 1)x^2 + x + 1 = 0$ განტოლებას ორი ამონახნი?",
    options: [],
    tags: [],
    solution: "განტოლება კვადრატულია, როცა $a \\ne 1$, და ორი ამონახსნი აქვს, როცა $D = 1 - 4(a - 1) = 5 - 4a > 0$, ანუ $a < \\dfrac{5}{4}$.<br><br><strong>პასუხი:</strong> $a < \\dfrac{5}{4}$, $a \\ne 1$.",
    area: "algebra",
    topics: ["quadratic-eq"],
    grade: 8,
    difficulty: 3,
    type: ["solve"],
    method: ["parameter"],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  // 10
  {
    question: "იპოვეთ იმ ტრაპეციაზე შემოხაზული წრეწირის რადიუსი, რომლის ფუძეებია $1$ და $7$, ხოლო ფერდი კი $5$.",
    options: [],
    tags: [],
    solution: "წრეწირი შემოიხაზება მხოლოდ ტოლფერდა ტრაპეციაზე. ფერდის გეგმილი $\\dfrac{7 - 1}{2} = 3$, სიმაღლე $4$.<br><br>$A(-3{,}5; 0)$, $D(3{,}5; 0)$, $B(-0{,}5; 4)$, ცენტრი $(0; k)$: $12{,}25 + k^2 = 0{,}25 + (4 - k)^2$, $k = 0{,}5$.<br><br>$R^2 = 12{,}25 + 0{,}25 = 12{,}5$, $R = \\dfrac{5\\sqrt{2}}{2}$.<br><br><strong>პასუხი:</strong> $\\dfrac{5\\sqrt{2}}{2}$.",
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
