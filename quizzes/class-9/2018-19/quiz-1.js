quizData = [
  //1
  {
    question: "შემდეგი ოთხი უტოლობიდან რომლები არიან ტოლფასი?<br>I. $(x-19)(x-199)\\le0$<br>II. $(x-19)(x-199)<0$<br>III. $\\frac{x-19}{x-199}\\le0$<br>IV. $\\frac{x-19}{x-199}<0$",
    options: ["I და II", "II, III და IV", "I და III", "II და IV", "ოთხივე", "არცერთი ორი"],
    correct: 3,
    solution: "I: $[19;199]$. II: $(19;199)$. III: $[19;199)$ ($x\\ne199$). IV: $(19;199)$.<br><br>ერთნაირი სიმრავლე აქვს მხოლოდ II-სა და IV-ს.<br><br><strong>პასუხი:</strong> დ) II და IV.",
    area: "algebra",
    topics: ["linear-ineq","interval-method"],
    grade: 9,
    difficulty: 1,
    type: ["solve"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //2
  {
    question: "$\\frac{x-3}{x-1}\\le0$ უტოლობის ამონახსნთა სიმრავლეა $A$, ხოლო $|x-3|\\ge x-1$ უტოლობის ამონახსნთა სიმრავლე კი — $B$. იპოვეთ $A\\cap B$.",
    options: ["$(2;3]$", "$[2;3)$", "$(1;2]$", "$[2;3]$", "$(1;3]$", "$(1;3)$"],
    correct: 2,
    solution: "$A=(1;3]$. $B$: როცა $x<1$, მარჯვენა მხარე უარყოფითია და უტოლობა სრულდება; როცა $x\\ge1$, კვადრატში აყვანით $(x-3)^2\\ge(x-1)^2$, $8\\ge4x$, $x\\le2$. ამიტომ $B=(-\\infty;2]$.<br><br>$A\\cap B=(1;2]$.<br><br><strong>პასუხი:</strong> გ) $(1;2]$.",
    area: "algebra",
    topics: ["linear-ineq","interval-method"],
    grade: 9,
    difficulty: 1,
    type: ["solve"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //3
  {
    question: "იპოვეთ $y=x^{2}-4x+12$ ფუნქციის მნიშვნელობათა სიმრავლე, თუ $x\\in[-1; 3]$.",
    options: ["$[8;19]$", "$[9;17]$", "$[12;17]$", "$[8;9]$", "$[10;19]$", "$[8;17]$"],
    correct: 5,
    solution: "$y=(x-2)^2+8$; წვერო $x=2\\in[-1;3]$, $y(2)=8$.<br><br>ბოლოებზე: $y(-1)=17$, $y(3)=9$. სიმრავლე $[8;17]$.<br><br><strong>პასუხი:</strong> ვ) $[8;17]$.",
    area: "algebra",
    topics: ["function-basics","quadratic-func"],
    grade: 9,
    difficulty: 1,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //4
  {
    question: "სამკუთხედის ორი გვერდია $28$ და $21$ და ამ ორ გვერდს შორის გამავალი კუთხის ბისექტრისის სიგრძე კი — $12\\sqrt{2}$. იპოვეთ ამ სამკუთხედის ფართობი.",
    options: ["$294$", "$84$", "$200\\sqrt{2}$", "$336$", "$100\\sqrt{7}$", "$300$"],
    correct: 0,
    solution: "ბისექტრისის სიგრძე $l=\\dfrac{2bc\\cos\\frac{\\gamma}{2}}{b+c}=\\dfrac{2\\cdot28\\cdot21}{49}\\cos\\dfrac{\\gamma}{2}=24\\cos\\dfrac{\\gamma}{2}=12\\sqrt2$.<br><br>$\\cos\\dfrac\\gamma2=\\dfrac{\\sqrt2}{2}$, $\\gamma=90^\\circ$. $S=\\dfrac{28\\cdot21}{2}=294$.<br><br><strong>პასუხი:</strong> ა) $294$.",
    area: "algebra",
    topics: ["square-roots"],
    grade: 9,
    difficulty: 1,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //5
  {
    question: "სამკუთხედის ორი გვერდის სიგრძეა $3$ და $2\\sqrt{2}$ და ფართობია $3$. იპოვეთ ამ სამკუთხედის მესამე გვერდი, თუ იგი დანარჩენ ორ გვერდზე დიდია.",
    options: ["$4\\sqrt{2}$", "$5{,}5$", "$2\\sqrt{7}$", "$4$", "$\\sqrt{29}$", "$5$"],
    correct: 4,
    solution: "$\\dfrac12\\cdot3\\cdot2\\sqrt2\\sin\\gamma=3$, $\\sin\\gamma=\\dfrac{\\sqrt2}{2}$. მესამე გვერდი უდიდესია, ამიტომ მის მოპირდაპირე კუთხე ბლაგვია: $\\gamma=135^\\circ$.<br><br>$c^2=9+8-2\\cdot3\\cdot2\\sqrt2\\cdot\\left(-\\dfrac{\\sqrt2}{2}\\right)=17+12=29$.<br><br><strong>პასუხი:</strong> ე) $\\sqrt{29}$.",
    area: "algebra",
    topics: ["square-roots"],
    grade: 9,
    difficulty: 1,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //6
  {
    question: "შემდეგი ოთხი უტოლობიდან რომელი ორია ტოლფასი?<br>I. $x^2\\le\\lvert x\\rvert$<br>II. $x\\le1$<br>III. $x^2\\le1$<br>IV. $x\\le\\lvert x\\rvert$",
    options: ["I და II", "I და III", "I და IV", "II და III", "II და IV", "III და IV"],
    correct: 1,
    solution: "I: $|x|^2\\le|x|$, ანუ $|x|\\le1$: $[-1;1]$. III: $[-1;1]$. II: $(-\\infty;1]$. IV: ყველა $x$.<br><br><strong>პასუხი:</strong> ბ) I და III.",
    area: "algebra",
    topics: ["quadratic-ineq"],
    grade: 9,
    difficulty: 1,
    type: ["solve"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //7
  {
    question: "სად მდებარეობს $y=x^{2}-66x+1089$ პარაბოლის წვერო?",
    options: ["I მეოთხედში", "II მეოთხედში", "III მეოთხედში", "IV მეოთხედში", "$Ox$ ღერძზე", "$Oy$ ღერძზე"],
    correct: 4,
    solution: "$x^2-66x+1089=(x-33)^2$.<br><br>წვერო $(33;0)$ — $Ox$ ღერძზე.<br><br><strong>პასუხი:</strong> ე) $Ox$ ღერძზე.",
    area: "algebra",
    topics: ["quadratic-func"],
    grade: 9,
    difficulty: 1,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //8
  {
    question: "$f(x)$ კვადრატული ფუნქციისათვის ცნობილია, რომ $f(-3)=f(7)$. იპოვეთ $x$-ის ყველა ისეთი მნიშვნელობა, რომელთათვისაც $f(x)=f(x+2)$.",
    options: ["$x\\in\\{1\\}$", "$x\\in\\{2\\}$", "$x\\in\\{1; 2\\}$", "$x\\in\\{2; 3\\}$", "$x\\in\\varnothing$", "$x\\in\\mathbb{R}$"],
    correct: 0,
    solution: "$f(-3)=f(7)$, ამიტომ სიმეტრიის ღერძი $x=\\dfrac{-3+7}{2}=2$.<br><br>$f(x)=f(x+2)$ და $x\\ne x+2$, ამიტომ $x$ და $x+2$ ღერძის მიმართ სიმეტრიულია: $\\dfrac{x+x+2}{2}=2$, $x=1$.<br><br><strong>პასუხი:</strong> ა) $x\\in\\{1\\}$.",
    area: "algebra",
    topics: ["quadratic-func"],
    grade: 9,
    difficulty: 1,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //9
  {
    question: "რომბის დიაგონალებია $16$ და $12$. იპოვეთ რომბის მახვილი კუთხის სინუსი.",
    options: ["$\\frac{1}{2}$", "$\\frac{\\sqrt{2}}{2}$", "$\\frac{24}{25}$", "$\\frac{3}{5}$", "$\\frac{12}{25}$", "$\\frac{\\sqrt{3}}{2}$"],
    correct: 2,
    solution: "გვერდი $\\sqrt{8^2+6^2}=10$, ფართობი $\\dfrac{16\\cdot12}{2}=96$.<br><br>$a^2\\sin\\alpha=96$, $\\sin\\alpha=\\dfrac{96}{100}=\\dfrac{24}{25}$.<br><br><strong>პასუხი:</strong> გ) $\\frac{24}{25}$.",
    area: "geometry",
    topics: ["acute-trig","rhombus-rect-sq"],
    grade: 9,
    difficulty: 1,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //10
  {
    question: "სამკუთხედის $AB$ გვერდი მასზე მდებარე ორი წერტილით დაყოფილია $1:2:3$ შეფარდებით $A$-ს მხრიდან. ამ ორი წერტილზე გატარებულია $BC$-ს პარალელური წრფეები. რა შეფარდებით დაიყოფა სამკუთხედის ფართობი $A$-ს მხრიდან?",
    options: ["$1:3:5$", "$1:4:7$", "$1:2:3$", "$1:4:9$", "$1:16:81$", "$1:8:27$"],
    correct: 5,
    solution: "$A$-დან წერტილები $\\dfrac16AB$-სა და $\\dfrac36AB$-ზეა. პარალელური წრფეები მსგავს სამკუთხედებს ჩამოჭრის, ფართობებით $\\left(\\dfrac16\\right)^2S$ და $\\left(\\dfrac12\\right)^2S$.<br><br>ნაწილები: $\\dfrac{1}{36}S$, $\\dfrac{9-1}{36}S$, $\\dfrac{36-9}{36}S$ — $1:8:27$.<br><br><strong>პასუხი:</strong> ვ) $1:8:27$.",
    area: "algebra",
    topics: ["divisibility","parallel-lines"],
    grade: 9,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //11
  {
    question: "ჩამოთვლილთაგან $a$-ს რომელი მნიშვნელობისთვისაა $y=ax^{2}-6x+2$ ფუნქცია ზრდადი $[2; 4]$ შუალედში?",
    options: ["$a=0$", "$a=2$", "$a=\\frac{\\sqrt{2}}{2}$", "$a=1$", "$a=\\sqrt{2}$", "$a=\\frac{1}{2}$"],
    correct: 1,
    solution: "ზრდადობისთვის $[2;4]$-ზე საჭიროა $a>0$ და წვერო $\\dfrac{3}{a}\\le2$, ანუ $a\\ge\\dfrac32$ ($a=0$-ზე ფუნქცია კლებადია).<br><br>ჩამოთვლილთაგან მხოლოდ $a=2$ (წვერო $1{,}5$).<br><br><strong>პასუხი:</strong> ბ) $a=2$.",
    area: "algebra",
    topics: ["function-props"],
    grade: 9,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //12
  {
    question: "იპოვეთ $a$-ს ყველა ისეთი მნიშვნელობა, რომელთათვისაც $y=x^{2}-ax+199$ პარაბოლის ზრდადობის შუალედი დაემთხვევა $y=ax^{2}-4x+199$ პარაბოლის კლებადობის შუალედს.",
    options: ["$a=2$", "$a=199$", "$a=\\pm1$", "$a=\\pm2$", "$a\\in\\varnothing$", "$a=-2$"],
    correct: 5,
    solution: "პირველი ზრდადია $\\left[\\dfrac a2;+\\infty\\right)$-ზე. მეორის კლებადობის შუალედი სხივია $+\\infty$-მდე მხოლოდ მაშინ, როცა $a<0$: $\\left[\\dfrac2a;+\\infty\\right)$.<br><br>$\\dfrac a2=\\dfrac2a$, $a^2=4$, $a<0$: $a=-2$.<br><br><strong>პასუხი:</strong> ვ) $a=-2$.",
    area: "algebra",
    topics: ["function-props","quadratic-func"],
    grade: 9,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //13
  {
    question: "$y=ax^{2}+bx+c$ პარაბოლისათვის ცნობილია, რომ $f(1)+f(3)<2\\cdot f(2)$. ჩამოთვლილთაგან რომელია აუცილებლად ჭეშმარიტი?",
    options: ["$a>0$", "$b>0$", "$c>0$", "$a<0$", "$b<0$", "$c<0$"],
    correct: 3,
    solution: "$f(1)+f(3)-2f(2)=a(1+9-8)+b(1+3-4)+c(1+1-2)=2a$.<br><br>$2a<0$, ამიტომ $a<0$.<br><br><strong>პასუხი:</strong> დ) $a<0$.",
    area: "algebra",
    topics: ["quadratic-ineq","quadratic-func"],
    grade: 9,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //14
  {
    question: "პარალელოგრამის ერთი წვეროდან გავლებული სიმაღლეებია $5$ და $12$ და მათ შორის კუთხეა $\\alpha$. იპოვეთ პარალელოგრამის ფართობი, თუ $\\sin \\alpha=\\frac{1}{3}$.",
    options: ["$20$", "$40$", "$180$", "$10$", "$60$", "$120$"],
    correct: 2,
    solution: "ერთი წვეროდან გავლებულ სიმაღლეებს შორის კუთხე პარალელოგრამის კუთხეს უდრის (ან ავსებს $180^\\circ$-მდე), ამიტომ $\\sin\\theta=\\dfrac13$.<br><br>გვერდები: $a=\\dfrac{h_b}{\\sin\\theta}$ ($h_b=a\\sin\\theta$). $S=a\\cdot h_a=\\dfrac{h_ah_b}{\\sin\\theta}=\\dfrac{60}{1/3}=180$.<br><br><strong>პასუხი:</strong> გ) $180$.",
    area: "geometry",
    topics: ["parallelogram"],
    grade: 9,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //15
  {
    question: "სამკუთხედის გვერდებია $18$, $19$ და $20$. იპოვეთ ამ სამკუთხედში ჩახაზული და მასზე შემოხაზული წრეწირების რადიუსების ნამრავლი.",
    options: ["$60$", "$120$", "$180$", "$84$", "$30$", "$45$"],
    correct: 0,
    solution: "$r=\\dfrac Sp$, $R=\\dfrac{abc}{4S}$, ამიტომ $rR=\\dfrac{abc}{4p}$.<br><br>$p=28{,}5$: $rR=\\dfrac{18\\cdot19\\cdot20}{114}=60$.<br><br><strong>პასუხი:</strong> ა) $60$.",
    area: "geometry",
    topics: ["inscribed-circum"],
    grade: 9,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //16
  {
    question: "იპოვეთ ყველა ისეთი $a$, რომელთათვისაც $f(x)=a\\cdot x^{2}+(2a+1)\\cdot x+(a+2)$ ფუნქციის განსაზღვრის არე დაემთხვევა მის მნიშვნელობათა სიმრავლეს.",
    options: ["$a\\in\\{0\\}$", "$a\\in\\varnothing$", "$a\\in(-\\infty; \\frac{1}{4})$", "$a\\in\\{\\frac{1}{4}\\}$", "$a\\in(0; 2)$", "$a\\in\\mathbb{R}$"],
    correct: 0,
    solution: "განსაზღვრის არე $\\mathbb R$-ია, ამიტომ მნიშვნელობათა სიმრავლეც $\\mathbb R$ უნდა იყოს. კვადრატული ფუნქციის მნიშვნელობები შემოსაზღვრულია ერთი მხრიდან, ამიტომ $a=0$: $f(x)=x+2$ — მართლაც იღებს ყველა მნიშვნელობას.<br><br><strong>პასუხი:</strong> ა) $a\\in\\{0\\}$.",
    area: "algebra",
    topics: ["function-basics"],
    grade: 9,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //17
  {
    question: "რიცხვი $14$ წარმოადგინეს ორ ისეთ $a$ და $b$ შესაკრებად, რომ $2a^{2}+5b^{2}$ გამოსახულების მნიშვნელობა აღმოჩნდა შესაძლო მინიმალური. იპოვეთ $2a+5b$.",
    options: ["$46$", "$58$", "$40$", "$49$", "$43$", "$52$"],
    correct: 2,
    solution: "$b=14-a$: $2a^2+5(14-a)^2=7a^2-140a+980$, მინიმუმი წვეროში $a=10$, $b=4$.<br><br>$2a+5b=20+20=40$.<br><br><strong>პასუხი:</strong> გ) $40$.",
    area: "algebra",
    topics: ["max-min"],
    grade: 9,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //18
  {
    question: "რამდენი მთელი ამონახსნი აქვს $\\lvert x^2-2x-3\\rvert<3x+3$ უტოლობას?",
    options: ["ერთი", "ორი", "სამი", "ოთხი", "ხუთი", "უამრავი"],
    correct: 4,
    solution: "$|(x-3)(x+1)|<3(x+1)$. მარცხენა მხარე არაუარყოფითია, ამიტომ $x+1>0$; გავყოთ: $|x-3|<3$, $0<x<6$.<br><br>მთელი: $1,2,3,4,5$.<br><br><strong>პასუხი:</strong> ე) ხუთი.",
    area: "algebra",
    topics: ["quadratic-ineq"],
    grade: 9,
    difficulty: 3,
    type: ["solve"],
    method: ["absolute"],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //19
  {
    question: "მართკუთხა სამკუთხედში ჩახაზული წრეწირი ჰიპოტენუზას ყოფს $3$ და $10$-ის ტოლ მონაკვეთებად. იპოვეთ ამ სამკუთხედის ფართობი.",
    options: ["$39$", "$22$", "$10$", "$45$", "$30$", "$15$"],
    correct: 4,
    solution: "კათეტები $3+r$ და $10+r$, ჰიპოტენუზა $13$: $(3+r)^2+(10+r)^2=169$, $r^2+13r-30=0$, $r=2$.<br><br>კათეტები $5$ და $12$, $S=30$ (ზოგადად $S=3\\cdot10$).<br><br><strong>პასუხი:</strong> ე) $30$.",
    area: "geometry",
    topics: ["right-triangle","inscribed-circum"],
    grade: 9,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //20
  {
    question: "მართკუთხა სამკუთხედის ჰიპოტენუზა $8$-ის ტოლია და მახვილი კუთხე $15^\\circ$-ის. იპოვეთ ფართობი.",
    options: ["$4\\sqrt{3}$", "$8$", "$12$", "$4$", "$6$", "$16$"],
    correct: 1,
    solution: "კათეტები $8\\sin15^\\circ$ და $8\\cos15^\\circ$.<br><br>$S=\\dfrac12\\cdot64\\sin15^\\circ\\cos15^\\circ=16\\sin30^\\circ=8$.<br><br><strong>პასუხი:</strong> ბ) $8$.",
    area: "geometry",
    topics: ["right-triangle"],
    grade: 9,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //21
  {
    question: "მართკუთხა საკოორდინატო სიბრტყეში $ABCD$ მართკუთხედს $A$ და $B$ წვეროები $x$ ღერძზე აქვს, $C$ და $D$ წვეროები კი $y=4-x^{2}$ პარაბოლაზე ($C$ არის II მეოთხედში, $D$ კი — I მეოთხედში). იპოვეთ ასეთ მართკუთხედებს შორის უდიდესი პერიმეტრის მქონე მართკუთხედის პერიმეტრი.",
    options: ["$4\\sqrt{5}-4$", "$10$", "$3\\sqrt{11}$", "$9{,}5$", "$4\\sqrt{2}+4$", "$8$"],
    correct: 1,
    solution: "$D(t;4-t^2)$, $C(-t;4-t^2)$, $0<t<2$. პერიმეტრი $2\\cdot2t+2(4-t^2)=-2t^2+4t+8$.<br><br>მაქსიმუმი $t=1$-ზე: $-2+4+8=10$.<br><br><strong>პასუხი:</strong> ბ) $10$.",
    area: "geometry",
    topics: ["line-circle-eq","quadratic-func","rhombus-rect-sq"],
    grade: 9,
    difficulty: 3,
    type: ["compute"],
    method: ["coordinates"],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //22
  {
    question: "რამდენი მთელი ამონახსნი აქვს $\\frac{(x-6)^{6}(x^{2}-8x+15)(x-2)^{4}(x-8)}{(x-7)^{5}(x^{2}-5x+4)(x^{2}-4x+4)}\\le0$ უტოლობას?",
    options: ["ერთი", "ორი", "სამი", "ოთხი", "ხუთი", "უამრავი"],
    correct: 3,
    solution: "$x^2-8x+15=(x-3)(x-5)$, $x^2-5x+4=(x-1)(x-4)$, $x^2-4x+4=(x-2)^2$. აკრძალულია $x=1,2,4,7$.<br><br>ლუწი ხარისხები ნიშანს არ ცვლის; $x=6$-ზე გამოსახულება $0$-ია. დანარჩენი ნიშანი ემთხვევა $\\dfrac{(x-3)(x-5)(x-8)}{(x-1)(x-4)(x-7)}$-ის ნიშანს — ის $\\le0$ არის $(1;3]\\cup(4;5]\\cup(7;8]$-ზე.<br><br>მთელი: $3,5,6,8$ ($2$ აკრძალულია).<br><br><strong>პასუხი:</strong> დ) ოთხი.",
    area: "algebra",
    topics: ["quadratic-ineq"],
    grade: 9,
    difficulty: 3,
    type: ["solve"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //23
  {
    question: "რამდენი მთელი ამონახსნი აქვს $x^{2}+2x-\\sqrt{10}<0$ უტოლობას?",
    options: ["არცერთი", "ერთი", "ორი", "სამი", "ოთხი", "ოთხზე მეტი"],
    correct: 5,
    solution: "$(x+1)^2<1+\\sqrt{10}\\approx4{,}16$, ამიტომ $|x+1|<2{,}04$.<br><br>მთელი: $-3,-2,-1,0,1$ — ხუთი.<br><br><strong>პასუხი:</strong> ვ) ოთხზე მეტი.",
    area: "algebra",
    topics: ["quadratic-ineq"],
    grade: 9,
    difficulty: 3,
    type: ["solve"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //24
  {
    question: "$ABC$ სამკუთხედში $\\angle A=50^\\circ$ და $\\angle C$ მახვილია. $BC$ გვერდის შუაწერტილიდან $AC$ გვერდზე დაშვებულია $MN$ მართობი. იპოვეთ $\\angle B$, თუ $ABC$ და $MNC$ სამკუთხედების ფართობების შეფარდება არის $8$.",
    options: ["$45^\\circ$", "$60^\\circ$", "$90^\\circ$", "$40^\\circ$", "$50^\\circ$", "$80^\\circ$"],
    correct: 5,
    solution: "$CM=\\dfrac a2$, $MN=CM\\sin C$, $NC=CM\\cos C$. $\\dfrac{S_{ABC}}{S_{MNC}}=\\dfrac{ab\\sin C}{\\frac{a^2}{4}\\sin C\\cos C}=\\dfrac{4b}{a\\cos C}=8$, ანუ $b=2a\\cos C$.<br><br>$\\sin B=2\\sin A\\cos C=\\sin(A+C)+\\sin(A-C)=\\sin B+\\sin(A-C)$, ამიტომ $\\sin(A-C)=0$, $C=A=50^\\circ$.<br><br>$\\angle B=80^\\circ$.<br><br><strong>პასუხი:</strong> ვ) $80^\\circ$.",
    area: "algebra",
    topics: ["proportion"],
    grade: 9,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //25
  {
    question: "სამკუთხედის სამივე გვერდი $10$-ზე მეტია და $20$-ზე ნაკლებია. ჩამოთვლილთაგან რისი ტოლი ვერ იქნება ამ სამკუთხედის ფართობი?",
    options: ["$0{,}005$", "$150$", "$1$", "$200$", "$64\\sqrt{3}$", "არცერთი წინა პასუხი არაა სწორი"],
    correct: 3,
    solution: "გვერდები $20$-ზე ნაკლებია, ამიტომ ფართობი ნაკლებია $20$ გვერდიანი ტოლგვერდა სამკუთხედის ფართობზე: $100\\sqrt3\\approx173$. $200$ შეუძლებელია.<br><br>დანარჩენი შესაძლებელია: ტოლგვერდა სამკუთხედი გვერდით $16$ იძლევა $64\\sqrt3$-ს, თითქმის გადაგვარებული სამკუთხედი (მაგალითად, $10{,}1;10{,}1;19{,}9$-თან ახლოს) — ძალიან მცირე ფართობს, უწყვეტობით კი მიიღწევა $0{,}005$, $1$ და $150$.<br><br><strong>პასუხი:</strong> დ) $200$.",
    area: "geometry",
    topics: ["area-formulas"],
    grade: 9,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  }
];
