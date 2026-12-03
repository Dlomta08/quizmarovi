// saweria
quizData = [
  // 1
  {
    question: "დათვალეთ $x_1^3 + x_2^3$, სადაც $x_1$ და $x_2$ წარმოადგენს $\\sqrt{3}x^2 − (1 − \\sqrt{2})x − 7 = 0$ განტოლების ამონახსნებს.",
    options: [],
    solution: "თავისუფალი წევრი უარყოფითია, ამიტომ ფესვები ნამდვილია. ვიეტით: $s=x_1+x_2=\\dfrac{1-\\sqrt2}{\\sqrt3}$, $p=x_1x_2=-\\dfrac{7}{\\sqrt3}$.<br><br>$x_1^3+x_2^3=s^3-3ps$. $s^2=\\dfrac{3-2\\sqrt2}{3}$, $s^3=\\dfrac{(1-\\sqrt2)(3-2\\sqrt2)}{3\\sqrt3}=\\dfrac{7-5\\sqrt2}{3\\sqrt3}=\\dfrac{7\\sqrt3-5\\sqrt6}{9}$.<br><br>$-3ps=\\dfrac{21}{\\sqrt3}\\cdot\\dfrac{1-\\sqrt2}{\\sqrt3}=7-7\\sqrt2$.<br><br><strong>პასუხი:</strong> $7-7\\sqrt{2}+\\dfrac{7\\sqrt{3}-5\\sqrt{6}}{9}\\approx-2{,}91$.",
    tags: [],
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
    solution: "$\\cos\\alpha=\\pm\\sqrt{1-0{,}64}=\\pm0{,}6$ (კუთხე შეიძლება იყოს მახვილიც და ბლაგვიც).<br><br>კოსინუსების თეორემა: $c^2=4+9-12\\cos\\alpha=13\\mp7{,}2$, ანუ $5{,}8$ ან $20{,}2$.<br><br><strong>პასუხი:</strong> $\\sqrt{5{,}8}$ ან $\\sqrt{20{,}2}$.",
    tags: [],
    area: "geometry",
    topics: ["law-cos-sin","acute-trig"],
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
    solution: "სიმაღლე $\\sqrt{25-16}=3$, $S=12$, $p=9$. $r=\\dfrac Sp=\\dfrac43$, $R=\\dfrac{abc}{4S}=\\dfrac{200}{48}=\\dfrac{25}{6}$.<br><br>ორივე ცენტრი ფუძის სიმაღლეზეა. ჩახაზულის ცენტრი ფუძიდან $\\dfrac43$-ზეა (ზემოთ), შემოხაზულისა — წვეროდან $\\dfrac{25}{6}$-ზე, ანუ ფუძის ქვემოთ $\\dfrac{25}{6}-3=\\dfrac76$-ზე (სამკუთხედი ბლაგვკუთხაა).<br><br>მანძილი $\\dfrac43+\\dfrac76=\\dfrac52$.<br><br><strong>პასუხი:</strong> $\\dfrac{5}{2}$.",
    tags: [],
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
    solution: "ჰერონით: $p=7{,}5$, $S=\\sqrt{7{,}5\\cdot1{,}5\\cdot2{,}5\\cdot3{,}5}=\\dfrac{15\\sqrt7}{4}$; $h=\\dfrac{2S}{6}=\\dfrac{5\\sqrt7}{4}$.<br><br>ბისექტრისა: $l^2=bc\\left(1-\\dfrac{a^2}{(b+c)^2}\\right)=20\\cdot\\dfrac{45}{81}=\\dfrac{100}{9}$, $l=\\dfrac{10}{3}$.<br><br>მედიანა: $m^2=\\dfrac{2\\cdot25+2\\cdot16-36}{4}=\\dfrac{46}{4}$, $m=\\dfrac{\\sqrt{46}}{2}$.<br><br>$12$-ზე გამრავლებით: $15\\sqrt7:40:6\\sqrt{46}$.<br><br><strong>პასუხი:</strong> $h:l:m=15\\sqrt{7}:40:6\\sqrt{46}$.",
    tags: [],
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
    solution: "$u=x+y$, $w=\\dfrac xy$: $u+w=7$, $uw=12$, ანუ $\\{u;w\\}=\\{3;4\\}$.<br><br>$u=3$, $w=4$: $x=4y$, $5y=3$ — $\\left(\\dfrac{12}{5};\\dfrac35\\right)$.<br><br>$u=4$, $w=3$: $x=3y$, $4y=4$ — $(3;1)$.<br><br><strong>პასუხი:</strong> $\\left(\\dfrac{12}{5};\\dfrac{3}{5}\\right)$ და $(3;1)$.",
    tags: [],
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
    solution: "$x=2$: $8-4+6-10=0$. $x^3-x^2+3x-10=(x-2)(x^2+x+5)$.<br><br>$x^2+x+5$-ს $D=1-20<0$ — ფესვი არ აქვს.<br><br><strong>პასუხი:</strong> $x=2$.",
    tags: [],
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
    solution: "$(x+2)(x+1)=x^2+3x+2$. $t=|x^2+3x+2|\\ge0$: $t^2-t-6=0$, $t=3$ ($t=-2$ არ გამოდგება).<br><br>$x^2+3x+2=3$: $x^2+3x-1=0$, $x=\\dfrac{-3\\pm\\sqrt{13}}{2}$. $x^2+3x+2=-3$: $D=9-20<0$.<br><br><strong>პასუხი:</strong> $x=\\dfrac{-3\\pm\\sqrt{13}}{2}$.",
    tags: [],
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
    solution: "$x_1+x_2=-3$, $x_1x_2=-5$ ($D=29>0$).<br><br>$x_1^2+x_2^2=9+10=19$, $x_1^2x_2^2=25$.<br><br><strong>პასუხი:</strong> $y^2-19y+25=0$.",
    tags: [],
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
    solution: "$a=1$: წრფივი განტოლება, ერთი ამონახსნი. $a\\ne1$: ორი ამონახსნი, როცა $D=1-4(a-1)=5-4a>0$, ანუ $a<\\dfrac54$.<br><br><strong>პასუხი:</strong> $a\\in(-\\infty;1)\\cup\\left(1;\\dfrac{5}{4}\\right)$.",
    tags: [],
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
    solution: "წრეწირში ჩახაზული ტრაპეცია ტოლფერდაა. ფუძეების ნახევარსხვაობა $3$, სიმაღლე $\\sqrt{25-9}=4$.<br><br>ცენტრი სიმეტრიის ღერძზეა, დიდი ფუძიდან $k$ სიმაღლეზე: $3{,}5^2+k^2=0{,}5^2+(4-k)^2$, $8k=4$, $k=\\dfrac12$.<br><br>$R^2=12{,}25+0{,}25=12{,}5$, $R=\\dfrac{5\\sqrt2}{2}$.<br><br><strong>პასუხი:</strong> $\\dfrac{5\\sqrt{2}}{2}$.",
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
