quizData = [
  // 1
  {
    question: "ამოხსენით უტოლობა: $\\frac{{(x - 2x^2)}^3{(3x + 9)}}{- x^2 + 5x - 6} \\leq 0 $",
    options: [],
    tags: [],
    solution: "$x - 2x^2 = -x(2x - 1)$, $-x^2 + 5x - 6 = -(x - 2)(x - 3)$. ნიშნებით გამოსახულება ემთხვევა $\\dfrac{x^3(2x - 1)^3(x + 3)}{(x - 2)(x - 3)}$-ს (დადებითი მამრავლი $3$ გამოვტოვეთ), ხოლო კენტი ხარისხები ნიშანს არ ცვლის: $\\dfrac{x(2x - 1)(x + 3)}{(x - 2)(x - 3)} \\le 0$.<br><br>კრიტიკული წერტილები: $-3, 0, \\frac{1}{2}, 2, 3$. ინტერვალების მეთოდით (მარჯვნიდან $+$, შემდეგ ნიშნები მონაცვლეობს):<br><br><strong>პასუხი:</strong> $x \\in (-\\infty; -3] \\cup \\left[0; \\dfrac{1}{2}\\right] \\cup (2; 3)$.",
    area: "algebra",
    topics: ["quadratic-ineq"],
    grade: 9,
    difficulty: 2,
    type: ["solve"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // 2
  {
    question: "სამკუთხედის სამი გვერდის სიგრძეა $13$სმ, $14$სმ და $15$სმ. იპოვეთ ამ სამკუთხედზე შემოხაზული და ამ სამკუთხედში ჩახაზული წრეწირების რადიუსები.",
    options: [],
    tags: [],
    solution: "ჰერონი: $p = 21$, $S = \\sqrt{21 \\cdot 8 \\cdot 7 \\cdot 6} = 84$.<br><br>$R = \\dfrac{abc}{4S} = \\dfrac{13 \\cdot 14 \\cdot 15}{336} = \\dfrac{65}{8}$, $r = \\dfrac{S}{p} = \\dfrac{84}{21} = 4$.<br><br><strong>პასუხი:</strong> $R = \\dfrac{65}{8}$ სმ, $r = 4$ სმ.",
    area: "geometry",
    topics: ["inscribed-circum"],
    grade: 9,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // 3
  {
    question: "ამოზნექილ $ABCD$ ოთხკუთხედში $AC$ და $BD$ დიაგონალები $O$ წერტილში იკვეთებიან. \nდაამტკიცეთ, რომ $AOB$ და $COD$ სამკუთხედების ფართობების ნამრავლი უდრის $BOC$ და $AOD$ სამკუთხედების ფართობების ნამრავლს.",
    options: [],
    tags: [],
    solution: "დიაგონალებს შორის კუთხე იყოს $φ$; ოთხივე სამკუთხედის წვეროსთან $O$ კუთხე $φ$-ა ან $180° - φ$, სინუსი ერთნაირია.<br><br>$S_{AOB} \\cdot S_{COD} = \\dfrac{1}{4} AO \\cdot BO \\cdot CO \\cdot DO \\sin^2 φ$ და $S_{BOC} \\cdot S_{AOD} = \\dfrac{1}{4} BO \\cdot CO \\cdot AO \\cdot DO \\sin^2 φ$ — ტოლია.<br><br><strong>პასუხი:</strong> დამტკიცებულია.",
    area: "geometry",
    topics: ["area-formulas"],
    grade: 9,
    difficulty: 2,
    type: ["proof"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // 4
  {
    question: "$a$ პარამეტრის რა მნიშვნელობებისათვის იქნება $ y = (x - 2a)^2 - 3a + 1 $ პარაბოლის წვერო მეორე მეოთხედში?",
    options: [],
    tags: [],
    solution: "წვერო: $(2a; 1 - 3a)$. მეორე მეოთხედი: $2a < 0$ და $1 - 3a > 0$, ანუ $a < 0$.<br><br><strong>პასუხი:</strong> $a < 0$.",
    area: "algebra",
    topics: ["special-products","linear-func","quadratic-func"],
    grade: 9,
    difficulty: 2,
    type: ["compute"],
    method: ["parameter"],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // 5
  {
    question: "ტრაპეციის დიაგონალი ამ ტრაპეციის ფართობს ყოფს შეფარდებით $3:5$. იპოვეთ რა შეფარდებით გაყოფს ამ ტრაპეციის ფართობს შუა ხაზი?",
    options: [],
    tags: [],
    solution: "დიაგონალით მიღებულ ორ სამკუთხედს საერთო სიმაღლე აქვს, ამიტომ ფუძეები $3 : 5$-ია: $3k$ და $5k$, შუახაზი $4k$.<br><br>შუახაზი სიმაღლეს შუაზე ყოფს: ფართობები $\\dfrac{3k + 4k}{2} : \\dfrac{4k + 5k}{2} = 7 : 9$.<br><br><strong>პასუხი:</strong> $7 : 9$.",
    area: "geometry",
    topics: ["trapezoid"],
    grade: 9,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // 6
  {
    question: "იპოვეთ ცვლადის ყველა მნიშვნელობა, რომლისთვისაც სამართლიანია: <br><br> ა) $|x - 3| + |x + 2| = 5$ <br><br> ბ) $|x - 1| + |x - 8| > 9$",
    options: [],
    tags: [],
    solution: "ა) მანძილების ჯამი $x$-დან $3$-მდე და $-2$-მდე, ხოლო $3 - (-2) = 5$. ტოლობა სრულდება ზუსტად $-2 \\le x \\le 3$-ზე.<br><br>ბ) $1$-სა და $8$-ს შორის ჯამი $7$-ია. $x < 1$: $9 - 2x > 9$, $x < 0$. $x > 8$: $2x - 9 > 9$, $x > 9$.<br><br><strong>პასუხი:</strong> ა) $x \\in [-2; 3]$; ბ) $x \\in (-\\infty; 0) \\cup (9; +\\infty)$.",
    area: "algebra",
    topics: ["abs-eq"],
    grade: 9,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // 7
  {
  image: "quizzes/class-9/images/image2.png",
    question: "სამკუთხედის ფერდი დაყოფილია $4$ ტოლ ნაწილად და დაყოფის წერტილებიდან გავლებულია ფუძის პარალელური მონაკვეთები ისე, როგორც ნახაზზეა ნაჩვენები. \nრას უდრის სამკუთხედის გამუქებული და გაუმუქებული ნაწილების ფართობების შეფარდება?",
    options: [],
    tags: [],
    solution: "პარალელური მონაკვეთების სიგრძეები $1 : 2 : 3 : 4$-ის პროპორციულია, ყოველი ზოლის სიმაღლე ერთნაირია. $k$-ურ ზოლს დიაგონალი ყოფს გამუქებულ სამკუთხედად ფუძით $k$ და გაუმუქებელ სამკუთხედად ფუძით $k - 1$ (ზედა ზოლი მთლიანად გამუქებულია).<br><br>გამუქებული: $1 + 2 + 3 + 4 = 10$, გაუმუქებელი: $0 + 1 + 2 + 3 = 6$ ნაწილი.<br><br><strong>პასუხი:</strong> $5 : 3$.",
  area: "geometry",
  topics: ["area-ratios"],
  grade: 9,
  difficulty: 3,
  type: ["compute"],
  method: [],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
  },
  // 8
  {
    question: "მოცემულია $ x^2 + 2ax - 7a = 0$ კვადრატული განტოლება, რომლის ამონახსნებია $x_1$ და $x_2$. იპოვეთ $ x_1^2 + x_2^2 + x_1x_2$ გამოსახულების მინიმალური მნიშვნელობა.",
    options: [],
    tags: [],
    solution: "$x_1 + x_2 = -2a$, $x_1x_2 = -7a$: $x_1^2 + x_2^2 + x_1x_2 = (x_1 + x_2)^2 - x_1x_2 = 4a^2 + 7a$.<br><br>ფესვები არსებობს, როცა $D = 4a^2 + 28a \\ge 0$: $a \\le -7$ ან $a \\ge 0$. $4a^2 + 7a$-ის წვერო $a = -\\frac{7}{8}$ დაუშვებელ შუალედშია, ამიტომ მინიმუმი ბოლოებზეა: $a = 0$-ზე $0$, $a = -7$-ზე $147$.<br><br><strong>პასუხი:</strong> $0$.",
    area: "algebra",
    topics: ["quadratic-eq","vieta"],
    grade: 9,
    difficulty: 3,
    type: ["solve"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // 9
  {
    question: "$ABC$ სამკუთხედის $AB$ გვერდზე აღებულია $D$ წერტილი და $BC$ გვერდზე $E$ წერტილი ისე, რომ $AD:DB = 2:1$ და $BE:EC = 1:3$. $AE$ და $DC$ იკვეთება $K$ წერტილში. იპოვეთ $AKC$ და $ABC$ სამკუთხედების ფართობების შეფარდება.",
    options: [],
    tags: [],
    solution: "მასები: $AD : DB = 2 : 1$ ⇒ $m_A = 3$, $m_B = 6$; $BE : EC = 1 : 3$ ⇒ $m_C = 2$. $E$-ს მასა $8$, ამიტომ $AK : KE = 8 : 3$.<br><br>$S_{AEC} = \\dfrac{3}{4}S_{ABC}$, $S_{AKC} = \\dfrac{8}{11}S_{AEC} = \\dfrac{6}{11}S_{ABC}$.<br><br><strong>პასუხი:</strong> $\\dfrac{6}{11}$.",
    area: "geometry",
    topics: ["area-ratios"],
    grade: 9,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // 10
  {
    question: "იპოვეთ $a$ პარამეტრის ყველა მნიშვნელობა, რომლისთვისაც $ ax^2 + (2a - 1)x + a + 1 = 0 $ განტოლების ერთი ფესვი იქნება $(-1; 0)$ შუალედში, ხოლო მეორე ფესვი $(0; 1)$ შუალედში.",
    options: [],
    tags: [],
    solution: "$f(x) = ax^2 + (2a - 1)x + a + 1$: $f(-1) = 2$, $f(0) = a + 1$, $f(1) = 4a$.<br><br>ერთი ფესვი $(-1; 0)$-ში და მეორე $(0; 1)$-ში ნიშნავს $f(-1)f(0) < 0$ და $f(0)f(1) < 0$: $a + 1 < 0$ და $4a > 0$ — ერთდროულად შეუძლებელია.<br><br><strong>პასუხი:</strong> ასეთი $a$ არ არსებობს.",
    area: "algebra",
    topics: ["quadratic-eq"],
    grade: 9,
    difficulty: 3,
    type: ["solve"],
    method: ["parameter"],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  }
];
