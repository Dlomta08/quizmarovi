quizData = [
  //1
  {
    question: "იპოვეთ ზღვარი $\\lim_{n\\to\\infty}\\left(\\frac{2n+3}{3n+2}\\right)^{n+1}$.",
    options: ["$e^2$", "$e^{1{,}5}$", "$e^{-3}$", "$e^{-2}$", "$1$", "$0$"],
    correct: 5,
    solution: "$\\dfrac{2n+3}{3n+2}\\to\\dfrac23<1$, ხოლო ხარისხის მაჩვენებელი $\\to\\infty$.<br><br>ამიტომ ზღვარი $0$-ია.<br><br><strong>პასუხი:</strong> ვ) $0$.",
    area: "calculus",
    topics: ["seq-limit","func-limit"],
    grade: 11,
    difficulty: 1,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //2
  {
    question: "იპოვეთ ზღვარი $\\lim_{n\\to\\infty}\\left(\\frac{3n-2}{3n+2}\\right)^{n+199}$.",
    options: ["$e^2$", "$e^{1{,}5}$", "$e^{-3}$", "$e^{-2}$", "$\\sqrt[3]{e^{-4}}$", "$1$"],
    correct: 4,
    solution: "$\\dfrac{3n-2}{3n+2}=1-\\dfrac{4}{3n+2}$. $\\left(1-\\dfrac{4}{3n+2}\\right)^{n+199}\\to e^{\\lim\\frac{-4(n+199)}{3n+2}}=e^{-4/3}$.<br><br><strong>პასუხი:</strong> ე) $\\sqrt[3]{e^{-4}}$.",
    area: "calculus",
    topics: ["seq-limit","func-limit"],
    grade: 11,
    difficulty: 1,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //3
  {
    question: "იპოვეთ ზღვარი $\\lim_{n\\to\\infty}\\left(\\frac{3n-n^3+4n^5+2}{3n+2n^5+1}\\right)^3$.",
    options: ["$8$", "$4$", "$1$", "$e^3$", "$e^2$", "$e^{15}$"],
    correct: 0,
    solution: "ფრჩხილში უფროსი წევრებით: $\\dfrac{4n^5}{2n^5}\\to2$.<br><br>$2^3=8$.<br><br><strong>პასუხი:</strong> ა) $8$.",
    area: "calculus",
    topics: ["seq-limit","func-limit"],
    grade: 11,
    difficulty: 1,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //4
  {
    question: "იპოვეთ ზღვარი $\\lim_{n\\to\\infty}\\frac{\\sqrt{n^2+2n}-\\sqrt{n^2-2n}}{\\sqrt{n^2+n}-\\sqrt{n^2-n}}$.",
    options: ["$1$", "$2$", "$4$", "$8$", "$12$", "$16$"],
    correct: 1,
    solution: "$\\sqrt{n^2+2n}-\\sqrt{n^2-2n}=\\dfrac{4n}{\\sqrt{n^2+2n}+\\sqrt{n^2-2n}}\\to2$; $\\sqrt{n^2+n}-\\sqrt{n^2-n}=\\dfrac{2n}{\\sqrt{n^2+n}+\\sqrt{n^2-n}}\\to1$.<br><br>ზღვარი $2$.<br><br><strong>პასუხი:</strong> ბ) $2$.",
    area: "calculus",
    topics: ["seq-limit","func-limit"],
    grade: 11,
    difficulty: 1,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //5
  {
    question: "იპოვეთ $f(x)=\\frac{\\sqrt{x-3}}{x^2-6x+5}$ ფუნქციის წყვეტის წერტილთა სიმრავლე.",
    options: ["$\\{1\\}$", "$\\{3\\}$", "$\\{5\\}$", "$\\{1;3\\}$", "$\\{0;5\\}$", "$\\{1;3;5\\}$"],
    correct: 2,
    solution: "$x^2-6x+5=(x-1)(x-5)$. ფესვის გამო $x\\ge3$, ამიტომ $x=1$ ახლო მიდამოშიც კი არ არის განსაზღვრული.<br><br>$[3;+\\infty)$-ზე ფუნქცია უწყვეტია, გარდა $x=5$-ისა, სადაც მნიშვნელი $0$-ია.<br><br><strong>პასუხი:</strong> გ) $\\{5\\}$.",
    area: "algebra",
    topics: ["square-roots"],
    grade: 11,
    difficulty: 1,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //6
  {
    question: "იპოვეთ ზღვარი $\\lim_{x\\to9}\\frac{x\\sqrt{x}-27}{x^2-81}$.",
    options: ["$4$", "$3$", "$2$", "$1$", "$0{,}5$", "$0{,}25$"],
    correct: 5,
    solution: "$u=\\sqrt x\\to3$: $\\dfrac{u^3-27}{u^4-81}=\\dfrac{(u-3)(u^2+3u+9)}{(u-3)(u+3)(u^2+9)}$.<br><br>$u=3$: $\\dfrac{27}{6\\cdot18}=\\dfrac14$.<br><br><strong>პასუხი:</strong> ვ) $0{,}25$.",
    area: "calculus",
    topics: ["func-limit"],
    grade: 11,
    difficulty: 1,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //7
  {
    question: "იპოვეთ $f'(0)$, თუ $f(x)=\\sqrt{\\frac{x-1}{2x-1}}$.",
    options: ["$\\frac12$", "$\\frac{\\sqrt3}{2}$", "$\\frac{\\sqrt3}{4}$", "$\\frac56$", "$\\frac{\\sqrt6}{3}$", "$\\frac{\\sqrt6}{6}$"],
    correct: 0,
    solution: "$g=\\dfrac{x-1}{2x-1}$, $g'=\\dfrac{(2x-1)-2(x-1)}{(2x-1)^2}=\\dfrac{1}{(2x-1)^2}$; $g(0)=1$, $g'(0)=1$.<br><br>$f'(0)=\\dfrac{g'(0)}{2\\sqrt{g(0)}}=\\dfrac12$.<br><br><strong>პასუხი:</strong> ა) $\\frac12$.",
    area: "calculus",
    topics: ["derivative"],
    grade: 11,
    difficulty: 1,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //8
  {
    question: "რომელი ფუნქციაა წარმოებადი განსაზღვრის არის ყველა წერტილში?",
    options: ["$\\lvert x\\rvert$", "$\\lvert\\cos x\\rvert$", "$\\lvert x^3-1\\rvert$", "$\\lvert x^2-1\\rvert$", "$\\lvert x\\rvert-1$", "$\\operatorname{tg} x$"],
    correct: 5,
    solution: "$|x|$ და $|x|-1$ არ არის წარმოებადი $0$-ში, $|\\cos x|$ — $\\dfrac\\pi2$-ში, $|x^3-1|$ — $1$-ში, $|x^2-1|$ — $\\pm1$-ში (ყველგან, სადაც მოდულის შიგნით ნიშანი იცვლება).<br><br>$\\operatorname{tg}x$ წარმოებადია მთელ განსაზღვრის არეზე: $(\\operatorname{tg}x)'=\\dfrac{1}{\\cos^2x}$.<br><br><strong>პასუხი:</strong> ვ) $\\operatorname{tg} x$.",
    area: "algebra",
    topics: ["trig-identities"],
    grade: 11,
    difficulty: 1,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //9
  {
    question: "იპოვეთ $f'(1)$, თუ $f(x)=x\\cos x\\ln x$.",
    options: ["$0$", "$1$", "$\\cos 1$", "$e$", "$e^2$", "$2$"],
    correct: 2,
    solution: "$f'(x)=\\cos x\\ln x-x\\sin x\\ln x+x\\cos x\\cdot\\dfrac1x$.<br><br>$x=1$: $\\ln1=0$, ამიტომ $f'(1)=\\cos1$.<br><br><strong>პასუხი:</strong> გ) $\\cos 1$.",
    area: "calculus",
    topics: ["derivative","logarithms"],
    grade: 11,
    difficulty: 1,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //10
  {
    question: "$(a_n)$ მიმდევრობა მოცემულია რეკურენტულად: $a_1=6$, $a_2=3$, $a_{n+1}=a_n:a_{n-1}$. იპოვეთ $a_{198}\\cdot a_{2019}$.",
    options: ["$3$", "$6$", "$5$", "$0$", "$1$", "$4$"],
    correct: 4,
    solution: "$6,3,\\dfrac12,\\dfrac16,\\dfrac13,2,6,3,\\dots$ — პერიოდი $6$.<br><br>$198\\equiv0$: $a_{198}=a_6=2$; $2019\\equiv3$: $a_{2019}=a_3=\\dfrac12$. ნამრავლი $1$.<br><br><strong>პასუხი:</strong> ე) $1$.",
    area: "prob-stats",
    topics: ["combinatorics"],
    grade: 11,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //11
  {
    question: "იპოვეთ $f(x)=\\sqrt{x^2+a^2}-a\\ln\\frac{a+\\sqrt{x^2+a^2}}x$ ფუნქციის წარმოებული, თუ $a=199$.",
    options: ["$\\frac{a+\\sqrt{x^2+a^2}}x$", "$\\frac{\\sqrt{x^2+a^2}}x$", "$\\frac ax$", "$\\sqrt{x^2+a^2}$", "$\\sqrt{x^2+a^2}-a$", "$ax$"],
    correct: 1,
    solution: "$s=\\sqrt{x^2+a^2}$, $s'=\\dfrac xs$. $\\left(\\ln\\dfrac{a+s}{x}\\right)'=\\dfrac{x/s}{a+s}-\\dfrac1x$.<br><br>$f'=\\dfrac xs-\\dfrac{ax}{s(a+s)}+\\dfrac ax=\\dfrac{x}{a+s}+\\dfrac ax=\\dfrac{x^2+a^2+as}{x(a+s)}=\\dfrac{s(s+a)}{x(a+s)}=\\dfrac sx$.<br><br><strong>პასუხი:</strong> ბ) $\\frac{\\sqrt{x^2+a^2}}x$.",
    area: "calculus",
    topics: ["derivative","logarithms"],
    grade: 11,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //12
  {
    question: "იპოვეთ $f(x)=\\operatorname{arctg}\\sqrt{\\frac{1-\\cos x}{1+\\cos x}}$ ფუნქციის წარმოებული, როცა $0<x<\\pi$.",
    options: ["$\\operatorname{arctg} x$", "$\\operatorname{arctg}(\\cos x)$", "$\\sqrt{\\frac{1-\\cos x}{1+\\cos x}}$", "$\\frac{1-\\cos x}{1+\\cos x}$", "$0$", "$0{,}5$"],
    correct: 5,
    solution: "$\\sqrt{\\dfrac{1-\\cos x}{1+\\cos x}}=\\left|\\operatorname{tg}\\dfrac x2\\right|=\\operatorname{tg}\\dfrac x2$, როცა $0<x<\\pi$.<br><br>$f(x)=\\dfrac x2$, $f'=\\dfrac12$.<br><br><strong>პასუხი:</strong> ვ) $0{,}5$.",
    area: "algebra",
    topics: ["inverse-trig","trig-ineq","derivative"],
    grade: 11,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //13
  {
    question: "იპოვეთ $f'(\\ln3)$, თუ $f(x)=\\frac{e^x-1}{e^x+1}$.",
    options: ["$1$", "$2$", "$3$", "$0{,}25$", "$0{,}75$", "$0{,}375$"],
    correct: 5,
    solution: "$f=1-\\dfrac{2}{e^x+1}$, $f'=\\dfrac{2e^x}{(e^x+1)^2}$.<br><br>$e^x=3$: $\\dfrac{6}{16}=0{,}375$.<br><br><strong>პასუხი:</strong> ვ) $0{,}375$.",
    area: "calculus",
    topics: ["derivative"],
    grade: 11,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //14
  {
    question: "იპოვეთ ზღვარი $\\lim_{x\\to\\pi/2}\\frac{\\cos^3x}{(x-\\pi/2)^3}$.",
    options: ["$-1$", "$-0{,}5$", "$-0{,}25$", "$0$", "$0{,}5$", "$1$"],
    correct: 0,
    solution: "$t=x-\\dfrac\\pi2\\to0$: $\\cos x=-\\sin t$.<br><br>$\\left(\\dfrac{-\\sin t}{t}\\right)^3\\to(-1)^3=-1$.<br><br><strong>პასუხი:</strong> ა) $-1$.",
    area: "calculus",
    topics: ["func-limit"],
    grade: 11,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //15
  {
    question: "$a$-ს რა მნიშვნელობისთვის იქნება $f(x)=\\begin{cases}\\frac{a\\sin2x}{\\sin x}, & x\\ne\\pi\\\\-2, & x=\\pi\\end{cases}$ ფუნქცია უწყვეტი $x=\\pi$ წერტილში?",
    options: ["$0$", "$0{,}5$", "$1$", "$1{,}5$", "$2$", "$2{,}5$"],
    correct: 2,
    solution: "$x\\ne\\pi$-ზე $\\dfrac{a\\sin2x}{\\sin x}=2a\\cos x\\to-2a$.<br><br>უწყვეტობა: $-2a=-2$, $a=1$.<br><br><strong>პასუხი:</strong> გ) $1$.",
    area: "calculus",
    topics: ["continuity","linear-systems"],
    grade: 11,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //16
  {
    question: "ორი პარალელური სიბრტყე კონუსის გვერდითი ზედაპირის ფართობს წვეროდან $4:21:24$ შეფარდებით ყოფს. რა შეფარდებით იყოფა კონუსის მსახველი?",
    options: ["$2:3:4$", "$1:2:2$", "$2:3:2$", "$4:3:2$", "$2:5:7$", "$3:2:2$"],
    correct: 2,
    solution: "წვეროდან ჩამოჭრილი კონუსები მსგავსია, გვერდითი ზედაპირი მსახველის კვადრატის პროპორციულია. დაგროვილი ფართობები $4$, $25$, $49$ — მსახველები $2$, $5$, $7$.<br><br>ნაწილები $2:3:2$.<br><br><strong>პასუხი:</strong> გ) $2:3:2$.",
    area: "solid",
    topics: ["cone","divisibility","parallel-space"],
    grade: 11,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //17
  {
    question: "კონუსში ჩახაზული სფეროს რადიუსი კონუსის ფუძის რადიუსზე $\\sqrt3$-ჯერ ნაკლებია. იპოვეთ კონუსის მსახველსა და ფუძის სიბრტყეს შორის კუთხის კოსინუსი.",
    options: ["$0{,}8$", "$0{,}7$", "$0{,}6$", "$0{,}5$", "$0{,}4$", "$0{,}3$"],
    correct: 3,
    solution: "ღერძულ კვეთაში ჩახაზული წრის ცენტრი ფუძის კუთხის ბისექტრისაზეა: $r=R\\operatorname{tg}\\dfrac\\beta2$.<br><br>$\\operatorname{tg}\\dfrac\\beta2=\\dfrac1{\\sqrt3}$, $\\beta=60^\\circ$, $\\cos\\beta=0{,}5$.<br><br><strong>პასუხი:</strong> დ) $0{,}5$.",
    area: "solid",
    topics: ["cone","sphere"],
    grade: 11,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //18
  {
    question: "კონუსის ფუძეზე აგებულია ნახევარსფერო. კონუსის ფუძის რადიუსი მის სიმაღლეზე ორჯერ ნაკლებია. კონუსის გვერდითი ზედაპირის ფართობის რა ნაწილი მდებარეობს ნახევარსფეროს გარეთ?",
    options: ["$0{,}36$", "$0{,}4$", "$0{,}45$", "$0{,}49$", "$0{,}64$", "$0{,}8$"],
    correct: 0,
    solution: "ფუძის რადიუსი $R$, სიმაღლე $2R$, მსახველი $\\sqrt5R$. ფუძის ცენტრიდან მსახველამდე მანძილი $d=\\dfrac{R\\cdot2R}{\\sqrt5R}=\\dfrac{2R}{\\sqrt5}$, ამიტომ მსახველის ნაწილი სფეროს შიგნით $2\\sqrt{R^2-d^2}=\\dfrac{2R}{\\sqrt5}$.<br><br>გარეთ რჩება წვეროსთან $\\sqrt5R-\\dfrac{2R}{\\sqrt5}=\\dfrac{3R}{\\sqrt5}$ სიგრძე — ეს მსგავსი კონუსია, ფართობის წილი $\\left(\\dfrac{3/\\sqrt5}{\\sqrt5}\\right)^2=\\dfrac{9}{25}=0{,}36$.<br><br><strong>პასუხი:</strong> ა) $0{,}36$.",
    area: "solid",
    topics: ["cone","sphere","volume-surface"],
    grade: 11,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //19
  {
    question: "$8$ სიმაღლისა და $3$ რადიუსის ცილინდრში მოთავსებულია ორი კონუსი საერთო ფუძით. ფუძე ცილინდრის ფუძის პარალელურია, სიმაღლის შუაწერტილზე გადის და მისი რადიუსიც $3$-ია. იპოვეთ ცილინდრის გვერდითი ზედაპირის ფართობის შეფარდების მინიმუმი კონუსების გვერდითი ზედაპირების ფართობთა ჯამთან.",
    options: ["$5$", "$4$", "$2$", "$1{,}6$", "$1{,}4$", "$1{,}2$"],
    correct: 3,
    solution: "შეფარდება მინიმალურია, როცა კონუსების გვერდითი ზედაპირები მაქსიმალურია — წვეროები ცილინდრის ფუძეებზეა, სიმაღლეები $4$, მსახველები $\\sqrt{9+16}=5$.<br><br>$\\dfrac{2\\pi\\cdot3\\cdot8}{2\\cdot\\pi\\cdot3\\cdot5}=\\dfrac{48}{30}=1{,}6$.<br><br><strong>პასუხი:</strong> დ) $1{,}6$.",
    area: "solid",
    topics: ["cylinder","cone","volume-surface"],
    grade: 11,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //20
  {
    question: "ტოლგვერდა სამკუთხედი ბრუნავს ერთ-ერთი გვერდის შემცველი წრფის გარშემო. იპოვეთ მიღებული სხეულის ზედაპირის ფართობის შეფარდება სამკუთხედის ფართობთან.",
    options: ["$4\\pi$", "$\\frac{\\pi}{\\sqrt6}$", "$\\frac{4\\pi}{\\sqrt3}$", "$\\frac{2\\pi}{3}$", "$\\sqrt3\\pi$", "$\\frac{5\\pi}{\\sqrt3}$"],
    correct: 0,
    solution: "გვერდი $a$. მიიღება ორი კონუსი საერთო ფუძით, რადიუსით $r=\\dfrac{\\sqrt3}{2}a$ და მსახველით $a$: ზედაპირი $2\\pi ra=\\sqrt3\\pi a^2$.<br><br>სამკუთხედის ფართობი $\\dfrac{\\sqrt3}{4}a^2$, შეფარდება $4\\pi$.<br><br><strong>პასუხი:</strong> ა) $4\\pi$.",
    area: "geometry",
    topics: ["isosceles","volume-surface"],
    grade: 11,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //21
  {
    question: "ცილინდრში ჩახაზული მართი სამკუთხა პრიზმის ექვსივე წვერო ცილინდრის ფუძეთა წრეწირებზე მდებარეობს. პრიზმის ფუძის გვერდებია $6$, $8$ და $10$, მოცულობა კი $48$. იპოვეთ ცილინდრის სრული ზედაპირის ფართობი.",
    options: ["$14\\pi$", "$24\\pi$", "$480\\pi$", "$240\\pi$", "$70\\pi$", "$96\\pi$"],
    correct: 4,
    solution: "$6,8,10$ მართკუთხა სამკუთხედია: შემოხაზული რადიუსი $5$, ფართობი $24$, სიმაღლე $\\dfrac{48}{24}=2$.<br><br>$S=2\\pi\\cdot25+2\\pi\\cdot5\\cdot2=70\\pi$.<br><br><strong>პასუხი:</strong> ე) $70\\pi$.",
    area: "solid",
    topics: ["prism","cylinder","volume-surface"],
    grade: 11,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //22
  {
    question: "წაკვეთილი კონუსის ფუძეთა რადიუსებია $6$ და $14$, ხოლო სრული ზედაპირის ფართობია $572\\pi$. იპოვეთ მისი სიმაღლე.",
    options: ["$8$", "$9$", "$10$", "$12$", "$14$", "$15$"],
    correct: 5,
    solution: "$\\pi(36+196)+\\pi(6+14)l=572\\pi$, $20l=340$, $l=17$.<br><br>$h=\\sqrt{17^2-8^2}=15$.<br><br><strong>პასუხი:</strong> ვ) $15$.",
    area: "solid",
    topics: ["cone","volume-surface"],
    grade: 11,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //23
  {
    question: "$\\sqrt6$ რადიუსის ნახევარსფეროში ჩახაზული კუბის ოთხი წვერო ნახევარსფეროს ფუძეზეა, დანარჩენი ოთხი კი მის მრუდ ზედაპირზე. იპოვეთ კუბის მოცულობა.",
    options: ["$6$", "$8$", "$9$", "$10$", "$12$", "$14$"],
    correct: 1,
    solution: "კუბის ქვედა წახნაგის ცენტრი ნახევარსფეროს ცენტრშია, ზედა წვეროები $\\left(\\pm\\dfrac s2;\\pm\\dfrac s2;s\\right)$: $\\dfrac{s^2}{2}+s^2=6$, $s=2$.<br><br>$V=8$.<br><br><strong>პასუხი:</strong> ბ) $8$.",
    area: "solid",
    topics: ["prism","sphere","volume-surface"],
    grade: 11,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //24
  {
    question: "წაკვეთილი კონუსის ფუძეთა რადიუსების შეფარდება $1:2$-ია. ფუძის პარალელური სიბრტყე მის სიმაღლეს $1:2$ შეფარდებით ყოფს, დიდი ნაწილი დიდი ფუძის მხარესაა. რა შეფარდებით ყოფს სიბრტყე გვერდითი ზედაპირის ფართობს?",
    options: ["$7:5$", "$8:3$", "$9:2$", "$4:1$", "$7:20$", "$2:1$"],
    correct: 4,
    solution: "რადიუსები $r$ და $2r$. სიბრტყე მცირე ფუძიდან სიმაღლის $\\dfrac13$-ზეა: კვეთის რადიუსი $\\dfrac{4r}{3}$.<br><br>წაკვეთილი კონუსის გვერდითი ზედაპირი $\\pi(R_1+R_2)l$, ხოლო $l\\propto R_1-R_2$, ამიტომ $\\propto R_1^2-R_2^2$: $\\left(\\dfrac{16}9-1\\right):\\left(4-\\dfrac{16}9\\right)=7:20$.<br><br><strong>პასუხი:</strong> ე) $7:20$.",
    area: "solid",
    topics: ["cone","parallel-space","volume-surface"],
    grade: 11,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //25
  {
    question: "წესიერი სამკუთხა პირამიდის ფუძის გვერდია $6\\sqrt3$, აპოთემა კი $5$. იპოვეთ პირამიდაში ჩახაზული სფეროს რადიუსი.",
    options: ["$\\frac32$", "$\\frac{2\\sqrt3}{9}$", "$\\frac{5\\sqrt3}{4}$", "$\\frac{12}{7}$", "$\\frac43$", "$\\frac{2\\sqrt5}{3}$"],
    correct: 0,
    solution: "ფუძის ჩახაზული წრის რადიუსი $\\dfrac{6\\sqrt3}{2\\sqrt3}=3$, აპოთემა $5$ — სიმაღლე $4$, $\\cos\\beta=\\dfrac35$.<br><br>$r=3\\operatorname{tg}\\dfrac\\beta2=3\\sqrt{\\dfrac{1-0{,}6}{1+0{,}6}}=1{,}5$.<br><br><strong>პასუხი:</strong> ა) $\\frac32$.",
    area: "solid",
    topics: ["pyramid","sphere"],
    grade: 11,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  }
];
