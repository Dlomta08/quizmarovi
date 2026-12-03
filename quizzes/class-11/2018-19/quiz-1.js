quizData = [
  //1
  {
    question: "ვთქვათ, $f$ ფუნქცია $a>0$-თვის განსაზღვრულია ფორმულით $f(x)=a^x$. ნებისმიერი $\\alpha$, $\\beta$, $x$, $y$ რიცხვებისთვის ქვემოთ მოცემული ტოლობებიდან რომელია სამართლიანი?",
    options: ["$f(x-y)=f(x)-f(y)$", "$f(x+y)=f(x)+f(y)$", "$f(\\alpha x-\\beta y)=(\\alpha-\\beta)(f(x)+f(y))$", "$f(x+5)=f(x)+5$", "$f(\\alpha x+\\beta y)=f^{\\alpha}(x)f^{\\beta}(y)$", "$f(xy)=f(x)f(y)$"],
    correct: 4,
    solution: "ხარისხის თვისებებით $a^{\\alpha x+\\beta y}=\\left(a^x\\right)^\\alpha\\left(a^y\\right)^\\beta=f^\\alpha(x)f^\\beta(y)$.<br><br>დანარჩენები ზოგადად მცდარია (მაგ. $f(x+y)=f(x)f(y)$, არა ჯამი).<br><br><strong>პასუხი:</strong> ე) $f(\\alpha x+\\beta y)=f^{\\alpha}(x)f^{\\beta}(y)$.",
    area: "algebra",
    topics: ["linear-ineq"],
    grade: 11,
    difficulty: 1,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //2
  {
    question: "შემდეგი ფუნქციების გრაფიკებიდან რომელი გადის საკოორდინატო სიბრტყის I, II და IV მეოთხედებში? $f(x)=$",
    options: ["$2^{x}-2$", "$2^{x}+1$", "$2^{-x}-3$", "$2^{-x}-0{,}5$", "$-2^{-x}+5$", "$2^{x-1}$"],
    correct: 3,
    solution: "$f(x)=2^{-x}-0{,}5$ კლებადია, $x\\to-\\infty$-ზე $+\\infty$-საკენ, $x\\to+\\infty$-ზე $-0{,}5$-საკენ; $f(0)=0{,}5>0$, ნული $x=1$-ზე.<br><br>$x<0$-ზე $f>0$ (II), $0<x<1$-ზე $f>0$ (I), $x>1$-ზე $f<0$ (IV); III მეოთხედში არ შედის.<br><br><strong>პასუხი:</strong> დ) $2^{-x}-0{,}5$.",
    area: "geometry",
    topics: ["line-circle-eq"],
    grade: 11,
    difficulty: 1,
    type: ["compute"],
    method: ["coordinates"],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //3
  {
    question: "დახრილი ოთხკუთხა პრიზმის მოცულობა $48$-ის ტოლია, ხოლო გვერდითი წიბო $6$-ის. რისი ტოლია იმ ოთხკუთხედის ფართობი, რომელიც მიიღება წიბოს მართობული სიბრტყის კვეთით?",
    options: ["$1$", "$3$", "$6$", "$4\\sqrt{3}$", "$8$", "$12$"],
    correct: 4,
    solution: "დახრილი პრიზმის მოცულობა = წიბოს მართობული კვეთის ფართობი $\\times$ გვერდითი წიბო.<br><br>$S=\\dfrac{48}{6}=8$.<br><br><strong>პასუხი:</strong> ე) $8$.",
    area: "solid",
    topics: ["prism","volume-surface"],
    grade: 11,
    difficulty: 1,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //4
  {
    question: "იპოვეთ $x^2+2=\\log_2 3^x+\\log_3 4^x$ განტოლების ფესვები.",
    options: ["$\\log_{2}{3}$", "$\\log_{3}{2}$", "$\\log_{2}{9}$", "$\\log_2 9$ და $\\log_3 2$", "$\\log_3 4$ და $\\log_2 3$", "$\\log_{4}{3}$"],
    correct: 4,
    solution: "$a=\\log_23$, $\\log_34=\\dfrac2a$: $x^2+2=x\\left(a+\\dfrac2a\\right)$.<br><br>ვიეტის თეორემით ფესვებია $a$ და $\\dfrac2a$ (ნამრავლი $2$, ჯამი $a+\\dfrac2a$): $\\log_23$ და $\\log_34$.<br><br><strong>პასუხი:</strong> ე) $\\log_3 4$ და $\\log_2 3$.",
    area: "algebra",
    topics: ["log-eq"],
    grade: 11,
    difficulty: 1,
    type: ["solve"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //5
  {
    question: "რამდენი ისეთი მთელი $x$ რიცხვი არსებობს, რომლისთვისაც $\\log_x 199\\in[2;3]$?",
    options: ["$9$", "$10$", "$11$", "$12$", "$13$", "$14$"],
    correct: 0,
    solution: "$x>1$ (მთელი, ფუძე): $2\\le\\log_x199\\le3$ $\\Leftrightarrow$ $x^2\\le199\\le x^3$.<br><br>$x\\le14$ ($14^2=196$) და $x\\ge6$ ($5^3=125<199\\le216$). $x=6,\\dots,14$ — ცხრა.<br><br><strong>პასუხი:</strong> ა) $9$.",
    area: "algebra",
    topics: ["logarithms"],
    grade: 11,
    difficulty: 1,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //6
  {
    question: "$\\lg5=a$, $\\lg3=b$. რისი ტოლია $\\log_{30}8$?",
    options: ["$\\frac{b-1}{a+1}$", "$\\frac{3a}{b+1}$", "$\\frac{a-1}{b+1}$", "$\\frac{ab-1}{a+1}$", "$\\frac{3-3a}{b+1}$", "$\\frac{3b}{a+1}$"],
    correct: 4,
    solution: "$\\lg2=1-\\lg5=1-a$, $\\lg30=1+b$.<br><br>$\\log_{30}8=\\dfrac{3\\lg2}{\\lg30}=\\dfrac{3-3a}{b+1}$.<br><br><strong>პასუხი:</strong> ე) $\\frac{3-3a}{b+1}$.",
    area: "algebra",
    topics: ["logarithms"],
    grade: 11,
    difficulty: 1,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //7
  {
    question: "წაკვეთილ კონუსში ჩახაზულია სფერო, რომლის ცენტრიდან ფუძის წრეწირებზე მდებარე წერტილებამდე მანძილებია $3$ და $4$. იპოვეთ ფუძეების დიამეტრთა სიგრძეების ჯამი.",
    options: ["$7$", "$8$", "$10$", "$11$", "$12$", "$20$"],
    correct: 2,
    solution: "ცენტრი $O$-დან მსახველი მართი კუთხით ჩანს (მსახველის ბოლოებიდან გავლებული ბისექტრისები $O$-ში იკვეთება, ხოლო ფუძეებთან კუთხეების ჯამი $180^\\circ$-ია). ამიტომ მსახველი $\\sqrt{3^2+4^2}=5$.<br><br>ჩახაზული სფეროსთვის ღერძულ კვეთაში (ტრაპეცია) ფერდების ჯამი ფუძეების ჯამს უდრის; ფერდები ტოლია: $d_1+d_2=2\\cdot5=10$.<br><br><strong>პასუხი:</strong> გ) $10$.",
    area: "solid",
    topics: ["cone","sphere"],
    grade: 11,
    difficulty: 1,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //8
  {
    question: "კონუსის ღერძული კვეთის ფართობი ფუძის ფართობის ტოლია. რას უდრის კუთხის ტანგენსი მსახველსა და ფუძის სიბრტყეს შორის?",
    options: ["$1$", "$\\pi$", "$2$", "$\\sqrt{2}$", "$3$", "$\\sqrt{3}$"],
    correct: 1,
    solution: "ღერძული კვეთა $\\dfrac12\\cdot2r\\cdot h=rh$, ფუძე $\\pi r^2$: $h=\\pi r$.<br><br>$\\operatorname{tg}\\varphi=\\dfrac hr=\\pi$.<br><br><strong>პასუხი:</strong> ბ) $\\pi$.",
    area: "solid",
    topics: ["cone","cross-sections"],
    grade: 11,
    difficulty: 1,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //9
  {
    question: "იპოვეთ $27^x+12^x=2\\cdot8^x$ განტოლების ამონახსნები.",
    options: ["$-0{,}5$", "$\\lg 3$", "$\\lg 2$", "$0$", "$0$ და $-\\frac23$", "$-\\frac{2}{3}$"],
    correct: 3,
    solution: "გავყოთ $8^x$-ზე, $t=\\left(\\dfrac32\\right)^x>0$: $t^3+t-2=0$, $(t-1)(t^2+t+2)=0$.<br><br>$t=1$, $x=0$.<br><br><strong>პასუხი:</strong> დ) $0$.",
    area: "algebra",
    topics: ["exp-eq"],
    grade: 11,
    difficulty: 1,
    type: ["solve"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //10
  {
    question: "შემდეგი განტოლებებიდან რომელს არ აქვს უსასრულოდ ბევრი ამონახსნი?",
    options: ["$\\cos x=2^{x}$", "$\\sin x=2^{-x}$", "$\\operatorname{tg}x=5^{x}$", "$\\operatorname{ctg}x=0{,}2^{x}$", "$\\log_{2}{x}=0{,}3^{x}$", "$(2+\\sqrt{3})^{x}=(2-\\sqrt{3})^{-x}$"],
    correct: 4,
    solution: "$\\log_2x$ ზრდადია, $0{,}3^x$ — კლებადი, ამიტომ ე)-ს მაქსიმუმ ერთი ამონახსნი აქვს.<br><br>ა)–დ)-ში პერიოდული ფუნქცია კვეთს $0$-საკენ მიმავალ მაჩვენებლიან ფუნქციას უსასრულოდ ბევრჯერ; ვ) იგივეობაა, რადგან $(2-\\sqrt3)^{-1}=2+\\sqrt3$.<br><br><strong>პასუხი:</strong> ე) $\\log_{2}{x}=0{,}3^{x}$.",
    area: "algebra",
    topics: ["logarithms"],
    grade: 11,
    difficulty: 2,
    type: ["solve"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //11
  {
    question: "წესიერი ოთხკუთხა პირამიდის სიმაღლე ფუძის დიაგონალის ტოლია და უდრის $24$-ს. იპოვეთ ამ პირამიდაზე შემოხაზული სფეროს რადიუსი.",
    options: ["$15$", "$16$", "$12$", "$18$", "$21$", "$22$"],
    correct: 0,
    solution: "ფუძის ნახევარდიაგონალი $12$, სიმაღლე $24$. ცენტრი სიმაღლეზეა წვეროდან $R$-ზე: $R^2=12^2+(24-R)^2$.<br><br>$48R=720$, $R=15$.<br><br><strong>პასუხი:</strong> ა) $15$.",
    area: "solid",
    topics: ["pyramid","sphere"],
    grade: 11,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //12
  {
    question: "იპოვეთ იმ ბირთვის რადიუსი, რომელიც გადის $\\sqrt{8}$ წიბოს მქონე კუბის წიბოების შუაწერტილებზე.",
    options: ["$1$", "$2$", "$3$", "$4$", "$\\sqrt{3}$", "$\\sqrt{6}$"],
    correct: 1,
    solution: "კუბის ცენტრიდან წიბოს შუაწერტილამდე მანძილი წახნაგის დიაგონალის ნახევარია: $\\dfrac{a\\sqrt2}{2}$.<br><br>$a=\\sqrt8$: $\\dfrac{\\sqrt{16}}{2}=2$.<br><br><strong>პასუხი:</strong> ბ) $2$.",
    area: "solid",
    topics: ["prism","sphere"],
    grade: 11,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //13
  {
    question: "იპოვეთ $\\lg^2x+\\lg x+1=7\\log_{\\frac{x}{10}}10$ განტოლების ამონახსნი.",
    options: ["$1000000$", "$100000$", "$10000$", "$1000$", "$100$", "$10$"],
    correct: 4,
    solution: "$t=\\lg x$, $\\log_{x/10}10=\\dfrac{1}{t-1}$: $(t^2+t+1)(t-1)=7$, $t^3-1=7$, $t=2$.<br><br>$x=100$.<br><br><strong>პასუხი:</strong> ე) $100$.",
    area: "algebra",
    topics: ["log-eq"],
    grade: 11,
    difficulty: 2,
    type: ["solve"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //14
  {
    question: "იპოვეთ $(\\log_3(81x))^2+(\\log_3(27x))^2=5$ განტოლების ფესვთა ნამრავლი.",
    options: ["$3^{12}$", "$3^{5}$", "$3^{2}$", "$3^{-7}$", "$3^{-9}$", "$3^{-10}$"],
    correct: 3,
    solution: "$t=\\log_3x$: $(4+t)^2+(3+t)^2=5$, $t^2+7t+10=0$, $t=-2$ ან $t=-5$.<br><br>ფესვების ნამრავლი $3^{-2}\\cdot3^{-5}=3^{-7}$.<br><br><strong>პასუხი:</strong> დ) $3^{-7}$.",
    area: "algebra",
    topics: ["log-eq"],
    grade: 11,
    difficulty: 2,
    type: ["solve"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //15
  {
    question: "იპოვეთ $x(y+1)$, თუ $2^{x+y+1}-2^{y+1}-2^{x}=-1$.",
    options: ["$8$", "$0$", "$4$", "$-2$", "$3$", "$-5$"],
    correct: 1,
    solution: "$2\\cdot2^x2^y-2\\cdot2^y-2^x+1=(2^x-1)(2\\cdot2^y-1)=0$.<br><br>$x=0$ ან $y=-1$ — ორივე შემთხვევაში $x(y+1)=0$.<br><br><strong>პასუხი:</strong> ბ) $0$.",
    area: "algebra",
    topics: ["exp-eq","factoring"],
    grade: 11,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //16
  {
    question: "იპოვეთ წესიერ ტეტრაედრზე შემოხაზული და მასში ჩახაზული სფეროთა რადიუსების შეფარდება.",
    options: ["$2$", "$3$", "$4$", "$\\sqrt{2}$", "$\\sqrt{3}$", "$\\sqrt[3]{4}$"],
    correct: 1,
    solution: "წესიერ ტეტრაედრში ორივე სფეროს ცენტრი სიმაღლეზეა და სიმაღლეს $3:1$-ზე ყოფს: $R=\\dfrac34h$, $r=\\dfrac14h$.<br><br>$\\dfrac Rr=3$.<br><br><strong>პასუხი:</strong> ბ) $3$.",
    area: "solid",
    topics: ["pyramid","sphere"],
    grade: 11,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //17
  {
    question: "მინიმუმ რა სიმაღლე უნდა ჰქონდეს ცილინდრის ფორმის ყუთს, რომლის ფუძის რადიუსია $8$, რომ მასში ჩაეტიოს ორი ცალი $5$ რადიუსის მქონე ბირთვი?",
    options: ["$10$", "$12$", "$16$", "$18$", "$20$", "$22$"],
    correct: 3,
    solution: "ბირთვები კედლებს საპირისპირო მხარეებიდან ეხება: ცენტრებს შორის ჰორიზონტალური მანძილი $2(8-5)=6$, ხოლო ცენტრებს შორის მანძილი $\\ge10$. ვერტიკალური მანძილი $\\sqrt{100-36}=8$.<br><br>სიმაღლე $5+8+5=18$.<br><br><strong>პასუხი:</strong> დ) $18$.",
    area: "solid",
    topics: ["cylinder","sphere"],
    grade: 11,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //18
  {
    question: "რა ფორმულით უნდა იყოს მოცემული $f$ ფუნქცია, რომ ის განსაზღვრული იყოს ყველა ნამდვილი რიცხვისთვის (ნულის ჩათვლით)? $f(x)=$",
    options: ["$(1-x)^{x}$", "$x^{1-x}$", "$x^{2(1-x)}$", "$(x^{2})^{x}$", "$(x^{x+1})^{2}$", "$(x^{2})^{1-x}$"],
    correct: 5,
    solution: "$(x^2)^{1-x}$: $x\\ne0$-ზე ფუძე დადებითია, $x=0$-ზე $0^1=0$ — განსაზღვრულია ყველგან.<br><br>დანარჩენებში ან უარყოფითი ფუძე გვაქვს არამთელი ხარისხით, ან $x=0$-ზე $0^0$ / $0$-ის უარყოფითი ხარისხი.<br><br><strong>პასუხი:</strong> ვ) $(x^{2})^{1-x}$.",
    area: "algebra",
    topics: ["real-exponent","function-basics"],
    grade: 11,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //19
  {
    question: "ქვემოთ მოცემული $(x;y)$ წყვილებიდან რომელი წარმოადგენს სისტემის ამონახსნს?<br>$\\begin{cases}4^x+9^y=74\\\\2^x\\cdot3^y=35\\end{cases}$",
    options: ["$(0{,}5;-0{,}6)$", "$(-2;3{,}25)$", "$(3;\\log_3 11)$", "$(3;\\log_3\\sqrt{10})$", "$(\\log_2 3;\\log_3 11)$", "$(\\log_2 5;\\log_3 7)$"],
    correct: 5,
    solution: "$a=2^x$, $b=3^y$: $a^2+b^2=74$, $ab=35$, $(a+b)^2=144$, $a+b=12$: $\\{a;b\\}=\\{5;7\\}$.<br><br>ჩამოთვლილთაგან $a=5$, $b=7$: $x=\\log_25$, $y=\\log_37$.<br><br><strong>პასუხი:</strong> ვ) $(\\log_2 5;\\log_3 7)$.",
    area: "algebra",
    topics: ["exp-ineq","linear-systems"],
    grade: 11,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //20
  {
    question: "შემდეგი რიცხვები დაალაგეთ ზრდის მიხედვით: $A=\\sqrt{0{,}7}^{\\,-2{,}3}$, $B=\\lg0{,}002$, $C=\\lg0{,}5$, $D=7^{-0{,}9}$.",
    options: ["$A, B, C, D$", "$D, B, C, A$", "$A, C, D, B$", "$B, D, A, C$", "$B, C, D, A$", "$B, C, A, D$"],
    correct: 4,
    solution: "$B=\\lg0{,}002\\approx-2{,}7$, $C=\\lg0{,}5\\approx-0{,}3$, $D=7^{-0{,}9}\\in(0;1)$, $A=0{,}7^{-1{,}15}>1$.<br><br><strong>პასუხი:</strong> ე) $B, C, D, A$.",
    area: "algebra",
    topics: ["linear-ineq"],
    grade: 11,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //21
  {
    question: "მართი სამკუთხა პრიზმის ფუძის ფართობია $4$, ხოლო გვერდითი წახნაგების ფართობებია $9$, $10$ და $17$. იპოვეთ პრიზმის მოცულობა.",
    options: ["$8$", "$12$", "$18$", "$24$", "$27$", "$32$"],
    correct: 1,
    solution: "გვერდები $\\dfrac9h$, $\\dfrac{10}h$, $\\dfrac{17}h$. სამკუთხედის $9,10,17$ ფართობი ჰერონით: $\\sqrt{18\\cdot9\\cdot8\\cdot1}=36$.<br><br>$\\dfrac{36}{h^2}=4$, $h=3$; $V=4\\cdot3=12$.<br><br><strong>პასუხი:</strong> ბ) $12$.",
    area: "solid",
    topics: ["prism","volume-surface"],
    grade: 11,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //22
  {
    question: "წაკვეთილი კონუსის ფუძის რადიუსებია $6$ და $8$, სიმაღლე კი $14$. იპოვეთ შემოხაზული სფეროს რადიუსი.",
    options: ["$10$", "$11$", "$12$", "$13$", "$14$", "$16$"],
    correct: 0,
    solution: "ცენტრი ღერძზეა, დიდი ფუძიდან $z$ სიმაღლეზე: $64+z^2=36+(14-z)^2$, $28z=168$, $z=6$.<br><br>$R=\\sqrt{64+36}=10$.<br><br><strong>პასუხი:</strong> ა) $10$.",
    area: "solid",
    topics: ["cone","sphere"],
    grade: 11,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //23
  {
    question: "ცნობილია, რომ $(\\frac{1}{3})^{(\\frac{1}{3})^{x}}=x$. იპოვეთ რას უდრის $3^{-3^{-3^{-3^{-x}}}}$.",
    options: ["$x$", "$x^{3}$", "$x^{81}$", "$3^{x}$", "$3^{-x}$", "$-3^{-x}$"],
    correct: 0,
    solution: "პირობა: $3^{-3^{-x}}=x$.<br><br>$3^{-3^{-3^{-3^{-x}}}}$-ში შიგა $3^{-3^{-x}}$ ჩავანაცვლოთ $x$-ით: მივიღებთ $3^{-3^{-x}}=x$.<br><br><strong>პასუხი:</strong> ა) $x$.",
    area: "algebra",
    topics: ["exp-eq","real-exponent"],
    grade: 11,
    difficulty: 3,
    type: ["compute"],
    method: ["substitution"],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //24
  {
    question: "გამოთვალეთ: $12^{\\sqrt{\\log_{12}{16}}}-16^{\\sqrt{\\log_{16}{12}}}$",
    options: ["$\\log_{2}{3}$", "$\\log_{3}{2}$", "$\\sqrt{\\log_{2}{3}}$", "$192$", "$1$", "$0$"],
    correct: 5,
    solution: "$u=\\log_{12}16$: $12^{\\sqrt u}=\\left(12^u\\right)^{1/\\sqrt u}=16^{1/\\sqrt u}=16^{\\sqrt{\\log_{16}12}}$.<br><br>სხვაობა $0$.<br><br><strong>პასუხი:</strong> ვ) $0$.",
    area: "algebra",
    topics: ["logarithms"],
    grade: 11,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //25
  {
    question: "იპოვეთ $ABCDA_1B_1C_1D_1$ კუბის $A_1C$ დიაგონალსა და წახნაგის $DC_1$ დიაგონალს შორის კუთხის კოსინუსი.",
    options: ["$0$", "$\\frac{1}{2}$", "$\\frac{1}{\\sqrt{2}}$", "$\\frac{2}{\\sqrt{6}}$", "$\\frac{1}{\\sqrt{3}}$", "$\\frac{\\sqrt{3}}{2}$"],
    correct: 0,
    solution: "$A(0;0;0)$, $C(1;1;0)$, $D(0;1;0)$, $A_1(0;0;1)$, $C_1(1;1;1)$.<br><br>$\\overrightarrow{A_1C}=(1;1;-1)$, $\\overrightarrow{DC_1}=(1;0;1)$, ნამრავლი $0$.<br><br><strong>პასუხი:</strong> ა) $0$.",
    area: "prob-stats",
    topics: ["combinatorics","prism"],
    grade: 11,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  }
];
