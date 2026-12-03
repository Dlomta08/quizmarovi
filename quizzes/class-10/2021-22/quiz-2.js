quizData = [
  // 1
  {
    question: "ამოხსენით $\\cos x = a$ განტოლება, სადაც $a = 2 \\cos 20° \\cdot \\cos 40° - \\cos 20°$.",
    options: [],
    solution: "$2\\cos20^\\circ\\cos40^\\circ=\\cos60^\\circ+\\cos20^\\circ$, ამიტომ $a=\\cos60^\\circ=\\dfrac12$.<br><br>$\\cos x=\\dfrac12$: $x=\\pm\\dfrac{\\pi}{3}+2\\pi n$, $n\\in\\mathbb Z$.<br><br><strong>პასუხი:</strong> $x=\\pm\\dfrac{\\pi}{3}+2\\pi n,\\ n\\in\\mathbb{Z}$.",
    tags: [],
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
    solution: "$\\cos^42x-\\sin^42x=(\\cos^22x-\\sin^22x)(\\cos^22x+\\sin^22x)=\\cos4x$.<br><br>მარცხენა მხარე: $\\sin4x\\cos4x=\\dfrac{\\sin8x}{2}$. ამიტომ საჭიროა $\\sin ax=\\sin8x$ ყველა $x$-ზე.<br><br>$x\\to0$-ზე $\\dfrac{\\sin ax}{x}\\to a$ და $\\dfrac{\\sin8x}{x}\\to8$, ამიტომ $a=8$; ის მართლაც გამოდგება.<br><br><strong>პასუხი:</strong> $a=8$.",
    tags: [],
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
    solution: "გრაფიკი მიიღება $y=\\cos x$-ისგან: $Ox$-ის გასწვრივ $2$-ჯერ შეკუმშვით, $Oy$-ის გასწვრივ $3$-ჯერ გაჭიმვით და $1$-ით ზემოთ გადაწევით. მაქსიმუმი $4$ წერტილებში $x=\\pi n$, მინიმუმი $-2$ წერტილებში $x=\\dfrac{\\pi}{2}+\\pi n$.<br><br>განსაზღვრის არე $\\mathbb R$; $-1\\le\\cos2x\\le1$, ამიტომ $-2\\le y\\le4$; პერიოდი $\\dfrac{2\\pi}{2}=\\pi$.<br><br><strong>პასუხი:</strong> $D(y)=\\mathbb{R}$, $E(y)=[-2;4]$, $T=\\pi$.",
    tags: [],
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
    solution: "$c=\\cos x$: $\\cos2x=2c^2-1$, $\\cos4x=8c^4-8c^2+1$. ჯამი: $8c^4-6c^2+c=c(8c^3-6c+1)=0$.<br><br>$8c^3-6c=2(4\\cos^3x-3\\cos x)=2\\cos3x$, ამიტომ განტოლება: $\\cos x\\,(2\\cos3x+1)=0$.<br><br>$\\cos x=0$: $x=\\dfrac{\\pi}{2}+\\pi n$. $\\cos3x=-\\dfrac12$: $3x=\\pm\\dfrac{2\\pi}{3}+2\\pi n$, $x=\\pm\\dfrac{2\\pi}{9}+\\dfrac{2\\pi n}{3}$.<br><br><strong>პასუხი:</strong> $x=\\dfrac{\\pi}{2}+\\pi n$, $x=\\pm\\dfrac{2\\pi}{9}+\\dfrac{2\\pi n}{3},\\ n\\in\\mathbb{Z}$.",
    tags: [],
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
    solution: "$|\\sin x|\\le1$, ამიტომ $|x|\\le13$. ორივე მხარე კენტი ფუნქციაა, ამიტომ ვითვლით $x>0$ ფესვებს და ვაორმაგებთ, $x=0$-ს ცალკე ვამატებთ.<br><br>$(0;\\pi)$: $x\\approx0$-ზე $\\sin x>\\dfrac{x}{13}$, $x=\\pi$-ზე $\\sin x<\\dfrac{x}{13}$ — ერთი ფესვი. $(2\\pi;3\\pi)$: წრფე $0{,}5$–$0{,}73$ დონეზეა, „თაღი“ $1$-მდე ადის — ორი ფესვი. $(4\\pi;13]$: $\\sin x\\le\\sin13\\approx0{,}42<\\dfrac{x}{13}$ — არცერთი. დანარჩენ შუალედებში $\\sin x\\le0<\\dfrac{x}{13}$.<br><br>დადებითი ფესვი $3$-ია, უარყოფითიც $3$, პლუს $x=0$.<br><br><strong>პასუხი:</strong> $7$.",
    tags: [],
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
    solution: "ვთქვათ $a=\\cos\\alpha$, $b=\\sin\\alpha$, $c=\\cos\\gamma$, $d=\\sin\\gamma$. $ac+bd=\\cos(\\alpha-\\gamma)=0$, ამიტომ $\\gamma=\\alpha\\pm\\dfrac{\\pi}{2}+2\\pi k$.<br><br>$ab+cd=\\dfrac{\\sin2\\alpha+\\sin2\\gamma}{2}=\\dfrac{\\sin2\\alpha+\\sin(2\\alpha\\pm\\pi)}{2}=\\dfrac{\\sin2\\alpha-\\sin2\\alpha}{2}=0$.<br><br><strong>პასუხი:</strong> $0$.",
    tags: [],
    area: "algebra",
    topics: ["sum-formulas","trig-identities"],
    grade: 10,
    difficulty: 3,
    type: ["compute"],
    method: ["substitution"],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  // 7
  {
    question: "წესიერი სამკუთხედის თითოეულ გვერდზე გავლებული სიბრტყეები ერთ $K$ წერტილში გადაიკვეთებიან და სამკუთხედის სიბრტყესთან $60°$-იან კუთხეებს ქმნიან. მანძილი $K$ წერტილიდან სამკუთხედის სიბრტყემდე $6\\sqrt{3}$-ის ტოლია. იპოვეთ სამკუთხედში ჩახაზული წრეწირის რადიუსი.",
    options: [],
    solution: "ვთქვათ $O$ არის $K$-ს გეგმილი. $K$-დან თითოეულ გვერდზე დაშვებული მართობი სიბრტყესთან $60^\\circ$-ს ადგენს, ამიტომ $O$ ყველა გვერდიდან ერთნაირადაა დაშორებული: $OM=\\dfrac{KO}{\\operatorname{tg}60^\\circ}$.<br><br>$O$ სამკუთხედის შიგნით მდებარეობს, ამიტომ ის ჩახაზული წრეწირის ცენტრია: $r=\\dfrac{6\\sqrt3}{\\sqrt3}=6$.<br><br><strong>პასუხი:</strong> $6$.",
    tags: [],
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
    solution: "დიაგონალების ნახევრებია $3$ და $4$, გვერდი $5$: $3^2+4^2=5^2$, ამიტომ დიაგონალები მართობულია და $ABCD$ რომბია. $S_{ABCD}=\\dfrac{6\\cdot8}{2}=24$.<br><br>$A_1B_1C_1D_1$ არის $ABCD$-ს მართკუთხა გეგმილი მეორე წახნაგზე, ფართობი მრავლდება წახნაგებს შორის კუთხის კოსინუსზე: $24\\cos60^\\circ=12$.<br><br><strong>პასუხი:</strong> $12$.",
    tags: [],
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
    solution: "ვთქვათ $PO$ მართობია, $PA=PB=l$. $OA=OB=l\\sin\\alpha$, ხოლო $PAB$ ტოლფერდა სამკუთხედიდან $AB=2l\\sin\\dfrac{\\beta}{2}$.<br><br>$OAB$ სამკუთხედში საძიებელი კუთხისთვის $\\varphi$: $AB=2\\,OA\\sin\\dfrac{\\varphi}{2}$, ამიტომ $\\sin\\dfrac{\\varphi}{2}=\\dfrac{\\sin(\\beta/2)}{\\sin\\alpha}$.<br><br><strong>პასუხი:</strong> $\\varphi=2\\arcsin\\dfrac{\\sin\\frac{\\beta}{2}}{\\sin\\alpha}$.",
    tags: [],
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
    solution: "მედიანების გადაკვეთის წერტილი წვეროების საშუალოა, ამიტომ მისი ნიშნიანი მანძილი სიბრტყემდე წვეროების ნიშნიანი მანძილების საშუალოა.<br><br>თუ სამივე წვერო სიბრტყის ერთ მხარესაა: $\\dfrac{5+6+7}{3}=6$.<br><br>თუ ერთი წვერო მეორე მხარესაა: $\\dfrac{|5+6-7|}{3}=\\dfrac43$, $\\dfrac{|5-6+7|}{3}=2$ ან $\\dfrac{|-5+6+7|}{3}=\\dfrac83$.<br><br><strong>პასუხი:</strong> $6$ (წვეროები ერთ მხარესაა); სხვა შემთხვევებში $\\dfrac43$, $2$ ან $\\dfrac83$.",
    tags: [],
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
