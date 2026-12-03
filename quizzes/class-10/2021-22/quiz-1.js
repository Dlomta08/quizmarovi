quizData = [
// 1
{
  question: "დაალგეთ ზრდადობის მიხედვით $a = \\operatorname{tg} 280^\\circ$, $b = \\sin 18^\\circ$, $c = \\cos 18^\\circ$.",
  options: ["$a, c, b$", "$c, b, a$", "$a, b, c$", "$b, c, a$", "$b, a, c$", "$c, a, b$"],
  correct: 2,
  solution: "$\\operatorname{tg}280^\\circ=\\operatorname{tg}100^\\circ=-\\operatorname{tg}80^\\circ<0$.<br><br>$0<\\sin18^\\circ<\\sin72^\\circ=\\cos18^\\circ$.<br><br>ამიტომ $a<b<c$.<br><br><strong>პასუხი:</strong> გ) $a,b,c$.",
  tags: [],
  area: "algebra",
  topics: ["function-props","reduction"],
  grade: 10,
  difficulty: 1,
  type: ["compute"],
  method: [],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},

// 2
{
  question: "რა მინიმალური მნიშვნელობის მიღება შეუძლია $\\sin^2(x^2 - \\pi x + 3)$ გამოსახულებას?",
  options: ["შეუძლებელია დადგენა", "$-1$", "$\\frac{\\pi}{6}$", "$\\frac{1}{3}$", "$\\frac{\\sqrt{5}}{3}$", "$0$"],
  correct: 5,
  solution: "$\\sin^2t\\ge0$ და $0$-ს იღებს, როცა $t=k\\pi$.<br><br>$x^2-\\pi x+3$ იღებს ყველა მნიშვნელობას $\\left[3-\\dfrac{\\pi^2}{4};+\\infty\\right)$-დან, $3-\\dfrac{\\pi^2}{4}\\approx0{,}53$, ამიტომ იღებს $\\pi$-საც. ამ $x$-ზე გამოსახულება $0$-ია.<br><br><strong>პასუხი:</strong> ვ) $0$.",
  tags: [],
  area: "algebra",
  topics: ["max-min"],
  grade: 10,
  difficulty: 1,
  type: ["compute"],
  method: [],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},

// 3
{
  question: "იპოვეთ $x$-ის ყველა იმ მნიშვნელობათა სიმრავლე, რომლებიც აკმაყოფილებენ $2\\sin x \\cos x = \\frac{1}{x} + x$ ტოლობას.",
  options: ["$\\pi + 2\\pi n,\\ n \\in \\mathbb{Z}$", "$\\pi n,\\ n \\in \\mathbb{Z}$", "$1$", "$2\\pi$", "\∅", "$-1$"],
  correct: 4,
  solution: "$|2\\sin x\\cos x|=|\\sin2x|\\le1$, ხოლო $\\left|x+\\dfrac1x\\right|\\ge2$ ნებისმიერ $x\\ne0$-ზე.<br><br>ტოლობა შეუძლებელია.<br><br><strong>პასუხი:</strong> ე) $\\varnothing$.",
  tags: [],
  area: "algebra",
  topics: ["function-basics"],
  grade: 10,
  difficulty: 1,
  type: ["compute"],
  method: [],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},

// 4
{
  question: "სივრცეში $5$ წერტილი ისეა აღებული, რომ $4$ მათგანი ერთ $\\omega$ სიბრტყეში მდებარეობს და მე-$5$ წერტილი $\\omega$ სიბრტყეში არ მდებარეობს. ყოველ ორ მათგანზე გავლებულია წრფე. აცდენილი წრფეების რამდენი წყვილი მიიღება?",
  options: ["$4$", "$8$", "$6$", "$9$", "$10$", "$12$"],
  correct: 5,
  solution: "სიბრტყეში მდებარე $4$ წერტილი განსაზღვრავს $6$ წრფეს, მე-$5$ წერტილიდან კი $4$ წრფე გადის. $P$-ზე გამავალი წრფეები ერთმანეთს კვეთს, სიბრტყის წრფეები კი ერთ სიბრტყეშია.<br><br>$PA_i$ წრფე აცდენილია სიბრტყის ყველა იმ წრფესთან, რომელიც $A_i$-ზე არ გადის — დანარჩენი სამი წერტილით განსაზღვრული $3$ წრფე.<br><br>სულ $4\\cdot3=12$.<br><br><strong>პასუხი:</strong> ვ) $12$.",
  tags: [],
  area: "solid",
  topics: ["parallel-space"],
  grade: 10,
  difficulty: 1,
  type: ["compute"],
  method: [],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},

// 5
{
  question: "იპოვეთ $R = \\sqrt{2}$ რადიუსიანი წრის სექტორის ფართობი, თუ შესაბამისი ცენტრალური კუთხის რადიანული ზომა არის $\\alpha$ $(\\alpha < \\pi)$.",
  options: ["$2$", "$2\\alpha$", "$\\frac{\\alpha}{2}$", "$\\alpha$", "$\\frac{2\\pi}{360^\\circ} \\cdot \\alpha$", "$4$"],
  correct: 3,
  solution: "სექტორის ფართობი: $S=\\dfrac{\\alpha R^2}{2}=\\dfrac{\\alpha\\cdot2}{2}=\\alpha$.<br><br><strong>პასუხი:</strong> დ) $\\alpha$.",
  tags: [],
  area: "algebra",
  topics: ["radians","circle-angles","circle-segments"],
  grade: 10,
  difficulty: 1,
  type: ["compute"],
  method: [],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},

// 6
{
  question: "იპოვეთ $\\sin2 a$, თუ $\\operatorname{tg} a = 5$.",
  options: ["$1$", "$\\frac{5}{13}$", "$\\frac{2}{5}$", "$\\frac{3}{5}$", "$2$", "$-1$"],
  correct: 1,
  solution: "$\\sin2a=\\dfrac{2\\operatorname{tg} a}{1+\\operatorname{tg}^2a}=\\dfrac{10}{26}=\\dfrac{5}{13}$.<br><br><strong>პასუხი:</strong> ბ) $\\dfrac{5}{13}$.",
  tags: [],
  area: "algebra",
  topics: ["sum-formulas"],
  grade: 10,
  difficulty: 1,
  type: ["compute"],
  method: [],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},

// 7
{
  question: "თუ $\\sin 3\\alpha > 0$, მაშინ რომელ ტრიგონომეტრიულ მეოთხედში შესაძლებელია იყოს $\\alpha$?",
  options: ["მხოლოდ I და II", "მხოლოდ I, II და III", "მხოლოდ I და III", "მხოლოდ II და III", "I, II, III და IV", "მხოლოდ III და IV"],
  correct: 4,
  solution: "მაგალითები: $\\alpha=10^\\circ$ (I): $\\sin30^\\circ>0$; $\\alpha=130^\\circ$ (II): $\\sin390^\\circ>0$; $\\alpha=250^\\circ$ (III): $\\sin750^\\circ>0$; $\\alpha=280^\\circ$ (IV): $\\sin840^\\circ=\\sin120^\\circ>0$.<br><br>$\\alpha$ შეიძლება იყოს ნებისმიერ მეოთხედში.<br><br><strong>პასუხი:</strong> ე) I, II, III და IV.",
  tags: [],
  area: "algebra",
  topics: ["trig-ineq"],
  grade: 10,
  difficulty: 1,
  type: ["compute"],
  method: [],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},

// 8
{
  question: "ჩამოთვლილთაგან $y = \\sin^2 x$; $y = \\cos 5x$; $y = \\frac{x^4}{|x + 2|}$; $y = \\cos^3 x$; $y = -\\cos x$; $y = (\\operatorname{tg} x + \\sin x)^2$ — რამდენია ლუწი ფუნქცია?",
  options: ["$1$", "$2$", "$3$", "$4$", "$5$", "$6$"],
  correct: 4,
  solution: "ლუწია: $\\sin^2x$, $\\cos5x$, $\\cos^3x$, $-\\cos x$ და $(\\operatorname{tg} x+\\sin x)^2$ (რადგან $(-\\operatorname{tg} x-\\sin x)^2=(\\operatorname{tg} x+\\sin x)^2$).<br><br>$\\dfrac{x^4}{|x+2|}$ ლუწი არ არის: $x=2$-ზე განსაზღვრულია, $x=-2$-ზე — არა.<br><br>სულ $5$.<br><br><strong>პასუხი:</strong> ე) $5$.",
  tags: [],
  area: "algebra",
  topics: ["function-props"],
  grade: 10,
  difficulty: 1,
  type: ["compute"],
  method: [],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},

// 9
{
  question: "რომელი წესიერი მრავალკუთხედები მიიღება კვეთაში, კუბის სიბრტყით გადაკვეთისას?",
  options: [
    "მხოლოდ სამკუთხედი",
    "მხოლოდ სამკუთხედი და ოთხკუთხედი",
    "მხოლოდ სამკუთხედი, ოთხკუთხედი და ხუთკუთხედი",
    "მხოლოდ სამკუთხედი, ოთხკუთხედი და ექვსკუთხედი",
    "მხოლოდ ოთხკუთხედი, ხუთკუთხედი და ექვსკუთხედი",
    "მხოლოდ სამკუთხედი და ექვსკუთხედი"
  ],
  correct: 3,
  solution: "კუბის კვეთა შეიძლება იყოს წესიერი სამკუთხედი (სამი წიბოს მოკვეთით წვეროსთან), კვადრატი (წახნაგის პარალელური კვეთა) და წესიერი ექვსკუთხედი (დიაგონალის მართობული კვეთა ცენტრზე). ხუთკუთხა კვეთა არსებობს, მაგრამ წესიერი არასდროს არ არის.<br><br><strong>პასუხი:</strong> დ) მხოლოდ სამკუთხედი, ოთხკუთხედი და ექვსკუთხედი.",
  tags: [],
  area: "solid",
  topics: ["prism","polygon-basics","regular-polygon"],
  grade: 10,
  difficulty: 1,
  type: ["compute"],
  method: [],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},

// 10
{
  question: "თუ წრფე პარალელურია სიბრტყის, მაშინ ის პარალელურია ამ სიბრტყეში მდებარე ...",
  options: [
    "რომელიმე წრფის",
    "ნებისმიერი სამი წრფის",
    "ორი ურთიერთგადამკვეთი წრფის",
    "ორი ურთიერთმართობული წრფის",
    "ნებისმიერი ორი წრფის",
    "ყველა პასუხი სწორია"
  ],
  correct: 0,
  solution: "სიბრტყის პარალელური წრფე პარალელურია ამ სიბრტყეში მდებარე ზოგიერთი წრფის (მაგალითად, მისი გეგმილის), მაგრამ არა ყველასი: ორი გადამკვეთი წრფის პარალელური ერთდროულად ვერ იქნება.<br><br><strong>პასუხი:</strong> ა) რომელიმე წრფის.",
  tags: [],
  area: "solid",
  topics: ["parallel-space"],
  grade: 10,
  difficulty: 2,
  type: ["compute"],
  method: [],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},

// 11
{
  question: "იპოვეთ ფუნქციის უმცირესი დადებითი პერიოდი $\\sin ^2 3x + \\operatorname{tg} 3x$.",
  options: [
    "$\\frac{2\\pi}{3}$",
    "$2\\pi$",
    "$\\pi$",
    "$\\frac{\\pi}{3}$",
    "$\\frac{4\\pi}{3}$",
    "$6\\pi$"
  ],
  correct: 3,
  solution: "$\\sin^23x=\\dfrac{1-\\cos6x}{2}$, პერიოდი $\\dfrac{\\pi}{3}$; $\\operatorname{tg}3x$-ის პერიოდიც $\\dfrac{\\pi}{3}$-ია.<br><br>ჯამის უმცირესი დადებითი პერიოდი $\\dfrac{\\pi}{3}$.<br><br><strong>პასუხი:</strong> დ) $\\dfrac{\\pi}{3}$.",
  tags: [],
  area: "algebra",
  topics: ["function-props"],
  grade: 10,
  difficulty: 2,
  type: ["compute"],
  method: [],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},

// 12
{
  question: "იპოვეთ $\\frac{\\sin x - \\cos x}{2\\sin x + 3\\cos x}$, თუ $\\operatorname{tg} x = 3$.",
  options: [
    "$\\frac{2}{9}$",
    "$\\frac{4}{9}$",
    "$\\frac{2}{7}$",
    "$\\frac{32}{11}$",
    "$\\frac{5}{7}$",
    "$\\frac{1}{8}$"
  ],
  correct: 0,
  solution: "გავყოთ მრიცხველიც და მნიშვნელიც $\\cos x$-ზე: $\\dfrac{\\operatorname{tg} x-1}{2\\operatorname{tg} x+3}=\\dfrac{3-1}{6+3}=\\dfrac29$.<br><br><strong>პასუხი:</strong> ა) $\\dfrac{2}{9}$.",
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

// 13
{
  question: "იპოვეთ $\\sin\\beta$, თუ $\\sin(\\alpha + \\beta) = \\frac{1}{3}$, $\\sin \\alpha = \\frac{1}{5}$, $0 < \\alpha, \\beta < \\frac{\\pi}{4}$.",
  options: [
    "$\\frac{1}{15}$",
    "$\\frac{2}{15}$",
    "$\\frac{2\\sqrt{6} - 2\\sqrt{2}}{15}$",
    "$\\frac{2\\sqrt{3} + 2\\sqrt{2}}{15}$",
    "$\\frac{2\\sqrt{3} - 2\\sqrt{2}}{15}$",
    "$\\frac{8}{15}$"
  ],
  correct: 2,
  solution: "$\\cos\\alpha=\\sqrt{1-\\dfrac{1}{25}}=\\dfrac{2\\sqrt6}{5}$. $0<\\alpha+\\beta<\\dfrac{\\pi}{2}$, ამიტომ $\\cos(\\alpha+\\beta)=\\dfrac{2\\sqrt2}{3}$.<br><br>$\\sin\\beta=\\sin\\big((\\alpha+\\beta)-\\alpha\\big)=\\dfrac13\\cdot\\dfrac{2\\sqrt6}{5}-\\dfrac{2\\sqrt2}{3}\\cdot\\dfrac15=\\dfrac{2\\sqrt6-2\\sqrt2}{15}$.<br><br><strong>პასუხი:</strong> გ) $\\dfrac{2\\sqrt{6}-2\\sqrt{2}}{15}$.",
  tags: [],
  area: "algebra",
  topics: ["trig-ineq","sum-formulas"],
  grade: 10,
  difficulty: 2,
  type: ["compute"],
  method: [],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},

// 14
{
  question: "$\\alpha$ და $\\beta$ სიბრტყეები იკვეთება $b$ წრფეზე. $\\alpha$ სიბრტყეში მდებარე $A$ წერტილიდან მანძილი $b$ წრფემდე $5$სმ-ია, ხოლო $\\beta$ სიბრტყეში მდებარე $B$ წერტილიდან $b$ წრფემდე $7$სმ. {$10; 12; 14; 15; 16; 17$} სიმრავლის რამდენი ელემენტი შეიძლება იყოს მანძილი $A$ და $B$ წერტილებს შორის?",
  options: ["$1$", "$2$", "$3$", "$4$", "$5$", "$6$"],
  correct: 5,
  solution: "ვთქვათ $A_0$, $B_0$ არის $A$-სა და $B$-ს გეგმილები $b$-ზე, $t=A_0B_0$, $\\theta$ კი $AA_0$-სა და $BB_0$-ს შორის კუთხე. $AB^2=25+49-70\\cos\\theta+t^2$.<br><br>$t$ ნებისმიერი შეიძლება იყოს, ამიტომ $AB$ იღებს ყველა მნიშვნელობას მინიმუმიდან დაწყებული. ნახევარსიბრტყეების შერჩევით $\\theta\\le90^\\circ$, ამიტომ მინიმუმი $\\le\\sqrt{74}<10$.<br><br>სიმრავლის ექვსივე ელემენტი შესაძლებელია.<br><br><strong>პასუხი:</strong> ვ) $6$.",
  tags: [],
  area: "solid",
  topics: ["angles-space","distances-space"],
  grade: 10,
  difficulty: 2,
  type: ["compute"],
  method: [],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},

// 15
{
  question: "სივრცეში მოცემულია $15$ სიბრტყე. მათი გადაკვეთის მაქსიმუმ რამდენი წრფე არსებობს?",
  options: ["$15$", "$125$", "$225$", "$0$", "$105$", "$14$"],
  correct: 4,
  solution: "ყოველი ორი სიბრტყე მაქსიმუმ ერთ წრფეზე იკვეთება, ხოლო ზოგად მდებარეობაში ყველა ეს წრფე განსხვავებულია.<br><br>$\\dfrac{15\\cdot14}{2}=105$.<br><br><strong>პასუხი:</strong> ე) $105$.",
  tags: [],
  area: "solid",
  topics: ["stereo-axioms"],
  grade: 10,
  difficulty: 2,
  type: ["compute"],
  method: [],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},

// 16
{
  question: "ამოხსენით $\\{ x \\}$ $=$ $x$ განტოლება.",
  options: [
    "$x \\in [0; 1]$",
    "$x \\in (-1; 1)$",
    "$x \\in [0; 1)$",
    "$x \\in (-\\infty; +\\infty)$",
    "$x \\in (0; +\\infty)$",
    "$x \\in (0; 1)$"
  ],
  correct: 2,
  solution: "$x=[x]+\\{x\\}$, ამიტომ $\\{x\\}=x$ ნიშნავს $[x]=0$.<br><br>$0\\le x<1$.<br><br><strong>პასუხი:</strong> გ) $x\\in[0;1)$.",
  tags: [],
  area: "algebra",
  topics: ["linear-eq"],
  grade: 10,
  difficulty: 2,
  type: ["solve"],
  method: [],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},

// 17
{
  question: "რამდენ წერტილში იკვეთებიან $y = \\sin4 \\cdot x^2 + \\sin4 \\cdot x - 1$ და $y = \\cos 56^\\circ \\cdot \\sin 31^\\circ + \\sin 56^\\circ \\cdot \\sin 34^\\circ$ ფუნქციების გრაფიკები?",
  options: ["არცერთი", "$1$", "$2$", "$3$", "$4$", "$4$-ზე მეტი"],
  correct: 0,
  solution: "მეორე ფუნქცია მუდმივია: $y=\\cos56^\\circ\\sin31^\\circ+\\sin56^\\circ\\sin34^\\circ>0$.<br><br>პირველში $\\sin4<0$ ($\\pi<4<\\dfrac{3\\pi}{2}$), ამიტომ ეს პარაბოლაა შტოებით ქვემოთ, მაქსიმუმი $x=-\\dfrac12$-ზე: $\\dfrac{\\sin4}{4}-\\dfrac{\\sin4}{2}-1=-\\dfrac{\\sin4}{4}-1<\\dfrac14-1<0$.<br><br>პარაბოლა მთლიანად $Ox$-ის ქვემოთაა, დადებით მუდმივას ვერ შეხვდება.<br><br><strong>პასუხი:</strong> ა) არცერთი.",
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

// 18
{
  question: "იპოვეთ ფუნქციის $y = \\sqrt{\\pi - \\frac{\\pi}{\\sin^2 x}}$ უმცირესი დადებითი პერიოდი.",
  options: [
    "$2\\pi$",
    "$\\frac{\\pi}{2}$",
    "$1$",
    "$\\pi$",
    "$4\\pi$",
    "არ არის ეს ფუნქცია პერიოდული"
  ],
  correct: 3,
  solution: "$\\pi-\\dfrac{\\pi}{\\sin^2x}=-\\pi\\operatorname{ctg}^2x\\le0$, ამიტომ ფუნქცია განსაზღვრულია მხოლოდ იქ, სადაც $\\operatorname{ctg} x=0$: $x=\\dfrac{\\pi}{2}+\\pi n$, და იქ $y=0$.<br><br>განსაზღვრის არე $\\pi$-ით გადაწევისას თავის თავში გადადის, უფრო მცირე დადებითი $T$-თვის — არა.<br><br><strong>პასუხი:</strong> დ) $\\pi$.",
  tags: [],
  area: "algebra",
  topics: ["function-props"],
  grade: 10,
  difficulty: 3,
  type: ["compute"],
  method: [],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},

// 19
{
  question: "ცნობილია, რომ $a$ წრფე $\\beta$ სიბრტყის პარალელურია. რამდენი წრფე არსებობს $\\beta$ სიბრტყეში, რომელიც $a$ წრფის მართობულია?",
  options: ["არცერთი", "$1$", "$2$", "$4$", "$8$", "$10$-ზე მეტი"],
  correct: 5,
  solution: "$\\beta$-ში ავიღოთ $a$-ს გეგმილი $a'$ ($a'\\parallel a$). $\\beta$-ს ყოველი წრფე, რომელიც $a'$-ის მართობულია, $a$-ს მართობულიცაა — ასეთი წრფე უსასრულოდ ბევრია.<br><br><strong>პასუხი:</strong> ვ) $10$-ზე მეტი.",
  tags: [],
  area: "solid",
  topics: ["parallel-space"],
  grade: 10,
  difficulty: 3,
  type: ["compute"],
  method: [],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},

// 20
{
  question: "$AB$ მონაკვეთი არ კვეთს $\\beta$ სიბრტყეს. მანძილი $A$ წერტილიდან $\\beta$ სიბრტყემდე $10$სმ-ია, ხოლო $B$ წერტილიდან $\\beta$ სიბრტყემდე $22$სმ. $K$ წერტილი $AB$ მონაკვეთზე მდებარეობს ისე, რომ $AK : KB = 1 : 3$. იპოვეთ მანძილი $K$ წერტილიდან $\\beta$ სიბრტყემდე.",
  options: ["$16$", "$12$", "$18$", "$13$", "$11$", "$15$"],
  correct: 3,
  solution: "$A$ და $B$ სიბრტყის ერთ მხარესაა. მანძილი $AB$ მონაკვეთზე წრფივად იცვლება: $d_K=10+\\dfrac14(22-10)=13$.<br><br><strong>პასუხი:</strong> დ) $13$.",
  tags: [],
  area: "solid",
  topics: ["cross-sections"],
  grade: 10,
  difficulty: 3,
  type: ["compute"],
  method: [],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},

// 21
{
  question: "გამოთვალეთ $\\operatorname{tg} 199^\\circ \\cdot \\sin 720^\\circ + \\operatorname{tg} 1990^\\circ \\cdot \\cos 450^\\circ + \\sin 810^\\circ$.",
  options: ["$0$", "$\\frac{\\pi}{2}$", "$2$", "$-1$", "$-\\pi$", "$1$"],
  correct: 5,
  solution: "$\\sin720^\\circ=0$, $\\cos450^\\circ=\\cos90^\\circ=0$ ($\\operatorname{tg}199^\\circ$ და $\\operatorname{tg}1990^\\circ=\\operatorname{tg}10^\\circ$ განსაზღვრულია), $\\sin810^\\circ=\\sin90^\\circ=1$.<br><br>ჯამი: $0+0+1=1$.<br><br><strong>პასუხი:</strong> ვ) $1$.",
  tags: [],
  area: "algebra",
  topics: ["reduction"],
  grade: 10,
  difficulty: 3,
  type: ["compute"],
  method: [],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},

// 22
{
  question: "რა მნიშვნელობისათვის იქნება $f(x) = \\frac{\\sin x}{a - \\cos x}$ ფუნქციის პერიოდი რიცხვი $\\pi$.",
  options: ["$\\pi$", "$\\frac{\\pi}{2}$", "$0$", "$2\\pi$", "∅", "ნებისმიერი $a$-სთვის"],
  correct: 2,
  solution: "$f(x+\\pi)=\\dfrac{-\\sin x}{a+\\cos x}$. $f(x+\\pi)=f(x)$ ნიშნავს $-\\dfrac{\\sin x}{a+\\cos x}=\\dfrac{\\sin x}{a-\\cos x}$, ანუ $-(a-\\cos x)=a+\\cos x$, $a=0$.<br><br>$a=0$-ზე $f(x)=-\\operatorname{tg} x$ — პერიოდი $\\pi$.<br><br><strong>პასუხი:</strong> გ) $0$.",
  tags: [],
  area: "algebra",
  topics: ["function-props"],
  grade: 10,
  difficulty: 3,
  type: ["compute"],
  method: [],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},

// 23
{
  question: "$x$ ცვლადის რომელი მნიშვნელობისთვის სრულდება ტოლობა? $$\\frac{\\sin^3 x}{\\sqrt{1 - \\sin^2 x}} + \\sin^2 x - 1 = 0$$",
  options: [
    "$\\frac{\\pi}{3}$",
    "$\\frac{2\\pi}{3}$",
    "$\\frac{\\pi}{6}$",
    "$\\frac{\\pi}{5}$",
    "$\\frac{\\pi}{4}$",
    "$-\\frac{\\pi}{4}$"
  ],
  correct: 4,
  solution: "$\\sqrt{1-\\sin^2x}=|\\cos x|$, განტოლება: $\\dfrac{\\sin^3x}{|\\cos x|}=\\cos^2x$.<br><br>$x=\\dfrac{\\pi}{4}$: $\\dfrac{(\\sqrt2/2)^3}{\\sqrt2/2}=\\dfrac12=\\cos^2\\dfrac{\\pi}{4}$ — სრულდება. $\\dfrac{\\pi}{3}$-ზე მარცხნივ $\\dfrac{3\\sqrt3/8}{1/2}\\ne\\dfrac14$, $-\\dfrac{\\pi}{4}$-ზე მარცხენა მხარე უარყოფითია; დანარჩენებიც არ აკმაყოფილებს.<br><br><strong>პასუხი:</strong> ე) $\\dfrac{\\pi}{4}$.",
  tags: [],
  area: "algebra",
  topics: ["trig-eq","product-sum"],
  grade: 10,
  difficulty: 3,
  type: ["compute"],
  method: [],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},

// 24
{
  question: "$ABCDA_1B_1C_1D_1$ კუბში $K$ წერტილი $DD_1$ წიბოს შუაწერტილია. $CK$ და $A_1D$ წრფეებს შორის კუთხე $\\alpha$-ს ტოლია. რომელი ტოლობა სრულდება?",
  options: [
    "$\\sin \\alpha = \\frac{1}{3}$",
    "$\\cos \\alpha = \\frac{1}{\\sqrt{10}}$",
    "$\\alpha = \\frac{\\pi}{3}$",
    "$\\alpha = \\frac{\\pi}{2}$",
    "$\\sin \\alpha = \\frac{2}{\\sqrt{7}}$",
    "$\\operatorname{tg} \\alpha = \\frac{1}{5}$"
  ],
  correct: 1,
  solution: "კუბის წიბო $1$: $A(0;0;0)$, $C(1;1;0)$, $D(0;1;0)$, $A_1(0;0;1)$, $K(0;1;\\tfrac12)$.<br><br>$\\vec{CK}=(-1;0;\\tfrac12)$, $\\vec{A_1D}=(0;1;-1)$, სკალარული ნამრავლი $-\\dfrac12$.<br><br>$\\cos\\alpha=\\dfrac{1/2}{\\sqrt{5/4}\\cdot\\sqrt2}=\\dfrac{1}{\\sqrt{10}}$.<br><br><strong>პასუხი:</strong> ბ) $\\cos\\alpha=\\dfrac{1}{\\sqrt{10}}$.",
  tags: [],
  area: "prob-stats",
  topics: ["combinatorics","prism"],
  grade: 10,
  difficulty: 3,
  type: ["compute"],
  method: [],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},

// 25
{
  question: "სივრცეში მოცემულია $ABC$ სამკუთხედი და $ABC$ სამკუთხედის სიბრტყეში არამდებარე $D$ წერტილი. ცნობილია, რომ $\\angle ADC = \\angle ADB = \\angle CDB = 90^\\circ$, $\\angle DAC = \\alpha$, $\\angle CBD = \\beta$, $\\angle ACB = \\varphi$. რომელი ტოლობაა აუცილებლად ჭეშმარიტი?",
  options: [
    "$\\cos \\varphi = \\sin \\alpha \\cdot \\sin \\beta$",
    "$\\cos \\varphi = \\cos \\alpha \\cdot \\cos \\beta$",
    "$\\sin \\alpha = \\sin \\varphi \\cdot \\sin \\beta$",
    "$\\cos \\alpha = \\sin \\varphi \\cdot \\sin \\beta$",
    "$\\sin \\varphi = \\cos \\alpha \\cdot \\cos \\beta$",
    "$\\cos \\beta = \\sin \\alpha \\cdot \\cos \\varphi$"
  ],
  correct: 0,
  solution: "$DA$, $DB$, $DC$ ურთიერთმართობულია. $ADC$-ში $\\sin\\alpha=\\dfrac{DC}{AC}$, $BDC$-ში $\\sin\\beta=\\dfrac{DC}{BC}$.<br><br>$AC^2+BC^2-AB^2=(DA^2+DC^2)+(DB^2+DC^2)-(DA^2+DB^2)=2DC^2$, ამიტომ $\\cos\\varphi=\\dfrac{2DC^2}{2AC\\cdot BC}=\\dfrac{DC}{AC}\\cdot\\dfrac{DC}{BC}$.<br><br>$\\cos\\varphi=\\sin\\alpha\\sin\\beta$.<br><br><strong>პასუხი:</strong> ა) $\\cos\\varphi=\\sin\\alpha\\cdot\\sin\\beta$.",
  tags: [],
  area: "solid",
  topics: ["stereo-axioms"],
  grade: 10,
  difficulty: 3,
  type: ["compute"],
  method: [],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
}
];
