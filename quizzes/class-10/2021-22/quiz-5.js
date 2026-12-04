quizData = [
// 1
{
  question: "იპოვეთ $a$-ს ყველა მნიშვნელობა, რომელთათვისაც $7\\sin x = a - 3$ განტოლებას აქვს ამონახსნი.",
  options: ["$[-4; 10]$", "$[-1; 1]$", "$[3; 7]$", "$(-\\infty; 1]$", "$(0; 3)$", "$(-1; 1)$"],
  correct: 0,
  solution: "$\\sin x = \\dfrac{a - 3}{7} \\in [-1; 1]$, ანუ $-7 \\le a - 3 \\le 7$.<br><br><strong>პასუხი:</strong> ა) $[-4; 10]$.",
  tags: [],
  area: "algebra",
  topics: ["trig-eq"],
  grade: 10,
  difficulty: 1,
  type: ["solve"],
  method: [],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},

// 2
{
  question: "იპოვეთ $g(x) = 5\\sin(3x + 7) + 11$ ფუნქციის პერიოდი.",
  options: ["$\\frac{2\\pi}{5}$", "$\\frac{2\\pi}{7}$", "$\\frac{\\pi}{5}$", "$\\frac{\\pi}{7}$", "$\\frac{2\\pi}{3}$", "$\\frac{2\\pi}{11}$"],
  correct: 4,
  solution: "$\\sin(3x + 7)$-ის პერიოდი $\\dfrac{2\\pi}{3}$; მამრავლი და შესაკრები მას არ ცვლის.<br><br><strong>პასუხი:</strong> ე) $\\frac{2\\pi}{3}$.",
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

// 3
{
  question: "იპოვეთ $(2x + 3)^9$ ნიუტონის ბინომის განაშალის მესამე ($T_2$) წევრი.",
  options: ["$6^7x^9$", "$2^33^5x^3$", "$2^93^4x^7$", "$232x^7$", "$124x^5$", "$2^73^5x^7$"],
  correct: 2,
  solution: "$T_2 = C_9^2(2x)^7 \\cdot 3^2 = 36 \\cdot 2^7 \\cdot 9x^7 = 2^9 \\cdot 3^4x^7$.<br><br><strong>პასუხი:</strong> გ) $2^93^4x^7$.",
  tags: [],
  area: "prob-stats",
  topics: ["binomial"],
  grade: 10,
  difficulty: 1,
  type: ["compute"],
  method: [],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},

// 4
{
  question: "იპოვეთ იმ კუთხეთა ჯამი, რომელსაც ადგენს წრფე სიბრტყესთან და ამ სიბრტყის მართობულ წრფესთან?",
  options: ["$0^\\circ$", "$30^\\circ$", "$135^\\circ$", "$60^\\circ$", "$90^\\circ$", "$120^\\circ$"],
  correct: 4,
  solution: "თუ წრფე სიბრტყესთან $φ$ კუთხეს ადგენს, მისი ნორმალთან (მართობულ წრფესთან) კუთხე $90° - φ$-ა. ჯამი $90°$.<br><br><strong>პასუხი:</strong> ე) $90^\\circ$.",
  tags: [],
  area: "solid",
  topics: ["perpendicular-space"],
  grade: 10,
  difficulty: 1,
  type: ["compute"],
  method: [],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},

// 5
{
  question: "ორ $\\alpha$ და $\\beta$ სიბრტყეს შორის კუთხეა $30^\\circ$. იპოვეთ $\\alpha$ სიბრტყეში მდებარე წესიერი ექვსკუთხედის, რომლის გვერდია $1$, ორთოგონალური გეგმილის ფართობი $\\beta$ სიბრტყეზე.",
  options: ["$1$", "$\\frac{9}{4}$", "$\\frac{11}{3}$", "$\\frac{6}{5}$", "$\\frac{2\\sqrt{3}}{4}$", "$\\frac{\\sqrt{3}}{4}$"],
  correct: 1,
  solution: "ექვსკუთხედის ფართობი $\\dfrac{3\\sqrt{3}}{2}$; გეგმილის ფართობი $\\dfrac{3\\sqrt{3}}{2} \\cdot \\cos 30° = \\dfrac{9}{4}$.<br><br><strong>პასუხი:</strong> ბ) $\\frac{9}{4}$.",
  tags: [],
  area: "geometry",
  topics: ["regular-polygon"],
  grade: 10,
  difficulty: 1,
  type: ["compute"],
  method: [],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},

// 6
{
  question: "გამოთვალეთ $|2\\vec{a} + \\vec{b}|$, თუ $|\\vec{a}| = 2$, $|\\vec{b}| = 1$, ხოლო \\( \\vec{a} \\) და \\( \\vec{b} \\) ვექტორებს შორის კუთხე $60^\\circ$-ია.",
  options: ["$\\frac{11}{2}$", "$4$", "$3$", "$5$", "$\\sqrt{17}$", "$\\sqrt{21}$"],
  correct: 5,
  solution: "$\\vec{a} \\cdot \\vec{b} = 2 \\cdot 1 \\cdot \\dfrac{1}{2} = 1$. $|2\\vec{a} + \\vec{b}|^2 = 16 + 4 + 1 = 21$.<br><br><strong>პასუხი:</strong> ვ) $\\sqrt{21}$.",
  tags: [],
  area: "geometry",
  topics: ["vectors"],
  grade: 10,
  difficulty: 1,
  type: ["compute"],
  method: ["vectors"],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},

// 7
{
  question: "ჩამოთვლილთაგან რას უდრის $\\sin^2 3\\alpha + 1$ გამოსახულება ნებისმიერ $\\alpha$-სთვის?",
  options: [
    "$\\frac{3 + \\cos 6\\alpha}{4}$",
    "$\\cos^2 3\\alpha$",
    "$\\frac{3 - \\cos 3\\alpha}{2}$",
    "$\\frac{3 + \\cos 6\\alpha}{2}$",
    "$\\frac{3 - \\cos 6\\alpha}{2}$",
    "$\\frac{3 - \\cos 6\\alpha}{4}$"
  ],
  correct: 4,
  solution: "$\\sin^2 3α = \\dfrac{1 - \\cos 6α}{2}$, ამიტომ $\\sin^2 3α + 1 = \\dfrac{3 - \\cos 6α}{2}$.<br><br><strong>პასუხი:</strong> ე) $\\frac{3 - \\cos 6\\alpha}{2}$.",
  tags: [],
  area: "algebra",
  topics: ["trig-identities"],
  grade: 10,
  difficulty: 1,
  type: ["compute"],
  method: [],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},

// 8
{
  question: "იპოვეთ $3\\sin\\alpha + 4\\sin\\left(\\frac{\\pi}{2} + \\alpha\\right) + \\sin\\beta$ გამოსახულების უდიდესი მნიშვნელობა.",
  options: ["$0$", "$-1$", "$7$", "$6$", "$8$", "$5$"],
  correct: 3,
  solution: "$3\\sin α + 4\\cos α \\le 5$, $\\sin β \\le 1$; ორივე ერთდროულად მიიღწევა, ამიტომ მაქსიმუმი $6$.<br><br><strong>პასუხი:</strong> დ) $6$.",
  tags: [],
  area: "algebra",
  topics: ["max-min","reduction"],
  grade: 10,
  difficulty: 1,
  type: ["compute"],
  method: [],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},

// 9
{
  question: "$A$ წერტილი დაშორებულია $\\alpha$ სიბრტყიდან $7$-ის ტოლი მანძილით, ხოლო ამ სიბრტყეში მდებარე $a$ წრფიდან $9$-ის ტოლი მანძილით. $AB$ არის $A$ წერტილდან $\\alpha$ სიბრტყეზე დაშვებული მართობი. იპოვეთ მანძილი $B$ წერტილიდან $a$ წრფემდე.",
  options: ["$8$", "$6$", "$2\\sqrt{3}$", "$3\\sqrt{3}$", "$2\\sqrt{5}$", "$4\\sqrt{2}$"],
  correct: 5,
  solution: "სამი მართობის თეორემით $A$-დან $a$-ზე დაშვებული მართობის ფუძე $C$ ემთხვევა $B$-დან დაშვებულისას: $BC = \\sqrt{9^2 - 7^2} = \\sqrt{32} = 4\\sqrt{2}$.<br><br><strong>პასუხი:</strong> ვ) $4\\sqrt{2}$.",
  tags: [],
  area: "algebra",
  topics: ["square-roots"],
  grade: 10,
  difficulty: 1,
  type: ["compute"],
  method: [],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},

// 10
{
  question: "მაქსიმუმ რამდენი სიმეტრიის ღერძი შეიძლება ჰქონდეს სამკუთხედს?",
  options: ["$0$", "$1$", "$2$", "$3$", "$4$", "$6$"],
  correct: 3,
  solution: "ტოლგვერდა სამკუთხედს $3$ სიმეტრიის ღერძი აქვს (სამი მედიანა), მეტი სამკუთხედს არ შეიძლება ჰქონდეს.<br><br><strong>პასუხი:</strong> დ) $3$.",
  tags: [],
  area: "geometry",
  topics: [],
  grade: 10,
  difficulty: 2,
  type: ["compute"],
  method: [],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},

// 11
{
  question: "იპოვეთ განტოლების $[\ctg \\frac{\\pi}{8} - \ tg \\frac{\\pi}{8}] = \\cos x$ ამონახსნთა სიმრავლე. ([$\\ldots$] აღნიშნავს მთელ ნაწილს)",
  options: [
    "$\\pi n$, $n \\in \\mathbb{Z}$",
    "$2\\pi n$, $n \\in \\mathbb{Z}$",
    "$\\frac{\\pi}{2} + \\pi n$, $n \\in \\mathbb{Z}$",
    "$\\frac{\\pi}{2} + 2\\pi n$, $n \\in \\mathbb{Z}$",
    "$-\\frac{\\pi}{2} + \\pi n$, $n \\in \\mathbb{Z}$",
    "∅"
  ],
  correct: 5,
  solution: "$\\cot\\dfrac{\\pi}{8} - \\tan\\dfrac{\\pi}{8} = \\dfrac{\\cos^2 - \\sin^2}{\\sin\\cos} = 2\\cot\\dfrac{\\pi}{4} = 2$. $[2] = 2 = \\cos x$ — შეუძლებელია.<br><br><strong>პასუხი:</strong> ვ) ∅.",
  tags: [],
  area: "algebra",
  topics: ["trig-eq"],
  grade: 10,
  difficulty: 2,
  type: ["solve"],
  method: [],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},

// 12
{
  question: "სამგზავრო მატარებელში $9$ ვაგონია და ამ მატარებელში თითო ვაგონში თითო მგზავრს უშვებენ. იპოვეთ ალბათობა იმისა, რომ ამ მატარებელში შემთხვევით განაწილებული $4$ მგზავრი მე-$3$, მე-$5$, მე-$7$ და მე-$9$ ვაგონებში აღმოჩნდება.",
  options: [
    "$\\frac{1}{3024}$",
    "$\\frac{2}{315}$",
    "$\\frac{1}{126}$",
    "$\\frac{9}{517}$",
    "$\\frac{4}{279}$",
    "ყველა წინა პასუხი მცდარია"
  ],
  correct: 2,
  solution: "ვაგონების ოთხეულები თანაბრად მოსალოდნელია: $C_9^4 = 126$. ალბათობა $\\dfrac{1}{126}$.<br><br><strong>პასუხი:</strong> გ) $\\frac{1}{126}$.",
  tags: [],
  area: "prob-stats",
  topics: ["probability","word-problems"],
  grade: 10,
  difficulty: 2,
  type: ["word"],
  method: [],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},

// 13
{
  question: "ჩამოთვლილთაგან რომელი შუალედის ყოველი $\\alpha$-სთვის სრულდება $\\sqrt{x^2 - 4x + 4} > 2\\cos \\alpha - 1$ უტოლობა ნებისმიერი $x$-ისთვის?",
  options: [
    "$(0; 2)$",
    "$\\left(\\frac{\\pi}{6}; \\frac{\\pi}{2}\\right)$",
    "$(-\\pi; \\pi)$",
    "$(-\\infty; +\\infty)$",
    "$\\left(\\frac{\\pi}{3}; \\frac{5\\pi}{3}\\right)$",
    "$(-\\infty; 2\\pi)$"
  ],
  correct: 4,
  solution: "$\\sqrt{x^2 - 4x + 4} = |x - 2|$, მისი უმცირესი მნიშვნელობა $0$. ყველა $x$-ზე შესრულდება, თუ $2\\cos α - 1 < 0$, ანუ $\\cos α < \\dfrac{1}{2}$ — $\\left(\\frac{\\pi}{3}; \\frac{5\\pi}{3}\\right)$-ის ყველა $α$-სთვის.<br><br><strong>პასუხი:</strong> ე) $\\left(\\frac{\\pi}{3}; \\frac{5\\pi}{3}\\right)$.",
  tags: [],
  area: "algebra",
  topics: ["trig-ineq"],
  grade: 10,
  difficulty: 2,
  type: ["solve"],
  method: [],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},

// 14
{
  question: "მოცემულია $\\vec{a}(2; 1; 4)$, $\\vec{b}(3; -2; 1)$ და $\\vec{c}(3; m; n)$ ვექტორები. ჩამოთვლილთაგან რისი ტოლი შეიძლება იყოს $m + n$, თუ $\\vec{a} \\times \\vec{b}$ და $\\vec{c}$ ვექტორები კოლინეალურია.",
  options: ["$3$", "$1$", "$9$", "$5$", "$2$", "$8$"],
  correct: 1,
  solution: "$\\vec{a} \\times \\vec{b} = (1 + 8;\\ 12 - 2;\\ -4 - 3) = (9; 10; -7)$. $\\vec{c} = \\dfrac{1}{3}(9; 10; -7)$: $m = \\dfrac{10}{3}$, $n = -\\dfrac{7}{3}$, $m + n = 1$.<br><br><strong>პასუხი:</strong> ბ) $1$.",
  tags: [],
  area: "geometry",
  topics: ["vectors"],
  grade: 10,
  difficulty: 2,
  type: ["compute"],
  method: ["vectors","coordinates"],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},

// 15
{
  question: "მართ პარალელეპიპედს ფუძედ აქვს პარალელოგრამი, რომლის გვერდებია $3$ და $4$, მათ შორის კუთხე $60^\\circ$-ია. მცირე დიაგონალური კვეთის ფართობია $\\sqrt{39}$. იპოვეთ პარალელეპიპედის მოცულობა.",
  options: ["$12$", "$24$", "$3\\sqrt{13}$", "$18$", "$32$", "$6$"],
  correct: 3,
  solution: "მცირე დიაგონალი: $\\sqrt{9 + 16 - 12} = \\sqrt{13}$; $\\sqrt{13} \\cdot h = \\sqrt{39}$, $h = \\sqrt{3}$. ფუძე: $3 \\cdot 4 \\cdot \\sin 60° = 6\\sqrt{3}$.<br><br>$V = 6\\sqrt{3} \\cdot \\sqrt{3} = 18$.<br><br><strong>პასუხი:</strong> დ) $18$.",
  tags: [],
  area: "geometry",
  topics: ["parallelogram","prism","cross-sections"],
  grade: 10,
  difficulty: 2,
  type: ["compute"],
  method: [],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},

// 16
{
  question: "ამოხსენით $3\\sin x - 4\\sin^3 x = 1$ განტოლება (პასუხებში ყველგან $n \\in \\mathbb{Z}$).",
  options: [
    "$\\frac{\\pi}{3} + \\frac{2\\pi n}{3}$",
    "$\\frac{\\pi}{6} + \\frac{2\\pi n}{3}$",
    "$\\frac{2\\pi}{3} + \\frac{2\\pi n}{3}$",
    "$\\frac{\\pi}{6} + \\frac{\\pi n}{3}$",
    "$\\frac{\\pi}{2} + \\frac{2\\pi n}{3}$",
    "$\\frac{\\pi}{2} + \\frac{\\pi n}{3}$"
  ],
  correct: 1,
  solution: "$3\\sin x - 4\\sin^3 x = \\sin 3x = 1$, $3x = \\dfrac{\\pi}{2} + 2\\pi n$.<br><br><strong>პასუხი:</strong> ბ) $\\frac{\\pi}{6} + \\frac{2\\pi n}{3}$.",
  tags: [],
  area: "algebra",
  topics: ["trig-eq"],
  grade: 10,
  difficulty: 2,
  type: ["solve"],
  method: [],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},

// 17
{
  question: "ბანაკში სულ $199$ მოსწავლეა. მათგან უნდა შეარჩიონ $5$ მოსწავლისგან შედგენილი ჯგუფი, რომელშიც $3$ ბიჭი და $2$ გოგო იქნება. აღმოჩნდა, რომ ასეთი ჯგუფის შედგენა $N$ განსხვავებული გზითაა შესაძლებელი. ჩამოთვლილთაგან რისი ტოლი შეიძლება იყოს $N$?",
  options: [
    "$C_{99}^{3} \\cdot C_{99}^{2}$",
    "$C_{100}^{3} \\cdot C_{99}^{2}$",
    "$C_{100}^{2} \\cdot C_{99}^{2}$",
    "$C_{99}^{2} \\cdot C_{99}^{2}$",
    "$C_{100}^{3} \\cdot C_{99}^{3}$",
    "ყველა წინა პასუხი მცდარია"
  ],
  correct: 1,
  solution: "$b$ ბიჭისა და $g$ გოგოსთვის ($b + g = 199$) $N = C_b^3 \\cdot C_g^2$. $b = 100$, $g = 99$: $C_{100}^3 \\cdot C_{99}^2$ ✓ (ა-ში $99 + 99 \\ne 199$, დანარჩენებში ფორმა არ შეესაბამება).<br><br><strong>პასუხი:</strong> ბ) $C_{100}^{3} \\cdot C_{99}^{2}$.",
  tags: [],
  area: "prob-stats",
  topics: ["combinatorics"],
  grade: 10,
  difficulty: 2,
  type: ["word"],
  method: [],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},

// 18
{
  question: "$a$ პარამეტრის რამდენი მნიშვნელობისათვის ექნება სისტემას ერთი ამონახსნი?\ $\\begin{cases} x^4 + y^4 = a \\\\ \\cos(x - y) + xy = 1 \\end{cases}$",
  options: [
    "არცერთი",
    "$1$",
    "$2$",
    "$3$",
    "$4$",
    "$4$-ზე მეტი"
  ],
  correct: 1,
  solution: "თუ $(x; y)$ ამონახსნია, $(y; x)$ და $(-x; -y)$ ამონახსნებიცაა. ერთადერთობა მოითხოვს $x = y = -x$, ე.ი. $x = y = 0$, $a = 0$. $a = 0$-ზე მართლაც ერთადერთი ამონახსნია $(0; 0)$.<br><br><strong>პასუხი:</strong> ბ) $1$.",
  tags: [],
  area: "algebra",
  topics: ["linear-systems"],
  grade: 10,
  difficulty: 3,
  type: ["compute"],
  method: ["parameter"],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},

// 19
{
  question: "წესიერი მრავალკუთხედი თავისი ცენტრის გარშემო $70^\\circ$-ით მობრუნებით თავის თავში გადადის. რა უმცირესი რაოდენობის წვერო გააჩნია ამ მრავალკუთხედს?",
  options: ["$3$", "$36$", "$70$", "$6$", "$24$", "$12$"],
  correct: 1,
  solution: "$70°$ უნდა იყოს $\\dfrac{360°}{n}$-ის ჯერადი: $70n = 360k$, $7n = 36k$, ამიტომ $n$ იყოფა $36$-ზე. უმცირესი $n = 36$.<br><br><strong>პასუხი:</strong> ბ) $36$.",
  tags: [],
  area: "geometry",
  topics: ["polygon-basics","regular-polygon"],
  grade: 10,
  difficulty: 3,
  type: ["compute"],
  method: [],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},

// 20
{
  question: "მოცემულია $ABC$ სამკუთხედის ორი წვერო $A(1; 3; 2)$ და $C(2; 6; 5)$, და ორი გვერდი $AB = 3$, $BC = 4$. იპოვეთ $AC$ გვერდზე მდებარე $K$ წერტილის კოორდინატები, თუ $BK$ ამ სამკუთხედის ბისექტრისაა.",
  options: [
    "$(\\frac{2}{5}; \\frac{7}{5}; \\frac{11}{5})$",
    "$(\\frac{8}{7}; \\frac{12}{7}; \\frac{22}{7})$",
    "$(\\frac{11}{5}; \\frac{13}{7}; \\frac{25}{9})$",
    "$(\\frac{10}{7}; \\frac{30}{7}; \\frac{23}{7})$",
    "$(\\frac{15}{7}; \\frac{6}{7}; \\frac{5}{7})$",
    "$(\\frac{5}{12}; \\frac{11}{12}; \\frac{31}{12})$"
  ],
  correct: 3,
  solution: "ბისექტრისის თვისება: $AK : KC = 3 : 4$. $K = A + \\dfrac{3}{7}(C - A) = \\left(\\dfrac{10}{7}; \\dfrac{30}{7}; \\dfrac{23}{7}\\right)$.<br><br><strong>პასუხი:</strong> დ) $(\\frac{10}{7}; \\frac{30}{7}; \\frac{23}{7})$.",
  tags: [],
  area: "geometry",
  topics: ["cevians"],
  grade: 10,
  difficulty: 3,
  type: ["compute"],
  method: ["coordinates"],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},

// 21
{
  question: "რამდენ წერტილში გადაიკვეთებიან $f(x) = \\sin x + \\sin |x|$ და $g(x) = x^2 + 3\\pi x + 2\\pi^2$ ფუნქციის გრაფიკები.",
  options: ["არცერთი", "$1$", "$2$", "$3$", "$4$", "$4$-ზე მეტი"],
  correct: 2,
  solution: "$x < 0$: $f = 0$; $g = (x + \\pi)(x + 2\\pi) = 0$ წერტილებში $x = -\\pi$ და $-2\\pi$ — ორი გადაკვეთა. $x \\ge 0$: $f = 2\\sin x \\le 2 < 2\\pi^2 \\le g$ — არცერთი.<br><br><strong>პასუხი:</strong> გ) $2$.",
  tags: [],
  area: "algebra",
  topics: ["product-sum"],
  grade: 10,
  difficulty: 3,
  type: ["compute"],
  method: [],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},

// 22
{
  question: "$a$ პარამეტრს შემთხვევით ვირჩევთ $A = \\{-7; -2; -1; 0; 1; 2; 3; 4; 5\\}$ სიმრავლიდან. იპოვეთ ალბათობა იმისა, რომ არჩეული $a$-სთვის $|4x - 1| = a^2 - 4$ განტოლება და $-x^2 + 5x - 7 \\geq \\sqrt{2x - 1}$ უტოლობა იქნება ტოლფასი.",
  options: ["$\\frac{4}{9}$", "$1$", "$\\frac{2}{9}$", "$\\frac{5}{9}$", "$\\frac{3}{9}$", "$\\frac{7}{9}$"],
  correct: 4,
  solution: "$-x^2 + 5x - 7 = -(x - 2{,}5)^2 - 0{,}75 < 0 \\le \\sqrt{2x - 1}$ — უტოლობას ამონახსნი არ აქვს. განტოლებასაც არ უნდა ჰქონდეს: $a^2 - 4 < 0$, $a \\in \\{-1; 0; 1\\}$.<br><br>$P = \\dfrac{3}{9}$.<br><br><strong>პასუხი:</strong> ე) $\\frac{3}{9}$.",
  tags: [],
  area: "prob-stats",
  topics: ["probability","abs-eq"],
  grade: 10,
  difficulty: 3,
  type: ["solve"],
  method: ["parameter","absolute"],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},

// 23
{
  question: "რამდენ წერტილში გადაიკვეთებიან $f(x) = \\sqrt{x^3 - 5x^2 - 13x + 9}$ ფუნქციისა და $g(x) = x - 3$ ფუნქციის გრაფიკები?",
  options: ["არცერთი", "$1$", "$2$", "$3$", "$4$", "$4$-ზე მეტი"],
  correct: 1,
  solution: "საჭიროა $x \\ge 3$. კვადრატში: $x^3 - 6x^2 - 7x = 0$, $x(x - 7)(x + 1) = 0$. პირობას აკმაყოფილებს $x = 7$ (შემოწმება: $\\sqrt{16} = 4$).<br><br><strong>პასუხი:</strong> ბ) $1$.",
  tags: [],
  area: "algebra",
  topics: ["square-roots"],
  grade: 10,
  difficulty: 3,
  type: ["compute"],
  method: [],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},

// 24
{
  question: "$A_1, B_1, C_1$ წერტილები $ABC$ სამკუთხედის შესაბამისად $BC$, $AC$ და $AB$ გვერდების შუაწერტილებია. $O$ ბისექტრისების გადაკვეთის წერტილია. ცნობილია, რომ $\\vec{OA} + \\vec{OB} + \\vec{OC} = \\vec{p}$. იპოვეთ $\\vec{OA_1} + \\vec{OB_1} + \\vec{OC_1}$.",
  options: [
    "$\\frac{1}{2}\\vec{p}$",
    "$\\frac{3}{2}\\vec{p}$",
    "$\\frac{3}{4}\\vec{p}$",
    "$\\vec{p}$",
    "$2\\vec{p}$",
    "$3\\vec{p}$",
  ],
  correct: 3,
  solution: "$\\vec{OA_1} = \\dfrac{\\vec{OB} + \\vec{OC}}{2}$ და ა.შ. ჯამი: $\\dfrac{2(\\vec{OA} + \\vec{OB} + \\vec{OC})}{2} = \\vec{p}$ (ნებისმიერი $O$-სთვის).<br><br><strong>პასუხი:</strong> დ) $\\vec{p}$.",
  tags: [],
  area: "prob-stats",
  topics: ["combinatorics","notable-points","vectors"],
  grade: 10,
  difficulty: 3,
  type: ["compute"],
  method: ["vectors"],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},

// 25
{
  question: "$ABCDA_1B_1C_1D_1$ კუბის $AA_1$ წიბო, რომლის სიგრძეა 2 სმ, $OZ$ ღერძზე მდებარეობს. $AB$ წიბო $OX$ ღერძის დადებით მიმართულებასთან $15^\\circ$-იან კუთხეს ადგენს. $B$ წერტილის კოორდინატებია $(a; b; 0)$, სადაც $a > 0$ და $b > 0$. ჩამოთვლილთაგან რისი ტოლი შეიძლება იყოს კუბის $AC_1$ დიაგონალის შუა წერტილის კოორდინატები?",
  options: [
    "$(1; 2; 1)$",
    "$(2; \\sqrt{2}; 1)$",
    "$(\\frac{\\sqrt{3}}{2}; \\frac{1}{2}; 1)$",
    "$(\\frac{\\sqrt{2}}{2}; \\frac{\\sqrt{6}}{2}; 1)$",
    "$(\\frac{\\sqrt{3}}{2}; \\frac{\\sqrt{2}}{2}; 1)$",
    "$(1; 2; 2)$"
  ],
  correct: 3,
  solution: "$A$ სათავეშია, $B = (2\\cos 15°; 2\\sin 15°; 0)$, $D = (-2\\sin 15°; 2\\cos 15°; 0)$ (მეორე შესაძლო მიმართულება პასუხებში არ არის). $AC_1$-ის შუაწერტილი: $\\left(\\cos 15° - \\sin 15°;\\ \\cos 15° + \\sin 15°;\\ 1\\right) = \\left(\\sqrt{2}\\cos 60°; \\sqrt{2}\\sin 60°; 1\\right)$.<br><br><strong>პასუხი:</strong> დ) $(\\frac{\\sqrt{2}}{2}; \\frac{\\sqrt{6}}{2}; 1)$.",
  tags: [],
  area: "prob-stats",
  topics: ["combinatorics","prism","linear-ineq"],
  grade: 10,
  difficulty: 3,
  type: ["compute"],
  method: [],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
}
];