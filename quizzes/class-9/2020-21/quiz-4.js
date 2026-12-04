quizData = [
  // 1
  {
    question: "იპოვეთ $1; 2; 2; 3; 3; 3; 4; 4; 5$ მონაცემების მოდა, მედიანა, საშუალო, გაბნევის დიაპაზონი, დისპერსია და საშუალო კვადრატული გადახრა.",
    options: [],
    tags: [],
    solution: "მონაცემები უკვე დალაგებულია, $n = 9$. მოდა $3$ (სამჯერ გვხვდება), მედიანა — მე-$5$ რიცხვი, $3$. საშუალო: $\\dfrac{27}{9} = 3$. დიაპაზონი: $5 - 1 = 4$.<br><br>გადახრების კვადრატები: $4, 1, 1, 0, 0, 0, 1, 1, 4$, ჯამი $12$. დისპერსია: $\\dfrac{12}{9} = \\dfrac{4}{3}$, საშუალო კვადრატული გადახრა: $\\sqrt{\\dfrac{4}{3}} = \\dfrac{2\\sqrt{3}}{3}$.<br><br><strong>პასუხი:</strong> მოდა $3$, მედიანა $3$, საშუალო $3$, დიაპაზონი $4$, დისპერსია $\\dfrac{4}{3}$, გადახრა $\\dfrac{2\\sqrt{3}}{3}$.",
    area: "prob-stats",
    topics: ["statistics"],
    grade: 9,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // 2
  {
    question: "ვთქვათ, ვაგორებთ ორ იდეალურ კამათელს. $A$ არის ხდომილობა იმისა, რომ ორივე კამათელზე მოსული რიცხვი კენტია, ხოლო $B$ არის ხდომილობა იმისა, რომ ორივე კამათელზე მოსული რიცხვი ლუწია. იპოვეთ $A$, $A \\cap B$, $A \\cup B$ და $A \\setminus B$ ხდომილობების ალბათობები.",
    options: [],
    tags: [],
    solution: "$P(A) = \\dfrac{3}{6} \\cdot \\dfrac{3}{6} = \\dfrac{1}{4}$, ასევე $P(B) = \\dfrac{1}{4}$. $A$ და $B$ ერთად ვერ მოხდება: $P(A \\cap B) = 0$.<br><br>$P(A \\cup B) = \\dfrac{1}{4} + \\dfrac{1}{4} = \\dfrac{1}{2}$, $A \\setminus B = A$, ამიტომ $P(A \\setminus B) = \\dfrac{1}{4}$.<br><br><strong>პასუხი:</strong> $\\dfrac{1}{4}$; $0$; $\\dfrac{1}{2}$; $\\dfrac{1}{4}$.",
    area: "prob-stats",
    topics: ["probability","sets","function-props"],
    grade: 9,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // 3
  {
    question: "განსაზღვრეთ იმ მრავალკუთხედის გვერდების რაოდენობა, რომლის შიგა კუთხეების გრადუსული ზომები ადგენენ არითმეტიკულ პროგრესიას $120^\\circ$-ის ტოლი პირველი წევრით და $5^\\circ$-ის ტოლი სხვაობით.",
    options: [],
    tags: [],
    solution: "კუთხეების ჯამი: $120n + \\dfrac{5n(n - 1)}{2} = 180(n - 2)$, ანუ $n^2 - 25n + 144 = 0$, $n = 9$ ან $n = 16$.<br><br>$n = 16$-ზე უდიდესი კუთხე $120° + 75° = 195° > 180°$ — ამოზნექილ მრავალკუთხედში შეუძლებელია. $n = 9$-ზე უდიდესი $160°$.<br><br><strong>პასუხი:</strong> $9$.",
    area: "algebra",
    topics: ["arithmetic-prog","polygon-basics"],
    grade: 9,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // 4
  {
    question: "სამი მსროლელი ერთმანეთისგან დამოუკიდებლად თითოჯერ ესვრის მიზანში. პირველის მიერ მიზანში მოხვედრის ალბათობაა $0{,}6$, მეორის − $0{,}7$, მესამის − $0{,}8$. იპოვეთ ალბათობა იმისა, რომ <br><br> ა) სამივე ააცილებს მიზანს; <br><br> ბ) ერთი მაინც მოახვედრებს მიზანს; <br><br> გ) ზუსტად ერთი მოახვედრებს მიზანს.",
    options: [],
    tags: [],
    solution: "ა) $0{,}4 \\cdot 0{,}3 \\cdot 0{,}2 = 0{,}024$.<br><br>ბ) $1 - 0{,}024 = 0{,}976$.<br><br>გ) $0{,}6 \\cdot 0{,}3 \\cdot 0{,}2 + 0{,}4 \\cdot 0{,}7 \\cdot 0{,}2 + 0{,}4 \\cdot 0{,}3 \\cdot 0{,}8 = 0{,}036 + 0{,}056 + 0{,}096 = 0{,}188$.<br><br><strong>პასუხი:</strong> ა) $0{,}024$; ბ) $0{,}976$; გ) $0{,}188$.",
    area: "prob-stats",
    topics: ["probability","linear-ineq"],
    grade: 9,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // 5
  {
    question: "ვირჩევთ შემთხვევით $x$ და $y$ ორ რიცხვს $[0; 4]$ შუალედიდან. იპოვეთ ალბათობა იმ ხდომილობისა, რომ $(x − 2)^2 + (y − 2)^2$ სიდიდე არ აღემატება $1$-ს.",
    options: [],
    tags: [],
    solution: "$(x; y)$ თანაბრადაა განაწილებული $4 \\times 4$ კვადრატში (ფართობი $16$). პირობა ნიშნავს, რომ წერტილი $(2; 2)$ ცენტრის, $1$ რადიუსის წრეშია (ფართობი $\\pi$), რომელიც მთლიანად კვადრატშია.<br><br>$P = \\dfrac{\\pi}{16}$.<br><br><strong>პასუხი:</strong> $\\dfrac{\\pi}{16}$.",
    area: "prob-stats",
    topics: ["probability"],
    grade: 9,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // 6
  {
    question: "აჩვენეთ, რომ ნებისმიერი ნატურალური $n$ რიცხვისათვის $3^{n+1} \\cdot 5^n + 2^{3n+2}$ იყოფა $7$-ზე.",
    options: [],
    tags: [],
    solution: "$3^{n+1} \\cdot 5^n + 2^{3n+2} = 3 \\cdot 15^n + 4 \\cdot 8^n$. $15 \\equiv 1$ და $8 \\equiv 1 \\pmod 7$, ამიტომ გამოსახულება $\\equiv 3 + 4 = 7 \\equiv 0 \\pmod 7$.<br><br><strong>პასუხი:</strong> დამტკიცებულია.",
    area: "algebra",
    topics: ["divisibility","powers"],
    grade: 9,
    difficulty: 3,
    type: ["proof"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // 7
  {
    question: "$Oxy$ მართკუთხა საკოორდინატო სიბრტყეზე მოცემულია $A(1;1)$, $B(9; 7)$ და $C(1; 7)$ წერტილები. დაწერეთ $ABC$ სამკუთხედზე შემოხაზული წრეწირის განტოლება.",
    options: [],
    tags: [],
    solution: "$AC$ ვერტიკალურია ($x = 1$), $CB$ ჰორიზონტალური ($y = 7$), ამიტომ $∠C = 90°$ და $AB$ დიამეტრია. ცენტრი $AB$-ს შუაწერტილია $(5; 4)$, რადიუსი $\\dfrac{\\sqrt{64 + 36}}{2} = 5$.<br><br><strong>პასუხი:</strong> $(x - 5)^2 + (y - 4)^2 = 25$.",
    area: "geometry",
    topics: ["inscribed-circum","line-circle-eq"],
    grade: 9,
    difficulty: 3,
    type: ["solve"],
    method: ["coordinates"],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // 8
  {
    question: "$Oxy$ მართკუთხა საკოორდინატო სიბრტყეზე მოცემულია $3x − 2y = 7$ ტოლობით განსაზღვრული $a$ წრფე, $x + 2y = 13$ ტოლობით განსაზღვრული $b$ წრფე და $A(1; 1)$ წერტილი. იპოვეთ <br><br> ა) $a$ და $b$ წრფეების გადაკვეთის $B$ წერტილის კოორდინატები; <br><br> ბ) $a$ და $b$ წრფეებს შორის კუთხის კოსინუსი; <br><br> გ) მანძილი $A$ წერტილიდან $B$ წერტილამდე; <br><br> დ) მანძილი $A$ წერტილიდან $a$ წრფემდე.",
    options: [],
    tags: [],
    solution: "ა) შევკრიბოთ: $4x = 20$, $x = 5$, $y = 4$: $B(5; 4)$.<br><br>ბ) ნორმალები $(3; -2)$ და $(1; 2)$: $\\cos φ = \\dfrac{|3 - 4|}{\\sqrt{13} \\cdot \\sqrt{5}} = \\dfrac{1}{\\sqrt{65}}$.<br><br>გ) $AB = \\sqrt{16 + 9} = 5$.<br><br>დ) $\\dfrac{|3 - 2 - 7|}{\\sqrt{13}} = \\dfrac{6}{\\sqrt{13}}$.<br><br><strong>პასუხი:</strong> ა) $(5; 4)$; ბ) $\\dfrac{1}{\\sqrt{65}}$; გ) $5$; დ) $\\dfrac{6}{\\sqrt{13}}$.",
    area: "geometry",
    topics: ["line-circle-eq","linear-ineq"],
    grade: 9,
    difficulty: 3,
    type: ["compute"],
    method: ["coordinates"],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // 9
  {
    question: "$ABCD$ პარალელოგრამში $\\vec{AB}$, $\\vec{AD}$ და $\\vec{BD}$ ვექტორების სიგრძეებია $a$, $b$ და $c$, შესაბამისად. იპოვეთ $\\vec{AC}$ და $\\vec{BC}$ ვექტორების სკალარული ნამრავლი.",
    options: [],
    tags: [],
    solution: "$\\vec{AC} = \\vec{AB} + \\vec{AD}$, $\\vec{BC} = \\vec{AD}$, ამიტომ $\\vec{AC} \\cdot \\vec{BC} = \\vec{AB} \\cdot \\vec{AD} + b^2$.<br><br>$\\vec{BD} = \\vec{AD} - \\vec{AB}$: $c^2 = a^2 + b^2 - 2\\vec{AB} \\cdot \\vec{AD}$, ანუ $\\vec{AB} \\cdot \\vec{AD} = \\dfrac{a^2 + b^2 - c^2}{2}$.<br><br>$\\vec{AC} \\cdot \\vec{BC} = \\dfrac{a^2 + 3b^2 - c^2}{2}$.<br><br><strong>პასუხი:</strong> $\\dfrac{a^2 + 3b^2 - c^2}{2}$.",
    area: "geometry",
    topics: ["parallelogram","dot-product","vectors"],
    grade: 9,
    difficulty: 3,
    type: ["compute"],
    method: ["vectors"],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // 10
  {
    question: "$Oxy$ მართკუთხა საკოორდინატო სიბრტყეზე მოცემულია $A(2;1)$, $B(4; 7)$ და $C(8; 3)$ წერტილები. იპოვეთ $ABC$ სამკუთხედის სიმაღლეების გადაკვეთის წერტილის კოორდინატები.",
    options: [],
    tags: [],
    solution: "$BC = (4; -4)$, $A$-დან სიმაღლე: $(x - 2) - (y - 1) = 0$, ანუ $y = x - 1$. $AC = (6; 2)$, $B$-დან სიმაღლე: $6(x - 4) + 2(y - 7) = 0$, ანუ $3x + y = 19$.<br><br>გადაკვეთა: $4x - 1 = 19$, $x = 5$, $y = 4$. (შემოწმება: $C$-დან სიმაღლეზეც დევს, $\\overrightarrow{CH} \\cdot \\overrightarrow{AB} = -6 + 6 = 0$.)<br><br><strong>პასუხი:</strong> $(5; 4)$.",
    area: "geometry",
    topics: ["notable-points","line-circle-eq"],
    grade: 9,
    difficulty: 3,
    type: ["compute"],
    method: ["coordinates"],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  }
];
