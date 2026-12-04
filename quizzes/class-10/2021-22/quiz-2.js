quizData = [
  // 1
  {
    question: "ამოხსენით $\\cos x = a$ განტოლება, სადაც $a = 2 \\cos 20° \\cdot \\cos 40° - \\cos 20°$.",
    options: [],
    tags: [],
    solution: "$2\\cos 20°\\cos 40° = \\cos 60° + \\cos 20°$, ამიტომ $a = \\dfrac{1}{2}$.<br><br>$\\cos x = \\dfrac{1}{2}$.<br><br><strong>პასუხი:</strong> $x = \\pm\\dfrac{\\pi}{3} + 2\\pi k$, $k \\in \\mathbb{Z}$.",
    area: "algebra",
    topics: ["trig-eq","product-sum"],
    grade: 10,
    difficulty: 2,
    type: ["solve"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
 // 2
  {
    question: "იპოვეთ $a$-ს ყველა მნიშვნელობა, რომელთათვისაც $\\sin 4x \\cdot (\\cos^4 2x - \\sin^4 2x) = \\frac{\\sin ax}{2}$ ტოლობა სამართლიანია ნებისმიერი $x$-სთვის.",
    options: [],
    tags: [],
    solution: "$\\cos^4 2x - \\sin^4 2x = (\\cos^2 2x - \\sin^2 2x)(\\cos^2 2x + \\sin^2 2x) = \\cos 4x$, ამიტომ მარცხენა მხარე $\\sin 4x\\cos 4x = \\dfrac{\\sin 8x}{2}$.<br><br>$\\sin ax = \\sin 8x$ ყველა $x$-ზე; წარმოებულით $x = 0$-ში $a = 8$ (და ის გამოდგება).<br><br><strong>პასუხი:</strong> $a = 8$.",
    area: "algebra",
    topics: ["product-sum"],
    grade: 10,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  // 3
  {
    question: "ააგეთ $y = 3 \\cos 2x + 1$ ფუნქციის გრაფიკი. იპოვეთ ამ ფუნქციის განსაზღვრის არე, მნიშვნელობათა სიმრავლე და უმცირესი დადებითი პერიოდი.",
    options: [],
    tags: [],
    solution: "$y = 3\\cos 2x + 1$ არის $\\cos x$-ის გრაფიკი, $Ox$-ის გასწვრივ $2$-ჯერ შეკუმშული, $Oy$-ის გასწვრივ $3$-ჯერ გაჭიმული და $1$-ით აწეული (მაქსიმუმები $4$-ზე $x = \\pi k$-ში, მინიმუმები $-2$-ზე $x = \\frac{\\pi}{2} + \\pi k$-ში).<br><br><strong>პასუხი:</strong> $D = \\mathbb{R}$; $E = [-2; 4]$; $T = \\pi$.",
    area: "algebra",
    topics: ["function-basics","function-props","sum-formulas"],
    grade: 10,
    difficulty: 2,
    type: ["graph"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // 4
  {
    question: "ამოხსენით $\\cos x + \\cos 2x + \\cos 4x = 0$ განტოლება.",
    options: [],
    tags: [],
    solution: "$c = \\cos x$: $\\cos 2x = 2c^2 - 1$, $\\cos 4x = 2(2c^2 - 1)^2 - 1$. განტოლება: $8c^4 - 6c^2 + c = c(8c^3 - 6c + 1) = 0$.<br><br>$c = 0$: $x = \\frac{\\pi}{2} + \\pi k$. $8c^3 - 6c + 1 = 0 \\iff 2(4c^3 - 3c) = -1 \\iff \\cos 3x = -\\frac{1}{2}$: $3x = \\pm\\frac{2\\pi}{3} + 2\\pi k$.<br><br><strong>პასუხი:</strong> $x = \\dfrac{\\pi}{2} + \\pi k$ ან $x = \\pm\\dfrac{2\\pi}{9} + \\dfrac{2\\pi k}{3}$, $k \\in \\mathbb{Z}$.",
    area: "algebra",
    topics: ["trig-eq","sum-formulas","product-sum"],
    grade: 10,
    difficulty: 2,
    type: ["solve"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // 5
  {
    question: "რამდენი $x$ აკმაყოფილებს $\\sin x = \\frac{x}{13}$ ტოლობას? (პასუხი დაასაბუთეთ)",
    options: [],
    tags: [],
    solution: "ამონახსნები $|x| \\le 13$-ზეა ($|\\sin x| \\le 1$), $x = 0$ ერთ-ერთია, ხოლო ამონახსნები სიმეტრიულია. $x > 0$: $(0; \\pi)$-ში ერთი გადაკვეთა (სინუსი ჯერ წრფის ზემოთაა, $\\pi$-ში ქვემოთ); $(2\\pi; 3\\pi)$-ში ორი (სინუსი $1$-მდე ადის, წრფე $< 0{,}73$); $(4\\pi; 13]$-ში სინუსი $\\sin 13 \\approx 0{,}42$-მდე ადის, წრფე $> 0{,}96$ — არცერთი; დანარჩენ შუალედებში სინუსი უარყოფითია.<br><br>$1 + 2(1 + 2) = 7$.<br><br><strong>პასუხი:</strong> $7$.",
    area: "algebra",
    topics: ["trig-identities"],
    grade: 10,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // 6
  {
    question: "ცნობილია, რომ $a^2 + b^2 = 1$, $c^2 + d^2 = 1$, $ac + bd = 0$. იპოვეთ $ab + cd$. (პასუხი დაასაბუთეთ)",
    options: [],
    tags: [],
    solution: "$a = \\cos α$, $b = \\sin α$, $c = \\cos γ$, $d = \\sin γ$. $ac + bd = \\cos(α - γ) = 0$, $γ = α \\pm \\frac{\\pi}{2}$.<br><br>$ab + cd = \\dfrac{\\sin 2α + \\sin 2γ}{2} = \\dfrac{\\sin 2α + \\sin(2α \\pm \\pi)}{2} = 0$.<br><br><strong>პასუხი:</strong> $0$.",
    area: "algebra",
    topics: [],
    grade: 10,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // 7
  {
    question: "წესიერი სამკუთხედის თითოეულ გვერდზე გავლებული სიბრტყეები ერთ $K$ წერტილში გადაიკვეთებიან და სამკუთხედის სიბრტყესთან $60°$-იან კუთხეებს ქმნიან. მანძილი $K$ წერტილიდან სამკუთხედის სიბრტყემდე $6\\sqrt{3}$-ის ტოლია. იპოვეთ სამკუთხედში ჩახაზული წრეწირის რადიუსი.",
    options: [],
    tags: [],
    solution: "$K$-ს გეგმილი $O$ სამივე გვერდისგან თანაბრადაა დაშორებული (ტოლი დახრის კუთხეები), ე.ი. ჩახაზული წრეწირის ცენტრია და $O$-დან გვერდამდე მანძილი $r$-ია.<br><br>$\\tan 60° = \\dfrac{6\\sqrt{3}}{r}$, $r = 6$.<br><br><strong>პასუხი:</strong> $6$.",
    area: "geometry",
    topics: ["regular-polygon","inscribed-circum"],
    grade: 10,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // 8
  {
    question: "$60°$-იანი ორწახნაგა კუთხის ერთ წახნაგზე მოცემულია $ABCD$ პარალელოგრამი, რომლის $AC$ და $BD$ დიაგონალებია $6$ და $8$, ხოლო ერთ-ერთი გვერდია $5$. ამ პარალელოგრამის $A$, $B$, $C$ და $D$ წვეროებიდან ორწახნაგა კუთხის მეორე წახნაგზე დაშვებულია $AA_1$, $BB_1$, $CC_1$ და $DD_1$ მართობები. იპოვეთ $A_1B_1C_1D_1$ ოთხკუთხედის ფართობი.",
    options: [],
    tags: [],
    solution: "ნახევარდიაგონალები $3$ და $4$, გვერდი $5$: $3^2 + 4^2 = 5^2$ — დიაგონალები მართობულია, პარალელოგრამი რომბია, $S = \\dfrac{6 \\cdot 8}{2} = 24$.<br><br>გეგმილის ფართობი: $24\\cos 60° = 12$.<br><br><strong>პასუხი:</strong> $12$.",
    area: "prob-stats",
    topics: ["combinatorics","parallelogram","angles-space"],
    grade: 10,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // 9
  {
    question: "სიბრტყის გარეთ მდებარე წერტილიდან ამ სიბრტყისადმი გავლებულია მართობი და ორი ტოლი დახრილი, რომლებიც მართობთან $\\alpha$ კუთხეს ქმნიან. იპოვეთ კუთხე დახრილთა გეგმილებს შორის, თუ დახრილებს შორის კუთხე $\\beta$-ს ტოლია.",
    options: [],
    tags: [],
    solution: "მართობი $h$, დახრილები $\\dfrac{h}{\\cos α}$, გეგმილები $h\\tan α$. $AB$ ორ სამკუთხედში: $AB = 2\\dfrac{h}{\\cos α}\\sin\\dfrac{β}{2} = 2h\\tan α\\sin\\dfrac{φ}{2}$.<br><br>$\\sin\\dfrac{φ}{2} = \\dfrac{\\sin(β/2)}{\\sin α}$.<br><br><strong>პასუხი:</strong> $φ = 2\\arcsin\\dfrac{\\sin(β/2)}{\\sin α}$.",
    area: "solid",
    topics: ["perpendicular-space"],
    grade: 10,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // 10
  {
    question: "მანძილი სამკუთხედის წვეროებიდან $\\alpha$ სიბრტყემდე $5$, $6$ და $7$-ის ტოლია. იპოვეთ მანძილი ამ სამკუთხედის მედიანების გადაკვეთის წერტილიდან $\\alpha$ სიბრტყემდე.",
    options: [],
    tags: [],
    solution: "მედიანების გადაკვეთის წერტილის მანძილი წვეროების ნიშნიანი მანძილების საშუალოა. თუ სამივე წვერო სიბრტყის ერთ მხარესაა: $\\dfrac{5 + 6 + 7}{3} = 6$. თუ ერთი მეორე მხარესაა: $\\dfrac{|5 + 6 - 7|}{3} = \\dfrac{4}{3}$, $\\dfrac{|5 - 6 + 7|}{3} = 2$, $\\dfrac{|-5 + 6 + 7|}{3} = \\dfrac{8}{3}$.<br><br><strong>პასუხი:</strong> $6$ (ერთ მხარეს); სხვადასხვა მხარეს — $\\dfrac{4}{3}$, $2$ ან $\\dfrac{8}{3}$.",
    area: "geometry",
    topics: ["notable-points"],
    grade: 10,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  }
];
