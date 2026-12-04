// saweria
quizData = [
  // 1
  {
    question: "ამოხსენით $\\begin{cases} 3(x − y) − 2(x − y)^2 = −2 \\\\ 2x + 7y = −5 \\end{cases}$ განტოლებათა სისტემა.",
    options: [],
    tags: [],
    solution: "აღვნიშნოთ $t = x - y$: $3t - 2t^2 = -2$, $2t^2 - 3t - 2 = 0$, $t = 2$ ან $t = -\\dfrac{1}{2}$.<br><br>$t = 2$: $x = y + 2$, $2y + 4 + 7y = -5$, $y = -1$, $x = 1$.<br><br>$t = -\\dfrac{1}{2}$: $x = y - \\dfrac{1}{2}$, $9y - 1 = -5$, $y = -\\dfrac{4}{9}$, $x = -\\dfrac{17}{18}$.<br><br><strong>პასუხი:</strong> $(1; -1)$ და $\\left(-\\dfrac{17}{18}; -\\dfrac{4}{9}\\right)$.",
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
    tags: [],
    solution: "$x = 2$ ფესვია: $8 + 20 - 4 - 24 = 0$. გავყოთ $x - 2$-ზე: $x^3 + 5x^2 - 2x - 24 = (x - 2)(x^2 + 7x + 12) = (x - 2)(x + 3)(x + 4)$.<br><br><strong>პასუხი:</strong> $x = 2$, $x = -3$, $x = -4$.",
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
    tags: [],
    solution: "პირველიდან $y = -3 - 25x$. ჩავსვათ: $-3 - 25x - kx^2 = -5x + 1$, ანუ $kx^2 + 20x + 4 = 0$.<br><br>$k = 0$: $x = -\\dfrac{1}{5}$ — ერთი ამონახსნი. $k \\ne 0$: ერთი ამონახსნი, როცა $D = 400 - 16k = 0$, $k = 25$.<br><br><strong>პასუხი:</strong> $k = 0$ ან $k = 25$.",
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
    tags: [],
    solution: "ნაშთი $2x + 1$-ზე გაყოფისას უდრის $P\\left(-\\dfrac{1}{2}\\right)$-ს: $8 \\cdot \\left(-\\dfrac{1}{8}\\right) + 2 \\cdot \\dfrac{1}{4} - \\dfrac{3}{2} - 1 = -1 + 0{,}5 - 1{,}5 - 1 = -3$.<br><br><strong>პასუხი:</strong> $-3$.",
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
    tags: [],
    solution: "საჭიროა $-2x - 6 \\ge 0$, ანუ $x \\le -3$.<br><br>$x^2 + 2x - 4 = -2x - 6$: $x^2 + 4x + 2 = 0$, $x = -2 \\pm \\sqrt{2}$; პირობას აკმაყოფილებს $x = -2 - \\sqrt{2}$.<br><br>$x^2 + 2x - 4 = 2x + 6$: $x^2 = 10$, $x = \\pm\\sqrt{10}$; პირობას აკმაყოფილებს $x = -\\sqrt{10}$.<br><br><strong>პასუხი:</strong> $x = -2 - \\sqrt{2}$ ან $x = -\\sqrt{10}$.",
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
    tags: [],
    solution: "სამგზავროს სიჩქარე $u$, საბარგოსი $v$: $\\dfrac{480}{v} - \\dfrac{480}{u} = 4$, ანუ $uv = 120(u - v)$; $\\dfrac{480}{v + 2} - \\dfrac{480}{u + 8} = 5$, ანუ $96(u - v + 6) = (u + 8)(v + 2)$.<br><br>მეორეში ჩავსვათ $uv = 120(u - v)$: $13u - 8v = 280$. შემდეგ $120(u - v) = uv$ იძლევა $v^2 + 110v - 4200 = 0$, $v = 30$, $u = 40$.<br><br>შემოწმება: $16 - 12 = 4$, $15 - 10 = 5$.<br><br><strong>პასუხი:</strong> სამგზავრო $40$ კმ/სთ, საბარგო $30$ კმ/სთ.",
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
    tags: [],
    solution: "$AC ⊥ CD$, ამიტომ $∠ACD = 90°$ და $AD$ შემოხაზული წრეწირის დიამეტრია: $AD = 20$.<br><br>$AC = AD \\cos 30° = 10\\sqrt{3}$, სიმაღლე $= AC \\sin 30° = 5\\sqrt{3}$ სმ.<br><br><strong>პასუხი:</strong> $5\\sqrt{3}$ სმ.",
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
    tags: [],
    solution: "$C$-ზე გავავლოთ $AB$-ს პარალელური $CE$ ($E \\in AD$): $ABCE$ პარალელოგრამია, $CE = 5$, $AE = 9$, $ED = 7$, $∠CED = ∠A$.<br><br>$CD^2 = 25 + 49 - 2 \\cdot 5 \\cdot 7 \\cdot \\dfrac{1}{7} = 64$, $CD = 8$ სმ.<br><br><strong>პასუხი:</strong> $8$ სმ.",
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
    tags: [],
    solution: "ბისექტრისა: $BK : KC = AB : AC = 2 : 1$, $BK = 2$, $KC = 1$. $AK^2 = AB \\cdot AC - BK \\cdot KC = 8 - 2 = 6$, $AK = \\sqrt{6}$.<br><br>$BM \\parallel AC$, ამიტომ $KBM \\sim KCA$: $\\dfrac{KM}{KA} = \\dfrac{BK}{KC} = 2$.<br><br>$KM = 2\\sqrt{6}$.<br><br><strong>პასუხი:</strong> $2\\sqrt{6}$.",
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
    tags: [],
    solution: "$DM \\parallel BC$: $∠MDC = ∠DCB = ∠DCM$, ამიტომ $MDC$ ტოლფერდაა და $CM = DM$.<br><br>$AMD$ სამკუთხედში $∠A = α$, $∠ADM = ∠B = β$. სინუსების თეორემა: $\\dfrac{DM}{\\sin α} = \\dfrac{AM}{\\sin β}$, $DM = \\dfrac{2\\sin α}{\\sin β}$.<br><br><strong>პასუხი:</strong> $CM = \\dfrac{2\\sin\\alpha}{\\sin\\beta}$.",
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
