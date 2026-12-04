quizData = [
  // 1
  {
    question: "ამოხსენით უტოლობა: $\\sqrt{x^2 - x - 2} < x - 2$.",
    options: [],
    tags: [],
    solution: "საჭიროა $x - 2 > 0$, ანუ $x > 2$ (ამ დროს ფესვქვეშა გამოსახულება $(x - 2)(x + 1) > 0$). კვადრატში: $x^2 - x - 2 < x^2 - 4x + 4$, $3x < 6$, $x < 2$ — წინააღმდეგობა.<br><br><strong>პასუხი:</strong> ამონახსნი არ აქვს ($\\varnothing$).",
    area: "algebra",
    topics: ["quadratic-ineq"],
    grade: 10,
    difficulty: 2,
    type: ["solve"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // 2
  {
    question: "სიბრტყის $f$ გარდაქმნა არის ცენტრული სიმეტრია $A(1; 0)$ წერტილის მიმართ. სიბრტყის $g$ გარდაქმნა არის ღერძული სიმეტრია $y = x$ წრფის მიმართ. რომელ წერტილში გადაიყვანს $B(2; -2)$ წერტილს $f \\circ g$ გარდაქმნა?",
    options: [],
    tags: [],
    solution: "$f \\circ g$: ჯერ $g$, მერე $f$. $g(B) = (-2; 2)$ ($y = x$-ის მიმართ კოორდინატები ადგილს იცვლის). $A(1; 0)$-ის მიმართ სიმეტრია: $(2 \\cdot 1 + 2; 2 \\cdot 0 - 2) = (4; -2)$.<br><br><strong>პასუხი:</strong> $(4; -2)$.",
    area: "algebra",
    topics: [],
    grade: 10,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // 3
  {
    question: "მოცემულია ოთხი წერტილი: $A(0, 1, -1)$, $B(1, -1, 2)$, $C(3, 1, 0)$, $D(2, -3, 1)$. იპოვეთ $\\vec{AB}$ და $\\vec{CD}$ ვექტორებს შორის კუთხის კოსინუსი.",
    options: [],
    tags: [],
    solution: "$\\vec{AB} = (1; -2; 3)$, $\\vec{CD} = (-1; -4; 1)$. სკალარული ნამრავლი $-1 + 8 + 3 = 10$, სიგრძეები $\\sqrt{14}$ და $3\\sqrt{2}$.<br><br>$\\cos φ = \\dfrac{10}{3\\sqrt{28}} = \\dfrac{5}{3\\sqrt{7}} = \\dfrac{5\\sqrt{7}}{21}$.<br><br><strong>პასუხი:</strong> $\\dfrac{5\\sqrt{7}}{21}$.",
    area: "geometry",
    topics: ["vectors"],
    grade: 10,
    difficulty: 2,
    type: ["compute"],
    method: ["vectors"],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // 4
  {
    question: "სასროლეთში (ტირში) არის $8$ ცალი ერთი ტიპის პისტოლეტი, $7$ ცალი მეორე ტიპის პისტოლეტი და $5$ ცალი მესამე ტიპის პისტოლეტი, რომლებიდანაც მიზანში მოხვედრის ალბათობა შესაბამისად $0{,}5$, $0{,}7$ და $0{,}8$-ის ტოლია. მსროლელი შემთხვევით იღებს ერთ პისტოლეტს და ისვრის მიზანში. იპოვეთ იმის ალბათობა, რომ მსროლელი მიზანს მოარტყამს.",
    options: [],
    tags: [],
    solution: "სრული ალბათობის ფორმულა: $\\dfrac{8}{20} \\cdot 0{,}5 + \\dfrac{7}{20} \\cdot 0{,}7 + \\dfrac{5}{20} \\cdot 0{,}8 = \\dfrac{4 + 4{,}9 + 4}{20} = 0{,}645$.<br><br><strong>პასუხი:</strong> $0{,}645$.",
    area: "prob-stats",
    topics: ["probability"],
    grade: 10,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // 5
  {
    question: "იპოვეთ სისტემით შემოფარგლული არეს ფართობი:\n\\[ \n\\begin{cases}\n  y \\ge -1 \\\\ \n  y \\le 0{,}25x + 6 \\\\ \n  y \\le -0{,}5x + 3\n\\end{cases}\n\\]",
    options: [],
    tags: [],
    solution: "არე სამკუთხედია. წრფეების გადაკვეთები: $0{,}25x + 6 = -0{,}5x + 3$ ⇒ $(-4; 5)$; $y = -1$-თან: $(-28; -1)$ და $(8; -1)$.<br><br>ფუძე $36$, სიმაღლე $6$: $S = \\dfrac{36 \\cdot 6}{2} = 108$.<br><br><strong>პასუხი:</strong> $108$.",
    area: "geometry",
    topics: ["constructions"],
    grade: 10,
    difficulty: 2,
    type: ["construction"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // 6
  {
    question: "ყუთში $3$ შავი, $3$ თეთრი და რამოდენიმე მწვანე ბურთია. ალბათობა იმისა, რომ ყუთიდან შემთხვევით ამოღებული ორი ბურთულიდან ორივეს ერთი და იგივე ფერი ექნება $\\frac{4}{15}$-ის ტოლია. რამდენი მწვანე ბურთულაა ყუთში?",
    options: [],
    tags: [],
    solution: "მწვანე $n$, სულ $n + 6$. $\\dfrac{C_3^2 + C_3^2 + C_n^2}{C_{n+6}^2} = \\dfrac{12 + n(n - 1)}{(n + 6)(n + 5)} = \\dfrac{4}{15}$.<br><br>$11n^2 - 59n + 60 = 0$, $n = 4$ (მეორე ფესვი $\\frac{15}{11}$ არამთელია).<br><br><strong>პასუხი:</strong> $4$.",
    area: "prob-stats",
    topics: ["probability"],
    grade: 10,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // 7
  {
    question: "ამოხსენით განტოლებათა სისტემა:\n\\[\n\\begin{cases}\n\A_{x}^{y} + 3C_{x}^{y} = 90 \\\\ \n\A_{x}^{y} - 2C_{x}^{y} = 40\n\\end{cases}\n\\]",
    options: [],
    tags: [],
    solution: "გამოვაკლოთ: $5C_x^y = 50$, $C_x^y = 10$, $A_x^y = 60$. $\\dfrac{A_x^y}{C_x^y} = y! = 6$, $y = 3$. $C_x^3 = 10$, $x = 5$.<br><br><strong>პასუხი:</strong> $x = 5$, $y = 3$.",
    area: "algebra",
    topics: ["linear-systems"],
    grade: 10,
    difficulty: 3,
    type: ["solve"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // 8
  {
    question: "გამოთვალეთ $ABC$ სამკუთხედის $BD$ მედიანის სიგრძე, თუ $\\vec{AB} = 3\\vec{m} - 4\\vec{n}$ და $\\vec{BC} = \\vec{m} + 5\\vec{n}$, სადაც $\\vec{m}$ და $\\vec{n}$ ურთიერთმართობული, ერთეულოვანი ვექტორებია.",
    options: [],
    tags: [],
    solution: "$\\vec{AC} = \\vec{AB} + \\vec{BC} = 4\\vec{m} + \\vec{n}$. $\\vec{BD} = -\\vec{AB} + \\dfrac{1}{2}\\vec{AC} = -\\vec{m} + 4{,}5\\vec{n}$.<br><br>$|\\vec{BD}| = \\sqrt{1 + 20{,}25} = \\dfrac{\\sqrt{85}}{2}$.<br><br><strong>პასუხი:</strong> $\\dfrac{\\sqrt{85}}{2}$.",
    area: "geometry",
    topics: ["vectors"],
    grade: 10,
    difficulty: 3,
    type: ["compute"],
    method: ["vectors"],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // 9
  {
    question: "$x$-ის რა მნიშვნელობებისთვისაა $(5 + 3x)^{10}$ განაშალში მეოთხე წევრი უდიდესი?",
    options: [],
    tags: [],
    solution: "$T_k = C_{10}^k 5^{10-k}(3x)^k$ ($x > 0$). $\\dfrac{T_k}{T_{k-1}} = \\dfrac{11 - k}{k} \\cdot \\dfrac{3x}{5}$ კლებადია $k$-ით, ამიტომ $T_3$ უდიდესია, თუ $\\dfrac{T_3}{T_2} = \\dfrac{8x}{5} > 1$ და $\\dfrac{T_4}{T_3} = \\dfrac{21x}{20} < 1$.<br><br><strong>პასუხი:</strong> $\\dfrac{5}{8} < x < \\dfrac{20}{21}$ (ბოლოებში მეოთხე წევრი უდიდესია მეზობელთან ერთად).",
    area: "algebra",
    topics: [],
    grade: 10,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // 10
  {
    question: "$ABC$ სამკუთხედის $AC$ გვერდის პარალელურად გავლებულია სიბრტყე რომელიც კვეთს სამკუთხედის $AB$ და $BC$ გვერდებს. მანძილი $AC$ წრფიდან ამ სიბრტყემდე $1$-ის ტოლია, ხოლო მანძილი $B$ წვეროდან ამ სიბრტყემდე $99$-ის. იპოვეთ მანძილი სამკუთხედის მედიანების გადაკვეთის წერტილიდან ამ სიბრტყემდე.",
    options: [],
    tags: [],
    solution: "სიბრტყე კვეთს $AB$-ს და $BC$-ს, ამიტომ $A$ და $C$ ერთ მხარესაა (მანძილი $1$), $B$ — მეორე მხარეს ($99$). მედიანების გადაკვეთის მანძილი ნიშნიანი მანძილების საშუალოა: $\\dfrac{|1 + 1 - 99|}{3} = \\dfrac{97}{3}$.<br><br><strong>პასუხი:</strong> $\\dfrac{97}{3}$.",
    area: "geometry",
    topics: ["notable-points","distances-space","cross-sections"],
    grade: 10,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  }
];
