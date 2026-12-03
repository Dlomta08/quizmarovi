quizData = [
// 1
{
  question: "ამოხსენით $\\sin x \\cos 2x + \\cos x \\sin 2x = 1$ განტოლება (სავარაუდო პასუხებში ყველგან $k \\in \\mathbb{Z}$).",
  options: [
    "$x = \\frac{\\pi}{6} + \\frac{2\\pi k}{3}$",
    "$x = \\frac{\\pi}{2} + \\frac{2\\pi k}{3}$",
    "$x = \\frac{\\pi}{6} + \\pi k$",
    "$x = \\frac{\\pi}{2} + \\frac{\\pi k}{3}$",
    "$x = \\pm \\frac{\\pi}{6} + \\pi k$",
    "$x = \\pm \\frac{\\pi}{2} + 2\\pi k$"
  ],
  correct: 0,
  solution: "მარცხენა მხარე $\\sin(x + 2x) = \\sin 3x$. $\\sin 3x = 1$: $3x = \\dfrac{\\pi}{2} + 2\\pi k$.<br><br>$x = \\dfrac{\\pi}{6} + \\dfrac{2\\pi k}{3}$.<br><br><strong>პასუხი:</strong> ა) $x = \\frac{\\pi}{6} + \\frac{2\\pi k}{3}$.",
  tags: [],
  area: "algebra",
  topics: ["trig-eq","sum-formulas","product-sum"],
  grade: 10,
  difficulty: 1,
  type: ["solve"],
  method: [],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},

// 2
{
  question: "ამოხსენით $\\sin^2x = \\cos^2x$ განტოლება (სავარაუდო პასუხებში ყველგან $k, p \\in \\mathbb{Z}$).",
  options: [
    "$x = \\frac{\\pi}{6} + \\pi k$",
    "$x = \\frac{\\pi}{3} + \\pi k$",
    "$x = \\pm \\frac{\\pi}{6} + \\pi k$",
    "$x = \\pm \\frac{\\pi}{4} + \\pi k$",
    "$x = \\pm \\frac{\\pi}{3} + \\pi k$",
    "$x = \\pm \\frac{\\pi}{2} + \\pi k$"
  ],
  correct: 3,
  solution: "$\\cos^2x - \\sin^2x = \\cos 2x = 0$, $2x = \\dfrac{\\pi}{2} + \\pi k$, $x = \\dfrac{\\pi}{4} + \\dfrac{\\pi k}{2}$.<br><br>ეს იგივე სიმრავლეა, რაც $x = \\pm\\dfrac{\\pi}{4} + \\pi k$.<br><br><strong>პასუხი:</strong> დ) $x = \\pm \\frac{\\pi}{4} + \\pi k$.",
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

// 3
{
  question: "იპოვეთ $\\sin x = \\frac{1}{2}$ განტოლების ორი უმცირესი დადებითი ამონახსნის ჯამი.",
  options: [
    "$2\\pi$",
    "$\\frac{8\\pi}{3}$",
    "$\\frac{4\\pi}{3}$",
    "$\\pi$",
    "$\\frac{7\\pi}{6}$",
    "$\\frac{7\\pi}{3}$"
  ],
  correct: 3,
  solution: "ორი უმცირესი დადებითი ამონახსნი: $\\dfrac{\\pi}{6}$ და $\\dfrac{5\\pi}{6}$.<br><br>ჯამი $\\pi$.<br><br><strong>პასუხი:</strong> დ) $\\pi$.",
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

// 4
{
  question: "ოთხკუთხა პირამიდის ოთხივე აპოთემა ტოლი სიგრძისაა და ფუძეში რომბია $60^{\\circ}$-იანი მახვილი კუთხით. იპოვეთ დიაგონალური კვეთების ფართობების შეფარდება.",
  options: ["$\\sqrt{2}$", "$\\sqrt{3}$", "$2$", "$\\sqrt{6}$", "$2\\sqrt{2}$", "$3$"],
  correct: 1,
  solution: "აპოთემები ტოლია, ამიტომ სიმაღლე რომბის ცენტრში ეშვება და ორივე დიაგონალური კვეთის სიმაღლე პირამიდის სიმაღლეა.<br><br>$60^\\circ$-იანი რომბის დიაგონალები $a$ და $a\\sqrt{3}$, ამიტომ ფართობების შეფარდება $\\sqrt{3}$.<br><br><strong>პასუხი:</strong> ბ) $\\sqrt{3}$.",
  tags: [],
  area: "solid",
  topics: ["pyramid","area-ratios","rhombus-rect-sq"],
  grade: 10,
  difficulty: 1,
  type: ["compute"],
  method: [],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},

// 5
{
  question: "წესიერი ექვსკუთხა პირამიდის გვერდითი წიბოს სიგრძე ისე შეეფარდება ფუძის წიბოს სიგრძეს, როგორც $13:10$. იპოვეთ ფუძესთან მდებარე ორწახნაგა კუთხე.",
  options: [
    "$\\arcsin\\left(\\frac{7}{12}\\right)$",
    "$\\arccos\\left(\\frac{5\\sqrt{3}}{12}\\right)$",
    "$\\operatorname{arctg}\\left(\\frac{2\\sqrt{6}}{5}\\right)$",
    "$30^{\\circ}$",
    "$45^{\\circ}$",
    "$60^{\\circ}$"
  ],
  correct: 1,
  solution: "გვერდითი წიბო $13$, ფუძის წიბო $10$. გვერდითი წახნაგის აპოთემა $\\sqrt{169 - 25} = 12$, ფუძის აპოთემა $10 \\cdot \\dfrac{\\sqrt{3}}{2} = 5\\sqrt{3}$.<br><br>ორწახნაგა კუთხის კოსინუსი $\\dfrac{5\\sqrt{3}}{12}$.<br><br><strong>პასუხი:</strong> ბ) $\\arccos\\left(\\frac{5\\sqrt{3}}{12}\\right)$.",
  tags: [],
  area: "solid",
  topics: ["pyramid","angles-space","inverse-trig"],
  grade: 10,
  difficulty: 1,
  type: ["compute"],
  method: [],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},

// 6
{
  question: "იპოვეთ $\\cos \\frac{x}{2} = 1 + \\cos x$ განტოლების უმცირესი დადებითი ამონახსნი.",
  options: [
    "$\\frac{\\pi}{4}$",
    "$\\frac{\\pi}{3}$",
    "$\\frac{\\pi}{2}$",
    "$\\frac{2\\pi}{3}$",
    "$\\frac{3\\pi}{4}$",
    "$\\frac{5\\pi}{6}$"
  ],
  correct: 3,
  solution: "$1 + \\cos x = 2\\cos^2\\frac{x}{2}$: $\\cos\\frac{x}{2}\\left(2\\cos\\frac{x}{2} - 1\\right) = 0$.<br><br>$\\cos\\frac{x}{2} = 0$: $x = \\pi + 2\\pi k$; $\\cos\\frac{x}{2} = \\frac{1}{2}$: $x = \\pm\\frac{2\\pi}{3} + 4\\pi k$.<br><br>უმცირესი დადებითი $\\dfrac{2\\pi}{3}$.<br><br><strong>პასუხი:</strong> დ) $\\frac{2\\pi}{3}$.",
  tags: [],
  area: "algebra",
  topics: ["trig-eq","product-sum"],
  grade: 10,
  difficulty: 1,
  type: ["solve"],
  method: [],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},

// 7
{
  question: "ამოხსენით განტოლებათა სისტემა (სავარაუდო პასუხებში ყველგან $k, p \\in \\mathbb{Z}$): \n\\[\\left\\{\\begin{aligned} \\frac{1}{\\sqrt{3}} \\operatorname{tg} x + 2\\cos y &= 2 \\\\ \\sqrt{3} \\operatorname{tg} x - 2\\cos y &= 2 \\end{aligned}\\right.\\]",
  options: [
    "$\\left\\{\\begin{aligned} x &= \\pm \\frac{\\pi}{3} + \\pi k \\\\ y &= \\frac{\\pi}{3} + 2\\pi p \\end{aligned}\\right.$",
    "$\\left\\{\\begin{aligned} x &= \\frac{\\pi}{3} + \\pi k \\\\ y &= \\pm \\frac{\\pi}{3} + 2\\pi p \\end{aligned}\\right.$",
    "$\\left\\{\\begin{aligned} x &= \\pm \\frac{\\pi}{4} + \\pi k \\\\ y &= \\frac{\\pi}{4} + 2\\pi p \\end{aligned}\\right.$",
    "$\\left\\{\\begin{aligned} x &= \\frac{\\pi}{4} + \\pi k \\\\ y &= \\pm \\frac{\\pi}{4} + 2\\pi p \\end{aligned}\\right.$",
    "$\\left\\{\\begin{aligned} x &= \\pm \\frac{\\pi}{6} + \\pi k \\\\ y &= \\frac{\\pi}{6} + 2\\pi p \\end{aligned}\\right.$",
    "$\\left\\{\\begin{aligned} x &= \\frac{\\pi}{6} + \\pi k \\\\ y &= \\pm \\frac{\\pi}{6} + 2\\pi p \\end{aligned}\\right.$"
  ],
  correct: 1,
  solution: "შევკრიბოთ: $\\left(\\dfrac{1}{\\sqrt{3}} + \\sqrt{3}\\right)\\operatorname{tg}x = 4$, $\\operatorname{tg}x = \\sqrt{3}$, $x = \\dfrac{\\pi}{3} + \\pi k$.<br><br>მაშინ $2\\cos y = 2 - 1 = 1$, $y = \\pm\\dfrac{\\pi}{3} + 2\\pi p$.<br><br><strong>პასუხი:</strong> ბ) $x = \\frac{\\pi}{3} + \\pi k$, $y = \\pm \\frac{\\pi}{3} + 2\\pi p$.",
  tags: [],
  area: "algebra",
  topics: ["trig-eq","linear-systems"],
  grade: 10,
  difficulty: 1,
  type: ["solve"],
  method: [],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},

// 8
{
  question: "ამოხსენით $\\operatorname{arctg}\\left(\\frac{x - 1}{3}\\right) = \\frac{\\pi}{3}$ განტოლება.",
  options: [
    "$x = \\sqrt{3}$",
    "$x = 3\\sqrt{3}$",
    "$x = \\pi$",
    "$x = \\sqrt{3} + 1$",
    "$x = 3\\sqrt{3} + 1$",
    "$x = \\pi + 1$"
  ],
  correct: 4,
  solution: "$\\dfrac{x - 1}{3} = \\operatorname{tg}\\dfrac{\\pi}{3} = \\sqrt{3}$.<br><br>$x = 3\\sqrt{3} + 1$.<br><br><strong>პასუხი:</strong> ე) $x = 3\\sqrt{3} + 1$.",
  tags: [],
  area: "algebra",
  topics: ["inverse-trig"],
  grade: 10,
  difficulty: 1,
  type: ["solve"],
  method: [],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},

// 9
{
  question: "$ABCDS$ წესიერ ოთხკუთხა პირამიდის $SB$ და $SC$ გვერდითი წიბოების შუაწერტილებზე და ფუძის შიგნით მდებარე ნებისმიერ წერტილზე გამავალი სიბრტყის ამ პირამიდასთან კვეთაში მიღებული მრავალკუთხედი აუცილებლად არის ...",
  options: [
    "მახვილკუთხა სამკუთხედი",
    "მართკუთხა სამკუთხედი",
    "ბლაგვკუთხა სამკუთხედი",
    "პარალელოგრამი",
    "ოთხკუთხედი, რომელშიც ჩაიხაზება წრეწირი",
    "ოთხკუთხედი, რომელზეც შემოიხაზება წრეწირი"
  ],
  correct: 5,
  solution: "შუა წერტილების შემაერთებელი $MN \\parallel BC$, ამიტომ სიბრტყე ფუძეს $BC$-ს პარალელურ $PQ$ წრფეზე კვეთს ($P \\in AB$, $Q \\in CD$). კვეთა ტრაპეციაა $MN \\parallel PQ$ ფუძეებით.<br><br>წესიერი პირამიდის სიმეტრიის გამო ($SBC$-ს შუა სიბრტყის მიმართ) ტრაპეცია ტოლფერდაა, ტოლფერდა ტრაპეციაზე კი წრეწირი შემოიხაზება.<br><br><strong>პასუხი:</strong> ვ) ოთხკუთხედი, რომელზეც შემოიხაზება წრეწირი.",
  tags: [],
  area: "solid",
  topics: ["pyramid","polygon-basics","parallelogram"],
  grade: 10,
  difficulty: 1,
  type: ["compute"],
  method: [],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},

// 10
{
  question: "პირამიდის ფუძე პარალელოგრამია, რომლის გვერდების სიგრძეები $6$-ისა და $3$-ის, ამ პარალელოგრამის სიმაღლეების სიგრძეები კი $2$-ისა და $4$-ის ტოლია. ცნობილია, რომ ამ პირამიდის სიმაღლე $1$-ის ტოლია და ფუძის დიაგონალების გადაკვეთის წერტილში დაეშვება. იპოვეთ ამ პირამიდის გვერდითი ზედაპირის ფართობი.",
  options: [
    "$6\\sqrt{5} + 3\\sqrt{2}$",
    "$5\\sqrt{6} + 2\\sqrt{3}$",
    "$6\\sqrt{2} + 3\\sqrt{5}$",
    "$2\\sqrt{6} + 5\\sqrt{3}$",
    "$30\\sqrt{2}$",
    "$18\\sqrt{10}$"
  ],
  correct: 2,
  solution: "ფუძის ცენტრიდან $6$-ის ტოლ გვერდებამდე მანძილი $\\frac{2}{2} = 1$, $3$-ის ტოლებამდე — $\\frac{4}{2} = 2$. წახნაგების სიმაღლეები: $\\sqrt{1 + 1} = \\sqrt{2}$ და $\\sqrt{1 + 4} = \\sqrt{5}$.<br><br>$S = 2 \\cdot \\dfrac{6\\sqrt{2}}{2} + 2 \\cdot \\dfrac{3\\sqrt{5}}{2} = 6\\sqrt{2} + 3\\sqrt{5}$.<br><br><strong>პასუხი:</strong> გ) $6\\sqrt{2} + 3\\sqrt{5}$.",
  tags: [],
  area: "geometry",
  topics: ["parallelogram","pyramid"],
  grade: 10,
  difficulty: 2,
  type: ["compute"],
  method: [],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},

// 11
{
  question: "$1 + \\sin2 x = \\sin x + \\cos x$ განტოლების ერთ-ერთი ამონახსნი ჩასვეს $\\operatorname{tg} x + \\operatorname{ctg} x$ გამოსახულებაში და დათვალეს მისი მნიშვნელობა. ჩამოთვლილთაგან რომელი სიდიდე შეიძლებოდა მიეღოთ?",
  options: ["$\\sqrt{6}$", "$-2$", "$1$", "$-\\sqrt{3}$", "$4$", "$-\\sqrt{5}$"],
  correct: 1,
  solution: "$1 + \\sin 2x = (\\sin x + \\cos x)^2$. $t = \\sin x + \\cos x$: $t^2 = t$, $t = 0$ ან $t = 1$.<br><br>$t = 1$-ზე $\\sin 2x = 0$ — $\\operatorname{tg}x$ ან $\\operatorname{ctg}x$ განსაზღვრული არ არის. $t = 0$-ზე $\\operatorname{tg}x = -1$, მაშინ $\\operatorname{tg}x + \\operatorname{ctg}x = -2$.<br><br><strong>პასუხი:</strong> ბ) $-2$.",
  tags: [],
  area: "algebra",
  topics: ["trig-eq","sum-formulas"],
  grade: 10,
  difficulty: 2,
  type: ["solve"],
  method: [],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},

// 12
{
  question: "ამოხსენით $\\sin x \\cdot \\sin 3x = 0$ განტოლება (სავარაუდო პასუხებში ყველგან $k \\in \\mathbb{Z}$).",
  options: [
    "$x = \\pi k$",
    "$x = 2\\pi k$",
    "$x = \\frac{\\pi k}{2}$",
    "$x = \\frac{\\pi k}{3}$",
    "$x = \\frac{\\pi k}{4}$",
    "$x = \\frac{3\\pi k}{4}$"
  ],
  correct: 3,
  solution: "$\\sin 3x = 0 \\Leftrightarrow x = \\dfrac{\\pi k}{3}$, ხოლო $\\sin x = 0$-ის ამონახსნები ($x = \\pi k$) ამ სიმრავლეშია.<br><br><strong>პასუხი:</strong> დ) $x = \\frac{\\pi k}{3}$.",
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

// 13
{
  question: "ჩამოთვლილთაგან რომელი $a$ პარამეტრისათვის ექნება $(a - 1)\\sin x + (a + 1)\\cos x = 4$ განტოლებას ამონახსნი?",
  options: ["$1$", "$-\\sqrt{3}$", "$2$", "$-\\sqrt{5}$", "$\\sqrt{6}$", "$-2\\sqrt{2}$"],
  correct: 5,
  solution: "$A\\sin x + B\\cos x$ იღებს მნიშვნელობებს $[-\\sqrt{A^2 + B^2}; \\sqrt{A^2 + B^2}]$-დან. საჭიროა $(a - 1)^2 + (a + 1)^2 \\ge 16$, ანუ $a^2 \\ge 7$.<br><br>ჩამოთვლილთაგან ამას აკმაყოფილებს მხოლოდ $-2\\sqrt{2}$ ($a^2 = 8$).<br><br><strong>პასუხი:</strong> ვ) $-2\\sqrt{2}$.",
  tags: [],
  area: "algebra",
  topics: ["trig-eq"],
  grade: 10,
  difficulty: 2,
  type: ["solve"],
  method: ["parameter"],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},

// 14
{
  question: "მოცემულია $ABCDA_1B_1C_1D_1$ კუბი. იპოვეთ $AB$, $AD$ და $CC_1$ წიბოების შუაწერტილებზე გამავალ სიბრტყესა და $ABCD$ სიბრტყეს შორის კუთხის კოსინუსი.",
  options: [
    "$\\frac{5\\sqrt{11}}{21}$",
    "$\\frac{2}{\\sqrt{11}}$",
    "$\\frac{3}{\\sqrt{11}}$",
    "$\\frac{\\sqrt{11}}{4}$",
    "$\\frac{2\\sqrt{11}}{7}$",
    "$\\frac{\\sqrt{11}}{5}$"
  ],
  correct: 2,
  solution: "კუბის წიბო $2$: $A(0;0;0)$, $B(2;0;0)$, $D(0;2;0)$, $C_1(2;2;2)$. შუა წერტილები: $(1;0;0)$, $(0;1;0)$, $(2;2;1)$.<br><br>სიბრტყე: $x + y - 3z = 1$, ნორმალი $(1; 1; -3)$.<br><br>$\\cos\\varphi = \\dfrac{3}{\\sqrt{11}}$.<br><br><strong>პასუხი:</strong> გ) $\\frac{3}{\\sqrt{11}}$.",
  tags: [],
  area: "prob-stats",
  topics: ["combinatorics","prism"],
  grade: 10,
  difficulty: 2,
  type: ["compute"],
  method: [],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},

// 15
{
  question: "წესიერი წაკვეთილი ექვსკუთხა პირამიდის გვერდითი წახნაგის მახვილი კუთხეები $\\alpha$-ს ტოლია, ხოლო დიდი დიაგონალური კვეთის მახვილი კუთხეები $\\beta$-ს ტოლია. რომელი ტოლობაა აუცილებლად ჭეშმარიტი?",
  options: [
    "$\\alpha = 2\\beta$",
    "$\\alpha - \\beta = 30^{\\circ}$",
    "$\\sin \\beta = 2\\sin \\alpha$",
    "$\\cos \\beta = 2\\cos \\alpha$",
    "$\\sin(\\alpha - \\beta) = \\frac{\\sqrt{2}}{2}$",
    "$\\cos(\\alpha + \\beta) = 0$"
  ],
  correct: 3,
  solution: "ფუძეების გვერდები $a > b$, გვერდითი წიბო $l$. გვერდითი წახნაგი: $\\cos\\alpha = \\dfrac{(a - b)/2}{l}$.<br><br>დიდი დიაგონალური კვეთის ფუძეები $2a$ და $2b$, ფერდები $l$: $\\cos\\beta = \\dfrac{a - b}{l}$.<br><br>$\\cos\\beta = 2\\cos\\alpha$.<br><br><strong>პასუხი:</strong> დ) $\\cos \\beta = 2\\cos \\alpha$.",
  tags: [],
  area: "solid",
  topics: ["pyramid","cross-sections"],
  grade: 10,
  difficulty: 2,
  type: ["compute"],
  method: [],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},

// 16
{
  question: "ამოხსენით $(\\cos(x + y) - 1)^2 + \\sin^2(x - y) = 0$ ორუცნობიანი განტოლება (სავარაუდო პასუხებში ყველგან $k, p \\in \\mathbb{Z}$).",
  options: [
    "$\\left\\{\\begin{aligned} x &= \\pi k \\\\ y &= \\frac{\\pi}{2} + \\pi p \\end{aligned}\\right.$",
    "$\\left\\{\\begin{aligned} x &= \\frac{\\pi}{2} + \\pi k \\\\ y &= \\pi p \\end{aligned}\\right.$",
    "$\\left\\{\\begin{aligned} x &= \\pi k \\\\ y &= \\pi p \\end{aligned}\\right.$",
    "$\\left\\{\\begin{aligned} x &= \\frac{\\pi}{2} + \\pi k \\\\ y &= \\frac{\\pi}{2} + \\pi p \\end{aligned}\\right.$",
    "$\\left\\{\\begin{aligned} x &= \\frac{\\pi}{4} + \\pi k \\\\ y &= \\frac{\\pi}{4} + \\pi p \\end{aligned}\\right.$",
    "$\\left\\{\\begin{aligned} x &= \\pi k + \\frac{\\pi p}{2} \\\\ y &= \\pi k - \\frac{\\pi p}{2} \\end{aligned}\\right.$"
  ],
  correct: 5,
  solution: "ორი არაუარყოფითი შესაკრების ჯამი ნულია, ამიტომ $\\cos(x + y) = 1$ და $\\sin(x - y) = 0$: $x + y = 2\\pi k$, $x - y = \\pi p$.<br><br>$x = \\pi k + \\dfrac{\\pi p}{2}$, $y = \\pi k - \\dfrac{\\pi p}{2}$.<br><br><strong>პასუხი:</strong> ვ) $x = \\pi k + \\frac{\\pi p}{2}$, $y = \\pi k - \\frac{\\pi p}{2}$.",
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
  question: "რამდენი ამონახსნი აქვს $|\\sin x| = \\sin x + 2\\cos x$ განტოლებას $[0; 2\\pi]$ შუალედში?",
  options: ["არცერთი", "ერთი", "ორი", "სამი", "ოთხი", "ხუთი"],
  correct: 2,
  solution: "$\\sin x \\ge 0$: $\\cos x = 0$, $x = \\dfrac{\\pi}{2}$.<br><br>$\\sin x < 0$: $-2\\sin x = 2\\cos x$, $\\operatorname{tg}x = -1$, $x = \\dfrac{7\\pi}{4}$.<br><br>ორი ამონახსნი.<br><br><strong>პასუხი:</strong> გ) ორი.",
  tags: [],
  area: "algebra",
  topics: ["trig-eq","abs-eq"],
  grade: 10,
  difficulty: 2,
  type: ["solve"],
  method: ["absolute"],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},

// 18
{
  question: "გამოთვალეთ $\\sin\\left(2\\arccos \\frac{1}{3}\\right)$ გამოსახულების მნიშვნელობა.",
  options: [
    "$\\frac{4\\sqrt{2}}{9}$",
    "$\\frac{3\\sqrt{3}}{8}$",
    "$\\frac{2}{3}$",
    "$\\frac{4}{9}$",
    "$\\frac{2\\sqrt{2}}{3}$",
    "შეუძლებელია გამოთვლა"
  ],
  correct: 0,
  solution: "$t = \\arccos\\dfrac{1}{3}$: $\\cos t = \\dfrac{1}{3}$, $\\sin t = \\dfrac{2\\sqrt{2}}{3}$ ($t \\in [0; \\pi]$).<br><br>$\\sin 2t = 2 \\cdot \\dfrac{2\\sqrt{2}}{3} \\cdot \\dfrac{1}{3} = \\dfrac{4\\sqrt{2}}{9}$.<br><br><strong>პასუხი:</strong> ა) $\\frac{4\\sqrt{2}}{9}$.",
  tags: [],
  area: "algebra",
  topics: ["inverse-trig"],
  grade: 10,
  difficulty: 3,
  type: ["compute"],
  method: [],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},

// 19
{
  question: "რა მაქსიმალური რაოდენობის წიბო შეიძლება ჰქონდეს პირამიდას, თუ მისი ყველა წიბო ტოლია?",
  options: ["$8$", "$6$", "$16$", "$14$", "$10$", "$18$"],
  correct: 4,
  solution: "გვერდითი წიბოები ტოლია, ამიტომ ფუძე ჩახაზულია წრეწირში და, ტოლი გვერდების გამო, წესიერი $n$-კუთხედია. საჭიროა $R < a$: $\\dfrac{a}{2\\sin\\frac{180^\\circ}{n}} < a$, ანუ $\\sin\\dfrac{180^\\circ}{n} > \\dfrac{1}{2}$, $n < 6$.<br><br>$n = 5$: $10$ წიბო.<br><br><strong>პასუხი:</strong> ე) $10$.",
  tags: [],
  area: "solid",
  topics: ["pyramid","max-min"],
  grade: 10,
  difficulty: 3,
  type: ["compute"],
  method: [],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},

// 20
{
  question: "სამკუთხა პირამიდის ექვსივე წიბოს სიგრძე $6$-ის ტოლია. სივრცის რაღაც წერტილი ექვსივე წიბოს შუა წერტილიდან თანაბარი მანძილითაა დაშორებული. იპოვეთ ეს მანძილი.",
  options: [
    "$2$",
    "$3$",
    "$\\frac{3\\sqrt{2}}{2}$",
    "$\\frac{3\\sqrt{3}}{2}$",
    "$\\frac{2\\sqrt{2}}{3}$",
    "$\\frac{2\\sqrt{3}}{3}$"
  ],
  correct: 2,
  solution: "წესიერი ტეტრაედრის ცენტრი ექვსივე წიბოს შუა წერტილიდან თანაბრადაა დაშორებული და მოპირდაპირე წიბოების შუა წერტილების შემაერთებელი მონაკვეთის შუაშია.<br><br>ამ მონაკვეთის სიგრძე $\\dfrac{a}{\\sqrt{2}} = 3\\sqrt{2}$, ნახევარი $\\dfrac{3\\sqrt{2}}{2}$.<br><br><strong>პასუხი:</strong> გ) $\\frac{3\\sqrt{2}}{2}$.",
  tags: [],
  area: "solid",
  topics: ["pyramid"],
  grade: 10,
  difficulty: 3,
  type: ["compute"],
  method: [],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},

// 21
{
  question: "ჩამოთვლილთაგან რომლის ტოლია $\\operatorname{arctg}\\left(\\frac{1}{3}\\right) + \\operatorname{arctg}\\left(\\frac{1}{4}\\right)$ გამოსახულების მნიშვნელობა?",
  options: [
    "$\\operatorname{arctg}\\left(\\frac{7}{11}\\right)$",
    "$\\operatorname{arctg}\\left(\\frac{7}{12}\\right)$",
    "$\\operatorname{arctg}\\left(\\frac{1}{12}\\right)$",
    "$30^{\\circ}$",
    "$45^{\\circ}$",
    "$60^{\\circ}$"
  ],
  correct: 0,
  solution: "$\\operatorname{tg}(x + y) = \\dfrac{\\frac{1}{3} + \\frac{1}{4}}{1 - \\frac{1}{12}} = \\dfrac{7}{11}$, ხოლო ჯამი $\\left(0; \\frac{\\pi}{2}\\right)$-შია.<br><br><strong>პასუხი:</strong> ა) $\\operatorname{arctg}\\left(\\frac{7}{11}\\right)$.",
  tags: [],
  area: "algebra",
  topics: ["inverse-trig"],
  grade: 10,
  difficulty: 3,
  type: ["compute"],
  method: [],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},

// 22
{
  question: "ერთი და იგივე ტრიგონომეტრიული განტოლების ამოხსნისას კლასის ოთხმა მოსწავლემ შემდეგი პასუხები მიიღო: მარიამის პასუხია: $x = \\frac{\\pi}{4} + \\frac{\\pi k}{2}$, $k \\in \\mathbb{Z}$; გიორგის პასუხია: $x = \\pm\\frac{\\pi}{4} + \\pi k$, $k \\in \\mathbb{Z}$; თამარის პასუხია: $x = (-1)^k \\cdot \\frac{\\pi}{4} + \\pi k$, $k \\in \\mathbb{Z}$ და დავითის პასუხია: $x = \\frac{\\pi}{4} + \\pi k$, $k \\in \\mathbb{Z}$. ცნობილია, რომ ორმა მათგანმა ეს განტოლება სწორად ამოხსნა, ორმა კი - არასწორად. რომელმა ორმა მათგანმა ამოხსნა არასწორად?",
  options: [
    "მარიამმა და გიორგიმ",
    "მარიამმა და თამარმა",
    "მარიამმა და დავითმა",
    "გიორგიმ და თამარმა",
    "გიორგიმ და დავითმა",
    "თამარმა და დავითმა"
  ],
  correct: 5,
  solution: "$[0; 2\\pi)$-ში: მარიამი — $\\frac{\\pi}{4}, \\frac{3\\pi}{4}, \\frac{5\\pi}{4}, \\frac{7\\pi}{4}$; გიორგი — იგივე ოთხი; თამარი — $\\frac{\\pi}{4}, \\frac{3\\pi}{4}$; დავითი — $\\frac{\\pi}{4}, \\frac{5\\pi}{4}$.<br><br>მარიამისა და გიორგის პასუხები ერთნაირია, ამიტომ სწორი სწორედ მათია, ხოლო თამარი და დავითი შეცდნენ.<br><br><strong>პასუხი:</strong> ვ) თამარმა და დავითმა.",
  tags: [],
  area: "algebra",
  topics: ["linear-eq"],
  grade: 10,
  difficulty: 3,
  type: ["word"],
  method: [],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},

// 23
{
  question: "იპოვეთ $a$ პარამეტრის ყველა იმ მნიშვნელობათა სიმრავლე, რომელთათვისაც \n$2\\cos^2 x - (2a + 3)\\cos x + 3a = 0$ განტოლებას ექნება ზუსტად ერთი ამონახსნი $(0; \\frac{\\pi}{2})$ შუალედში და ზუსტად ერთი ამონახსნი $(\\frac{3\\pi}{2}; 2\\pi)$ შუალედში.",
  options: [
    "$\\{-1; 1\\}$",
    "$\\{-1; 0; 1\\}$",
    "$[-1; 1]$",
    "$(-1; 0)$",
    "$(0; 1)$",
    "$\\mathbb{R}$"
  ],
  correct: 4,
  solution: "$2\\cos^2x - (2a + 3)\\cos x + 3a = (2\\cos x - 3)(\\cos x - a) = 0$, $\\cos x = \\frac{3}{2}$ შეუძლებელია, ამიტომ $\\cos x = a$.<br><br>$(0; \\frac{\\pi}{2})$-ში და $(\\frac{3\\pi}{2}; 2\\pi)$-ში $\\cos x$ იღებს ყველა მნიშვნელობას $(0; 1)$-დან თითოჯერ.<br><br>$a \\in (0; 1)$.<br><br><strong>პასუხი:</strong> ე) $(0; 1)$.",
  tags: [],
  area: "algebra",
  topics: ["trig-eq","function-basics"],
  grade: 10,
  difficulty: 3,
  type: ["solve"],
  method: ["parameter"],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},

// 24
{
  question: "$ABCD$ პირამიდის $D$ წვეროდან $ABC$ წახნაგზე დაშვებული $DN$ მართობი და $B$ წვეროდან $ACD$ წახნაგზე დაშვებული $BM$ მართობი $O$ წერტილში იკვეთებიან. ჩამოთვლილთაგან რომელია აუცილებლად ჭეშმარიტი?",
  options: [
    "$ON = OM$",
    "$AC = BD$",
    "$BC = AD$",
    "$AB \\perp CD$",
    "$AC \\perp BD$",
    "$ON \\perp OM$"
  ],
  correct: 4,
  solution: "$DN$ და $BM$ იკვეთება, ამიტომ ერთ სიბრტყეშია, რომელიც $B$-სა და $D$-ს შეიცავს. $DN \\perp AC$ (რადგან $DN \\perp ABC$) და $BM \\perp AC$ (რადგან $BM \\perp ACD$), ამიტომ ეს სიბრტყე $AC$-ს მართობულია.<br><br>$BD$ ამ სიბრტყეშია, მაშასადამე $AC \\perp BD$.<br><br><strong>პასუხი:</strong> ე) $AC \\perp BD$.",
  tags: [],
  area: "solid",
  topics: ["pyramid"],
  grade: 10,
  difficulty: 3,
  type: ["compute"],
  method: [],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},

// 25
{
  question: "წესიერი სამკუთხა წაკვეთილი პირამიდის დიდ ფუძესთან მდებარე ორწახნაგა კუთხე $\\alpha$-ს ტოლია. აგრეთვე, ცნობილია, რომ ფუძეების ფართობების ჯამი გვერდითი ზედაპირის ფართობის ტოლია. იპოვეთ მცირე ფუძის ფართობისა და დიდი ფუძის ფართობის შეფარდება.",
  options: [
    "$\\operatorname{tg}\\alpha$",
    "$\\sin\\alpha$",
    "$\\cos\\alpha$",
    "$\\operatorname{tg}^2\\frac{\\alpha}{2}$",
    "$\\sin^2\\frac{\\alpha}{2}$",
    "$\\cos^2\\frac{\\alpha}{2}$"
  ],
  correct: 3,
  solution: "გვერდითი ზედაპირის გეგმილი დიდ ფუძეზე $S_1 - S_2$-ია, ხოლო ყველა გვერდითი წახნაგი დახრილია $\\alpha$ კუთხით: $S_{\\text{გვ}}\\cos\\alpha = S_1 - S_2$.<br><br>$S_{\\text{გვ}} = S_1 + S_2$: $(S_1 + S_2)\\cos\\alpha = S_1 - S_2$, $\\dfrac{S_2}{S_1} = \\dfrac{1 - \\cos\\alpha}{1 + \\cos\\alpha} = \\operatorname{tg}^2\\dfrac{\\alpha}{2}$.<br><br><strong>პასუხი:</strong> დ) $\\operatorname{tg}^2\\frac{\\alpha}{2}$.",
  tags: [],
  area: "solid",
  topics: ["pyramid","angles-space"],
  grade: 10,
  difficulty: 3,
  type: ["compute"],
  method: [],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
}
];
