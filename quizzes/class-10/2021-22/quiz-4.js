quizData = [
// 1
{
  question: "ამოხსენით $\\sqrt{x + 5} \\geq -5$ უტოლობა.",
  options: ["\∅", "$[-5; +\\infty)$", "$(-\\infty; 5]$", "$[-5; 20]$", "$[20; +\\infty)$", "$\\mathbb{R}$"],
  correct: 1,
  solution: "ფესვი არაუარყოფითია, ამიტომ უტოლობა სრულდება ყველგან, სადაც ის განსაზღვრულია: $x+5\\ge0$.<br><br>$x\\ge-5$.<br><br><strong>პასუხი:</strong> ბ) $[-5;+\\infty)$.",
  tags: [],
  area: "algebra",
  topics: ["square-roots"],
  grade: 10,
  difficulty: 1,
  type: ["solve"],
  method: [],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},

// 2
{
  question: "რამდენი ოთხნიშნა რიცხვი არსებობს, რომელიც იყოფა $5$-ზე.",
  options: ["$2450$", "$1800$", "$1600$", "$9000$", "$3000$", "$1500$"],
  correct: 1,
  solution: "ოთხნიშნა რიცხვებია $1000$-დან $9999$-მდე, სულ $9000$. $5$-ზე იყოფა ყოველი მეხუთე: $1000,1005,\\ldots,9995$.<br><br>$\\dfrac{9000}{5}=1800$.<br><br><strong>პასუხი:</strong> ბ) $1800$.",
  tags: [],
  area: "algebra",
  topics: ["divisibility"],
  grade: 10,
  difficulty: 1,
  type: ["compute"],
  method: [],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},

// 3
{
  question: "რა მიიღება $\\sqrt{x^2 - 2x - 2} = \\sqrt{2x^2 - 7x + 4}$ განტოლების ყველა ამონახსნი რომ შევკრიბოთ?",
  options: ["$1$", "$2$", "$9$", "$3$", "$5$", "$6$"],
  correct: 3,
  solution: "$x^2-2x-2=2x^2-7x+4$, $x^2-5x+6=0$, $x=2$ ან $x=3$.<br><br>$x=2$-ზე $x^2-2x-2=-2<0$ — ფესვი არ განისაზღვრება. $x=3$-ზე ორივე ფესვქვეშა გამოსახულება $1$-ია.<br><br>ერთადერთი ამონახსნია $3$.<br><br><strong>პასუხი:</strong> დ) $3$.",
  tags: [],
  area: "algebra",
  topics: ["quadratic-eq"],
  grade: 10,
  difficulty: 1,
  type: ["solve"],
  method: [],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},

// 4
{
  question: "მოცემულია $|\\vec{a}| = 7$, $|\\vec{b}| = 11$, $|\\vec{a} - \\vec{b}| = 14$. იპოვეთ $|\\vec{a} + \\vec{b}|$.",
  options: ["$18$", "$14$", "$12$", "$21$", "$3$", "$23$"],
  correct: 2,
  solution: "$|\\vec a+\\vec b|^2+|\\vec a-\\vec b|^2=2(|\\vec a|^2+|\\vec b|^2)=2(49+121)=340$.<br><br>$|\\vec a+\\vec b|^2=340-196=144$, $|\\vec a+\\vec b|=12$.<br><br><strong>პასუხი:</strong> გ) $12$.",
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

// 5
{
  question: "რომელ წერტილში გადაიყვანს $B(1; 3)$ წერტილს ჰომოთეტია, რომლის ცენტრია $O(2; 7)$ წერტილი და რომლის კოეფიციენტია $k = 3$?",
  options: ["$(-1; -5)$", "$(6; 21)$", "$(-6; -21)$", "$(3; 10)$", "$(-2; 9)$", "$(4; -6)$"],
  correct: 0,
  solution: "$B'=O+3(B-O)=(2;7)+3(-1;-4)=(-1;-5)$.<br><br><strong>პასუხი:</strong> ა) $(-1;-5)$.",
  tags: [],
  area: "geometry",
  topics: ["similar-figures"],
  grade: 10,
  difficulty: 1,
  type: ["compute"],
  method: ["coordinates"],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},

// 6
{
  question: "გამოთვალეთ $\\frac{C_{16}^{6}}{C_{14}^{5} + C_{14}^{6} + C_{15}^{5}}$ გამოსახულების მნიშვნელობა.",
  options: ["$2$", "$1$", "$5$", "$6$", "$3$", "$15$"],
  correct: 1,
  solution: "$C_n^{k}+C_n^{k+1}=C_{n+1}^{k+1}$, ამიტომ $C_{14}^5+C_{14}^6=C_{15}^6$ და $C_{15}^6+C_{15}^5=C_{16}^6$.<br><br>მნიშვნელი $C_{16}^6$-ია, შეფარდება $1$.<br><br><strong>პასუხი:</strong> ბ) $1$.",
  tags: [],
  area: "prob-stats",
  topics: ["combinatorics"],
  grade: 10,
  difficulty: 1,
  type: ["compute"],
  method: [],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},

// 7
{
  question: "მოცემულია $M(1; 2; 3)$ და $N(3; 4; 7)$ წერტილები. იპოვეთ $K$ წერტილის კოორდინატები, რომელიც $MN$ მონაკვეთს ყოფს $MK : KN = 3 : 5$ შეფარდებით.",
  options: [
    "$(\\frac{7}{4}; \\frac{11}{4}; \\frac{9}{2})$",
    "$(\\frac{3}{5}; \\frac{1}{4}; \\frac{7}{3})$",
    "$(\\frac{4}{7}; \\frac{13}{4}; \\frac{1}{3})$",
    "$(\\frac{3}{5}; \\frac{1}{4}; \\frac{5}{11})$",
    "$(2; 3; 5)$",
    "$(4; 5; 10)$"
  ],
  correct: 0,
  solution: "$K=M+\\dfrac38(N-M)=(1;2;3)+\\dfrac38(2;2;4)=\\left(\\dfrac74;\\dfrac{11}{4};\\dfrac92\\right)$.<br><br><strong>პასუხი:</strong> ა) $\\left(\\frac{7}{4};\\frac{11}{4};\\frac{9}{2}\\right)$.",
  tags: [],
  area: "algebra",
  topics: ["proportion"],
  grade: 10,
  difficulty: 1,
  type: ["compute"],
  method: [],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},

// 8
{
  question: "ამოხსენით უტოლობა $\\sqrt{2x + 5} < x + 1$.",
  options: [
    "$(-2; 2)$",
    "$(-1; 2)$",
    "$(-\\infty; 2)$",
    "$(-\\frac{5}{2}; 2)$",
    "$(2; +\\infty)$",
    "$(-2.5; -1)$"
  ],
  correct: 4,
  solution: "საჭიროა $2x+5\\ge0$ და $x+1>0$; მაშინ კვადრატში ავიყვანთ: $2x+5<x^2+2x+1$, $x^2>4$.<br><br>$x>-1$-თან ერთად: $x>2$.<br><br><strong>პასუხი:</strong> ე) $(2;+\\infty)$.",
  tags: [],
  area: "algebra",
  topics: ["square-roots"],
  grade: 10,
  difficulty: 1,
  type: ["solve"],
  method: [],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},

// 9
{
  question: "იპოვეთ $\\vec{x}$ ვექტორი, რომელიც $\\vec{a}(1; 2; -3)$ ვექტორის კოლინიალურია და აკმაყოფილებს $\\vec{x} \\cdot \\vec{a} = 28$ პირობას.",
  options: [
    "$(3; 6; 9)$",
    "$(-1; -2; 3)$",
    "$(2; 4; -6)$",
    "$(4; 8; 12)$",
    "$(-12; 8; 4)$",
    "$(5; 7; 9)$"
  ],
  correct: 2,
  solution: "$\\vec x=t\\vec a=(t;2t;-3t)$, $\\vec x\\cdot\\vec a=t(1+4+9)=14t=28$, $t=2$.<br><br>$\\vec x=(2;4;-6)$.<br><br><strong>პასუხი:</strong> გ) $(2;4;-6)$.",
  tags: [],
  area: "geometry",
  topics: ["vectors"],
  grade: 10,
  difficulty: 1,
  type: ["compute"],
  method: ["vectors","coordinates"],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},

// 10
{
  question: "წესიერი ექვსკუთხა პრიზმის ფუძის გვერდია $2$. სიმაღლე $\\sqrt{3}$. იპოვეთ მოცულობა.",
  options: [
    "$6\\sqrt{3}$",
    "$18$",
    "$12$",
    "$24$",
    "$6$",
    "$32$"
  ],
  correct: 1,
  solution: "ფუძე $6$ ტოლგვერდა სამკუთხედია: $S=6\\cdot\\dfrac{\\sqrt3}{4}\\cdot4=6\\sqrt3$.<br><br>$V=6\\sqrt3\\cdot\\sqrt3=18$.<br><br><strong>პასუხი:</strong> ბ) $18$.",
  tags: [],
  area: "solid",
  topics: ["prism"],
  grade: 10,
  difficulty: 2,
  type: ["compute"],
  method: [],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},

// 11
{
  question: "იპოვეთ $(x + 3)^7$ ნიუტონის ბინომის განაშალის მესამე ($T_2$) წევრი.",
  options: [
    "$81x^5$",
    "$49x^5$",
    "$210x^5$",
    "$21x^5$",
    "$189x^5$",
    "$42x^5$"
  ],
  correct: 4,
  solution: "$T_{k}=C_7^k x^{7-k}3^k$. მესამე წევრი ($k=2$): $C_7^2x^5\\cdot9=21\\cdot9x^5=189x^5$.<br><br><strong>პასუხი:</strong> ე) $189x^5$.",
  tags: [],
  area: "prob-stats",
  topics: ["binomial"],
  grade: 10,
  difficulty: 2,
  type: ["compute"],
  method: [],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},
// 12
{
  question: "ამოხსენით $\\frac{A_{x}^{4} \\cdot {P_{x - 4}}}{P_{x - 2}} = 42$ განტოლება $(P_n = n!)$.",
  options: ["$1$", "$2$", "$9$", "$7$", "$5$", "$13$"],
  correct: 3,
  solution: "$A_x^4=\\dfrac{x!}{(x-4)!}$, ამიტომ $A_x^4\\cdot P_{x-4}=x!$.<br><br>$\\dfrac{x!}{(x-2)!}=x(x-1)=42$, $x=7$.<br><br><strong>პასუხი:</strong> დ) $7$.",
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

// 13
{
  question: "იპოვეთ $a$-ს ყველა მნიშვნელობა, რომელთათვისაც $\\sqrt{x-3} = a$ განტოლება და $\\sqrt{x-7} < -x^2 + 2x - 3$ უტოლობა ტოლფასია.",
  options: [
    "$(3; 7)$",
    "$(-\\infty; 0)$",
    "$(7; +\\infty)$",
    "$(-\\infty; 3)$",
    "$(-3; 12)$",
    "$(3; 12)$"
  ],
  correct: 1,
  solution: "$-x^2+2x-3=-(x-1)^2-2<0$, ხოლო $\\sqrt{x-7}\\ge0$, ამიტომ უტოლობას ამონახსნი არ აქვს.<br><br>განტოლება ტოლფასია, თუ მასაც არ აქვს ამონახსნი: $\\sqrt{x-3}=a$ ამოუხსნელია ზუსტად მაშინ, როცა $a<0$.<br><br><strong>პასუხი:</strong> ბ) $(-\\infty;0)$.",
  tags: [],
  area: "algebra",
  topics: ["square-roots"],
  grade: 10,
  difficulty: 2,
  type: ["solve"],
  method: [],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},

// 14
{
  question: "იპოვეთ $\\vec{a}(2; -3; 5)$ და $\\vec{b}(4; 2; -6)$ ვექტორების ვექტორული ნამრავლი.",
  options: [
    "$(2; 5; 17)$",
    "$(8; -6; -30)$",
    "$(8; 32; 16)$",
    "$(2; -6; 12)$",
    "$(-4; 6; 14)$",
    "$(12; 6; 4)$"
  ],
  correct: 2,
  solution: "$\\vec a\\times\\vec b=\\big((-3)(-6)-5\\cdot2;\\ 5\\cdot4-2\\cdot(-6);\\ 2\\cdot2-(-3)\\cdot4\\big)=(8;32;16)$.<br><br><strong>პასუხი:</strong> გ) $(8;32;16)$.",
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
  question: "მოცემულია $\\vec{a}$, $\\vec{b}$ და $\\vec{c}$ სამი კოლინეარული ვექტორი. ჩამოთვლილთაგან, რისი ტოლი შეიძლება იყოს $\\vec{a} + 2\\vec{b} + 3\\vec{c}$ ვექტორის სიგრძე, თუ $|\\vec{a}| = 199$, $|\\vec{b}| = 19$, $|\\vec{c}| = 9$?",
  options: ["$124$", "$254$", "$211$", "$188$", "$227$", "$199$"],
  correct: 3,
  solution: "ვექტორები კოლინეარულია, ამიტომ სიგრძე $|\\pm199\\pm38\\pm27|$-ია: შესაძლებელია $264$, $210$, $188$, $134$.<br><br>ჩამოთვლილთაგან მხოლოდ $188=199-38+27$.<br><br><strong>პასუხი:</strong> დ) $188$.",
  tags: [],
  area: "geometry",
  topics: ["vectors"],
  grade: 10,
  difficulty: 2,
  type: ["compute"],
  method: ["vectors"],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},

// 16
{
  question: "იპოვეთ ალბათობა იმისა, რომ $A = \\{2; 4; 7; 1; 3; 8; -2; -6\\}$ სიმრავლიდან შემთხვევით არჩეული ერთი ელემენტი $(x - 3)\\sqrt{x^2 - 5x + 4} = 0$ განტოლების ფესვია.",
  options: ["$\\frac{1}{8}$", "$\\frac{2}{8}$", "$\\frac{\\sqrt{5}}{8}$", "$\\frac{4}{8}$", "$\\frac{5}{8}$", "$\\frac{6}{8}$"],
  correct: 1,
  solution: "განსაზღვრის არე: $x^2-5x+4\\ge0$, ანუ $x\\le1$ ან $x\\ge4$. ფესვები: $x=1$ და $x=4$ (ფესვი ნულდება); $x=3$ არეში არ შედის.<br><br>$A$-ში ფესვია $1$ და $4$: ალბათობა $\\dfrac28$.<br><br><strong>პასუხი:</strong> ბ) $\\dfrac{2}{8}$.",
  tags: [],
  area: "prob-stats",
  topics: ["probability","quadratic-eq"],
  grade: 10,
  difficulty: 2,
  type: ["solve"],
  method: [],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},
// 17
{
  question: "ამოხსენით $\\sqrt{3x^3 - 13x^2 + 4x + 4} = x - 2$ განტოლება.",
  options: [
    "$6;\\ 2$",
    "$2\\sqrt[3]{2};\\ 4$",
    "$4$",
    "$2\\frac{2}{3};\\ 2\\sqrt[3]{2}$",
    "$\\frac{2}{3}$",
    "$2\\sqrt[3]{2};\\ 4\\sqrt[6]{3};\\ 4$"
  ],
  correct: 2,
  solution: "საჭიროა $x\\ge2$. კვადრატში აყვანით: $3x^3-13x^2+4x+4=x^2-4x+4$, $3x^3-14x^2+8x=0$, $x(3x^2-14x+8)=0$.<br><br>$x=0$, $x=4$, $x=\\dfrac23$; $x\\ge2$ პირობას მხოლოდ $4$ აკმაყოფილებს.<br><br><strong>პასუხი:</strong> გ) $4$.",
  tags: [],
  area: "algebra",
  topics: ["quadratic-eq"],
  grade: 10,
  difficulty: 2,
  type: ["solve"],
  method: [],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},

// 18
{
  question: "$(\\sqrt[3]{4} + \\sqrt[5]{3})^{50}$ ნიუტონის ბინომის განაშალის $51$ შესაკრებიდან რამდენია ნატურალური?",
  options: ["$3$", "$4$", "$5$", "$7$", "$8$", "$9$"],
  correct: 1,
  solution: "ზოგადი წევრი: $C_{50}^k\\cdot4^{\\frac{50-k}{3}}\\cdot3^{\\frac k5}$. ის ნატურალურია, როცა $k$ იყოფა $5$-ზე და $50-k$ — $3$-ზე.<br><br>$k\\in\\{0,5,\\ldots,50\\}$ და $k\\equiv2 \\pmod 3$: $k=5,20,35,50$.<br><br><strong>პასუხი:</strong> ბ) $4$.",
  tags: [],
  area: "prob-stats",
  topics: ["binomial"],
  grade: 10,
  difficulty: 3,
  type: ["compute"],
  method: [],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},

// 19
{
  question: "$\\vec{a}$ ვექტორი $Oy$ და $Oz$ ღერძების დადებით მიმართულებებთან ქმნის $60^\\circ$-იან კუთხეს. იპოვეთ ამ ვექტორის მიერ $Ox$ ღერძის დადებით მიმართულებასთან შექმნილი კუთხის კოსინუსი.",
  options: [
    "$\\pm \\frac{\\sqrt{3}}{2}$",
    "$\\pm \\frac{\\sqrt{3}}{3}$",
    "$\\pm \\frac{1}{2}$",
    "$\\pm \\frac{\\sqrt{2}}{2}$",
    "$0$",
    "$\\pm 1$"
  ],
  correct: 3,
  solution: "მიმმართველი კოსინუსებისთვის $\\cos^2\\alpha+\\cos^2\\beta+\\cos^2\\gamma=1$.<br><br>$\\cos^2\\alpha+\\dfrac14+\\dfrac14=1$, $\\cos\\alpha=\\pm\\dfrac{\\sqrt2}{2}$.<br><br><strong>პასუხი:</strong> დ) $\\pm\\dfrac{\\sqrt{2}}{2}$.",
  tags: [],
  area: "geometry",
  topics: ["vectors"],
  grade: 10,
  difficulty: 3,
  type: ["compute"],
  method: ["vectors"],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},

// 20
{
  question: "დახრილი სამკუთხა პრიზმის გვერდითი წიბო $8$-ის ტოლია. ამ წიბოს მართობული კვეთა სამკუთხედია, რომლის ფართობი $5$-ის ტოლია. იპოვეთ პრიზმის მოცულობა.",
  options: ["$16$", "$20$", "$10$", "$40$", "$24$", "$8\\sqrt{3}$"],
  correct: 3,
  solution: "დახრილი პრიზმის მოცულობა უდრის მართობული კვეთის ფართობის ნამრავლს გვერდით წიბოზე.<br><br>$V=5\\cdot8=40$.<br><br><strong>პასუხი:</strong> დ) $40$.",
  tags: [],
  area: "solid",
  topics: ["prism","cross-sections"],
  grade: 10,
  difficulty: 3,
  type: ["compute"],
  method: [],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},

// 21
{
  question: "$A = (\\sqrt{5} - 2)^{2022} + (\\sqrt{5} + 2)^{2022}$, $B = (\\sqrt{6} - 3)^{2021} + (\\sqrt{6} + 3)^{2021}$ და $C = (\\sqrt{5} - 2)^{2022} \\cdot (\\sqrt{5} + 2)^{2021}$. რიცხვებიდან რომელია ირაციონალური?",
  options: [
    "მხოლოდ $B$",
    "მხოლოდ $C$",
    "მხოლოდ $A$ და $C$",
    "მხოლოდ $A$ და $B$",
    "მხოლოდ $B$ და $C$",
    "სამივე"
  ],
  correct: 4,
  solution: "$(\\sqrt5-2)(\\sqrt5+2)=1$ და $(\\sqrt6-3)(\\sqrt6+3)=-3$.<br><br>$A=(2+\\sqrt5)^{2022}+(2-\\sqrt5)^{2022}$ — შეუღლებულთა ლუწი ხარისხების ჯამი, მთელია. $B=(3+\\sqrt6)^{2021}-(3-\\sqrt6)^{2021}$ — $\\sqrt6$-ის არანულოვანი მთელი ჯერადი, ირაციონალურია.<br><br>$C=\\big((\\sqrt5-2)(\\sqrt5+2)\\big)^{2021}(\\sqrt5-2)=\\sqrt5-2$ — ირაციონალურია.<br><br><strong>პასუხი:</strong> ე) მხოლოდ $B$ და $C$.",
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
// 22
{
  question: "ქვიზისთვის გვაქვს $6$ განსხვავებული საკითხი. ქვიზის ბილეთი შეიძლება შედგებოდეს ერთი ან რამდენიმე საკითხისგან. ამ $6$ საკითხისგან სულ რამდენი განსხვავებული ბილეთის შედგენაა შესაძლებელი, თუ საკითხების გადანაცვლებით ბილეთები არ განსხვავდებიან?",
  options: ["$6$", "$32$", "$33$", "$720$", "$63$", "$65$"],
  correct: 4,
  solution: "ბილეთი $6$ საკითხის ნებისმიერი არაცარიელი ქვესიმრავლეა.<br><br>$2^6-1=63$.<br><br><strong>პასუხი:</strong> ე) $63$.",
  tags: [],
  area: "prob-stats",
  topics: ["combinatorics"],
  grade: 10,
  difficulty: 3,
  type: ["compute"],
  method: [],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},

// 23
{
  question: "პირველი ქარხანა უშვებს $30\\%$ სედანს და $70\\%$ ჯიპს. მეორე ქარხანა $60\\%$ სედანს და $40\\%$ ჯიპს. ავტოსალონში მხოლოდ ამ ორი ქარხნის პროდუქციაა წარმოდგენილი, სადაც $40\\%$ სედანია. იპოვეთ ალბათობა იმისა, რომ შემთხვევით შერჩეული სედანი პირველი ქარხნის ნაწარმია.",
  options: [
    "$\\frac{3}{25}$",
    "$\\frac{3}{10}$",
    "$\\frac{1}{2}$",
    "$\\frac{2}{3}$",
    "$\\frac{8}{21}$",
    "$\\frac{3}{5}$"
  ],
  correct: 2,
  solution: "ვთქვათ სალონის მანქანების წილი $p$ პირველი ქარხნიდანაა: $0{,}3p+0{,}6(1-p)=0{,}4$, $p=\\dfrac23$.<br><br>$P(\\text{I}\\mid\\text{სედანი})=\\dfrac{0{,}3\\cdot\\frac23}{0{,}4}=\\dfrac{0{,}2}{0{,}4}=\\dfrac12$.<br><br><strong>პასუხი:</strong> გ) $\\dfrac{1}{2}$.",
  tags: [],
  area: "prob-stats",
  topics: ["probability","percent"],
  grade: 10,
  difficulty: 3,
  type: ["compute"],
  method: [],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},

// 24
{
  question: "დაწერეთ $y = 2x$ წრფის სიმეტრიული წრფის განტოლება $y = x$ წრფის მიმართ.",
  options: [
    "$y = -x$",
    "$y = 2x + 2$",
    "$y = \\frac{1}{2}x + \\frac{1}{2}$",
    "$y = 5x$",
    "$y = \\frac{1}{5}x + 1$",
    "$y = \\frac{1}{2}x$"
  ],
  correct: 5,
  solution: "$y=x$-ის მიმართ სიმეტრია $x$-სა და $y$-ს ადგილს უცვლის: $x=2y$.<br><br>$y=\\dfrac12x$.<br><br><strong>პასუხი:</strong> ვ) $y=\\frac{1}{2}x$.",
  tags: [],
  area: "geometry",
  topics: ["line-circle-eq"],
  grade: 10,
  difficulty: 3,
  type: ["solve"],
  method: [],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
},

// 25
{
  question: "$O$ არის $ABCD$ პარალელოგრამის დიაგონალების გადაკვეთის წერტილი. $M$ არის $O$-სგან განსხვავებული სივრცის ნებისმიერი წერტილი. იპოვეთ ისეთი $k$ რიცხვი, რომლისთვისაც სამართლიანია ტოლობა $\\vec{MA} + \\vec{MB} + \\vec{MC} + \\vec{MD} = k \\cdot \\vec{MO}.$",
  options: ["$1$", "$4$", "$2$", "$3$", "$\\frac{4}{3}$", "$\\frac{16}{5}$"],
  correct: 1,
  solution: "$O$ არის $AC$-ს და $BD$-ს შუაწერტილი, ამიტომ $\\vec{MA}+\\vec{MC}=2\\vec{MO}$ და $\\vec{MB}+\\vec{MD}=2\\vec{MO}$.<br><br>ჯამი: $4\\vec{MO}$, $k=4$.<br><br><strong>პასუხი:</strong> ბ) $4$.",
  tags: [],
  area: "geometry",
  topics: ["parallelogram","vectors"],
  grade: 10,
  difficulty: 3,
  type: ["compute"],
  method: ["vectors"],
  source: {"book":"","section":"","number":null},
  tagsReviewed: false
}
];
