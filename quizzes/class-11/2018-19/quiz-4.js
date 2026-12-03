quizData = [
  //1
  {
    question: "დაწერეთ $y=x^3+0{,}5x^2-1$ ფუნქციის გრაფიკის იმ მხებების განტოლებები, რომლებიც $x+4y+7=0$ წრფის მართობულია.",
    options: [],
    solution: "მოცემული წრფის დახრილობაა $-1/4$, ამიტომ საძიებელი მხებების დახრილობაა $4$. $f'(x)=3x^2+x$, ამიტომ $3x^2+x-4=(3x+4)(x-1)=0$. შეხების აბსცისებია $1$ და $-4/3$. $y=f(t)+4(x-t)$-ში ჩასმით შესაბამისი თავისუფალი წევრებია $-7/2$ და $77/27$.<br><br><strong>პასუხი:</strong> $y=4x-7/2$ და $y=4x+77/27$.",
    area: "geometry",
    topics: ["chords-tangents"],
    grade: 11,
    difficulty: 2,
    type: ["graph"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //2
  {
    question: "გამოიკვლიეთ $f(x)=x\\sqrt{\\frac{x}{x-1}}$ ფუნქცია და ააგეთ მისი გრაფიკი.",
    options: [],
    solution: "განსაზღვრის არეა $(-\\infty;0]\\cup(1;+\\infty)$, რადგან $x/(x-1)\\ge0$. ერთადერთი კვეთა ღერძებთან არის $(0;0)$. ფუნქცია უარყოფითია $x<0$-ზე და დადებითია $x>1$-ზე.<br><br>წარმოებულია $f'(x)=\\sqrt{x/(x-1)}\\,(2x-3)/(2(x-1))$. მარცხენა შტო იზრდება $0$-მდე და მთავრდება ჰორიზონტალური ცალმხრივი მხებით. მარჯვენა შტო კლებულობს $(1;3/2)$-ზე და იზრდება $(3/2;+\\infty)$-ზე. მისი მინიმუმია $f(3/2)=3\\sqrt3/2$. მეორე წარმოებულია $3\\sqrt{x/(x-1)}/(4x(x-1)^2)$, ამიტომ მარცხენა შტოზე მრუდი ქვემოთ იხრება, მარჯვენაზე კი ზემოთ.<br><br>$x\\to1^+$-ზე $f(x)\\to+\\infty$, ამიტომ $x=1$ ვერტიკალური ასიმპტოტაა. როცა $x\\to\\pm\\infty$, $f(x)-x=\\dfrac{x/(x-1)}{\\sqrt{x/(x-1)}+1}\\to1/2$, ამიტომ დახრილი ასიმპტოტაა $y=x+1/2$. ამ მონოტონური შტოების მიხედვით მნიშვნელობათა სიმრავლეა $(-\\infty;0]\\cup[3\\sqrt3/2;+\\infty)$.",
    area: "calculus",
    topics: ["curve-sketching","graph-transform"],
    grade: 11,
    difficulty: 2,
    type: ["graph"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //3
  {
    question: "იპოვეთ ინტეგრალები:<br>ა) $\\int(x+3)^3\\,dx$<br>ბ) $\\int\\frac{dx}{x^2-5x+6}$<br>გ) $\\int\\frac{dx}{\\sqrt{4-x^2}}$",
    options: [],
    solution: "ა) $u=x+3$ ჩასმით საწყისი ფუნქციაა $(x+3)^4/4+C$.<br><br>ბ) $\\dfrac1{(x-2)(x-3)}=\\dfrac1{x-3}-\\dfrac1{x-2}$, ამიტომ ინტეგრალია $\\ln\\left\\lvert\\dfrac{x-3}{x-2}\\right\\rvert+C$.<br><br>გ) $u=x/2$ ჩასმით მივიღებთ $\\int du/\\sqrt{1-u^2}=\\arcsin(x/2)+C$.<br><br><strong>პასუხი:</strong> ა) $\\dfrac{(x+3)^4}4+C$; ბ) $\\ln\\left\\lvert\\dfrac{x-3}{x-2}\\right\\rvert+C$; გ) $\\arcsin\\dfrac x2+C$.",
    area: "calculus",
    topics: ["definite-integral","quadratic-ineq","interval-method"],
    grade: 11,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //4
  {
    question: "გამოთვალეთ $y=2+4x-x^2$ და $y=x^2-2x+2$ წირებით შემოსაზღვრული ფიგურის ფართობი.",
    options: [],
    solution: "პირველი ფუნქციისა და მეორის სხვაობაა $6x-2x^2=2x(3-x)$. კვეთებია $x=0$ და $x=3$, მათ შორის პირველი გრაფიკი ზემოთაა. ფართობია $\\int_0^3(6x-2x^2)\\,dx=[3x^2-2x^3/3]_0^3$.<br><br><strong>პასუხი:</strong> $9$.",
    area: "calculus",
    topics: ["definite-integral","function-props","quadratic-func"],
    grade: 11,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //5
  {
    question: "იპოვეთ კუთხის კოსინუსი $Oxy$ სიბრტყესა და $A(0;0;0)$, $B(1;2;3)$ და $C(3;1;2)$ წერტილებზე გამავალ სიბრტყეს შორის.",
    options: [],
    solution: "საძიებელი სიბრტყის ნორმალია $\\overrightarrow{AB}\\times\\overrightarrow{AC}=(1;7;-5)$. $Oxy$-ის ნორმალია $(0;0;1)$. სიბრტყეთა კუთხის კოსინუსია ნორმალების სკალარული ნამრავლის მოდული გაყოფილი მათი სიგრძეების ნამრავლზე.<br><br><strong>პასუხი:</strong> $\\dfrac1{\\sqrt3}$.",
    area: "solid",
    topics: ["angles-space","vectors"],
    grade: 11,
    difficulty: 2,
    type: ["compute"],
    method: ["coordinates"],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //6
  {
    question: "დაწერეთ ჰიპერბოლის განტოლება, რომლის ფოკუსები $\\frac{x^2}{32}+\\frac{y^2}{18}=1$ ელიფსის დიდი ღერძის წვეროებს ემთხვევა, წვეროები კი ელიფსის ფოკუსებს.",
    options: [],
    solution: "ელიფსის დიდი ღერძის წვეროებია $(\\pm\\sqrt{32};0)$, ფოკუსები კი $(\\pm\\sqrt{32-18};0)=(\\pm\\sqrt{14};0)$. შესაბამისად ჰიპერბოლისთვის $c^2=32$, $a^2=14$ და $b^2=c^2-a^2=18$. ფოკუსები $Ox$ ღერძზეა.<br><br><strong>პასუხი:</strong> $\\dfrac{x^2}{14}-\\dfrac{y^2}{18}=1$.",
    area: "geometry",
    topics: ["conics","quadratic-eq"],
    grade: 11,
    difficulty: 3,
    type: ["solve"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //7
  {
    question: "დაწერეთ იმ წირის განტოლება, რომლის ყოველი წერტილიდან $A(2;6)$ წერტილამდე და $y=-8$ წრფემდე მანძილები ტოლია.",
    options: [],
    solution: "მოცემული წერტილიდან მანძილის კვადრატია $(x-2)^2+(y-6)^2$, ხოლო მოცემული წრფიდან $(y+8)^2$. მათი გათანაბრებით $(x-2)^2=(y+8)^2-(y-6)^2=28(y+1)$. კვადრატების ტოლობა მანძილების ტოლფასია, რადგან ორივე არაუარყოფითია.<br><br><strong>პასუხი:</strong> $(x-2)^2=28(y+1)$.",
    area: "geometry",
    topics: ["conics"],
    grade: 11,
    difficulty: 3,
    type: ["solve"],
    method: ["coordinates"],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //8
  {
    question: "ელიფსის ფოკუსები მასში ჩახაზული ტოლგვერდა სამკუთხედის გვერდებზე მდებარეობს. რა შეფარდებით ყოფს ფოკუსი შესაბამის გვერდს?",
    options: [],
    solution: "ორივე ფოკუსი ერთ გვერდზე ვერ იქნება: ამ შემთხვევაში ეს გვერდი დიდი ღერძი იქნებოდა სიგრძით $2a$, ხოლო ტოლგვერდა სამკუთხედის მესამე წვერო ღერძიდან $\\sqrt3a$-ით იქნებოდა დაშორებული, რაც მცირე ნახევარღერძზე მეტია. ამიტომ ფოკუსები სხვადასხვა გვერდზეა. საერთო წვერო იყოს $P$, გვერდის სიგრძე $s$, ხოლო $P$-დან ფოკუსებამდე მანძილები $t,u$. დანარჩენ ორ წვეროში მანძილების ჯამები არის $s-t+g(u)$ და $s-u+g(t)$, სადაც $g(v)=\\sqrt{s^2+v^2-sv}$. მათი ტოლობიდან $u+g(u)=t+g(t)$. ფუნქცია $v+g(v)$ მკაცრად ზრდადია, რადგან $\\lvert g'(v)\\rvert<1$. ამიტომ $t=u$. ელიფსის ფოკუსური განსაზღვრებით $2t=s-t+g(t)$, ანუ $3t-s=g(t)$. კვადრატში აყვანით $8t^2-5st=0$, ამიტომ $t=5s/8$, ხოლო დარჩენილი მონაკვეთი $3s/8$-ია.<br><br><strong>პასუხი:</strong> საერთო წვეროდან $5:3$.",
    area: "geometry",
    topics: ["conics","isosceles"],
    grade: 11,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //9
  {
    question: "საკოორდინატო სიბრტყის ერთეული მონაკვეთის სიგრძეა $1$ მ. ჭიანჭველა $A(6;4)$ წერტილიდან $B(20;0)$ წერტილისკენ მიდის. ღერძებზე მისი სიჩქარეა $6$ მ/წთ, სიბრტყის დანარჩენ წერტილებში კი $3$ მ/წთ. სულ მცირე, რამდენ წუთში მივა ჭიანჭველა $B$ წერტილში?",
    options: [],
    solution: "თუ გზა პირველად $Ox$ ღერძს კვეთს $(x;0)$-ში, ოპტიმალური დრო ამ არჩევანისთვის არის $T(x)=\\sqrt{(x-6)^2+16}/3+\\lvert20-x\\rvert/6$. პირველი მონაკვეთი პირდაპირ გავლითაა უმოკლესი, დარჩენილ გზაზე კი $6$ მ/წთ-ზე სწრაფად სიარული შეუძლებელია და ღერძზე ეს სიჩქარე მიიღწევა. $x>20$ ოპტიმალური ვერ იქნება. $x\\le20$-ზე $T'(x)=\\dfrac{x-6}{3\\sqrt{(x-6)^2+16}}-\\dfrac16$ ზრდადია და ნულდება $x=6+4/\\sqrt3$-ზე. ჩასმით დროა $(14+4\\sqrt3)/6$. თუ ჭიანჭველა პირველად $Oy$ ღერძს მიაღწევს, მან ნელი სიჩქარით მინიმუმ $6$ მ უნდა გაიაროს და შემდეგ ჰორიზონტალურად $20$ მ გადაადგილდეს. ეს სულ მცირე $6/3+20/6$ წუთია, რაც უკვე ნაპოვნ დროზე მეტია.<br><br><strong>პასუხი:</strong> $\\dfrac{7+2\\sqrt3}{3}$ წთ.",
    area: "geometry",
    topics: ["line-circle-eq","word-problems"],
    grade: 11,
    difficulty: 3,
    type: ["word"],
    method: ["coordinates"],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //10
  {
    question: "$t$ მომენტში ბუზის კოორდინატებია $(2t+1;t-5;2t+3)$. მისი ჩრდილი მართობულად ეცემა $3x+4y+12z-19=0$ სიბრტყეზე. რა სიჩქარით მოძრაობს ჩრდილი?",
    options: [],
    solution: "ბუზის სიჩქარის ვექტორია $\\vec v=(2;1;2)$. ჩრდილის სიჩქარე მისი სიბრტყეზე მართობული გეგმილის სიგრძეა. ნორმალია $\\vec n=(3;4;12)$, $\\lVert\\vec n\\rVert=13$, ხოლო $\\vec v\\cdot\\vec n=34$. სიბრტყის მართობული კომპონენტის სიგრძეა $34/13$, ამიტომ გეგმილის სიგრძის კვადრატია $9-(34/13)^2=365/169$.<br><br><strong>პასუხი:</strong> $\\dfrac{\\sqrt{365}}{13}$.",
    area: "algebra",
    topics: ["word-problems"],
    grade: 11,
    difficulty: 3,
    type: ["word"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  }
];
