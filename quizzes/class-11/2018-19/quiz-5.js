quizData = [
  //1
  {
    question: "$(a_n)$ მიმდევრობა განსაზღვრულია რეკურენტულად: $a_1=199$, $a_n=f(a_{n-1})-1$. ქვემოთ მოცემული რომელი $f$ ფუნქციისათვის შეიძლება შეიცავდეს მიმდევრობა უსასრულო რაოდენობის წევრს? $f(x)=$",
    options: ["$\\log_2x$", "$\\lg x$", "$\\ln x$", "$\\log_{0{,}1}(x+1)$", "$\\log_{199}(x^2+1)$", "$\\sqrt{x}$"],
    tags: [],
    correct: 4,
    area: "prob-stats",
    topics: ["combinatorics"],
    grade: 11,
    difficulty: 1,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //2
  {
    question: "ქვემოთ მოცემული ფუნქციებიდან რომლის გრაფიკი კვეთს მისი შექცეული ფუნქციის გრაფიკს? $f(x)=$",
    options: ["$3^x$", "$3^{x+2}+2$", "$3^{x-3}+1$", "$\\lvert3^{-x}-1\\rvert$", "$\\lvert\\log_{0{,}1}x\\rvert$", "$\\log_3x$"],
    tags: [],
    correct: 2,
    area: "algebra",
    topics: ["function-basics","cross-sections"],
    grade: 11,
    difficulty: 1,
    type: ["graph"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //3
  {
    question: "$9^{\\log_{199}19}-19^{\\log_{\\sqrt{199}}3}=$",
    options: ["$-199$", "$-3^{19}$", "$-1$", "$0$", "$1$", "$\\sqrt{199}$"],
    tags: [],
    correct: 3,
    area: "algebra",
    topics: ["logarithms"],
    grade: 11,
    difficulty: 1,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //4
  {
    question: "$ABCD$ პირამიდაში $ABC$ და $BAD$ ბრტყელი კუთხეები მართია. $AD$ და $BC$ წიბოებს შორის კუთხე $45^\\circ$-ის ტოლია. იპოვეთ პირამიდაზე შემოხაზული სფეროს რადიუსი, თუ $AB=4$, $DC=8$.",
    options: ["$4\\sqrt{7}$", "$3\\sqrt{5}$", "$2\\sqrt{6}$", "$8\\sqrt{2}$", "$5$", "$6$"],
    tags: [],
    correct: 0,
    area: "solid",
    topics: ["pyramid","sphere"],
    grade: 11,
    difficulty: 1,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //5
  {
    question: "$ABCDA_1B_1C_1D_1$ მართი პარალელეპიპედის ფუძეა $ABCD$ პარალელოგრამი, ამასთან $AB=4$, $BC=6$, $\\angle BAD=45^\\circ$. პარალელეპიპედის $B_1D$ დიაგონალი ფუძის სიბრტყესთან ადგენს $60^\\circ$-ის ტოლ კუთხეს. იპოვეთ $C_1D$ და $A_1B$ წრფეებს შორის მანძილი.",
    options: ["$4$", "$\\frac{8\\sqrt{26}}{13}$", "$\\sqrt{13\\sqrt{2}-12}$", "$\\sqrt{13\\sqrt{3}-6\\sqrt{6}}$", "$6$", "$3\\sqrt{2}$"],
    tags: [],
    correct: 5,
    area: "geometry",
    topics: ["parallelogram","prism","angles-space"],
    grade: 11,
    difficulty: 1,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //6
  {
    question: "იპოვეთ $x_1+x_2$, სადაც $x_1$ და $x_2$ არის $4^x-2019\\cdot2^x+32=0$ განტოლების ფესვები.",
    options: ["$1$", "$3$", "$5$", "$32$", "$2019$", "$2^{2019}$"],
    tags: [],
    correct: 2,
    area: "algebra",
    topics: ["exp-eq","vieta"],
    grade: 11,
    difficulty: 1,
    type: ["solve"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //7
  {
    question: "$\\lim\\limits_{n\\to\\infty}\\frac{199^n}{41^n+42^n}=$",
    options: ["$1$", "$2$", "$3$", "$4$", "$\\ln 199$", "$\\infty$"],
    tags: [],
    correct: 5,
    area: "calculus",
    topics: ["seq-limit"],
    grade: 11,
    difficulty: 1,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //8
  {
    question: "$\\int_3^9\\frac{x+5}{x-2}\\,dx=$",
    options: ["$6+7\\ln 7$", "$12-6\\ln 6$", "$\\ln 3{,}75$", "$12$", "$9$", "$6$"],
    tags: [],
    correct: 0,
    area: "calculus",
    topics: ["definite-integral"],
    grade: 11,
    difficulty: 1,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //9
  {
    question: "$ABCD$ პირამიდაში $AB$ და $DC$ წიბოები ურთიერთმართობულია, $ADB$ და $ACB$ ბრტყელი კუთხეები კი ტოლია. $N$ არის $DC$ წიბოს შუაწერტილი. იპოვეთ პირამიდის მოცულობა, თუ $ANB$ სამკუთხედის ფართობია $24$, ხოლო $DC$ წიბოს სიგრძე — $6$.",
    options: ["$12$", "$36$", "$42$", "$48$", "$96$", "$144$"],
    tags: [],
    correct: 3,
    area: "solid",
    topics: ["pyramid","volume-surface"],
    grade: 11,
    difficulty: 1,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //10
  {
    question: "$\\frac{x^2}{9}+\\frac{y^2}{4}=1$ ელიფსისადმი გავლებულია ორი მხები. პირველი მხები $x$ ღერძს კვეთს $A$ წერტილში, $y$ ღერძს კი — $B$ წერტილში; მეორე მხები $y$ ღერძს კვეთს იმავე $B$ წერტილში, ხოლო $x$ ღერძს — $C$ წერტილში. $ABC$ სამკუთხედი ტოლგვერდაა. იპოვეთ $ABC$ სამკუთხედის ფართობი.",
    options: ["$\\frac{441}{\\sqrt{33}}$", "$\\frac{961}{4\\sqrt{3}}$", "$\\frac{529}{\\sqrt{93}}$", "$\\frac{729}{2\\sqrt{3}}$", "$\\frac{31}{\\sqrt{3}}$", "არცერთი წინა პასუხი არ არის სწორი"],
    tags: [],
    correct: 4,
    area: "geometry",
    topics: ["conics","isosceles","chords-tangents"],
    grade: 11,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //11
  {
    question: "იპოვეთ $f(x)=\\frac{\\sqrt{x+2}}{x^{2}-9}$ ფუნქციის წყვეტის წერტილების რაოდენობა.",
    options: ["არ აქვს", "$1$", "$2$", "$3$", "$4$", "$6$"],
    tags: [],
    correct: 1,
    area: "algebra",
    topics: ["square-roots"],
    grade: 11,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //12
  {
    question: "იპოვეთ $f'\\left(\\frac{\\pi^2}{4}\\right)$, სადაც $f(x)=2^{\\cos^2\\sqrt{x}}$.",
    options: ["$0$", "$1$", "$2$", "$2\\ln 2$", "$1{,}5\\ln 2$", "$-2\\ln 2$"],
    tags: [],
    correct: 0,
    area: "calculus",
    topics: ["derivative"],
    grade: 11,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //13
  {
    question: "იპოვეთ $f(x)=7x+3-\\ln(2x-1)$ ფუნქციის გრაფიკის იმ წერტილში გავლებული მხების განტოლება, რომლის აბსცისა $1$-ის ტოლია.",
    options: ["$y=3x-5$", "$y=3x-2$", "$y=6x-5$", "$y=6x+4$", "$y=3x+4$", "$y=5x+5$"],
    tags: [],
    correct: 5,
    area: "geometry",
    topics: ["chords-tangents"],
    grade: 11,
    difficulty: 2,
    type: ["graph"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //14
  {
    question: "წესიერი ოთხკუთხა პირამიდის სიმაღლის შუაწერტილიდან გვერდით წახნაგამდე მანძილი $5$-ჯერ ნაკლებია ფუძის გვერდზე. იპოვეთ კუთხე პირამიდის გვერდით წიბოსა და ფუძის სიბრტყეს შორის.",
    options: ["$30^\\circ$", "$45^\\circ$", "$60^\\circ$", "$\\operatorname{arctg}\\frac{5}{4\\sqrt2}$", "$\\arccos\\frac{3}{\\sqrt{17}}$", "$\\arcsin\\frac15$"],
    tags: [],
    correct: 4,
    area: "solid",
    topics: ["pyramid","inverse-trig"],
    grade: 11,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //15
  {
    question: "ტოლფერდა სამკუთხედი, რომლის ერთ-ერთი კუთხეა $120^\\circ$, ხოლო შემოხაზული წრეწირის რადიუსი — $1$ სმ, ბრუნავს ფერდის შემცველი წრფის გარშემო. იპოვეთ მიღებული სხეულის მოცულობა.",
    options: ["$1$ სმ$^3$", "$\\pi$ სმ$^3$", "$\\frac{\\sqrt3\\pi}{2}$ სმ$^3$", "$\\frac{\\pi}{3}$ სმ$^3$", "$2\\pi$ სმ$^3$", "$\\frac{\\pi}{4}$ სმ$^3$"],
    tags: [],
    correct: 5,
    area: "geometry",
    topics: ["isosceles","inscribed-circum","volume-surface"],
    grade: 11,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //16
  {
    question: "იპოვეთ $f(x)=x^{6}-2x^{3}$ ფუნქციის ის კრიტიკული წერტილი, რომელიც არ არის ექსტრემუმის წერტილი.",
    options: ["$0$", "$-1$", "$1$", "$0$ და $1$", "$0$ და $-1$", "$-1$ და $1$"],
    tags: [],
    correct: 0,
    area: "calculus",
    topics: ["monotonic-extrema"],
    grade: 11,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //17
  {
    question: "იპოვეთ, რამდენი მთელი რიცხვი ეკუთვნის $[1;6]$ შუალედზე $f(x)=\\frac6x+\\frac{x^2}{9}$ ტოლობით განსაზღვრული ფუნქციის მნიშვნელობათა სიმრავლეს.",
    options: ["$1$", "$2$", "$3$", "$4$", "$5$", "$6$"],
    tags: [],
    correct: 3,
    area: "algebra",
    topics: ["function-basics"],
    grade: 11,
    difficulty: 2,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //18
  {
    question: "იპოვეთ $f(x)=\\frac{3x^{2}+5}{x+1}$ ფუნქციის დახრილი ასიმპტოტის განტოლება.",
    options: ["$y=3x-5$", "$y=3x-2$", "$y=6x-3$", "$y=3x-3$", "$y=3x+4$", "$y=6x-2$"],
    tags: [],
    correct: 3,
    area: "calculus",
    topics: ["curve-sketching"],
    grade: 11,
    difficulty: 3,
    type: ["solve"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //19
  {
    question: "დეკარტის მართკუთხა კოორდინატთა სივრცეში იპოვეთ კუთხის კოსინუსი $\\frac{x-2}{9}=\\frac{y+5}{12}=\\frac{z}{20}$ განტოლებით მოცემულ წრფესა და ორდინატთა ღერძს შორის.",
    options: ["$0{,}92$", "$0{,}84$", "$0{,}8$", "$0{,}48$", "$0{,}4$", "$0{,}36$"],
    tags: [],
    correct: 3,
    area: "solid",
    topics: ["stereo-axioms"],
    grade: 11,
    difficulty: 3,
    type: ["solve"],
    method: ["coordinates"],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //20
  {
    question: "იპოვეთ დეკარტის მართკუთხა კოორდინატთა სივრცეში $x=2t-1$, $y=t$, $z=3t-2$ პარამეტრული განტოლებებით მოცემულ წრფეზე მდებარე იმ წერტილებიდან ერთ-ერთის კოორდინატები, რომლიდანაც მანძილი $3x+4y-12z+83=0$ სიბრტყემდე $2$-ის ტოლია.",
    options: ["$(5;3;7)$", "$(3;2;4)$", "$(1;1;1)$", "$(-1;0;-2)$", "$(-3;-1;-5)$", "$(7;4;10)$"],
    tags: [],
    correct: 0,
    area: "solid",
    topics: ["stereo-axioms"],
    grade: 11,
    difficulty: 3,
    type: ["solve"],
    method: ["parameter","coordinates"],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //21
  {
    question: "იპოვეთ $f'(e^{-1})$, სადაც $f(x)=\\int_1^x\\frac{\\ln t}{t}\\,dt$.",
    options: ["$-e$", "$-e^{2}$", "$e^{2}$", "$2e^{2}$", "$e^{-2}$", "$-e^{-2}$"],
    tags: [],
    correct: 0,
    area: "calculus",
    topics: ["definite-integral","derivative"],
    grade: 11,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //22
  {
    question: "მოცემულია რეკურენტულად განსაზღვრული $(a_n)$ მიმდევრობა: $a_n=3a_{n-1}-2a_{n-2}$. იპოვეთ $\\lim\\limits_{n\\to\\infty}\\frac{a_n}{a_{n-1}}$, თუ ეს ზღვარი არსებობს.",
    options: ["$0$", "$1$", "$2$", "$0$ ან $1$", "$1$ ან $2$", "$\\infty$"],
    tags: [],
    correct: 4,
    area: "calculus",
    topics: ["seq-limit"],
    grade: 11,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //23
  {
    question: "იპოვეთ $f(x)=3x^{4}+8x^{3}-6x^{2}-24x$ ფუნქციის ლოკალური მინიმუმის წერტილი, რომელიც არ არის ფუნქციის მინიმუმის წერტილი.",
    options: ["$-3$", "$-2$", "$-1$", "$0$", "$1$", "$2$"],
    tags: [],
    correct: 1,
    area: "calculus",
    topics: ["monotonic-extrema"],
    grade: 11,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //24
  {
    question: "სიბრტყეზე $ABC$ სამკუთხედის $A$ და $B$ წერტილები ფიქსირებულია, ხოლო $AC$ და $BC$ გვერდების სიგრძეები აკმაყოფილებს პირობას $\\lvert AC^2-BC^2\\rvert=4AC+4BC$. მაშინ $C$ წერტილთა გეომეტრიული ადგილი არის",
    options: ["მონაკვეთი", "სხივი", "წრფე", "წრეწირი", "პარაბოლა", "ჰიპერბოლა"],
    tags: [],
    correct: 5,
    area: "geometry",
    topics: ["conics"],
    grade: 11,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  },
  //25
  {
    question: "ქვემოთ მოცემული ფიგურებიდან რამდენი შეიძლება ჩაიხაზოს ელიფსში: ტოლგვერდა სამკუთხედი, კვადრატი, მართკუთხა ტრაპეცია, წესიერი ექვსკუთხედი?",
    options: ["არცერთი", "$1$", "$2$", "ყველა", "$5$", "$6$"],
    tags: [],
    correct: 3,
    area: "geometry",
    topics: ["trapezoid","conics","isosceles"],
    grade: 11,
    difficulty: 3,
    type: ["compute"],
    method: [],
    source: {"book":"","section":"","number":null},
    tagsReviewed: false
  }
];
