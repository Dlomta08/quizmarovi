quizData = [
  //1
  {
    question: "იპოვეთ $3^{x^2+1}<3^{2x+1}$ უტოლობის ამონახსნთა სიმრავლე.",
    options: ["$(-2;2)$", "$(0;2)$", "$(0;+\\infty)$", "$(2;+\\infty)$", "$(\\log_2 3;+\\infty)$", "$(-\\infty;2)$"],
    correct: 1,
    solution: "$3>1$, ამიტომ $x^2+1<2x+1$, $x(x-2)<0$.<br><br>$0<x<2$.<br><br><strong>პასუხი:</strong> ბ) $(0;2)$.",
    area: "algebra",
    topics: ["exp-ineq","quadratic-ineq"],
    grade: 11,
    difficulty: 1,
    type: ["solve"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //2
  {
    question: "დადებითი $y$ რიცხვებისთვის $x\\log_2y\\le0$ უტოლობა ქვემოთ მოცემული უტოლობებიდან რომლის ტოლფასია?",
    options: ["$xy\\ge1$", "$xy\\le1$", "$xy\\ge0$", "$xy\\le0$", "$xy\\le x$", "$xy\\le y$"],
    correct: 4,
    solution: "$y>0$-ზე $\\log_2y$-ს იგივე ნიშანი აქვს, რაც $y-1$-ს, ამიტომ $x\\log_2y\\le0$ $\\Leftrightarrow$ $x(y-1)\\le0$.<br><br>$x(y-1)\\le0$ $\\Leftrightarrow$ $xy\\le x$.<br><br><strong>პასუხი:</strong> ე) $xy\\le x$.",
    area: "algebra",
    topics: ["log-ineq"],
    grade: 11,
    difficulty: 1,
    type: ["solve"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //3
  {
    question: "$\\log_2(x^2-x)<1$ უტოლობის ამონახსნთა სიმრავლეა",
    options: ["$(-1;2)$", "$(-\\infty;-1)$", "$(2;+\\infty)$", "$(-\\infty;0)\\cup(2;+\\infty)$", "$(-1;0)\\cup(1;2)$", "$(0;2)$"],
    correct: 4,
    solution: "$0<x^2-x<2$. $x^2-x>0$: $x<0$ ან $x>1$; $x^2-x-2<0$: $-1<x<2$.<br><br>$(-1;0)\\cup(1;2)$.<br><br><strong>პასუხი:</strong> ე) $(-1;0)\\cup(1;2)$.",
    area: "algebra",
    topics: ["log-ineq"],
    grade: 11,
    difficulty: 1,
    type: ["solve"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //4
  {
    question: "წესიერი სამკუთხა პირამიდის, რომლის ყველა წიბო ტოლია, შიგნით აღებულია წერტილი, რომლიდანაც წახნაგებამდე მანძილებია $\\sqrt3$, $2\\sqrt3$, $2\\sqrt3$ და $3\\sqrt3$. იპოვეთ პირამიდის მოცულობა.",
    options: ["$784$", "$676$", "$576$", "$324$", "$256$", "$144$"],
    correct: 2,
    solution: "ტოლწახნაგა ტეტრაედრის შიგა წერტილიდან წახნაგებამდე მანძილების ჯამი სიმაღლის ტოლია (მოცულობა $=\\dfrac13S(d_1+d_2+d_3+d_4)$): $h=8\\sqrt3$.<br><br>$h=a\\sqrt{\\dfrac23}$: $a=8\\sqrt3\\cdot\\sqrt{\\dfrac32}=12\\sqrt2$.<br><br>$V=\\dfrac{a^3}{6\\sqrt2}=\\dfrac{(12\\sqrt2)^3}{6\\sqrt2}=576$.<br><br><strong>პასუხი:</strong> გ) $576$.",
    area: "solid",
    topics: ["pyramid","volume-surface"],
    grade: 11,
    difficulty: 1,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //5
  {
    question: "$ABCDA_1B_1C_1D_1$ კუბის მოცულობაა $8$ სმ$^3$. $M$ წერტილი არის $A_1B_1$ წიბოს შუაწერტილი, ხოლო $N$ წერტილი — $AD$ წიბოს შუაწერტილი. იპოვეთ $MN$ მონაკვეთის სიგრძე.",
    options: ["$\\sqrt5$ სმ", "$2\\sqrt2$ სმ", "$3$ სმ", "$\\sqrt6$ სმ", "$\\sqrt7$ სმ", "$4$ სმ"],
    correct: 3,
    solution: "წიბო $2$. $A(0;0;0)$, $M(1;0;2)$, $N(0;1;0)$.<br><br>$MN=\\sqrt{1+1+4}=\\sqrt6$.<br><br><strong>პასუხი:</strong> დ) $\\sqrt6$ სმ.",
    area: "solid",
    topics: ["prism","volume-surface"],
    grade: 11,
    difficulty: 1,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //6
  {
    question: "იპოვეთ $a$ პარამეტრის ყველა ის მნიშვნელობა, რომლისთვისაც $(x-a)\\lg\\sqrt{x+a}\\ge0$ უტოლობის ამონახსნთა სიმრავლეა $(a;1-a]$.",
    options: ["$(0;0{,}5]$", "$(-1;1)$", "$(-1;2]$", "$[1;2]$", "$(0;+\\infty)$", "ასეთი $a$ არ არსებობს"],
    correct: 5,
    solution: "განსაზღვრის არე $x>-a$. $x>a$-ზე საჭიროა $\\lg(x+a)\\ge0$, ანუ $x\\ge1-a$ — ეს ყველა საკმაოდ დიდ $x$-ს მოიცავს.<br><br>ამიტომ ამონახსნთა სიმრავლე ზემოდან შემოუსაზღვრელია ნებისმიერ $a$-ზე და $(a;1-a]$ ვერ იქნება.<br><br><strong>პასუხი:</strong> ვ) ასეთი $a$ არ არსებობს.",
    area: "algebra",
    topics: ["square-roots"],
    grade: 11,
    difficulty: 1,
    type: ["solve"],
    method: ["parameter"],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //7
  {
    question: "რამდენი მთელი რიცხვი აკმაყოფილებს $\\log_3\\frac{3^{2x+1}-10\\cdot3^x+3}{52}\\le x-1$ უტოლობას?",
    options: ["$7$", "$6$", "$4$", "$3$", "$2$", "$1$"],
    correct: 4,
    solution: "$t=3^x$. ლოგარითმი განსაზღვრულია, როცა $3t^2-10t+3>0$: $t<\\dfrac13$ ან $t>3$, ანუ $x<-1$ ან $x>1$.<br><br>$\\dfrac{3t^2-10t+3}{52}\\le\\dfrac t3$: $9t^2-82t+9\\le0$, $(9t-1)(t-9)\\le0$, $\\dfrac19\\le t\\le9$, ანუ $-2\\le x\\le2$.<br><br>მთელი: $-2$ და $2$.<br><br><strong>პასუხი:</strong> ე) $2$.",
    area: "algebra",
    topics: ["log-ineq"],
    grade: 11,
    difficulty: 1,
    type: ["solve"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //8
  {
    question: "$x\\sqrt{\\frac{x+6}{x}}\\ge x+2$ უტოლობის ამონახსნთა სიმრავლეა",
    options: ["$[-6;2]$", "$(-\\infty;2]$", "$[2;+\\infty)$", "$(-\\infty;0)\\cup(2;+\\infty)$", "$(-\\infty;-6]\\cup[2;+\\infty)$", "$(0;2)$"],
    correct: 4,
    solution: "განსაზღვრის არე: $x\\le-6$ ან $x>0$.<br><br>$x>0$: $\\sqrt{x(x+6)}\\ge x+2$, $x^2+6x\\ge x^2+4x+4$, $x\\ge2$.<br><br>$x\\le-6$: მარცხენა მხარე $-\\sqrt{x(x+6)}$-ია, მარჯვენა $x+2<0$. $-\\sqrt{x^2+6x}\\ge x+2$ $\\Leftrightarrow$ $x^2+6x\\le(x+2)^2$ $\\Leftrightarrow$ $x\\le2$ — სრულდება ყველა $x\\le-6$-ზე.<br><br><strong>პასუხი:</strong> ე) $(-\\infty;-6]\\cup[2;+\\infty)$.",
    area: "algebra",
    topics: ["interval-method"],
    grade: 11,
    difficulty: 1,
    type: ["solve"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //9
  {
    question: "წესიერ ოთხკუთხა პირამიდაში ჩახაზული და შემოხაზული სფეროები კონცენტრულია. იპოვეთ მათი რადიუსების შეფარდება.",
    options: ["$\\sqrt{2}$", "$2$", "$3$", "$4$", "$\\sqrt{2}-1$", "$\\sqrt{3}-1$"],
    correct: 4,
    solution: "საერთო ცენტრი $O$ ყველა წვეროდანაა $R$-ით დაშორებული, ამიტომ მისი გეგმილი ყოველ წახნაგზე (შეხების წერტილი) ამ წახნაგის შემოხაზული წრის ცენტრია და ყველა წახნაგის შემოხაზული წრის რადიუსი $\\rho=\\sqrt{R^2-r^2}$.<br><br>ფუძის გვერდი $s$: $\\rho=\\dfrac{s}{\\sqrt2}$. გვერდითი წახნაგი $s$ ფუძით და იგივე $\\rho$-თი: წვეროსთან კუთხე $45^\\circ$, ფუძესთან $67{,}5^\\circ$, აპოთემა $l=\\dfrac s2(\\sqrt2+1)$. ორწახნაგა კუთხე ფუძესთან: $\\cos\\beta=\\dfrac{s/2}{l}=\\sqrt2-1$.<br><br>$r=\\dfrac s2\\operatorname{tg}\\dfrac\\beta2=\\dfrac s2\\sqrt{\\sqrt2-1}$, $R^2=r^2+\\dfrac{s^2}{2}=\\dfrac{s^2}{4}(\\sqrt2+1)$. $\\dfrac{r^2}{R^2}=\\dfrac{\\sqrt2-1}{\\sqrt2+1}=(\\sqrt2-1)^2$.<br><br><strong>პასუხი:</strong> ე) $\\sqrt{2}-1$.",
    area: "solid",
    topics: ["pyramid","sphere"],
    grade: 11,
    difficulty: 1,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //10
  {
    question: "სამკუთხა პირამიდის მოცულობის რიცხვითი მნიშვნელობა სრული ზედაპირის ფართობის რიცხვითი მნიშვნელობის ტოლია. იპოვეთ ამ პირამიდაში ჩახაზული სფეროს რადიუსი.",
    options: ["$1$", "$2$", "$3$", "$4$", "$5$", "$6$"],
    correct: 2,
    solution: "პირამიდის მოცულობა $V=\\dfrac13rS$ (ცენტრიდან წახნაგებზე მიღებული პირამიდების ჯამი).<br><br>$V=S$ $\\Rightarrow$ $r=3$.<br><br><strong>პასუხი:</strong> გ) $3$.",
    area: "solid",
    topics: ["pyramid","sphere","volume-surface"],
    grade: 11,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //11
  {
    question: "იპოვეთ $\\sqrt{1-\\lg\\sqrt{1-\\lg x}}\\ge\\sin\\frac{\\pi}{4}$ უტოლობის ამონახსნთა სიმრავლე.",
    options: ["$(-9;1)$", "$[-9;1]$", "$[-99;1]$", "$[-99;10]$", "$(10^{-9};1]$", "$[10^{-9};10)$"],
    correct: 5,
    solution: "$1-\\lg\\sqrt{1-\\lg x}\\ge\\dfrac12$, ანუ $\\lg\\sqrt{1-\\lg x}\\le\\dfrac12$, $1-\\lg x\\le10$, $\\lg x\\ge-9$.<br><br>განსაზღვრის არე: $1-\\lg x>0$, $x<10$.<br><br><strong>პასუხი:</strong> ვ) $[10^{-9};10)$.",
    area: "algebra",
    topics: ["trig-ineq"],
    grade: 11,
    difficulty: 2,
    type: ["solve"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //12
  {
    question: "ქვემოთ მოცემული სიმრავლეებიდან რომელი შეიძლება წარმოადგენდეს $a^x\\ge x$ უტოლობის ამონახსნთა სიმრავლეს?",
    options: ["$(-\\infty;-5]$", "$(-\\infty;0]$", "$(-\\infty;0{,}7]$", "$(-\\infty;-3]$", "$[-5;+\\infty)$", "$[0{,}3;+\\infty)$"],
    correct: 2,
    solution: "$a>1$-ზე ამონახსნთა სიმრავლე ან ყველა $x$-ია, ან შეიცავს $(-\\infty;0]$-ს და დიდ $x$-ებს. $0<a<1$-ზე $a^x-x$ კლებადია, ამონახსნი $(-\\infty;x_0]$, სადაც $a^{x_0}=x_0$, $x_0\\in(0;1)$.<br><br>$x_0=0{,}7$ მიიღწევა $a=0{,}7^{1/0{,}7}$-ზე. $x_0\\le0$ შეუძლებელია ($a^x>0\\ge x$).<br><br><strong>პასუხი:</strong> გ) $(-\\infty;0{,}7]$.",
    area: "algebra",
    topics: ["linear-ineq"],
    grade: 11,
    difficulty: 2,
    type: ["solve"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //13
  {
    question: "$A=(\\sqrt{13}-3)^{3-\\sqrt{7}}$, $B=(\\sqrt{13}-3)^{3-\\sqrt{5}}$, $C=(\\sqrt{11}-3)^{3-\\sqrt{10}}$ რიცხვები დაალაგეთ ზრდის მიხედვით (პატარადან დიდისკენ).",
    options: ["$A, B, C$", "$A, C, B$", "$B, A, C$", "$B, C, A$", "$C, A, B$", "$C, B, A$"],
    correct: 2,
    solution: "$\\sqrt{13}-3\\approx0{,}61<1$, ხარისხის მაჩვენებლები $3-\\sqrt7\\approx0{,}35<3-\\sqrt5\\approx0{,}76$, ამიტომ $B<A<1$.<br><br>$\\sqrt{11}-3<1$ და $3-\\sqrt{10}<0$, ამიტომ $C>1$.<br><br><strong>პასუხი:</strong> გ) $B, A, C$.",
    area: "algebra",
    topics: ["numeric-ineq"],
    grade: 11,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //14
  {
    question: "კონუსის წვეროა $M$. ამ კონუსის ფუძის $AB$ და $CD$ დიამეტრები ურთიერთმართობულია. ფუძის რადიუსი $4\\sqrt7$-ის ტოლია, ხოლო $B$ წერტილიდან $MC$ მსახველამდე მანძილი — $5\\sqrt7$-ის. იპოვეთ კონუსის მოცულობა.",
    options: ["$287\\pi$", "$350\\pi$", "$385\\pi$", "$448\\pi$", "$497\\pi$", "$560\\pi$"],
    correct: 3,
    solution: "$OB\\perp OC$ და $OB\\perp MO$, ამიტომ $OB\\perp(MOC)$. $B$-დან $MC$-მდე მართობის ფუძე $H$: $BH^2=OB^2+OH^2$, $175=112+OH^2$, $OH=3\\sqrt7$.<br><br>$MOC$-ში $OH=\\dfrac{hr}{\\sqrt{h^2+r^2}}$: $63=\\dfrac{112h^2}{h^2+112}$, $h^2=144$, $h=12$.<br><br>$V=\\dfrac13\\pi\\cdot112\\cdot12=448\\pi$.<br><br><strong>პასუხი:</strong> დ) $448\\pi$.",
    area: "solid",
    topics: ["cone","volume-surface"],
    grade: 11,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //15
  {
    question: "პირამიდაში ჩახაზულია კონუსი (მათი წვეროები ემთხვევა და კონუსის ფუძე არის პირამიდის ფუძეში ჩახაზული წრე). მათი მოცულობების შეფარდება $3$-ის ტოლია. იპოვეთ პირამიდის ფუძის პერიმეტრის შეფარდება კონუსის ფუძის წრეწირის სიგრძესთან.",
    options: ["$2$", "$3$", "$4$", "$2\\pi$", "$3\\pi$", "$4\\pi$"],
    correct: 1,
    solution: "ფუძეში ჩახაზული წრით: $S_{\\text{ფ}}=\\dfrac{Pr}{2}$. სიმაღლე საერთოა, ამიტომ $\\dfrac{V_{\\text{პ}}}{V_{\\text{კ}}}=\\dfrac{Pr/2}{\\pi r^2}=\\dfrac{P}{2\\pi r}$.<br><br>$\\dfrac{P}{2\\pi r}=3$.<br><br><strong>პასუხი:</strong> ბ) $3$.",
    area: "geometry",
    topics: ["circle-length-area","pyramid","cone"],
    grade: 11,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //16
  {
    question: "შემდეგი შვიდი რიცხვიდან — $\\log_{0{,}19}199$; $\\log_2 20$; $\\log_{0{,}2}0{,}3$; $\\log_{199}2$; $\\log_2 2{,}1$; $\\log_{199}0{,}19$; $199$ — რომელია სიდიდით მეოთხე?",
    options: ["$\\log_{0{,}19}199$", "$\\log_2 20$", "$\\log_2 2{,}1$", "$\\log_{0{,}2}0{,}3$", "$199$", "$\\log_{199}0{,}19$"],
    correct: 3,
    solution: "$\\log_{0{,}19}199\\approx-3{,}2$, $\\log_{199}0{,}19\\approx-0{,}31$, $\\log_{199}2\\approx0{,}13$, $\\log_{0{,}2}0{,}3\\approx0{,}75$, $\\log_22{,}1\\approx1{,}07$, $\\log_220\\approx4{,}3$, $199$.<br><br>შუა (მეოთხე) ადგილზეა $\\log_{0{,}2}0{,}3$ (ზრდადობითაც და კლებადობითაც).<br><br><strong>პასუხი:</strong> დ) $\\log_{0{,}2}0{,}3$.",
    area: "algebra",
    topics: ["logarithms"],
    grade: 11,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //17
  {
    question: "იპოვეთ $a$ პარამეტრის მნიშვნელობები, რომელთათვისაც $4^x+a\\cdot6^x+9^x=0$ განტოლებას ამონახსნი არ აქვს.",
    options: ["$[-2;2]$", "$[-2;+\\infty)$", "$(0;+\\infty)$", "$(2;+\\infty)$", "$(-2;+\\infty)$", "$(-\\infty;2)$"],
    correct: 4,
    solution: "გავყოთ $9^x$-ზე, $t=\\left(\\dfrac23\\right)^x>0$: $t^2+at+1=0$. ფესვების ნამრავლი $1$, ამიტომ დადებითი ფესვი არსებობს ⇔ $D\\ge0$ და ჯამი $-a>0$, ანუ $a\\le-2$.<br><br>ამონახსნი არ აქვს, როცა $a>-2$.<br><br><strong>პასუხი:</strong> ე) $(-2;+\\infty)$.",
    area: "algebra",
    topics: ["exp-eq"],
    grade: 11,
    difficulty: 2,
    type: ["solve"],
    method: ["parameter"],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //18
  {
    question: "ქვემოთ ჩამოთვლილთაგან $a$ პარამეტრის რა მნიშვნელობისთვის აქვს ერთი მაინც უარყოფითი ფესვი $2^{x}(2^{x}-1)=a(2^{x+1}-a-1)$ განტოლებას?",
    options: ["$0$", "$0{,}9$", "$1{,}9$", "$1{,}99$", "$2{,}6$", "$199$"],
    correct: 1,
    solution: "$t=2^x$: $t^2-(2a+1)t+a(a+1)=0$, $(t-a)(t-a-1)=0$.<br><br>უარყოფითი $x$ ⇔ $t\\in(0;1)$: $a\\in(0;1)$ ან $a+1\\in(0;1)$, ანუ $a\\in(-1;1)$, $a\\ne0$ ($a=0$-ზე $t=1$, $x=0$). ჩამოთვლილთაგან $0{,}9$ ($t=0{,}9$).<br><br><strong>პასუხი:</strong> ბ) $0{,}9$.",
    area: "algebra",
    topics: ["exp-eq"],
    grade: 11,
    difficulty: 3,
    type: ["solve"],
    method: ["parameter"],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //19
  {
    question: "$ABC$ სამკუთხედის გვერდებია $3$ სმ, $4$ სმ და $5$ სმ. $w$ ბირთვი ეხება ამ სამკუთხედის სამივე გვერდს. იპოვეთ მანძილი $w$ ბირთვის ცენტრიდან $ABC$ სიბრტყემდე, თუ ბირთვის რადიუსია $9$ სმ.",
    options: ["$3{,}5$", "$4\\sqrt{2}$", "$4$", "$4\\sqrt{5}$", "$6$", "არცერთი წინა პასუხი არ არის სწორი"],
    correct: 3,
    solution: "ბირთვი გვერდებს (მონაკვეთებს) ეხება, ამიტომ ცენტრის გეგმილი ჩახაზული წრის ცენტრია, ხოლო ბირთვის კვეთა სიბრტყით — ჩახაზული წრე: $r=\\dfrac{3+4-5}{2}=1$.<br><br>$d=\\sqrt{81-1}=4\\sqrt5$.<br><br><strong>პასუხი:</strong> დ) $4\\sqrt{5}$.",
    area: "solid",
    topics: ["sphere","distances-space"],
    grade: 11,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //20
  {
    question: "ცილინდრის ფუძის წრეწირზე მდებარე $A$ წერტილისთვის არსებობს ფუძეთა სხვადასხვა წრეწირებზე მდებარე $B$ და $C$ წერტილთა ერთადერთი წყვილი, რომლისთვისაც $ABC$ ტოლფერდა მართკუთხა სამკუთხედია $BC$ ჰიპოტენუზით. იპოვეთ ცილინდრის მოცულობა, თუ მისი სიმაღლე $4$-ის ტოლია.",
    options: ["$64\\pi$", "$32\\pi$", "$24\\pi$", "$16\\pi$", "$12\\pi$", "$8\\pi$"],
    correct: 3,
    solution: "$A$ ქვედა წრეწირზეა, $C$ — ქვედაზე, $B$ — ზედაზე; $B'$ — $B$-ს გეგმილი. $AB\\perp AC$ ($AC$ ჰორიზონტალურია) ⇔ $AB'\\perp AC$: ან $B'=A$, ან $B'C$ დიამეტრია.<br><br>$B'=A$: $AC=AB=4$ — ქორდა $4$, თუ $2r>4$, $C$-ს ორი მდებარეობა აქვს. $B'C$ დიამეტრი: $AC^2=AB'^2+16$, $AC^2+AB'^2=4r^2$, ამიტომ $AC^2=2r^2+8\\le4r^2$ — $r\\ge2$, $r>2$-ზე ისევ ორი სიმეტრიული ამონახსნი.<br><br>ერთადერთი წყვილი მხოლოდ $r=2$-ზეა ($C$ — $A$-ს დიამეტრულად მოპირდაპირე, $B$ — $A$-ს თავზე). $V=\\pi\\cdot4\\cdot4=16\\pi$.<br><br><strong>პასუხი:</strong> დ) $16\\pi$.",
    area: "solid",
    topics: ["cylinder","isosceles","right-triangle"],
    grade: 11,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //21
  {
    question: "იპოვეთ $\\log_{a}{(x^{2}-9)}>\\log_{a}{(5x-13)}$ უტოლობის ამონახსნთა სიმრავლე, თუ ცნობილია, რომ $x=5$ არ აკმაყოფილებს უტოლობას.",
    options: ["$(3;4)$", "$(3;5)$", "$(2;5)$", "$(2;4)$", "$(1;4)$", "$(0;4)$"],
    correct: 0,
    solution: "$x=5$: $\\log_a16>\\log_a12$ $a>1$-ზე ჭეშმარიტი იქნებოდა, ამიტომ $0<a<1$.<br><br>მაშინ $0<x^2-9<5x-13$: $x^2-5x+4<0$ ($1<x<4$) და $x^2>9$; ერთად $(3;4)$.<br><br><strong>პასუხი:</strong> ა) $(3;4)$.",
    area: "algebra",
    topics: ["log-ineq"],
    grade: 11,
    difficulty: 3,
    type: ["solve"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //22
  {
    question: "$m$ ნატურალური რიცხვის შესახებ ცნობილია, რომ $\\lg^{2}m-17\\lg m+72<0$. რამდენ ნიშნაა $m$?",
    options: ["$7$", "$9$", "$10$", "$12$", "$13$", "$14$"],
    correct: 1,
    solution: "$t=\\lg m$: $(t-8)(t-9)<0$, $8<\\lg m<9$.<br><br>$10^8<m<10^9$ — ცხრანიშნა.<br><br><strong>პასუხი:</strong> ბ) $9$.",
    area: "algebra",
    topics: ["linear-ineq"],
    grade: 11,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //23
  {
    question: "„თუ …, მაშინ …“ წინადადებაში მოცემული ოთხი უტოლობიდან რომელი ორი და რა თანმიმდევრობით უნდა ჩავსვათ, რომ მივიღოთ ჭეშმარიტი გამონათქვამი? $A$: $y>x$; $B$: $x^y>y^x$; $C$: $\\log_xy>\\log_yx$; $D$: $\\log_x(xy)>\\log_y(xy)$.",
    options: ["$A, B$", "$A, C$", "$C, A$", "$C, D$", "$D, B$", "$D, A$"],
    correct: 3,
    solution: "$u=\\log_xy$: $\\log_yx=\\dfrac1u$. $C$: $u>\\dfrac1u$. $D$: $\\log_x(xy)=1+u>\\log_y(xy)=1+\\dfrac1u$ — ანუ იგივე $u>\\dfrac1u$.<br><br>$C$ და $D$ ტოლფასია, ამიტომ „თუ $C$, მაშინ $D$“ ჭეშმარიტია.<br><br><strong>პასუხი:</strong> დ) $C, D$.",
    area: "algebra",
    topics: ["log-ineq"],
    grade: 11,
    difficulty: 3,
    type: ["solve"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //24
  {
    question: "მანძილი ცილინდრის ფუძის ცენტრიდან ცილინდრის ღერძის პარალელურ კვეთამდე $2$-ის ტოლია. ამ კვეთის ფართობის შეფარდება ცილინდრის გვერდითი ზედაპირის ფართობთან $\\frac{\\sqrt{5}}{3\\pi}$-ის ტოლია. იპოვეთ ცილინდრის ფუძის ფართობი.",
    options: ["$6\\pi$", "$9\\pi$", "$12\\pi$", "$15\\pi$", "$150\\pi$", "$216\\pi$"],
    correct: 1,
    solution: "კვეთა მართკუთხედია: $2\\sqrt{R^2-4}\\cdot h$; გვერდითი ზედაპირი $2\\pi Rh$.<br><br>$\\dfrac{\\sqrt{R^2-4}}{\\pi R}=\\dfrac{\\sqrt5}{3\\pi}$: $1-\\dfrac4{R^2}=\\dfrac59$, $R^2=9$.<br><br>$S=9\\pi$.<br><br><strong>პასუხი:</strong> ბ) $9\\pi$.",
    area: "solid",
    topics: ["cylinder","cross-sections","volume-surface"],
    grade: 11,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //25
  {
    question: "მინიმუმ რამდენ სამკუთხა პირამიდად შეიძლება დავჭრათ კუბი?",
    options: ["$2$", "$3$", "$4$", "$5$", "$7$", "$8$"],
    correct: 3,
    solution: "კუბი იჭრება $5$ ტეტრაედრად: ოთხი „კუთხის“ ტეტრაედრი და შუაში წესიერი ტეტრაედრი (წვეროებით კუბის ოთხ არამეზობელ წვეროში).<br><br>ნაკლები არ გამოვა: კუბის $6$ წახნაგიდან თითოეული მინიმუმ ორ სამკუთხედად იყოფა — სულ $12$ გარე სამკუთხედი, ხოლო ტეტრაედრის წახნაგი კვადრატის „ორივე ნახევარს“ ვერ ფარავს. ერთ ტეტრაედრს მაქსიმუმ $3$ ასეთი სამკუთხედი შეიძლება ჰქონდეს, და თუ ოთხივეს სამ-სამი აქვს, ისინი კუთხის ტეტრაედრებია, რომელთა მოცულობა ჯამში $\\dfrac46<1$. ამიტომ მინიმუმი $5$-ია.<br><br><strong>პასუხი:</strong> დ) $5$.",
    area: "solid",
    topics: ["prism","pyramid"],
    grade: 11,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  }
];
