quizData = [
  // 1
  {
    question: "ამოხსენით განტოლება: $\\log_3(3x - 20) - \\log_3(2x - 19) = \\log_{\\sqrt{3}} \\sqrt{x}$",
    options: [],
    solution: "ლოგარითმების განსაზღვრის არეა $x>19/2$. ფუძის შეცვლით $\\log_{\\sqrt3}\\sqrt x=\\log_3x$, ამიტომ $\\dfrac{3x-20}{2x-19}=x$. გამრავლებით მივიღებთ $2(x-1)(x-10)=0$. განსაზღვრის არეში მხოლოდ $10$ შედის.<br><br><strong>პასუხი:</strong> $x=10$.",
    tags: ["logarithmic equation"],
    area: "algebra",
    topics: ["log-eq"],
    grade: 11,
    difficulty: 2,
    type: ["solve"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  // 2
  {
    question: "$M$ წერტილი კონუსის წვეროა. ამ კონუსის მსახველი ფუძის სიბრტყესთან ადგენს $45^\\circ$-ის ტოლ კუთხეს. $MA$ და $MB$ მსახველებია. $AB = 6$სმ. მანძილი კონუსის ფუძის ცენტრიდან $AB$ ქორდამდე $4$სმ-ის ტოლია. იპოვეთ კონუსის გვერდითი ზედაპირის ფართობი.",
    options: [],
    solution: "ქორდის ნახევარია $3$ სმ. რადიუსი ქორდის შუაწერტილიდან ცენტრამდე მონაკვეთთან და ნახევარქორდასთან ქმნის მართკუთხა სამკუთხედს, ამიტომ $r=\\sqrt{3^2+4^2}=5$ სმ. მსახველის გეგმილია რადიუსი, ამიტომ მსახველის სიგრძეა $5/\\cos45^\\circ=5\\sqrt2$.<br><br><strong>პასუხი:</strong> $25\\sqrt2\\,\\pi$ სმ$^2$.",
    tags: ["geometry", "cone", "surface area"],
    area: "solid",
    topics: ["cone","volume-surface"],
    grade: 11,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  // 3
  {
    question: "ამოხსენით უტოლობა: $(0{,}11)^{\\log_2 \\dfrac{3x - 2}{4x - 1}} < 1$",
    options: [],
    solution: "რადგან $0<0{,}11<1$, ხარისხი ერთზე ნაკლებია, როცა მაჩვენებელი დადებითია. ლოგარითმის ფუძე $2>1$-ია, ამიტომ $\\dfrac{3x-2}{4x-1}>1$, რაც ტოლფასია $\\dfrac{x+1}{4x-1}<0$-ის. ნიშნების შედარება გვაძლევს შუალედს $-1<x<1/4$.<br><br><strong>პასუხი:</strong> $(-1;1/4)$.",
    tags: ["inequality", "logarithmic"],
    area: "algebra",
    topics: ["log-ineq"],
    grade: 11,
    difficulty: 2,
    type: ["solve"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  // 4
  {
    question: "იპოვეთ: \ ა) $\\lim\\limits_{x \\to 3} \\dfrac{x^2 - 9}{\\sqrt{x + 1} - 2}$ \ ბ) $\\lim\\limits_{x \\to \\infty} \\left(\\sqrt{x^2 + x} - \\sqrt{x^2 - x}\\right)$",
    options: [],
    solution: "ა) შეუღლებულზე გამრავლებით და $x-3$-ის შეკვეცით მიიღება $(x+3)(\\sqrt{x+1}+2)$, რომლის ზღვარია $6\\cdot4=24$.<br><br>ბ) რადიკალთა სხვაობა უდრის $\\dfrac{2x}{\\sqrt{x^2+x}+\\sqrt{x^2-x}}$. $x$-ზე შეკვეცის შემდეგ ზღვარია $\\dfrac2{1+1}=1$.<br><br><strong>პასუხი:</strong> ა) $24$, ბ) $1$.",
    tags: ["limits"],
    area: "calculus",
    topics: ["func-limit"],
    grade: 11,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  // 5
  {
    question: "მოცემულია $f(x) = x^2 \\sin3 x$ ; $g(x) = \\ln\\left(x + \\sqrt{3 + x^2}\\right)$ \ ა) იპოვეთ $f'(x)$ ; \ ბ) იპოვეთ $g'(1)$",
    options: [],
    solution: "ნამრავლის წესით $f'(x)=2x\\sin(3x)+3x^2\\cos(3x)$. ჯაჭვის წესით $g'(x)=\\dfrac{1+x/\\sqrt{3+x^2}}{x+\\sqrt{3+x^2}}=\\dfrac1{\\sqrt{3+x^2}}$.<br><br><strong>პასუხი:</strong> ა) $2x\\sin(3x)+3x^2\\cos(3x)$, ბ) $\\dfrac12$.",
    tags: ["derivatives", "functions"],
    area: "calculus",
    topics: ["derivative"],
    grade: 11,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  // 6
  {
    question: "ცილინდრის ღერძული კვეთა კვადრატია. ცილინდრის ერთ ფუძეში გავლებულია $AD$ და $EL$ დიამეტრები, ხოლო მეორე ფუძეში გავლებულია $FK$ და $BC$ დიამეტრები ისე, რომ $ABCD$ და $EFKL$ ოთხკუთხედები ღერძული კვეთებია და ამასთან $ABCD$ და $EFKL$ სიბრტყეები ურთიერთმართობულია. იპოვეთ $AELKF$ ოთხკუთხა პირამიდის მოცულობის შეფარდება ცილინდრის მოცულობასთან.",
    options: [],
    solution: "თუ ცილინდრის რადიუსია $r$, კვადრატული ღერძული კვეთის გამო სიმაღლეა $2r$. პირამიდის ფუძე $ELKF$ კვადრატია გვერდით $2r$. ურთიერთმართობული ღერძული კვეთების გამო $A$-დან ამ კვადრატის სიბრტყემდე მანძილია $r$. ამიტომ პირამიდის მოცულობაა $4r^3/3$, ცილინდრისა კი $2\\pi r^3$.<br><br><strong>პასუხი:</strong> $\\dfrac2{3\\pi}$.",
    tags: ["geometry", "cylinder", "volume ratio"],
    area: "solid",
    topics: ["cylinder","pyramid"],
    grade: 11,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  // 7
  {
    question: "მოცემულია $A(1; 2; 3)$ ; $B(-1; 1; 2)$ ; $C(0; 3; -2)$. იპოვეთ $ABC$ კუთხის კოსინუსი.",
    options: [],
    solution: "$\\overrightarrow{BA}=(2;1;1)$ და $\\overrightarrow{BC}=(1;2;-4)$. სკალარული ნამრავლია $2+2-4=0$. რადგან ორივე ვექტორი არანულოვანია, კუთხე მართია.<br><br><strong>პასუხი:</strong> $0$.",
    tags: ["vectors", "cosine", "angle between vectors"],
    area: "geometry",
    topics: ["vectors"],
    grade: 11,
    difficulty: 3,
    type: ["compute"],
    method: ["coordinates"],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  // 8
  {
    question: "იპოვეთ რომელიმე $y = f(x)$ და რომელიმე $y = g(x)$ ფუნქციები, რომ შესრულდეს: \ $\\lim\\limits_{x \\to 0} x f(x) = 2$ და $\\lim\\limits_{x \\to 2} \\dfrac{g(x)}{x - 2} = 4$",
    options: [],
    solution: "ავიღოთ $f(x)=2/x$, როცა $x\\ne0$, და $g(x)=4(x-2)$. მაშინ $xf(x)$ ნულის მახლობლად მუდმივად $2$-ია, ხოლო $g(x)/(x-2)$ წერტილ $2$-ის მახლობლად მუდმივად $4$-ია. $f(0)$ შეიძლება ნებისმიერი იყოს, თუ ფუნქცია ნულშიც უნდა განისაზღვროს.<br><br><strong>პასუხი:</strong> მაგალითად, $f(x)=2/x$ ($x\\ne0$) და $g(x)=4(x-2)$.",
    tags: ["limits", "function construction"],
    area: "calculus",
    topics: ["func-limit"],
    grade: 11,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  // 9
  {
    question: "$ABCDA_1B_1C_1D_1$ მართკუთხა პარალელეპიპედში $AB = 2$ ; $BC = 4$ ; $AA_1 = 6$. $M$ არის $A_1B_1$ წიბოს შუაწერტილი. იპოვეთ კუთხე $BM$ და $DC_1$ წრფეებს შორის.",
    options: [],
    solution: "$A$ ავიღოთ კოორდინატთა სათავედ, ხოლო ღერძები მივმართოთ $AB$, $AD$ და $AA_1$ წიბოების გასწვრივ. მაშინ $\\overrightarrow{BM}=(-1;0;6)$, $\\overrightarrow{DC_1}=(2;0;6)$. სკალარული ნამრავლია $34$, ხოლო სიგრძეების ნამრავლია $\\sqrt{37}\\sqrt{40}$.<br><br><strong>პასუხი:</strong> $\\arccos\\dfrac{17}{\\sqrt{370}}$.",
    tags: ["geometry", "3D", "angle between lines"],
    area: "prob-stats",
    topics: ["combinatorics","prism"],
    grade: 11,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },

  // 10
  {
    question: "მოცემულია $\\vec{a} = (1; -1; 2)$. იპოვეთ ერთი მაინც წყვილი ისეთი $\\vec{b}$ და $\\vec{c}$ ვექტორებისა, რომელთათვისაც $\\vec{a}$, $\\vec{b}$ და $\\vec{c}$ ვექტორები იქნებიან წყვილ-წყვილად ურთიერთმართობული.",
    options: [],
    solution: "ავიღოთ $\\vec b=(1;1;0)$, რომლის სკალარული ნამრავლი $\\vec a$-სთან არის $1-1=0$. ავიღოთ $\\vec c=(1;-1;-1)$. მაშინ $\\vec a\\cdot\\vec c=1+1-2=0$ და $\\vec b\\cdot\\vec c=1-1=0$.<br><br><strong>პასუხი:</strong> $\\vec b=(1;1;0)$ და $\\vec c=(1;-1;-1)$.",
    tags: ["vectors", "orthogonality"],
    area: "geometry",
    topics: ["vectors"],
    grade: 11,
    difficulty: 3,
    type: ["compute"],
    method: ["vectors","coordinates"],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  }
];
